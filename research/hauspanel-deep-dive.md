# HausPanel in detail: room generation, edit mode, settings

Research for issue #4. It records how HausPanel does things and decides nothing for hub-dashboard.

- Source: https://github.com/alpacalabs-de/hauspanel (MIT), commit `cebea537355a1a65c764a7f0612e7fae94a1cb1c`, version `1.42.0` (`custom_components/hauspanel/const.py:4`).
- Paths below are relative to `custom_components/hauspanel/` unless they start with `README.md` or `docs/`. `FE/` stands for `custom_components/hauspanel/frontend/`.
- Line numbers refer to that commit.

## 1. Where rooms come from

- HausPanel keeps no room list of its own. It walks the Area → Device → Entity registries (`hass.areas`, `hass.devices`, `hass.entities`, `hass.floors`) in `buildModel` (`FE/lib/model.js:327-497`). The guide says: "HausPanel has no room list of its own. It shows the areas of Home Assistant, sorted by floor" (`docs/guides.md:33`).
- An entity's room is `entity.area_id || device.area_id`. Without either, the entity goes to a synthetic room `_other`, shown as "Other" (`FE/lib/model.js:385-387`, `:355`).
- Each area in the model holds `tiles`, `scenes`, `sensors`, `all`, `groups` (group helpers) and `extra` (things that can only be added by hand), plus `temperature`, `humidity`, `co2` and `pm25` (`FE/lib/model.js:333-349`).
- Areas are sorted by `floor.level`, then by name (`FE/lib/model.js:486-488`).
- The model is rebuilt only when the registry signature changes, meaning areas, devices, entities, floors or the set of unavailable media players (`FE/lib/model.js:625-630`, `FE/hauspanel.js:321-330`). A rebuild also happens when the global hide rules change (`FE/hauspanel.js:351-368`). Plain state changes only call `update()` on the live tiles (`FE/hauspanel.js:331`).

### 1.1 Entities that are skipped or handled specially (in `consider()`, `FE/lib/model.js:367-437`)

- `weather`, `calendar` and `todo` are collected for the whole house. They never become room tiles (`:373-375`).
- Entities that HA marks `hidden` or that have an `entity_category` (config/diagnostic) are skipped (`:376`).
- The `browser_mod` platform is skipped (`:379`).
- Only domains in `ADDABLE` are considered at all; everything else is ignored (`:382`). `ADDABLE` is `TILE_DOMAINS` plus `sensor, binary_sensor, scene, button, input_button, select, input_select, number, input_number, camera, weather, person, device_tracker, update, siren, event` (`:15`).
- Entities matched by a global hide rule are skipped (`:383`, see §4.1).
- Better Thermostat valves, `input_datetime` helpers and cameras picked as a vacuum map go into `area.extra`. They get no tile and can only be added by hand (`:389-394`).
- Group helpers (`light`/`cover`/`switch`/`fan`/`lock`/`valve` with platform `group` or an `entity_id` list) go into `area.groups` and get no tile. Scripts named like "all lights off" are dropped completely (`:395-403`, `:86-87`, `:156-165`). There is one exception: when none of a group's members shows in that room, the group itself becomes the room's tile (`:473-477`).
- `media_player` entities that are `unavailable` get no tile until they come back (`:406`).
- Music Assistant players take the room of their same-named twin and replace that twin's tile (`FE/lib/model.js:596-622`).
- Scripts become a tile only when they belong to a room, never under "Other" (`:423-424`).

### 1.2 Domain → bucket

