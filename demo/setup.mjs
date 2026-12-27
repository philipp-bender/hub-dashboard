// Sets up the demo house in a running Home Assistant (demo/README.md).
//
//   HASS_TOKEN=<long-lived token> npm run demo:setup
//   HASS_URL defaults to http://localhost:8123

import { setupDemo } from "./scenario.mjs";

const url = (process.env.HASS_URL ?? "http://localhost:8123").replace(/^http/, "ws") + "/api/websocket";
const token = process.env.HASS_TOKEN;
if (!token) {
  console.error("HASS_TOKEN fehlt: Lege im HA-Profil unter Sicherheit einen langlebigen Zugriffstoken an.");
  process.exit(1);
}

const socket = new WebSocket(url);
const pending = new Map();
let nextId = 1;

function callWS(message) {
  const id = nextId++;
  socket.send(JSON.stringify({ id, ...message }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject, message }));
}

socket.addEventListener("message", async (event) => {
  const msg = JSON.parse(event.data);
  if (msg.type === "auth_required") {
    socket.send(JSON.stringify({ type: "auth", access_token: token }));
  } else if (msg.type === "auth_invalid") {
    console.error(`Anmeldung fehlgeschlagen: ${msg.message}`);
    process.exit(1);
  } else if (msg.type === "auth_ok") {
    try {
      await setupDemo(callWS);
      socket.close();
    } catch (err) {
      console.error(err);
      process.exit(1);
    }
  } else if (msg.type === "result") {
    const call = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.success) call?.resolve(msg.result);
    else call?.reject(new Error(`${call?.message.type}: ${msg.error?.message}`));
  }
});

socket.addEventListener("error", () => {
  console.error(`Keine Verbindung zu ${url}`);
  process.exit(1);
});
