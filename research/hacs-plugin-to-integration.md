# HACS: Wechsel Plugin → Integration und Parallelbetrieb

Recherche zu Issue #3. Stand: 2026-12-26. Nur Fakten mit Quellen; Entscheidungen trifft das Projekt.

Quellcode-Referenzen beziehen sich auf `hacs/integration` @ `79c9f2a` (2026-11-30) und `hacs/default` (master, 2026-12-26).

## Kurzfassung

1. **Ein Repo hat in HACS genau eine Kategorie.** Das gilt sowohl im Default-Katalog (ein Repo wird nur in einer Kategorieliste geführt) als auch in einer einzelnen HACS-Installation (ein Repo wird nur einmal registriert, egal in welcher Kategorie).
2. **Die Kategorie steht nicht in `hacs.json`.** Bei einem Custom Repository wählt der Nutzer sie beim Hinzufügen; HACS speichert sie in seinem eigenen Storage. Eine Änderung am Repo ändert die Kategorie bestehender Installationen nicht.
3. **Ein Repo kann gleichzeitig die Struktur für beide Kategorien erfüllen** (`dist/hub.js` und `custom_components/<domain>/`). Wer es als Plugin hinzugefügt hat, bekommt weiter `hub.js`; wer es als Integration hinzufügt, bekommt `custom_components/<domain>/`. In *derselben* HACS-Instanz geht nur eins von beiden.
4. **Parallelbetrieb in einer HA-Instanz** geht damit nur über einen Weg außerhalb von HACS für eine der beiden Varianten: z. B. Integration über HACS und `hub.js` manuell unter `/config/www` als Dashboard-Ressource, oder die Integration liefert das JS selbst aus (Vorbild: `MacSiem/ha-yaml-checker`).
5. **Gleiche Custom-Element-Namen** (`hub-*`) in Plugin und Panel kollidieren, sobald beide Bundles im selben Browser-Dokument geladen werden: `customElements.define` wirft bei einem schon registrierten Namen.
6. **Vorbilder existieren**: mehrere Repos wurden 2026 im Default-Katalog per PR "Move … from plugin to integration" umgezogen (u. a. `MacSiem/ha-yaml-checker`). `philipp-bender/hub-dashboard` steht nicht im Default-Katalog, ist also ein Custom Repository.

## 1. Kann ein Repo unter zwei Kategorien geführt werden?

### Default-Katalog (`hacs/default`)