| Domain | Goes to | Ref |
|---|---|---|
| `light, switch, fan, cover, climate, humidifier, water_heater, media_player, lock, vacuum, lawn_mower, valve, input_boolean, alarm_control_panel, script` (`TILE_DOMAINS`) | `area.tiles` (auto tiles) | `FE/lib/model.js:6-9`, `:422-424` |
| `scene` | `area.scenes` (a separate scene strip per room) | `:421` |
| `sensor`, `binary_sensor` | `area.sensors` (no tile). Temperature, humidity, CO₂ and PM2.5 are also read into the room's header values | `:425-436` |
| `button, input_button, select, input_select, number, input_number, camera, person, device_tracker, update, siren, event` | in `area.all` only, so they can be added by hand but get no automatic tile | `:15`, `:408-410` |
| `lock`, `alarm_control_panel`, `camera`, `binary_sensor` with device class door/window/garage_door/opening/lock/motion/occupancy/smoke/moisture/gas/safety/tamper | also go to `model.security` (house-wide) | `:17`, `:417-419` |

- The room temperature comes from HA's area setting `temperature_entity_id` if set. Otherwise it is picked heuristically: names that are not about air (pool, flow, oven …) are excluded, implausible values too, and the device's own temperature (relay or socket) is used only as a fallback (`FE/lib/model.js:168`, `:215-238`, `:481-483`). With no sensor at all, a thermostat in the room stands in (`FE/lib/layouts.js:119-124`).
- A room "has content" when it has tiles, a temperature, a humidity or any sensor. Rooms without content are left out of the room list (`FE/lib/model.js:501`, `FE/hauspanel.js:598-606`).
- A room with nothing to switch shows its readings instead: temperature, humidity, CO₂, PM, illuminance, pressure, VOC and moisture, then binary sensors, else up to 12 sensors (`FE/lib/layouts.js:1052-1061`).

### 1.3 Composite "device tiles"

Besides entity tiles, `roomItems()` adds one tile per detected device, keyed `<prefix>:<device_id>` (`FE/lib/layouts.js:1045-1104`):

- `app:` washer, dryer or dishwasher
- `prn:` 3D printer
- `car:` car
- `pol:` pool
- `hpu:` heat pump
- `net:` UniFi network (when the rack switch is in the room)
- `wbx:` wallbox
- `bby:` baby-monitor camera
- `bel:` doorbell

Their component entities are taken out of the room's tiles:

- A machine's socket and a printer's chamber light (`machineParts`, `:1036-1042`).
- Every entity of a car, pool or heat-pump device (`:1047-1051`).

Tapping any entity opens a device-specific popup when one matches (printer, car, pool, wallbox, heat pump, gate, vacuum, thermostat, irrigation, doorbell). Otherwise HausPanel's generic details dialog opens (`FE/hauspanel.js:440-464`).

## 2. Default order inside a room

The README's summary is "sorted: heating, lights, sockets, the rest" (`README.md:56`). The code is more detailed.

1. The model pre-sorts `area.tiles` by the index in `TILE_DOMAINS`, then by friendly name (`FE/lib/model.js:453-459`, `:478`).
2. The room view passes `roomSort` as the default sort. It is a stable sort by `tileRank` (`FE/lib/layouts.js:1489-1506`, used at `:1570` and `:1794`):

| Rank | What |
|---|---|
| 0 | `water_heater`, and `climate` whose `hvac_modes` contain no cool/dry/fan_only/heat_cool ("heating") |
| 1 | shades (`cover` whose device class is not garage/gate/door/damper/window, `FE/lib/domains.js:33-38`) |
| 2 | other `climate` (air conditioning) |
| 3 | `light` |
| 4 | `switch`, sockets marked "meter only", `device_class: power`, and every composite device tile (`app:` … `lnk:`) |
| 5 | everything else |
| 9 | separators (always last in the default order) |

- The default sort applies **only while the container has no stored `order`**: `sort && !(c.order || []).length ? sort(out) : out` (`FE/lib/store.js:304`). Once someone drags in a room, the stored order wins and the automatic sort is gone for that room.
- "Default order" (`resetOrder`) empties `order` and keeps `hidden` and `added` (`FE/lib/store.js:308-313`). In edit mode its button shows only while a custom order exists (`FE/lib/layouts.js:1523`, `:1563`).
- Room-level options: `groupShades` folds all shades of a room into one tile that takes the place of the first shade (`FE/lib/layouts.js:1515-1521`, `:1571-1574`).

