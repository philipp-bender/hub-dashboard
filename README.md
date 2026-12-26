# Hub Dashboard

## Development server

### Home assistant demo

You can run a demo instance of Home Assistant with docker by running:

```sh
npm run start:hass
```

Once it's done, go to Home Assistant instance [http://localhost:8123](http://localhost:8123) and start configuration.

The repo's `custom_components` folder is mounted into the instance. Add the integration under *Settings → Devices & services → Add integration → Hub Dashboard*; the panel then appears in the sidebar at `/hub-dashboard`. After `npm run build`, restart the instance to pick up a new panel build.

### Tests

```sh
npm test                                   # Vitest
pip install -r requirements_test.txt       # needs Python 3.14
python -m pytest                           # pytest
```

#### Windows Users

If you are on Windows, either run the above command in Powershell, or use the below if using Command Prompt:

```sh
npm run start:hass-cmd
```

### Development

In another terminal, install dependencies and run development server:

```sh
npm install
npm start
```

Server will start on port `4000`.

### Build

You can build the `hub.js` file in `dist` folder by running the build command.

```sh
npm run build
```