- Die Prüfung `scripts/check/existing.py` bricht ab, wenn das Repo bereits in *irgendeiner* Kategorie existiert: `exit(f"::error::'{repo}' alredy exist as a {category} in HACS")`. Quelle: https://github.com/hacs/default/blob/master/scripts/check/existing.py
- Maintainer-Aussage (frenck, 2026-11-04, in hacs/default#11662): "`MacSiem/ha-yaml-checker` is already in the catalog as a plugin (#7740), and this PR adds it to the integration list as well. One repository can only be listed in one category, which is why the Existing repository check fails. If the repository is now an integration, please remove the `MacSiem/ha-yaml-checker` line from the `plugin` file in this same PR, so the change is a move." Quelle: https://github.com/hacs/default/pull/11662
- Empirisch: Ein Abgleich der Kategorie-Dateien (`integration` 6690, `plugin` 1470, `theme` 141, …) ergibt am 2026-12-26 **keine** Überschneidung zwischen Kategorien. Quelle: https://github.com/hacs/default (Dateien `integration`, `plugin`, …)
- `philipp-bender/hub-dashboard` ist in keiner dieser Listen enthalten (geprüft 2026-12-26), wird also als Custom Repository genutzt.

### Einzelne HACS-Installation

- Repositories werden in einem gemeinsamen Register nach GitHub-Repo-ID und `full_name` geführt, nicht pro Kategorie (`HacsRepositories._repositories_by_id`, `_repositories_by_full_name`). Quelle: https://github.com/hacs/integration/blob/main/custom_components/hacs/base.py (Klasse `HacsRepositories`, `register()`)
- Beim Hinzufügen eines Custom Repository (`hacs/repositories/add`) registriert HACS nur, wenn `get_by_full_name(repository)` nichts findet; sonst kommt der Fehler `"Repository '{repository}' exists in the store."`. Ein zweites Hinzufügen desselben Repos mit anderer Kategorie ist also nicht möglich. Quelle: https://github.com/hacs/integration/blob/main/custom_components/hacs/websocket/repositories.py (`hacs_repositories_add`)

## 2. Was passiert mit bestehenden Installationen, wenn sich Repo/`hacs.json` ändert?

- `hacs.json` kennt **keinen** Kategorie-Schlüssel. Erlaubt sind: `name`, `content_in_root`, `country`, `filename`, `hacs`, `hide_default_branch`, `homeassistant`, `persistent_directory`, `render_readme`, `zip_release`. Quellen: https://github.com/hacs/integration/blob/main/custom_components/hacs/utils/validate.py (`HACS_MANIFEST_JSON_SCHEMA`), https://hacs.xyz/docs/publish/start/
- Die Kategorie kommt bei Custom Repositories aus der Auswahl des Nutzers beim Hinzufügen (`vol.Required("category")` in `hacs/repositories/add`) und wird im HACS-Storage pro Kategorie gespeichert (`self.content[repository.data.category]` in `utils/data.py`). Quellen: `websocket/repositories.py`, https://github.com/hacs/integration/blob/main/custom_components/hacs/utils/data.py
- Ein als Plugin hinzugefügtes Repo bleibt also Plugin (Klasse `HacsPluginRepository`), auch wenn das Repo später einen `custom_components/`-Ordner bekommt. Für einen Wechsel muss der Nutzer das Repo in HACS entfernen (Download entfernen + Custom Repository entfernen) und als Integration neu hinzufügen.
- Das Entfernen eines Plugin-Downloads löscht `www/community/<repo-name>` und entfernt die von HACS angelegte Dashboard-Ressource (`async_post_uninstall` → `remove_dashboard_resources`). Quelle: https://github.com/hacs/integration/blob/main/custom_components/hacs/repositories/plugin.py

### Wie das Plugin-Update auf die neue Repo-Struktur reagiert

`HacsPluginRepository.update_filenames()` sucht die Datei (bei gesetztem `filename` in `hacs.json` nur diesen Namen, hier `hub.js`) in dieser Reihenfolge: Asset der neuesten Release → Repo-Root → `dist/`. Findet es nichts, gilt die Version als "Repository structure … is not compliant". Quellen: `repositories/plugin.py`, https://hacs.xyz/docs/publish/plugin/

Folgerungen aus dem Code (keine Empfehlung):
- Solange `dist/hub.js` im Tree der jeweiligen Release/Branch liegt, funktionieren Plugin-Installationen weiter, auch wenn daneben `custom_components/` existiert.
- Fehlt `hub.js` in einer neuen Release, scheitert das Plugin-Update dieser Version.
- **Release-Assets:** Für Plugins lädt HACS bei einer Release-Version *alle* Assets der Release herunter, sofern die Release überhaupt Assets hat (`gather_files_to_download` mit `should_try_releases`, das für `plugin`/`theme` gilt). Hängt man an künftige Integrations-Releases z. B. ein ZIP, bekommen Plugin-Nutzer dieses statt `dist/hub.js`. Quelle: https://github.com/hacs/integration/blob/main/custom_components/hacs/repositories/base.py (`gather_files_to_download`, `should_try_releases`)
- Für Integrationen wird `filename` nur zusammen mit `zip_release` genutzt; ein vorhandenes `"filename": "hub.js"` stört die Integrations-Validierung laut Doku nicht ("Applies to single-item types (plugin, theme, template, python_scripts, zip_release)"). Quelle: https://hacs.xyz/docs/publish/start/

## 3. Alte Plugin-Version weiter betreiben

### Über HACS (gepinnte Version)

- HACS-Dialog "Redownload"/Version wählen: Die Release-Liste kommt aus `async_get_releases()`, das die letzten 30 Releases von GitHub holt (`per_page: 30`). Quelle: `repositories/base.py` (`async_get_releases`), `websocket/repository.py` (`hacs/repository/releases`)
- Laut Doku zeigt HACS standardmäßig die 5 neuesten Releases plus Default-Branch (Option "release_limit", 1–100). Quellen: https://hacs.xyz/docs/publish/integration/, `base.py` (`release_limit: int = 5`), `translations/en.json`
- Vor dem Download einer bestimmten Version liest HACS die `hacs.json` *dieser* Version und prüft `homeassistant`/`hacs`-Mindestversion; fehlt sie, kommt "The version … can not be used with HACS." Quelle: `repositories/base.py` (`_ensure_download_capabilities`)
- HACS legt für installierte Repos Update-Entities an; die neueste Release wird dort als Update angeboten (`update.py`). Ein Plugin-Nutzer bekommt also Integrations-Releases als Update angezeigt, solange er das Repo als Plugin führt.

### Ohne HACS (manuelle Ressource)

- Datei nach `/config/www/` legen (wird unter `/local/` ausgeliefert; `www` wird nur beim Start erkannt), dann unter **Einstellungen › Dashboards › ⋮ › Ressourcen** `/local/hub.js` als "JavaScript-Modul" hinzufügen. Im YAML-Modus: `lovelace: resource_mode: yaml` + `resources: - url: /local/hub.js, type: module`. Cache-Busting über `?v=…`. Dateien in `www` werden ohne Authentifizierung ausgeliefert. Quelle: https://contributors.home-assistant.io/frontend/custom-ui/resources/
- Die bestehende Release `v0.0.2` (bzw. jeder Tag) enthält `dist/hub.js`; die Datei lässt sich direkt aus dem Tag beziehen.

## 4. Anforderungen an Integrations-Repos

### HACS (https://hacs.xyz/docs/publish/integration/)

- Genau **eine** Integration pro Repo: nur ein Unterordner unter `custom_components/`; bei mehreren wird nur der erste verwaltet.
- Alle Laufzeitdateien in `custom_components/<INTEGRATION_NAME>/`; `README.md` und `hacs.json` im Repo-Root.
- `manifest.json` mit mindestens `domain`, `documentation`, `issue_tracker`, `codeowners`, `name`, `version`.
- Brand: ein `brand`-Ordner mit mindestens `icon.png`. Laut HACS-Validator konkret `custom_components/<domain>/brand/icon.png`; fehlt er, wird auf den Eintrag im Brands-Repo zurückgefallen, sonst schlägt die Prüfung fehl. Diese Prüfung ist eine `ActionValidationBase`-Regel (HACS-Action / Aufnahme in den Default-Katalog). Quelle: https://github.com/hacs/integration/blob/main/custom_components/hacs/validate/brands.py
- Releases optional, aber bevorzugt; ohne Releases nutzt HACS den Default-Branch. Version = Tag-Name der neuesten **Release** ("Just publishing tags is not enough"). Quelle: https://hacs.xyz/docs/publish/start/
- Allgemein: öffentliches GitHub-Repo, Beschreibung, Topics, README, `hacs.json` im Root. Quelle: https://hacs.xyz/docs/publish/start/
- Installation einer Integration erzeugt eine "restart_required"-Meldung, außer bei Erstinstallation mit `config_flow` (`async_post_installation`). Quelle: https://github.com/hacs/integration/blob/main/custom_components/hacs/repositories/integration.py
- Für den Default-Katalog zusätzlich: HACS-Action und hassfest-Action grün, mindestens eine Release (`scripts/check/releases.py`), Review durch Maintainer. Quellen: PR-Template in hacs/default#15850, https://github.com/hacs/default/blob/master/scripts/check/releases.py

### Home Assistant

- `manifest.json`: `domain`, `name`, `codeowners`, `documentation` (eigene https-Doku), `iot_class` (für Integrationen, die sich mit etwas verbinden) und – nur bei Custom Integrations – `version` (AwesomeVersion-kompatibel, SemVer oder CalVer). `integration_type`: `device`, `hub`, `service`, `helper`, `entity`, `hardware`, `system`, `virtual`. Quelle: https://contributors.home-assistant.io/core/integrations/manifest/

### Brands

- Seit **HA 2026.3** können Custom Integrations ihre Bilder in `custom_components/<domain>/brand/` mitliefern; lokale Bilder haben Vorrang vor dem Brands-Repo und werden über `/api/brands/integration/{domain}/{image}` ausgeliefert. Quellen: https://developers.home-assistant.io/blog/2026/02/24/brands-proxy-api, https://contributors.home-assistant.io/core/integrations/brands/
- Der Ordner `custom_integrations` im Repo `home-assistant/brands` ist laut README "legacy": "Custom integrations ship their images in a `brand` folder of their own nowadays". Custom Integrations dürfen keine HA-Markenbilder verwenden. Quelle: https://github.com/home-assistant/brands
- Dateinamen/Größen (Core-Richtlinie, für Custom-Ordner nicht explizit bestätigt): `icon.png` 256×256, `icon@2x.png` 512×512, `logo.png`, `logo@2x.png`, optional `dark_`-Varianten; PNG, bevorzugt transparent. Quelle: https://contributors.home-assistant.io/core/integrations/brands/

## 5. Parallelbetrieb: technische Randbedingung Custom Elements

- Alle Komponenten registrieren sich per Lit-`@customElement` mit Präfix `hub-` (z. B. `hub-view`, `hub-light-card`; `src/const.ts`: `PREFIX_NAME = "hub"`).
- `CustomElementRegistry.define()` wirft eine `NotSupportedError`-DOMException, wenn der Name bereits registriert ist. Quelle: https://html.spec.whatwg.org/multipage/custom-elements.html#dom-customelementregistry-define
- Folgerung (nicht separat verifiziert): Werden das alte `hub.js` (Lovelace-Ressource) und ein Panel-Bundle mit denselben Element-Namen im selben Frontend-Dokument geladen, schlägt die zweite Registrierung fehl. Das Vorbild `ha-yaml-checker` löst das, indem es dafür sorgt, dass nur *eine* Kopie der Karte geladen wird (siehe unten).

## 6. Vorbilder

- **`MacSiem/ha-yaml-checker`** – im Default-Katalog als Plugin (#7740), Umzug per hacs/default#11662 (offen, in Review, Stand 2026-12-20). Repo-Struktur: nur noch `custom_components/ha_yaml_checker/` mit `brand/icon.png`, `icon@2x.png`, `logo.png` und der Karte unter `custom_components/ha_yaml_checker/www/ha-yaml-checker.js`; `hacs.json` behält `"filename": "ha-yaml-checker.js"`. Die Integration liefert die Karte selbst aus (`hass.http.async_register_static_paths`, `panel_custom`) und verwaltet die Koexistenz mit einem vorhandenen HACS-Plugin-Download: Docstring von `frontend.py`: "The card can come from two places: the integration's own copy and a Dashboard (HACS plugin) download in `www/community/ha-yaml-checker`. The newer copy serves the card; with the same version the integration's copy does. Only resources at three exact paths are ever changed: … `/hacsfiles/ha-yaml-checker/ha-yaml-checker.js` and `/local/community/ha-yaml-checker/ha-yaml-checker.js`. … The sidebar panel imports the same module the dashboards load." Quellen: https://github.com/hacs/default/pull/11662, https://github.com/MacSiem/ha-yaml-checker/blob/HEAD/custom_components/ha_yaml_checker/frontend.py
- Weitere "Move … from plugin to integration"-PRs desselben Autors: hacs/default#15841, #15848, #15849, #15850 (alle offen). hacs/default#12571 ("Move atlascube-radio-card from plugin to integration") wurde geschlossen, ohne gemergt zu werden; sie änderte nur die Datei `integration`, nicht `plugin`.

## Offene Punkte (nicht geklärt)

- Wie das HA-Frontend Lovelace-Ressourcen und `panel_custom`-Module genau im selben Dokument lädt (ob eine Kollision tatsächlich auftritt, wenn der Nutzer nur das Panel öffnet), wurde nicht im Frontend-Code verifiziert.
- `hub_dashboard` als Domain: keine Prüfung, ob der Name in Core oder im Brands-Repo bereits belegt ist (hacs/default hat dafür `scripts/check/core_domain_conflict.py`).