## 3. Per-entity tile behaviour

Source: `FE/lib/tile.js:157-406` and `FE/lib/domains.js:212-291`.

- **Tap**: `climate, water_heater, cover, light, switch, media_player, vacuum, valve` open their controls (`OPEN_ON_TAP`, `FE/lib/tile.js:9`). The other domains run `tapAction` directly, and fall back to the details dialog when no action fits (`:147`). `tapAction` covers:
  - toggle: light, switch, fan, input_boolean, humidifier, siren
  - cover: open, close, or stop while moving
  - valve: open or close
  - climate: off, or back to the last remembered mode
  - water_heater: on or off
  - media_player: play or pause
  - lock: with a confirm dialog
  - vacuum and lawn_mower: start or dock
  - script: run or stop
  - scene: activate
  - button: press
- **Quick icon**: on `light, switch, media_player` the icon toggles the device and the rest of the tile opens the popup (`FE/lib/tile.js:10`, `:208-219`).
- **Hold**: always opens the details (`:304-308`).
- **Inline extras**:
  - Dimmable lights get a mini brightness slider (`:229-241`).
  - Shades get a position bar (`:221-225`).
  - Climate and water_heater show a flame or snowflake from `hvac_action` (`:204-207`, `:389-400`).
  - Media players and cameras show artwork or a snapshot (`:195-203`).
- **Size**: `1` (normal), `"w"` (wide 2×1) or `2` (big 2×2) (`FE/lib/store.js:376-390`). The defaults are camera `2`, `card:today` `"w"` and `1` for everything else (`:53`). A big tile shows inline controls when `hasControls(st)` is true, which covers dimmable lights, positionable covers, fans with speed or oscillation, climate, water_heater and media_player (`FE/lib/domains.js:336-345`, `FE/lib/tile.js:226-228`).
- **Per-entity flags**, each stored as a house-wide map keyed by entity id. Most are toggled in edit mode:

| Flag | Effect | Ref |
|---|---|---|
| `meters` | socket is "meter only" | `FE/lib/store.js:393-399` |
| `uncounted` | light is left out of counts and group switching | `:449-455` |
| `noTurnOn` | not switched on by the room/floor light button | `:440-446` |
| `tapToggle` | a tap on the whole tile switches | `:431-437` |
| `confirmSwitch` | ask before switching | `:422-428` |
| `powerDevices` | a power sensor shown as a device with an on-threshold | `:402-415` |

## 4. Customisation model: what is stored and how it is reconciled

### 4.1 Global hiding (Settings → Hiding)

`settings.hide = { entities: [], domains: [], platforms: [], patterns: [], labels: {} }` (`FE/lib/store.js:26`). It is evaluated by `hideMatcher` (`FE/lib/model.js:64-83`):

- `entities`: an exact id
- `domains`: a whole device type
- `platforms`: an integration
- `labels`: an HA label on the entity or its device. Mode `"all"` hides it everywhere; mode `"security"` hides it only from the security parts (`:50-61`).
- `patterns`: a substring test, or a glob when it contains `*`, on the entity id or friendly name (`:37-41`)

Globally hidden entities never enter the model. The guide describes them as hidden "everywhere", while hiding a tile in edit mode hides it "only in that place" (`docs/guides.md:151-160`).

### 4.2 Containers (per-place arrangement)

Every arrangeable place is a **container**, stored in `settings.containers[<id>]` as `{ order: [], hidden: [], added: [], seps: {} }` (`FE/lib/store.js:269-281`). These container ids appear in the code:

| Container id | What |
|---|---|
| `room:<area_id>` | a room's tiles (room page, room popup, list card) |
| `room:<area_id>:cams` | which cameras the room popup shows |
| `room:<area_id>:pres` | which sensors count as presence |
| `scenes:<area_id>` | a room's scene strip |
| `rooms` | room order, and hidden rooms (`_other` included) |
| `home` | Home's cards and room cards |
| `home:favs` | the "favourites" home |
| `home:security` | the security popup |
| `dock` | the tab bar |
| `page:<id>` | own pages |
| `media:<area_id>` | the Media page, by room |
| `security:<area_id>` | the Security page |

Refs: `FE/lib/layouts.js:1570`, `FE/lib/roompop.js:115`, `:783-787`, `FE/lib/layouts.js:397-398`, `FE/hauspanel.js:602`, `:678`, `:681-698`, `FE/lib/layouts.js:775-804`, `FE/lib/securityview.js:107-114`.

`arrange(id, autoItems, exists, sort)` merges automatic items with the stored arrangement (`FE/lib/store.js:287-306`):

1. The candidates are `autoItems` (from the model), plus `added`, plus the separator keys, filtered by `exists()`. `exists()` drops vanished entities and devices (`FE/lib/layouts.js:73`).
2. Entries of the stored `order` that are still candidates and not hidden come first, in stored order.
3. Then every remaining candidate that is not hidden, in `autoItems` order. A **new device therefore appears at the end** of a room that already has a custom order.
4. If `order` is empty, the default `sort` is applied (see §2).
5. The result is `{ items, hidden }`, where `hidden` lists only ids that are still candidates.

Mutations (`FE/lib/store.js:315-374`):

- **Hide** (the minus in edit mode):
  - If the key was `added`, it is removed from `added`.
  - If it is a separator, it is deleted.
  - Otherwise it is pushed to `hidden`.

  A "hidden n" chip opens `hiddenDialog`, which unhides with a tap (`FE/lib/layouts.js:1562`, `FE/lib/dialogs.js:412-451`).
- **Add** (the "Add devices" card or dialog): an entity that was hidden in this container is unhidden. Otherwise, if it is not already an auto item, it is pushed to `added`. In both cases it moves to the end of `order` (`FE/lib/store.js:346-354`).
  - The add dialog lists every room's `all`, `groups` and `extra`, plus composite tiles, links, to-do cards and the guest Wi-Fi card. It is grouped by room as folders and has search (`FE/lib/dialogs.js:283-395`).
  - Anything can be added to any container, including a device from another room.
- **Reorder** (drag via `sortable`): `setOrder(id, keys)` stores the full visible key list (`FE/lib/layouts.js:1553`, `FE/lib/store.js:315-319`).
- **Separators** ("group under headings"): `addSeparator` stores `seps["sep:<uid>"] = title` and appends the key to `order`. Separators can be renamed and removed (`FE/lib/store.js:356-374`, `FE/lib/tile.js:409-427`).
- **Size**: `cycleSize(key)` cycles `1 → "w" → 2`. It is stored in `settings.sizes[<entity_id>]`, which is **global per entity, not per container**. A size equal to the default is deleted from the map (`FE/lib/store.js:376-390`).

Reconciliation is lazy and additive. Stored lists are never cleaned up when an entity disappears; `exists()` filters at render time. Auto items are never stored: an empty `order` means "follow the generator".

### 4.3 Room popup "Customise"

The room popup ("Room at a glance", `FE/lib/roompop.js:61`) reads the same `room:<area_id>` container (`:69-70`). Its "Customise" sheet (`openRoomEdit`, `:727-800`) edits:

- shown/hidden devices, in the same container
- the cameras (`:cams`) and presence sources (`:pres`), with eye toggles
- which sections open by default, in `settings.roomOpen[areaId]` (`:217`, `:847-857`)
- the room's thermostat (`settings.roomClimate[areaId]`)
- the power sensors (`settings.roomPower`, `:185`)

