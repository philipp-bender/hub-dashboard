import { describe, expect, it } from "vitest";
import { ConfigConnection, ConfigSync } from "./config-sync";
import { hideCard, HubConfig } from "./hub-config";

/** A backend that behaves like the websocket commands. */
class FakeBackend implements ConfigConnection {
  public config: HubConfig = { revision: 0 };
  public saves: Array<{ revision: number; config: HubConfig }> = [];
  public listeners: Array<(config: HubConfig) => void> = [];
  /** Delivers subscription events only when `flush` is called, like a slow network. */
  public held: HubConfig[] = [];

  async subscribe(onConfig: (config: HubConfig) => void) {
    this.listeners.push(onConfig);
    onConfig(this.config);
    return () => undefined;
  }

  async save(revision: number, config: HubConfig) {
    this.saves.push({ revision, config });
    if (revision !== this.config.revision) throw { code: "revision_conflict" };
    this.publish({ ...config, revision: revision + 1 });
    return { revision: this.config.revision };
  }

  /** Another device saves. */
  publish(config: HubConfig) {
    this.config = config;
    this.held.push(config);
  }

  flush() {
    for (const config of this.held.splice(0)) this.listeners.forEach((listener) => listener(config));
  }
}

async function connected() {
  const backend = new FakeBackend();
  const shown: HubConfig[] = [];
  const sync = new ConfigSync(backend, (config) => shown.push(config));
  sync.connect();
  await Promise.resolve();
  return { backend, sync, shown };
}

describe("ConfigSync", () => {
  it("shows the backend's document once it arrives", async () => {
    const { sync } = await connected();
    expect(sync.config).toEqual({ revision: 0 });
  });

  it("shows a change at once and saves it on the current revision", async () => {
    const { backend, sync } = await connected();

    sync.update(hideCard("living_room", "light.a"));
    expect(sync.config?.room_views).toEqual({ living_room: { hidden: ["light.a"] } });

    await sync.settled;
    backend.flush();
    expect(backend.saves).toEqual([
      { revision: 0, config: { revision: 0, room_views: { living_room: { hidden: ["light.a"] } } } },
    ]);
    expect(sync.config?.revision).toBe(1);
  });

  it("saves quick changes one after another, each on the revision before", async () => {
    const { backend, sync } = await connected();

    sync.update(hideCard("living_room", "light.a"));
    sync.update(hideCard("living_room", "light.b"));
    await sync.settled;
    sync.update(hideCard("living_room", "light.c"));
    await sync.settled;
    backend.flush();

    expect(backend.saves.map((save) => save.revision)).toEqual([0, 1]);
    expect(sync.config).toEqual({
      revision: 2,
      room_views: { living_room: { hidden: ["light.a", "light.b", "light.c"] } },
    });
  });

  it("does not let its own older document overwrite a newer change", async () => {
    const { backend, sync } = await connected();

    sync.update(hideCard("living_room", "light.a"));
    await sync.settled;
    sync.update(hideCard("living_room", "light.b"));
    backend.flush();
    expect(sync.config?.room_views?.living_room.hidden).toEqual(["light.a", "light.b"]);

    await sync.settled;
    backend.flush();
    expect(sync.config).toEqual({ revision: 2, room_views: { living_room: { hidden: ["light.a", "light.b"] } } });
  });

  it("shows changes from another device", async () => {
    const { backend, sync } = await connected();

    backend.publish({ revision: 1, room_views: { office: { hidden: ["light.x"] } } });
    backend.flush();

    expect(sync.config).toEqual({ revision: 1, room_views: { office: { hidden: ["light.x"] } } });
  });

  it("drops a change based on a stale revision and shows the saved document again", async () => {
    const { backend, sync } = await connected();
    // Another device saved, but its change has not arrived here yet.
    backend.publish({ revision: 1, room_views: { office: { hidden: ["light.x"] } } });

    sync.update(hideCard("living_room", "light.a"));
    await sync.settled;
    expect(backend.saves).toHaveLength(1);
    backend.flush();

    expect(sync.config).toEqual({ revision: 1, room_views: { office: { hidden: ["light.x"] } } });

    sync.update(hideCard("living_room", "light.a"));
    await sync.settled;
    expect(backend.saves[1].revision).toBe(1);
  });

  it("ignores changes before the first document arrived", () => {
    const backend = new FakeBackend();
    const sync = new ConfigSync(backend, () => undefined);
    sync.update(hideCard("living_room", "light.a"));
    expect(backend.saves).toEqual([]);
  });
});
