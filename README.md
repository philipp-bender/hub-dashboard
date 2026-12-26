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

In another terminal, install dependencies and rebuild the panel on every change:

```sh
npm install
npm start
```

The panel's source is in `src/panel`. Home Assistant serves the build from `custom_components/hub_dashboard/frontend` with long cache headers, so hard-reload the browser (or disable the cache in the developer tools) to load a new build.

### Build

```sh
npm run build
```

This writes `custom_components/hub_dashboard/frontend/hub-dashboard-<version>.js`. The build is committed; CI checks that it is up to date.