Sorting part of the list merges back into the full order through `mergeOrder` (`:719-725`).

### 4.4 Edit mode

- The pencil (FAB) calls `toggleEdit()`. Entering edit mode goes through `guarded()`. Leaving it is always allowed (`FE/hauspanel.js:505-514`).
- `editLock` has three modes: `off`, `admins` (only HA admins can edit; for everyone else the Edit and gear buttons are hidden) and `pin` (a cyrb53 hash in `editPin`, unlocked for 10 minutes on that screen) (`FE/lib/editlock.js:7-59`). The backend lets only admins change `editLock`/`editPin` (`__init__.py:363`, `:408-419`).
- In edit mode tiles get a minus, a resize button, and flag chips for meter, count, tap and ask (`FE/lib/tile.js:244-302`). The container gets the "Add devices" card, a separator button, a "hidden n" chip and "Default order" (`FE/lib/layouts.js:1548-1563`).
- In edit mode the status chips all show, with a minus or plus and drag-to-sort (`FE/lib/layouts.js:191-205`, `:257`). Tabs work the same way.
- On the Rooms overview, rooms can be dragged into order (stored in container `rooms`). A tap opens that room's page for arranging (`FE/lib/layouts.js:2024-2035`, `FE/hauspanel.js:552-559`).
- Guide summary: "Drag … The order is kept per room and per page. Minus hides it here. The size button … Add devices adds a device that HausPanel didn't put there by itself" (`docs/guides.md:169-181`).

## 5. Settings: structure and storage

### 5.1 Three scopes

1. **Shared per panel** (default): one JSON document per sidebar panel in HA `.storage`. HausPanel uses `hauspanel.settings`; MobilePanel and SecurityPanel use `hauspanel.settings.<panel>` (`__init__.py:61-91`, `const.py:15-16`). A new panel starts as a copy of HausPanel's (`__init__.py:79-85`, `:164-166`).
2. **Per user ("My own settings")**: an optional copy in `hauspanel.settings[.<panel>].user_<user_id>`. When it exists it replaces the shared document for that user (`__init__.py:73-74`, `:121-144`, `:515-541`). A few per-person choices always live in HA frontend user data under the key `hauspanel_prefs` (`FE/lib/userprefs.js:1-21`); the guide lists them at `docs/guides.md:216`.
3. **Per device**: `localStorage["hauspanel.device[.<panel>]"]` holds `layout, tileSize, tileHeight, tileCols, hideSidebar, camsPerPage, popupCols, band` and more (`FE/lib/store.js:55-66`, `:243-265`).

Separately, the access rules for all panels live in `hauspanel.rules` (`__init__.py:97-118`).

### 5.2 Wire protocol (websocket)

| Command | Purpose | Ref |
|---|---|---|
| `hauspanel/settings/get` (+`panel`) | returns `{settings, revision, personal}` | `__init__.py:462-473` |
| `hauspanel/settings/save` (+`settings`, `panel`) | saves the full document. Rules and lock keys are split out and only accepted from admins | `:476-512` |
| `hauspanel/settings/personal` (+`enabled`) | creates the user copy (from the shared one) or deletes it | `:515-541` |
| `hauspanel/settings/subscribe` | pushes new settings to every open screen when any screen saves (dispatcher signal) | `:544-593` |

The client saves concurrently in a safe way (`FE/lib/store.js:71-98`, `:202-241`):

1. `update(fn)` diffs before and after into `[path, value]` ops, down to 3 levels.
2. It debounces for 400 ms.
3. It re-fetches the latest document, applies the ops on top and saves the whole thing.

This way, a screen that slept with old settings cannot overwrite changes made elsewhere.

### 5.3 Shape of the document

`DEFAULT_SETTINGS` is the minimum shape (`FE/lib/store.js:4-27`): `containers, sizes, pages, calendars, todos, weather, weatherTemp, look{…}, header{…}, todayCard, onNow, side{…}, hide{…}`. Most other keys are optional and added when used.

