# Spezifikation: Hub Dashboard v0.1

Hub Dashboard wird eine Home-Assistant-Integration mit eigenem Sidebar-Panel. Das Panel erzeugt seine Raumansichten automatisch aus den HA-Bereichen, wird komplett über die Oberfläche konfiguriert und behält Layout, Design und Icons der bisherigen Lovelace-Lösung.

Diese Spezifikation fasst die Entscheidungen der Wayfinder-Map [Hub Dashboard v0.1 als Integration mit eigenem Panel](https://github.com/philipp-bender/hub-dashboard/issues/1) zusammen. Bei Widersprüchen gilt der Ergebnis-Kommentar des jeweiligen Tickets (mit Nachträgen). Die Begriffe stehen in [`GLOSSARY.md`](../GLOSSARY.md). Grundsatzentscheidungen sind:

- [ADR 0001](adr/0001-integration-with-own-panel.md): Integration mit eigenem Panel
- [ADR 0002](adr/0002-english-technical-names.md): englische technische Namen
- [ADR 0003](adr/0003-panel-frontend-dependencies.md): Frontend-Abhängigkeiten

Technische Namen (Elemente, Typen, Schlüssel, Befehle, Dateien) sind immer englisch, Texte in der Oberfläche werden übersetzt.

## 1. Umfang

- **Ein responsives Panel** für alle Geräte (Wandtablet, Computer, Handy).
- **Zielgruppe:** zuerst die eigene Installation. Das Projekt bleibt HACS-tauglich: keine fest eingebauten Entitäten, Deutsch und Englisch.
- **Konfiguration nur über die Oberfläche.** Es gibt kein YAML und keinen Import der bestehenden YAML-Konfiguration.
- **Bearbeiten dürfen nur HA-Admins.** Sehen und bedienen dürfen alle Nutzer.

Was ausdrücklich nicht dazugehört, steht in [Abschnitt 16](#16-nicht-im-umfang).

## 2. Architektur

### Aufteilung

| Teil | Aufgabe |
|---|---|
| **Frontend** (TypeScript, Lit, Rollup) | Leitet Raumansichten, Navigation und Status-Chips aus den HA-Registern ab (`hass.areas`, `hass.floors`, `hass.devices`, `hass.entities`) und wendet die gespeicherten Anpassungen an. Liest Entitätszustände über `@home-assistant/frontend-sdk`. Aktionen laufen über `hass`. |
| **Backend** (Python) | Registriert das Panel, liefert das Frontend aus, speichert die Konfiguration und die Timer, stellt die Websocket-Befehle bereit, räumt beim Speichern auf und führt Ausschalt-Timer aus. |

### Namen

| Was | Name |
|---|---|
| Domain | `hub_dashboard` (bei der Umsetzung auf Konflikte mit Core und Brands prüfen) |
| Panel-URL | `/hub-dashboard`, Sidebar-Titel „Hub Dashboard“ |
| Element-Präfix | `hd-` (z. B. `hd-panel`, `hd-light-card`, `hd-circular-slider`) |
| Konfigurationseinträge | genau einer |

### Registrierung

- **Statischer Pfad** für das Frontend: einmal pro HA-Start über `hass.http.async_register_static_paths`. Ein Merker in `hass.data` verhindert eine doppelte Registrierung nach einem Neuladen.
- **Panel:** `panel_custom.async_register_panel` beim Laden des Eintrags mit `module_url` auf die versionierte Datei, `require_admin=False` und `config_panel_domain="hub_dashboard"`. Beim Entladen `frontend.async_remove_panel`.
- **Kein iframe.** `handle_safe_area` wird nicht übergeben.
- **Cache-Busting:** Die Version steht im Dateinamen, also `hub-dashboard-<version>.js`.

### Frontend-Abhängigkeiten (ADR 0003)

- **`ha-icon`** ist das einzige HA-interne Element. Das Panel wartet per `customElements.whenDefined("ha-icon")` darauf.
- **`ha-state-icon`** wird ersetzt durch eine eigene Icon-Logik: Icon aus dem Entitätsregister, sonst eine Tabelle nach Domain, Zustand und Device-Class.
- **`ha-control-circular-slider`** wird ersetzt durch einen eigenen `hd-circular-slider` (Lit und SVG) im heutigen Look.
- **`loadCardHelpers`** und HA-Cards entfallen ersatzlos.
- **`@home-assistant/frontend-sdk`** liest Entitätszustände (`consumeEntityState`, `consumeEntityStates`).
- **`@home-assistant/components`** liefert `hac-input`, `hac-textarea`, `hac-popover`, `hac-spinner` und `hac-info-button` für Bearbeitungsmodus und Dialoge. Die Cards selbst behalten das Hub-Design.
- Beide Pakete werden **auf exakte Versionen festgeschrieben** (kein `^`), und die `hac-*`-Elemente kommen über `/scoped` **in eine eigene Registry**.
- **Mindest-HA-Version: 2026.7.**

## 3. Raumansicht

Jeder HA-Bereich (**Raum**) bekommt automatisch eine **Raumansicht**, also eine ganze Seite im Hub-Layout: Sidebar mit Schnellnavigation, Kopf, horizontal scrollende Sections, Footer mit Status-Chips.

### Automatische Erzeugung

Eine Section pro Gerätetyp, mit Überschrift, in dieser Reihenfolge. Leere Sections entfallen.

| Section | Domains | Card |
|---|---|---|
| Szenen | `scene` | `hd-scene-card` |
| Licht & Schalter | `light`, `switch`, `input_boolean`, `fan` (An/Aus) | `hd-light-card` bzw. `hd-switch-card`, beide mit Ausschalt-Timer |
| Rollos | `cover`, nur Rollos und Jalousien (nicht Garage, Tor, Tür, Fenster, Klappe) | `hd-cover-card` |
| Klima | `climate` | `hd-climate-card` |
| Medien | `media_player` | `hd-media-card` |
| Kameras | `camera` | `hd-camera-card` |
| Schloss | `lock` | `hd-lock-card` |

### Regeln

- **Zuordnung zum Raum:** `entity.area_id`, sonst `device.area_id`.
- **Sortierung:** innerhalb einer Section alphabetisch nach Anzeigename, bis der Nutzer umsortiert.
- **Nie automatisch angezeigt:** in HA ausgeblendete Entitäten und Entitäten mit `entity_category` (Konfiguration oder Diagnose).
- **Gruppen-Helfer:** Es erscheinen die Mitglieder statt der Gruppe. Liegt kein Mitglied im Raum, erscheint die Gruppe.
- **Nicht verfügbare Entitäten** bleiben ausgegraut sichtbar. Ausnahme: Nicht verfügbare Medienplayer werden ausgeblendet, bis sie zurück sind.
- **Sensoren** bekommen keine automatische Card. Der **Kopf** der Raumansicht zeigt Temperatur und Luftfeuchte, ausschließlich aus den HA-Bereichseinstellungen (Temperatur- und Feuchte-Entität des Bereichs), ohne Heuristik.
- **Entitäten ohne Raum** erscheinen nicht automatisch. Eine Raumansicht „Sonstiges“ gibt es nicht.
- **Andere Domains** bekommen keine automatische Card, und es gibt eine Card pro Entität (keine Gerätekacheln).
- **Schalter, die als Licht gelten sollen**, wandelt man in HA mit `switch_as_x` in Lichter um. Hub Dashboard braucht dafür keine eigene Funktion.

## 4. Anpassungsmodell

Gespeichert werden nur **Abweichungen** von der automatischen Erzeugung.

### Verankerung und Vorrang

- Anpassungen hängen an **IDs**: Raumansicht an der `area_id`, Card an der `entity_id`. Wird ein Raum umbenannt, ändert sich nichts. Bekommt eine Entität eine neue `entity_id`, verliert sie ihre Anpassungen.
- **Die ausdrückliche Anpassung des Nutzers gewinnt immer.** Eine Entität, die nie automatisch erscheint (in HA ausgeblendet oder mit `entity_category`), wird angezeigt, wenn der Nutzer sie von Hand hinzufügt.

### Anpassbar in Raumansichten

- **Cards:**
  - umsortieren, nur innerhalb ihrer Section
  - ausblenden
  - Größe ändern, in Rasterzellen breit × hoch. Welche Größen es gibt, legt jede Card selbst fest, je nachdem, was bei ihr sinnvoll ist; alle bieten den Standard `2x2`:
    - Licht, Schalter, Szene, Rollo, Schloss, Medien: `1x1` (nur Icon), `2x1`, `2x2`
    - Wetter: `1x1`, `2x1`, `2x2` wie jede Card; `2x2` ergänzt Wind und Luftfeuchte, `4x2` dazu die nächsten 12 Stunden, `2x4` die nächsten 5 Tage, `4x4` beides
  - Name und Icon überschreiben
- **Geltungsbereich:** Größe, Name und Icon gelten **pro Platzierung** (Seite + Entität), nicht hausweit.
- **Sections:**
  - umsortieren und ganz ausblenden
  - **Nicht:** umbenennen, eigene Sections anlegen, Cards in fremde Sections schieben
- **Hinzufügen** von Entitäten aus anderen Räumen oder ohne Raum, sofern ihre Domain eine Card hat. Sie landen in der Section ihres Typs. Ausnahme: **Wert-** und **Auswahl-Cards** haben keine eigene Typ-Section, deshalb wählt der Nutzer die Section beim Hinzufügen.
- **„Standard-Reihenfolge wiederherstellen“** pro Raumansicht setzt nur die Reihenfolge zurück. Ausblendungen und Hinzufügungen bleiben.

### Verhalten bei Änderungen in HA

| Änderung | Verhalten |
|---|---|
| Neues Gerät im Raum | erscheint am Ende seiner Section; ist die Section nicht von Hand sortiert, alphabetisch eingeordnet |
| Entität zieht in einen anderen Raum | die automatische Card folgt HA; von Hand hinzugefügte Cards bleiben, wo sie sind |
| Entität oder Raum gelöscht | Einträge dazu werden **beim nächsten Speichern** vom Backend entfernt |
| Entität zieht um und später zurück | ihre Einträge bleiben erhalten und greifen wieder |
| Etage geändert | betrifft nur die Navigation, nicht den Inhalt einer Raumansicht |

## 5. Themenseiten und Startseite

Eine **Themenseite** behandelt ein Thema über mehrere Räume hinweg.

### Eingebaute Themenseite: Energie

- Inhalt ist die **Energie-Card** mit Daten aus den HA-Energieeinstellungen (siehe [Abschnitt 8](#8-cards)).
- Sie existiert nur, wenn die Energieeinstellungen eingerichtet sind.
- Sie lässt sich ausblenden.
- Einen Verbrauch pro Gerät gibt es in v0.1 nicht.

### Freie Themenseiten

- **Anlegen und verwalten:** Der Nutzer legt sie im Dialog „Einstellungen“ an, benennt sie, gibt ihr ein Icon und löscht sie. Heutige Beispiele: Automation, Lüftung, Heizung, Beschattung.
- **Sections:** eigene, benannte Sections, die der Nutzer anlegt, umbenennt, umsortiert und löscht. Beim Hinzufügen einer Entität wählt er die Section.
- **Hinzufügbar** sind alle Domains mit Card, auch die Wetter-, Medien-, Auswahl- und Wert-Card. Beliebige HA-Cards (`tile`, `thermostat` …) gibt es nicht.
- **Anpassungen:** Größe, Reihenfolge, Name und Icon pro Platzierung, wie in Raumansichten.

### Startseite

- Eine freie Themenseite lässt sich als **Startseite** markieren. Sie öffnet sich zuerst und steht immer oben in der Schnellnavigation.
- Ist keine markiert, oder wurde die markierte gelöscht, ist die erste Raumansicht in der Reihenfolge des Navigationsmenüs die Startseite.

## 6. Navigation

Navigationsmenü und Schnellnavigation werden **getrennt** eingerichtet, im Dialog „Einstellungen“ ([Abschnitt 9](#dialog-einstellungen)). Ein Raum kann z. B. im Menü bleiben, aber aus der Schnellnavigation verschwinden.

### Schnellnavigation (Sidebar)

- Zuoberst steht der Menü-Button, er öffnet das Navigationsmenü.
- Darunter die Startseite, durch einen Trenner abgesetzt. Sie steht immer oben und lässt sich weder ausblenden noch verschieben.
- Danach **Raumansichten und Themenseiten in einer Liste**, ohne Etagen-Trenner. Ohne eigene Reihenfolge folgt sie dem Navigationsmenü: erst die Räume, dann die Themenseiten. Einträge, die die gespeicherte Reihenfolge noch nicht kennt (ein neuer Raum, eine neue Themenseite), kommen danach, in der Reihenfolge des Menüs.
- In den Einstellungen lassen sich Einträge **ausblenden** und die **Reihenfolge** frei ändern, unabhängig vom Navigationsmenü.
- Die Schnellnavigation ist scrollbar.
- **Icons der Räume** kommen aus dem Icon-Feld des HA-Bereichs, ersatzweise `mdi:home-outline`. Im Dashboard lassen sie sich nicht überschreiben.

### Navigationsmenü (Modal hinter dem Menü-Button)

- Der Titel ist „Menü“.
- Es listet **alle Raumansichten als Buttons** mit der Anzahl eingeschalteter Lichter. **Etagen-Überschriften** gibt es erst ab zwei Etagen. Die Etagen stehen in HAs Reihenfolge, Räume ohne Etage zuletzt, bis der Nutzer sie umsortiert.
- Darunter stehen die **Themenseiten**.
- Navigation führt immer zur **ganzen** Seite. Ein Raum-Popup gibt es nicht.
- Das Menü hat keinen Bearbeitungsmodus. In den Einstellungen werden Raumansichten im Menü ausgeblendet und innerhalb einer Etage umsortiert, Etagen umsortiert, Themenseiten umsortiert, angelegt und verwaltet und die Energie-Seite ausgeblendet.

## 7. Status-Chips

Die Status-Chips stehen im Footer und gelten **nur hausweit**. Pro Raum oder Etage gibt es keine.

| Chip | Zeigt | Immer sichtbar |
|---|---|---|
| Licht | Anzahl eingeschalteter Lichter | nein |
| Offen | offene Fenster und Türen (`binary_sensor` mit Device-Class `door`, `window`, `opening` oder `garage_door`) | nein |
| Klima | „n heizen“, sonst die Spanne der Raumtemperaturen | ja |
| Rollos | offene von allen | nein |
| Schloss | Anzahl entriegelter Schlösser | nein |
| Medien | was gerade läuft | nein |
| Wetter | aktuelle Temperatur und Zustand | ja |

- **Sichtbarkeit:** Ein Chip existiert nur, wenn es passende Entitäten gibt. Hat er nichts zu melden, wird er ausgeblendet, außer Wetter und Klima.
- **Antippen** öffnet ein Modal mit den betroffenen Entitäten als Cards. Beim Wetter-Chip zeigt es die **Wetter-Card** mit Vorhersage.
- **Zählung:** Chips zählen alles in HA außer in HA ausgeblendeten Entitäten und Entitäten mit `entity_category`. Ausblendungen im Dashboard betreffen nur die Darstellung, nicht die Zählung.
- **In den Einstellungen:** Chips ausblenden und umsortieren. Die Standard-Reihenfolge ist die der Tabelle. Im Bearbeitungsmodus haben die Chips keine Griffe.

## 8. Cards

### Gemeinsames Muster

- Alle Cards bauen auf der bestehenden Action-Card auf: Icon, Name, Statuszeile, aktiv in Gelb.
- **Antippen** löst die Hauptaktion aus.
- **Ziehen** (Overlay) geht, wo es sinnvoll ist.
- Ein **Chevron** öffnet ein Modal mit Details.

Die bestehenden Cards (Licht, Schalter, Rollo, Klima) behalten ihr Verhalten und werden auf `hd-`, das Frontend-SDK und die Übersetzungsdateien umgestellt. Die Klima-Card nutzt `hd-circular-slider`.

### Neue Cards

| Card | Domains | Antippen | Ziehen | Modal / Anzeige |
|---|---|---|---|---|
| Szene | `scene` | aktiviert sofort, ohne Nachfrage; Card ca. 2 s gelb, Statuszeile „Aktiviert“ | – | kein Modal |
| Schloss | `lock` | verriegelt sofort | – | Entriegeln mit Nachfrage; Öffnen (Türöffner), falls unterstützt, als eigener Button mit Nachfrage. Statuszeile: Verriegelt / Entriegelt / Klemmt / Wird verriegelt |
| Kamera | `camera` | öffnet das Modal | – | Card: Standbild über `/api/camera_proxy/…`, alle 10 s neu. Modal: MJPEG-Strom über `/api/camera_proxy_stream/…` in einem `<img>` |
| Medien | `media_player` | Play/Pause | Lautstärke | Card: Titel und Interpret, Cover als Hintergrund. Modal: Zurück, Weiter, Lautstärke, Quelle (falls vorhanden) |
| Wetter | `weather` | – | – | nur im Modal des Wetter-Chips und auf freien Themenseiten: aktueller Zustand (Temperatur, Wind, Luftfeuchte), nächste 12 Stunden, nächste 5 Tage über `weather/subscribe_forecast`; auf Themenseiten im Grundaufbau jeder Card (Icon des Zustands, Name, „5 °C · Teilweise bewölkt“), angereichert um das, was in ihre Größe passt (siehe [Abschnitt 4](#4-anpassungsmodell)); der Chevron öffnet alles im Modal |
| Energie | Energieeinstellungen | – | – | live: Netz, PV, Batterie und Haus in W mit einfacher Fluss-Grafik; heute in kWh: Bezug, Einspeisung, PV-Ertrag, Verbrauch aus Energieeinstellungen und Statistik. Keine Diagramme |
| Auswahl | `select`, `input_select` | öffnet das Modal | – | Statuszeile zeigt die aktuelle Option, das Modal alle Optionen als Liste; Tippen wählt. Nur von Hand hinzufügbar |
| Wert | `sensor`, `binary_sensor` | nichts | – | `sensor`: Wert und Einheit (bei 2×2 groß). `binary_sensor`: aktiver Zustand farbig hervorgehoben, Zustandstext von HA. Kein Verlauf. Nur von Hand hinzufügbar |

### Ausschalt-Timer

- **Wo:** auf Licht- und Schalter-Cards.
- **Bedienung:** Im Modal stehen die Stufen **15 min, 30 min, 1 h und 2 h** zur Wahl. Läuft ein Timer, zeigt die Statuszeile „An · aus in 23 min“, und im Modal lässt er sich abbrechen.
- **Ende:** Wird die Entität vorher von Hand ausgeschaltet, endet der Timer.
- **Ausführung:** Der Timer läuft **im Backend**, auch wenn kein Panel offen ist. Die Endzeiten liegen in einem **eigenen Speicher**, getrennt von der Konfiguration, damit Timer keine neue Revision der Konfiguration erzeugen. Nach einem HA-Neustart werden sie neu eingeplant.

## 9. Bearbeitungsmodus

Entschieden wurde Variante A, der Wackel-Modus direkt auf der Seite. Den Prototyp mit allen drei Varianten gibt es auf dem Wegwerf-Branch `prototype/edit-mode` (`prototypes/edit-mode/index.html`). Der Prototyp nähert das Design nur an. **Die Umsetzung nutzt das bestehende Layout und die bestehenden Icons**: `hub-view`-Layout, `container-group`-Raster, die vorhandenen Card-Styles, runde Buttons und MDI-Icons. Auch die Bearbeitungs-Elemente werden in diesem Stil gestaltet.

- **Betreten und Verlassen:**
  - ✏️-Button unten in der Sidebar, nur für Admins sichtbar.
  - Im Bearbeitungsmodus wackeln die Cards.
  - Oben erscheint eine Leiste mit „n ausgeblendet“, „Standard-Reihenfolge“ (nur auf Seiten mit eigener Reihenfolge) und „Fertig“.
- Der Bearbeitungsmodus betrifft **nur die Seite selbst**: Raumansichten und Themenseiten, ihre Cards und Sections. Was das ganze Dashboard betrifft, steht im Dialog „Einstellungen“.
- **Verschieben:** Card direkt ziehen, mit Maus und Touch über Pointer Events, nur innerhalb ihrer Section. Sections verschiebt man mit ◀ ▶ in der Überschrift.
- **An jeder Card:**
  - ✕ blendet sie aus.
  - ⤡ ziehen ändert die Größe: Die Card wächst und schrumpft mit dem Zeiger und rastet auf der nächstgelegenen Größe ein, die sie anbietet. ⤡ antippen schaltet zur nächsten Größe (z. B. 2×2 → 1×1 → 2×1 → 2×2).
  - ⚙ öffnet den Einstellungsdialog: Name und Icon nur für diese Seite, Größe, Zurücksetzen.
- **Sections:** ausblenden und einblenden über die Überschrift.
- **Zurückholen:** Die Liste hinter „n ausgeblendet“ enthält ausgeblendete Cards und Sections.
- **Hinzufügen:** über eine ＋-Kachel am Ende jeder Section. Der Dialog zeigt Entitäten nach Raum gruppiert, mit Suche. Wert- und Auswahl-Cards fragen nach der Section.

### Dialog „Einstellungen“

Der Dialog öffnet sich über ein dezentes ⚙ (`mdi:cog-outline`, gedämpfte Farbe, kein Rahmen) oben rechts im Kopf jeder Seite, nur für Admins. Jede Änderung wird sofort gespeichert.

Der Dialog ist in **Tabs** gegliedert: links eine Liste der Bereiche, gruppiert in „Dieses Dashboard“ und „System“, je mit farbigem Icon und einem Kurzwert (z. B. „7 von 7“, die Version); rechts der gewählte Bereich. Auf schmalen Bildschirmen füllt die Liste den Dialog, ein Tab öffnet seinen Bereich an ihrer Stelle, mit ← zurück. Die Bereiche:

- **Status-Chips:** alle Chips in ihrer Reihenfolge, je mit Ein-/Ausblenden und ▲ ▼; „Standard-Reihenfolge“.
- **Navigationsmenü:** die Räume nach Etage, je mit Ein-/Ausblenden und ▲ ▼ innerhalb der Etage. Ab zwei Etagen hat jede Überschrift ▲ ▼, um die Etagen zu sortieren.
- **Schnellnavigation:** die Startseite (fest oben), darunter Räume und Themenseiten, je mit Ein-/Ausblenden und ▲ ▼; „Standard-Reihenfolge“.
- **Themenseiten:** in der Reihenfolge des Menüs mit ▲ ▼; an jeder freien ⚙ für Name, Icon, „Als Startseite“ und Löschen, an der Energie-Seite Ein-/Ausblenden; „Themenseite anlegen“ fragt nach Name und Icon und öffnet danach die neue Seite.
- **System:** Export, Import, Zurücksetzen und die installierte Version.

Zur Konfiguration:

- **Export:** Das gespeicherte Dokument wird als Datei heruntergeladen (`hub-dashboard-JJJJ-MM-TT.json`), mit Format-Kennung und Schema-Version: `{"format": "hub_dashboard", "version": 2, "config": {…}}`.
- **Import:**
  - Eine Datei wird hochgeladen und **ersetzt die ganze Konfiguration**.
  - Vorher werden Format und Schema-Version geprüft: Eine ältere Version wird migriert, eine unbekannte oder neuere abgelehnt.
  - Es gibt eine Nachfrage mit Zusammenfassung, z. B. „3 Themenseiten, Anpassungen in 11 Räumen“.
  - Ein Zusammenführen mit der vorhandenen Konfiguration gibt es nicht.
- **Zurücksetzen:** mit Nachfrage.

## 10. Datenmodell

### Konfiguration

Die Konfiguration liegt in `helpers.storage.Store`, Version 2, mit einer Migrationsfunktion für ältere Versionen. Die Schlüssel sind englisch, und gespeichert werden nur Abweichungen.

```json
{
  "revision": 12,
  "start_page": "topic:abc",
  "room_views": {
    "<area_id>": {
      "section_order": ["lights", "covers"],
      "hidden_sections": ["scenes"],
      "order":   { "lights": ["light.a", "switch.b"] },
      "hidden":  ["light.c"],
      "added":   { "sensor.dew_point": "climate" },
      "placements": { "light.a": { "size": "2x1", "name": "Spots", "icon": "mdi:spotlight" } }
    }
  },
  "topic_pages": [
    { "id": "abc", "title": "Automation", "icon": "mdi:auto-mode",
      "sections": [ { "id": "s1", "title": "Beschattung",
        "items": [ { "entity": "switch.x", "size": "2x2", "name": null, "icon": null } ] } ] }
  ],
  "energy_page": { "hidden": false },
  "navigation": {
    "menu_hidden_rooms": ["<area_id>"],
    "floor_order": ["<floor_id>", "_none"],
    "room_order": { "<floor_id>": ["<area_id>"] },
    "page_order": ["energy", "abc"],
    "quick_order": ["page:abc", "room:<area_id>", "page:energy"],
    "quick_hidden": ["room:<area_id>"]
  },
  "chips": { "order": [], "hidden": [] }
}
```

- `menu_hidden_rooms`, `floor_order`, `room_order` und `page_order` gelten für das Navigationsmenü, `quick_order` und `quick_hidden` für die Schnellnavigation. Einträge der Schnellnavigation heißen `room:<area_id>` und `page:<id>` (die Energie-Seite `page:energy`), damit ein Bereich nicht mit einer gleichnamigen Themenseite verwechselt wird. `_none` steht in `floor_order` und `room_order` für die Räume ohne Etage.
- **Migration von Version 1:** `navigation.hidden_rooms` galt für Menü und Schnellnavigation zugleich. Daraus werden `menu_hidden_rooms` und `quick_hidden`, bisher ausgeblendete Räume bleiben also an beiden Stellen ausgeblendet.

### Timer

Die Timer haben einen eigenen `Store`. Er hält pro Entität die Endzeit.

## 11. Websocket-API

| Befehl | Wer | Was |
|---|---|---|
| `hub_dashboard/config/subscribe` | alle | sendet sofort die Konfiguration, danach jede Änderung (eigene Subscription, kein Bus-Event) |
| `hub_dashboard/config/save` | Admins | speichert das ganze Dokument; enthält die Revision, auf der die Änderung beruht. Ist sie veraltet, gibt es einen Fehler, und das Frontend lädt neu. Beim Speichern entfernt das Backend Einträge zu Entitäten und Räumen, die es in HA nicht mehr gibt |
| `hub_dashboard/config/reset` | Admins | setzt auf den Ausgangszustand zurück |
| `hub_dashboard/config/export` | Admins | gibt das Dokument mit Format-Kennung und Schema-Version zurück, ohne Revision |
| `hub_dashboard/config/import` | Admins | prüft eine exportierte Datei (Format, Schema-Version, Schema), migriert eine ältere und ersetzt die ganze Konfiguration. Mit `dry_run` wird nichts gespeichert; die Antwort enthält die Konfiguration, die der Import speichern würde, für die Nachfrage. Fehler: `invalid_format`, `unsupported_version` |
| `hub_dashboard/timer/set` | alle | Ausschalt-Timer setzen (Entität und Dauer) |
| `hub_dashboard/timer/cancel` | alle | Ausschalt-Timer abbrechen |
| `hub_dashboard/timer/subscribe` | alle | laufende Timer und Änderungen |

Schreibbefehle für die Konfiguration sind mit `@websocket_api.require_admin` geschützt. `require_admin` am Panel schützt weder Befehle noch statische Dateien.

## 12. Repo, Build und Releases

```
custom_components/hub_dashboard/
  __init__.py  manifest.json  config_flow.py  const.py
  panel.py  websocket.py  store.py
  translations/{de,en}.json
  brand/icon.png
  frontend/hub-dashboard-<version>.js   ← Build-Ergebnis (committet)
src/panel/…                              ← Panel-Quellcode (TS/Lit), inkl. translations/{de,en}.json
GLOSSARY.md  docs/adr/  docs/spec-v0.1.md
hacs.json  package.json  rollup.config.mjs
```

- **Was wegfällt:** Mit v0.1.0 werden der Lovelace-Quellcode, `dist/hub.js`, der alte Rollup-Einstiegspunkt und `"filename"` in `hacs.json` entfernt.
- **Komponenten:** Die bestehenden Komponenten werden nach `src/panel/` **verschoben** und auf `hd-` umgestellt.
- **`hacs.json`:** `"homeassistant": "2026.7"`.
- **Releases:** GitHub-Releases ab v0.1.0, **ohne Release-Assets**. Die Versionen in `package.json` und `manifest.json` werden gemeinsam erhöht.
- **HACS:** Das Repo bleibt ein Custom Repository der Kategorie Integration.

## 13. Übergang in der produktiven Instanz

Die alte Lovelace-Variante wird nicht weiterentwickelt. In der produktiven Instanz bleibt die vorhandene `hub.js` als eingefrorene Kopie liegen, bis der Nutzer sie selbst entfernt.

Stand der Prüfung am 2026-12-26: `hub.js` ist zweimal als Ressource eingebunden, als `/local/community/hub-dashboard/hub.js` aus dem HACS-Download-Ordner und als `http://192.168.1.171:4000/hub.js` vom Entwicklungsserver.

### Schritte

1. Die Ressource zum Entwicklungsserver aus der produktiven Instanz entfernen. Entwickelt wird in der Docker-Testinstanz (`npm run start:hass`).
2. `hub.js` nach `/config/www/hub.js` kopieren und die Dashboard-Ressource auf `/local/hub.js` umstellen.
3. Falls HACS das Repo noch als Plugin führt: erst jetzt dort entfernen. Sonst löscht HACS Datei und Ressource.
4. Das Repo in HACS als **Integration** hinzufügen, installieren, HA neu starten und die Integration einrichten.
5. Beide Varianten parallel nutzen, bis die Checkliste aus [Abschnitt 14](#14-abnahme-checkliste) erfüllt ist. Danach die alte `hub.js`, ihre Ressource und das alte Dashboard löschen.

### Keine Kollision

- Das Panel registriert nur `hd-*`-Elemente, die alte Variante nur `hub-*`.
- Das Panel nutzt keinen `localStorage` und keine Theme-Namen der alten Variante.
- Es liegt unter eigenen URLs (`/hub-dashboard`, `/hub_dashboard_static/…`).

## 14. Abnahme-Checkliste

Funktionsgleichheit ist erreicht, wenn das heutige Dashboard vollständig im Panel nachgebaut ist:

- [ ] Raumansichten für alle 10 heutigen Räume (Wohnzimmer, Büro, Küche & Esszimmer, DU/WC, Bad, Kind 1, Kind 2, Eltern, Keller, Außen) und alle weiteren HA-Bereiche, mit Licht & Schalter, Rollos und Klima samt Luftfeuchte und Taupunkt als Wert-Cards, wo gewünscht
- [ ] Startseite „Mein Dashboard“: Medien-Card, Wetter-Card, Temperaturen als Wert-Cards
- [ ] Themenseite Automation: Section „Beschattung“ mit Schalter und `input_boolean`s
- [ ] Themenseite Lüftung: Auswahl-Cards (Betriebsart, Luftstufe), Wert-Cards (aktuelle Luftstufe, Betriebsart, Außenklappe, Filtermeldungen)
- [ ] Themenseite Heizung: alle Thermostate und Luftfeuchten
- [ ] Themenseite Beschattung: Schalter „Beschattung sperren“ und „Beschattung freigeben“
- [ ] Schnellnavigation und Navigationsmenü mit allen Räumen und Themenseiten
- [ ] Status-Chips, mindestens Licht und Offen (Türen und Garage)
- [ ] Bearbeitungsmodus, Export und Import funktionieren auf Tablet und Handy

## 15. Übersetzungen, Tests und CI

- **Sprachen:** Deutsch und Englisch, mit Englisch als Rückfallsprache.
- **Texte des Panels:** in `src/panel/translations/{de,en}.json`, Sprache aus `hass.locale.language`. Alle heute fest eingebauten deutschen Texte wandern in die Übersetzungsdateien.
- **Zustände von Entitäten:** über `hass.formatEntityState`.
- **Einrichtungsdialog:** eigene Übersetzungen in `custom_components/hub_dashboard/translations/`.
- **Frontend-Tests mit Vitest** für die reine Logik. Diese wird als Funktionen ohne Oberfläche gebaut:
  - Raumansicht = Register + Anpassungen
  - Reihenfolge der Navigation
  - Zählen der Status-Chips
  - Zustands-Icons
  - Aufräumen und Import-Prüfung
- **Backend-Tests mit pytest** und `pytest-homeassistant-custom-component`:
  - Speicher laden und migrieren
  - Websocket-Befehle: Admin-Prüfung, abgelehnte veraltete Revision, Aufräumen, Zurücksetzen
  - Timer: setzen, abbrechen, Ende bei manuellem Ausschalten, Neueinplanung nach Neustart
- **CI:** GitHub Actions bei jedem Push und Pull Request: Build, Vitest, pytest, HACS-Action und hassfest.
- **Testdaten:** an das echte Haus angelehnt, aber ohne echte Entitäts-IDs, IP-Adressen oder Gerätenamen, weil das Repo öffentlich ist.

## 16. Nicht im Umfang

- mehrere Panels oder Geräteprofile, eigenes Sicherheitspanel
- PIN-Schutz und Einstellungen pro Nutzer
- Import der bestehenden YAML-Konfiguration
- Raum-Popup und Status-Chips pro Raum oder Etage
- Gerätekacheln (eine Kachel pro Gerät) sowie Leistungs- und Verbrauchswerte in Raumansichten
- echtes Live-Video bei Kameras, Verläufe und Diagramme bei Wert- und Energie-Cards
- eigene Raum-Icons im Dashboard und ein Import, der mit der vorhandenen Konfiguration zusammenführt
- weitere Sprachen sowie Komponenten- und End-to-End-Tests
- Aufnahme in den HACS-Standardkatalog

## Quellen

**Map:** [Wayfinder: Hub Dashboard v0.1 als Integration mit eigenem Panel](https://github.com/philipp-bender/hub-dashboard/issues/1)

**Entscheidungen** (Ergebnis-Kommentare der Tickets):
- [Gerätetyp → Card in der Raumansicht](https://github.com/philipp-bender/hub-dashboard/issues/5)
- [Neue Cards für v0.1](https://github.com/philipp-bender/hub-dashboard/issues/6)
- [Anpassungsmodell bei Änderungen in HA](https://github.com/philipp-bender/hub-dashboard/issues/7)
- [Navigation und Haus-Status-Chips automatisch bilden](https://github.com/philipp-bender/hub-dashboard/issues/8)
- [Themenseiten: Automationen, Belüftung, Energie](https://github.com/philipp-bender/hub-dashboard/issues/9)
- [Architektur: Speicher, Websocket-API, Frontend/Backend](https://github.com/philipp-bender/hub-dashboard/issues/10)
- [Bearbeitungsmodus im Hub-Layout](https://github.com/philipp-bender/hub-dashboard/issues/11)
- [HA-Frontend-Elemente im Panel und Mindest-HA-Version](https://github.com/philipp-bender/hub-dashboard/issues/12)
- [Übergang: Releases, HACS-Kategorie und Abschalten der Lovelace-Variante](https://github.com/philipp-bender/hub-dashboard/issues/13)
- [Verhalten der neuen Cards](https://github.com/philipp-bender/hub-dashboard/issues/14)
- [Einstellungsbereich: was außerhalb des Bearbeitungsmodus einstellbar ist](https://github.com/philipp-bender/hub-dashboard/issues/15)
- [Übersetzungen und Teststrategie](https://github.com/philipp-bender/hub-dashboard/issues/16)

**Recherchen** (Branches, nie gemergt):
- `research/ha-integration-panel`
- `research/hacs-plugin-to-integration`
- `research/hauspanel-deep-dive`

**Prototyp:** Branch `prototype/edit-mode`
