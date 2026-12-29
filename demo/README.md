# Demo-Haus

Ein erfundenes Haus für die Dev-Instanz, damit Raumansichten, Schnellnavigation
und Navigationsmenü echte Daten zeigen: drei Etagen, neun Räume, Szenen, Lichter,
Schalter, Rollos, Thermostate, Schlösser, Medienplayer, Sensoren und ein Wetter. Fast alle Entitäten sind Template-Entitäten,
die optimistisch schalten, die Thermostate `generic_thermostat`; Hardware braucht es nicht.

| Etage        | Räume                                     |
| ------------ | ----------------------------------------- |
| Obergeschoss | Bad, Kinderzimmer, Schlafzimmer           |
| Erdgeschoss  | Büro, Flur (ohne Icon), Küche, Wohnzimmer |
| Keller       | Waschküche                                |
| ohne Etage   | Garten                                    |

Was es zeigt:

- Etagen in HA-Reihenfolge (oben nach unten), nicht nach Ebene oder Name
- Ersatz-Icon `mdi:home-outline` (Flur) und „Weitere Räume“ (Garten)
- Licht-Zähler im Menü; im Schlafzimmer zählt die Lichtgruppe nicht mit, weil
  ihre Mitglieder eigene Karten haben
- Temperatur und Luftfeuchte im Kopf des Wohnzimmers
- Zwei Szenen im Wohnzimmer (Section „Szenen“ vorn)
- Ein Garagentor im Garten, das keine Karte bekommt
- Schlösser: die Haustür im Flur (verriegelt, mit Türöffner) und das Gartentor
  (entriegelt, ohne Türöffner)
- Klima: die Fußbodenheizung im Wohnzimmer heizt, der Heizkörper im
  Schlafzimmer wartet; beide stellt man in der Section „Klima“ mit dem
  Kreis-Slider ein
- Medien: der Fernseher im Wohnzimmer (pausiert, mit Quellen, Zurück und Weiter)
  und das Radio in der Küche (spielt, mit Cover). Schaltet man die
  Radio-Steckdose aus, wird das Radio nicht verfügbar und seine Karte
  verschwindet, bis die Steckdose wieder an ist
- Status-Chips im Footer: Licht, Offen (Haustür offen, Badfenster zu), Klima
  („1 heizt“: die Fußbodenheizung; heizt nichts, die Spanne der Raumtemperaturen), Rollos, Schloss (Gartentor entriegelt),
  Medien (das Radio), Wetter
- Wetter: Der Wetterdienst hat Wind und eine Vorhersage für 24 Stunden und 7
  Tage, die Wetterstation keinen Wind und nur eine Vorhersage für Tag und
  Nacht. Beide hängen an Schaltern im Garten:
  - Wetterdienst aus: Der Chip weicht auf die Wetterstation aus, deren Card
    keine Stunden und keinen Wind zeigt und die Tage aus der Tag-und-Nacht-Vorhersage nimmt
  - beide aus: Der Chip bleibt stehen und meldet „Nicht verfügbar“, die Card
    ist ausgegraut. Hat die Instanz weitere Wetter-Entitäten, etwa aus der
    Integration `demo`, zeigt er stattdessen die erste davon
- Status-Chips, die nicht in den Footer passen, scrollen seitwärts
- Energie (Paket `hub_demo_energy`): PV-Anlage, Batterie und Netz, deren
  Leistungen der Uhrzeit folgen; die Netzleistung in kW. `demo:setup` trägt
  sie in die HA-Energieeinstellungen ein, damit es die Energie-Themenseite
  gibt. Ihre Tageswerte in kWh erscheinen erst, nachdem HA die Statistik der
  Zähler kompiliert hat, also einige Minuten nach dem Start. Achtung:
  `demo:setup` ersetzt dabei die Quellen in den Energieeinstellungen

## Einrichten

1. In `.hass_dev/configuration.yaml` Pakete einbinden:

   ```yaml
   homeassistant:
     packages: !include_dir_named packages
   ```

2. Home Assistant mit `npm run start:hass` starten (oder neu starten). Das
   Skript bindet `demo/packages` als `/config/packages` ein.

3. Im HA-Profil unter **Sicherheit** einen langlebigen Zugriffstoken anlegen und
   das Haus einrichten:

   ```sh
   HASS_TOKEN=<token> npm run demo:setup
   ```

   `HASS_URL` ist standardmäßig `http://localhost:8123`.

Das Skript legt fehlende Etagen und Räume an, ordnet die Entitäten zu und setzt
die Anfangszustände. Es lässt sich jederzeit erneut ausführen, um das Haus
zurückzusetzen; schon vorhandene Räume mit gleichem Namen werden übernommen.
Achtung: Es schaltet dabei **alle** Lichter und Schalter der Instanz aus.