`HOUSE_KEYS` lists about 70 keys that count as "the house" rather than looks or order (`FE/lib/store.js:34`). Examples are `hide, secAllow, doorbell, baby, calendars, notices, modes, uncounted, noTurnOn, meters, tapToggle, confirmSwitch, roomClimate, roomPower, editLock, editPin` and more. Together with the `security:*` containers, they are what "Take from another panel → House settings" copies (`:37-51`).

### 5.4 Settings UI

- The settings are areas grouped by who they are for (`SET_GROUPS`, `FE/lib/settings.js:221-229`):
  - `screen`: device, screen, saver
  - `dash`: home, rooms, security, navigation, look
  - `data`: agenda, hide
  - `rest`: system, access
- The tab list is at `FE/lib/settings.js:1843-1856`. Each page shows a scope note: "this screen", "only you" or "everyone on this panel" (`:2037-2042`).
- The README's table of areas is at `README.md:151-164`. There is a search over all settings (`README.md:147`).
- The design rule: anything that is only about whether something is on screen (a chip, a card, a tab) is not a setting. It is removed in place with the pencil (`README.md:149`).

## 6. Home status chips

`homeCats` is at `FE/lib/layouts.js:180-394`.

- Visibility is stored in `settings.cats` (only the chips that were changed). Order is stored in `settings.catOrder`: the stored keys come first, then the rest in `CAT_ORDER` (`:180-182`, `:189`, `:250-257`).
- Default order: `light, climate, shades, security, energy, today, waste, parcels, appliances, media, motion, fuel, maint, leave, modes, xmas`. All are on by default except `motion`.

| Chip | Exists when | Value / state | Tap opens |
|---|---|---|---|
| light | always | count of counted lights that are on, using the same set as the room cards (`homeLights`, `:102-112`) | light overview |
| climate | any `climate.*` exists | "n heating" (`hvac_action` heating or preheating), else the min–max room temperature over indoor rooms (`climateSummary`, `:656-672`) | climate popup |
| shades | any shade | open/total, "all closed", or "moving"; position > 0 counts as open (`:244-245`, `:292-300`) | shades popup for the whole house |
| security | `model.security` is not empty | number of unlocked locks + open alarm/gates/doors/windows, "2 open, 1 tilted", red when > 0. Respects hidden items and "may be open" time windows (`FE/lib/securityview.js:27-135`, `layouts.js:272-279`) | security overview |
| energy | a grid source in HA energy prefs (and not blocked by rules) | live grid W or kW, or whole-house use (`energyChip: "house"`) (`:213-215`, `:280-285`) | energy flow |
| today | any calendar | number of events today (`:351-354`) | calendar |
| waste | a waste calendar or sensor | shown only the day before and on the day of a pickup ("Tomorrow: Yellow bin"), unless `wasteAlways` (`:355-389`) | waste popup |
| parcels | a parcel integration | shown only while parcels are coming or were delivered (`:314-326`) | parcels |
| appliances | any washer, dryer or dishwasher | shown only while one runs or waits to be emptied (`:337-344`) | appliances |
| media | any player | what plays and where (`:327-331`) | media overview |
| motion | presence/motion sensors exist, and it is switched on | number of rooms with someone present (`:233-236`, `:332-336`) | motion popup |
| fuel | Tankerkönig is present | prices (`:224`, `:350`) | fuel |
| maint | always created, hidden while the count is 0 | low batteries (≤ 20 % or binary low), devices with every entity unavailable, silent or worn sensors; every 30 s (`:238`, `:286-291`, `FE/lib/catsheets.js:140-170`) | maintenance |
| leave | unless blocked by rules | "n to do" or "ready" (`:242`, `:301-305`) | Leaving home |
| modes | helpers or switches picked as modes | which are on (`:247-248`, `:345-349`) | modes |
| xmas | switched on in settings | shown in the season or while one of its devices is on (`:240-241`, `:306-313`) | Christmas |

Home is a sequence of blocks: `HOME_BLOCKS = ["chips", "scenes", "notices", "rooms"]`, which can be reordered (`FE/lib/layouts.js:1957-1976`). "Notices" are entities picked by the user that show only while on or in listed states (`README.md:66`). There are also automatic notices for "window open while heating" and "time to air" (`README.md:67-68`).

## 7. Navigation: rooms, floors, pages

- **Tabs** (container `dock`):
  - Built-in tabs are `home, rooms, media, security, energy` (`FE/hauspanel.js:58-64`). Each appears only when the house has content for it: `rooms` needs a non-empty room list, `media` needs players, `security` needs security entities, `energy` needs energy prefs.
  - Then come own pages `page:<id>` and links marked as tabs (`FE/hauspanel.js:668-679`).
  - Own pages (`settings.pages[] = {id, title, icon}`) start empty and are filled through "Add devices" (`FE/lib/store.js:475-498`, `FE/hauspanel.js:757-761`, `docs/guides.md:186-189`).
- **Room list** (`roomList()`, `FE/hauspanel.js:598-606`): the rooms with content, arranged through container `rooms`. Until that has an order of its own, it follows the order of room cards on Home (`byHomeOrder`, `FE/lib/layouts.js:1663-1668`). "Other" is appended last unless it is hidden.
- **Floors**:
  - `roomsByFloor` groups rooms by `floor_id` in HA floor order; rooms without a floor come last (`FE/lib/layouts.js:1670-1675`).
  - Floor headings render only when there are at least two groups (`floorHeading`, `:1678-1688`).
  - A heading can carry floor-wide buttons: lights toggle, shades up, shades down (`floorControls`, `:1694-1728`).
- **Rooms tab** (`renderRooms`, `FE/lib/layouts.js:2042-2061`):
  - With `roomPopup` on (the default), the tab shows all rooms by floor as cards, rows, compact rows or fit-to-screen (`settings.roomsView`, `:1985-2039`). A tap opens the room popup and a hold opens the full room page; switching the setting off reverses this (`FE/hauspanel.js:541-550`).
  - The full room page is a left room menu by floor, showing the count of lights on (`roomNav`, `:1731-1751`), next to `roomView`. In the Sidebar layout the menu sits in the sidebar instead.
- **Room page** (`roomView`, `FE/lib/layouts.js:1568-1634`):
  - The header shows a label ("1 light on"), the name, and chips for temperature, humidity, CO₂, PM2.5, open windows and open doors.
  - It has shade up/down buttons and light on/off buttons.
  - Below come the room's scene strip and the arranged tiles.
- **Phone** (MobilePanel): bottom tab bar, rooms by floor, a room opens as a sheet over the current tab, and swipe back. A floor chip band can appear beside a side status bar (`FE/lib/phone.js:50-160`, `FE/hauspanel.js:562-570`, `README.md:35`).
- **Three sidebar panels**: HausPanel, MobilePanel and SecurityPanel are the same web component with a different `config` (`phone`, `layout`). Each has its own settings file (`__init__.py:188-237`).

## 8. Notes relevant to the open questions on the map

These are facts only, with no recommendation.

- HausPanel has no "Themenseite" concept by that name. Cross-room topics appear as:
  - built-in tabs (Media, Security, Energy)
  - chip popups (light, climate, shades …)
  - user-made own pages that are filled by hand
- HausPanel does not generate pages for automations or ventilation. Ventilation shows up only as the "time to air" notice (`README.md:68`).
- The README's sort summary ("heating, lights, sockets, the rest") differs from the code, where shades sit between heating and lights and air conditioning is separate (§2).
- Tile size is stored per entity globally, not per room (§4.2).
- New devices in a room with a custom order are appended at the end and are not slotted by type (§4.2, step 3).
