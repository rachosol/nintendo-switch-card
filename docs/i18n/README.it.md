<div align="center">

<img src="../../assets/logo.png" alt="Logo di Nintendo Switch Card" width="96">

# Nintendo Switch Card

**Una card Lovelace per Home Assistant dedicata a una Nintendo Switch o Switch 2: telemetria homebrew tramite MQTT, oppure firmware originale tramite il controllo parentale di Nintendo.**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#autore-e-licenza)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <strong>Italiano</strong> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a></p>

</div>

Un port di [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) di Hudson Brendon, adattato alla telemetria MQTT nativa pubblicata da [Switch HA Native](https://github.com/rachosol/switch-ha-native-port). Il tipo di card resta `custom:nintendo-switch-card` per compatibilità. Le funzioni di streaming, notifiche, accensione remota, audio, controller e tipo di caricatore della configurazione Switch Assistant originale non fanno parte di questo port.

---

## Screenshot

<table>
  <tr>
    <td align="center" width="30%">
      <img src="../../assets/card.png" alt="La card con lo stato di carica, la telemetria, il pulsante Caricatore, il gioco attuale e la riga della batteria" width="100%"><br/>
      <sub><strong>Telemetria homebrew</strong><br/>Stato di carica, telemetria e pulsante Caricatore nell'intestazione, la console con l'icona del gioco, il gioco attuale e la riga della batteria</sub>
    </td>
    <td align="center" width="30%">
      <img src="../../assets/card-stock.png" alt="Modalità firmware originale su una Switch 2: ultima sincronizzazione, utente attivo, il gioco sullo schermo, tempo di gioco e giochi giocati oggi" width="100%"><br/>
      <sub><strong>Firmware originale</strong><br/>Switch 2 (tema Zelda 40° anniversario): ultima sincronizzazione, utente attivo, il gioco sullo schermo, tempo di gioco e i giochi giocati oggi</sub>
    </td>
    <td align="center" width="40%">
      <img src="../../assets/themes.png" alt="Tutti i 37 temi di colore della console" width="100%"><br/>
      <sub><strong>Colori della console</strong><br/>Tutti i 37 temi: modello originale, modello OLED, Lite e Switch 2</sub>
    </td>
  </tr>
</table>

---

## Funzionalità principali

- **Intestazione pulita:** stato di carica e percentuale della batteria, più un pulsante **Caricatore** opzionale (`power_switch`) nell'angolo in alto a destra che commuta la presa smart che alimenta il dock o il caricatore.
- **Modalità firmware originale:** senza homebrew, la card mostra ciò che sa il controllo parentale di Nintendo: tempo di gioco usato, rimanente e limite, la potenza della presa, l'utente attivo con il suo avatar, il gioco in corso con la sua immagine sullo schermo e i giochi giocati oggi. Richiede l'integrazione ufficiale di Home Assistant più [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras). Vedi [Firmware originale](#firmware-originale).
- **Custodie:** disegna la tua custodia sulla console: bordo, impugnature, copri-stick e copri-tasti, e una copertura frontale chiusa mentre la console è spenta. Vedi [Custodie](#custodie).
- **Console in proporzioni reali:** la console è disegnata come SVG in scala reale (modello originale, modello OLED, Lite e Switch 2).
- **37 temi di colore:** `theme` sceglie un'edizione ufficiale; `colors` sostituisce i Joy-Con `left` e `right`, il `body` e i `buttons` della Lite con i tuoi colori esadecimali.
- **Editor visuale:** il modulo nativo di Home Assistant (`ha-form`) modifica tutte le opzioni tranne `stats`, `actions` e `notify_action`, che restano in modalità YAML.
- **Icona del gioco sullo schermo:** `game_icon_url` disegna l'icona del gioco in esecuzione sullo schermo della console, come il riquadro del menu HOME; i giochi senza icona mantengono lo schermo neutro.
- **Catalogo dei giochi in Home Assistant:** tieni premuto il gioco attuale per dare un nome a un homebrew, un port o un titolo sconosciuto, o per correggere un nome, senza estrarre la scheda SD. I nomi ufficiali provengono dall'elenco incluso in Switch HA Native e vengono cercati da [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml).
- **Override delle entità:** funziona con ID entità che hanno un suffisso come `_2` dopo una pulizia del discovery MQTT.
- **Riga della batteria:** carica, salute (limitata al 100 %), temperatura e tensione della batteria, mostrate come l'intestazione (icona + valore, nome al passaggio del mouse) sotto il titolo "Batteria". L'heartbeat della telemetria si trova nell'intestazione.
- **Tre lingue:** interfaccia in inglese, spagnolo e portoghese brasiliano.
- **Niente ingombri:** nessun pulsante di aggiornamento, menu o barra degli strumenti, a meno che tu non configuri `actions` o sia disponibile un'entità audio.

---

## Installazione e requisiti

**Requisiti**

- Home Assistant 2024.1 o successivo (testato su 2026.12.0).
- Una Nintendo Switch con [Switch HA Native](https://github.com/rachosol/switch-ha-native-port), che pubblica la telemetria della console in Home Assistant tramite il discovery MQTT. La card si limita a leggere queste entità.

### HACS

1. In HACS, apri il menu → **Custom repositories**, aggiungi `https://github.com/rachosol/nintendo-switch-card` con tipo **Dashboard**.
2. Scarica **Nintendo Switch Card** e ricarica il browser.
3. Aggiungi la card a una dashboard (**Aggiungi scheda → Nintendo Switch Card**, oppure lo YAML qui sotto).

### Manuale

1. Scarica `nintendo-switch-card.js` dall'[ultima release](https://github.com/rachosol/nintendo-switch-card/releases/latest).
2. Copialo in `/config/www/` in Home Assistant.
3. Aggiungi `/local/nintendo-switch-card.js` in **Impostazioni → Plance → Risorse** come modulo JavaScript.
4. Aggiungi la card a una dashboard.

---

## Configurazione

Tutto tranne `stats`, `actions` e `notify_action` si può impostare dall'editor visuale (**Modifica scheda**); lo YAML qui sotto è equivalente. È richiesto `entity` (il prefisso) oppure sia `entities.battery_level` sia `entities.is_charging`.

### Opzioni

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `type` | stringa | — | `custom:nintendo-switch-card` |
| `mode` | stringa | automatico | `telemetry` (homebrew) o `stock` (firmware originale). Automatico: `stock` quando `entities.screen_time_used` è impostato e non c'è `battery_level`. `auto`: segue `firmware_entity`. |
| `time_format` | stringa | profilo utente | Firmware originale: orologio a `"12"` o `"24"` ore per l'ora dell'ultima sincronizzazione. |
| `charging_threshold` | numero | `2` | Firmware originale: potenza della presa (W) da cui la console risulta in carica, se manca `is_charging`. |
| `firmware_entity` | ID entità | — | Con `mode: auto`: entità il cui stato è `stock` o `cfw`. Vedi [Rilevamento automatico del firmware](#rilevamento-automatico-del-firmware). |
| `stock_entities` | mappa | — | Con `mode: auto`: entità della vista originale, usate mentre il firmware è quello originale. |
| `case` | stringa o mappa | — | Custodia disegnata sulla console (vedi [Custodie](#custodie)). |
| `entity` | stringa | — | Prefisso delle entità, ad es. `nintendo_switch`. Ogni chiave di entità si risolve in `<domain>.<prefix>_<suffix>` (vedi sotto). |
| `entities` | mappa | — | ID entità espliciti per chiave di entità; hanno priorità sul prefisso. |
| `name` | stringa | `Nintendo Switch` | Nome della console mostrato sulla card. |
| `theme` | stringa | `oled_white` | Tema di colore della console (vedi [Colori della console](#colori-della-console)). |
| `colors` | mappa | — | Colori esadecimali sopra il tema: `left`, `right`, `body`, `buttons`. |
| `power_switch` | ID entità | — | Entità on/off mostrata come pulsante **Caricatore** (chiama `<domain>.toggle`). |
| `hold_action` | mappa | — | Pressione prolungata (o clic destro) sul pulsante del caricatore (`power_switch`; un tocco accende o spegne ancora la presa): `action: navigate` + `navigation_path` (es. `/lovelace/switch`), `url` + `url_path`, `more-info` + `entity` (predefinito `power_switch`) o `none`. Solo YAML. |
| `catalog_entity` | ID entità | — | Sensore il cui attributo `games` associa i title ID ai nomi. |
| `catalog_script` | ID entità | — | `script.*` che salva una voce del catalogo (campi `title_id`, `name`; un nome vuoto la elimina). |
| `language` | stringa | Lingua di Home Assistant, altrimenti `en` | `en`, `es` o `pt-BR`. |
| `compact` | booleano | `false` | Nasconde le statistiche e la barra degli strumenti. |
| `game_icon_url` | stringa | — | Percorso o URL con `{title_id}` (16 cifre esadecimali maiuscole), ad es. `/local/switch_icons/{title_id}.jpg`. L'icona del gioco in esecuzione viene disegnata sullo schermo; un file mancante (404) lascia lo schermo neutro. |
| `image` | stringa | `switch-default` | `switch-default` (il disegno), un percorso `/local/...` o un URL assoluto che sostituisce il disegno. |
| `stats` | lista | carica, salute, temperatura, tensione | Fino a 4 elementi: `entity`, `subtitle` (testo, oppure `stat.voltage`, `stat.temperature`, `stat.health`, `stat.telemetry`…, tradotti), e facoltativamente `icon`, `unit`, `multiply`, `precision`, `suffix`, `max` (limite superiore; la salute della batteria predefinita usa 100, perché una batteria nuova può indicare poco più del 100 %). Le statistiche non disponibili vengono nascoste. Solo YAML. |
| `stats_title` | stringa | `Battery` (statistiche predefinite) | Titolo della riga delle statistiche. Le statistiche personalizzate non hanno titolo se non impostato. Solo YAML. |
| `actions` | lista | nessuna | Pulsanti della barra degli strumenti: `service` (`domain.service`), e facoltativamente `service_data`, `target`, `icon` (predefinito `mdi:flash`), `name` o `name_key`. Solo YAML. |
| `notify_action` | mappa | — | `service`, e facoltativamente `target`, `service_data`. Accettato e conservato dall'editor; la card attuale non lo usa. Solo YAML. |

### Chiavi delle entità

Con `entity: nintendo_switch`, ogni chiave si risolve nell'ID indicato. Ognuna può essere sostituita sotto `entities`.

| Chiave | ID entità predefinito | Usata per |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | Batteria nell'intestazione (obbligatoria) |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | Carica nell'intestazione e riga di stato (obbligatoria) |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | Statistica predefinita |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | Statistica predefinita |
| `battery_health` | `sensor.nintendo_switch_battery_health` | Statistica predefinita |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | Statistica predefinita |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | Riga di stato |
| `current_game` | `sensor.nintendo_switch_current_game` | Nome del gioco |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | Title ID per il catalogo |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | Icona dell'altoparlante nella barra degli strumenti, se disponibile |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | Solo se impostata esplicitamente sotto `entities`: segna un gioco in esecuzione come non confermato finché vale `off` |
| `charger_type` | `sensor.nintendo_switch_charger_type` | Mantenuta per compatibilità; non mostrata |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | Mantenuta per compatibilità; non mostrata |
| `screen` | `sensor.nintendo_switch_screen` | Mantenuta per compatibilità; non mostrata |
| `volume` | `sensor.nintendo_switch_volume` | Mantenuta per compatibilità; non mostrata |
| `player_count` | `sensor.nintendo_switch_player_count` | Mantenuta per compatibilità; non mostrata |

Chiavi del firmware originale (impostale sotto `entities`; vedi [Firmware originale](#firmware-originale)): `screen_time_used` (obbligatoria), `screen_time_remaining`, `screen_time_limit`, `last_sync`, `plug_power`, `active_player`, `in_use`, `last_game`, `games_today`, più `game_running`, `current_game` e `current_game_id`.

### Esempi

Minimo, per un discovery MQTT pulito:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # or es, pt-BR
```

ID entità con suffisso `_2` (usa gli ID elencati in **Impostazioni → Dispositivi e servizi → Entità**):

```yaml
type: custom:nintendo-switch-card
name: Nintendo Switch
entities:
  battery_level: sensor.nintendo_switch_battery_level_2
  battery_voltage: sensor.nintendo_switch_battery_voltage_2
  battery_health: sensor.nintendo_switch_battery_health_2
  battery_temperature: sensor.nintendo_switch_battery_temperature_2
  is_charging: binary_sensor.nintendo_switch_is_charging_2
  game_running: binary_sensor.nintendo_switch_game_running_2
  current_game: sensor.nintendo_switch_current_game_2
  current_game_id: sensor.nintendo_switch_current_game_id
  telemetry_heartbeat: sensor.nintendo_switch_telemetry_heartbeat_2
```

Pulsante del caricatore:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

Tema e colori:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # the original card's look
colors:                       # optional
  right: "#ff3278"
```

Catalogo dei giochi (vedi [Catalogo dei giochi in Home Assistant](#catalogo-dei-giochi-in-home-assistant)):

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## Colori della console

`theme` sceglie i colori di un'edizione ufficiale (predefinito `oled_white`). `colors` sostituisce uno qualsiasi di essi con valori esadecimali: Joy-Con `left` e `right`, `body` (il frontale della console, o l'intera scocca della Lite) e `buttons` (pulsanti e levette della Lite). Le edizioni speciali sono suggerite solo con forme semplici, senza loghi né illustrazioni. Un'`image` sostituisce completamente il disegno.

**Nintendo Switch**

| Tema | Nome |
| --- | --- |
| `standard_gray` | Switch · Gray |
| `standard_neon` | Switch · Neon Blue / Neon Red |
| `standard_mario_red` | Switch · Super Mario Odyssey (red) |
| `standard_splatoon_2` | Switch · Splatoon 2 |
| `standard_neon_blue_yellow` | Switch · Neon Blue / Neon Yellow |
| `standard_neon_purple_orange` | Switch · Neon Purple / Neon Orange |
| `standard_monster_hunter_xx` | Switch · Monster Hunter XX |
| `standard_pokemon_lets_go` | Switch · Pokémon: Let's Go |
| `standard_smash_ultimate` | Switch · Super Smash Bros. Ultimate |
| `standard_diablo_iii` | Switch · Diablo III |
| `standard_dragon_quest_xi_s` | Switch · Dragon Quest XI S |
| `standard_tsum_tsum` | Switch · Disney Tsum Tsum Festival |
| `standard_animal_crossing` | Switch · Animal Crossing: New Horizons |
| `standard_fortnite_wildcat` | Switch · Fortnite Wildcat |
| `standard_fortnite_fleet_force` | Switch · Fortnite Fleet Force |
| `standard_mario_red_blue` | Switch · Mario Red & Blue |
| `standard_monster_hunter_rise` | Switch · Monster Hunter Rise |

**Nintendo Switch – modello OLED**

| Tema | Nome |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2** (i Joy-Con 2 si agganciano con magneti: le edizioni differiscono nell'anello sotto ogni levetta e nel connettore interno; i colori sono approssimazioni ricavate da foto stampa)

| Tema | Nome |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| Tema | Nome |
| --- | --- |
| `lite_turquoise` | Lite · Turquoise |
| `lite_yellow` | Lite · Yellow |
| `lite_gray` | Lite · Gray |
| `lite_coral` | Lite · Coral |
| `lite_blue` | Lite · Blue |
| `lite_pokemon_sword_shield` | Lite · Pokémon Sword & Shield |
| `lite_pokemon_dialga_palkia` | Lite · Pokémon Dialga & Palkia |
| `lite_animal_crossing_isabelle` | Lite · Animal Crossing (Isabelle) |
| `lite_animal_crossing_timmy_tommy` | Lite · Animal Crossing (Timmy & Tommy) |
| `lite_zelda_hyrule` | Lite · Zelda: Hyrule Edition |

---

## Firmware originale

Una console con il firmware originale (senza homebrew) non ha telemetria della batteria né dei giochi. La card può comunque mostrare ciò che riporta il servizio di controllo parentale di Nintendo, tramite l'integrazione ufficiale di Home Assistant [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) e [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras) (gioco attuale, utente attivo, giochi di oggi). Funziona con una Switch 2 e con una Switch 1 con firmware originale.

- **Intestazione:** ora dell'ultima sincronizzazione con Nintendo, l'utente attivo con il suo avatar e il pulsante Caricatore.
- **Carica:** `Charging` / `Not charging` sopra l’ora di sincronizzazione. Viene da `is_charging` se impostato, altrimenti dalla presa: in carica finché `plug_power` raggiunge `charging_threshold` watt e il `power_switch` è acceso.
- **Schermo:** l'immagine del gioco in corso (l'immagine di Nintendo, o la tua icona tramite `game_icon_url`).
- **Riga del tempo di gioco:** usato oggi, rimanente, limite giornaliero e potenza della presa (`plug_power`, per esempio la presa smart del dock).
- **Giocati oggi:** l'immagine e i minuti di ogni gioco giocato oggi.

Nintendo carica l'utilizzo circa ogni 10 minuti mentre si gioca, quindi il gioco compare con questo ritardo.

```yaml
type: custom:nintendo-switch-card
name: Nintendo Switch 2
theme: switch2_zelda_40th
power_switch: switch.switch_2_plug
entities:
  screen_time_used: sensor.switch_2_used_screen_time
  screen_time_remaining: sensor.switch_2_screen_time_remaining
  screen_time_limit: number.switch_2_max_screen_time_today
  last_sync: sensor.switch_2_last_sync
  plug_power: sensor.switch_2_plug_power
  game_running: binary_sensor.switch_2_game_running
  in_use: binary_sensor.switch_2_in_use
  current_game: sensor.switch_2_current_game
  current_game_id: sensor.switch_2_current_game_id
  last_game: sensor.switch_2_last_game
  active_player: sensor.switch_2_active_player
  games_today: sensor.switch_2_games_today
```

Gli ID delle entità dipendono dal nome e dalla lingua della tua console: sceglili nell'editor visivo o in **Impostazioni → Dispositivi e servizi**.

---

## Custodie

`case` disegna una custodia su qualsiasi modello senza cambiare i colori della console. Solo forme, nessun logo.

<p align="center"><img src="../../assets/cases.png" alt="La custodia Savage Raven FissionGrip Zelda su una Switch 2, una OLED, una Switch e una Lite" width="100%"></p>

| Preimpostazione | Custodia |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · The Legend of Zelda: bordo ambra, impugnature verde acqua glitterate, copertura frontale verde con nervature diagonali |

| Chiave | Predefinito | Descrizione |
| --- | --- | --- |
| `preset` | — | Nome della preimpostazione. `case: <preimpostazione>` è la forma breve. |
| `cover` | `auto` | Copertura frontale: `auto` (chiusa mentre la console è spenta: nessuna telemetria, o non in uso con il firmware originale), `open` o `closed`. Una copertura chiusa nasconde lo schermo. |
| `grips` | `true` | Impugnature dietro gli angoli inferiori. |
| `thumb_grips` | `false` | Copri-stick. |
| `button_caps` | `false` | Copri-tasti. |
| `colors` | — | Colori hex: `bumper`, `grip`, `cover`, `caps`. |

```yaml
type: custom:nintendo-switch-card
theme: switch2_zelda_40th
case: savage_raven_fissiongrip_zelda
# or, with options:
# case:
#   preset: savage_raven_fissiongrip_zelda
#   cover: auto        # auto | open | closed
#   grips: true
#   thumb_grips: true
#   button_caps: true
#   colors: { caps: "#2f8f6b" }
```

### Rilevamento automatico del firmware

Una console che avvia un firmware modificato e anche quello originale può usare una sola scheda: `mode: auto` mostra la vista originale quando `firmware_entity` vale `stock`, altrimenti quella di telemetria. Configura le entità di entrambe le viste.

L’entità del firmware deve cambiare solo davanti a una prova positiva. Una console spenta non invia nulla, e il silenzio non significa firmware originale. Un template con trigger mantiene il suo ultimo stato; questi due segnali funzionano bene:

- **Firmware modificato:** il contatore di battiti dell’homebrew passa da un numero all’altro. Un valore MQTT conservato dopo un riavvio (`unknown` → valore) non conta.
- **Firmware originale:** l’ora dell’ultima sincronizzazione con Nintendo avanza. Un firmware modificato che blocca i server di Nintendo non sincronizza mai.

```yaml
template:
  - triggers:
      - trigger: state
        entity_id: sensor.nintendo_switch_telemetry_heartbeat
        id: cfw
      - trigger: state
        entity_id: sensor.switch_1_last_sync
        id: stock
    sensor:
      - name: Switch 1 firmware
        unique_id: switch_1_firmware
        state: >-
          {% set f = trigger.from_state.state if trigger.from_state else '' %}
          {% set t = trigger.to_state.state if trigger.to_state else '' %}
          {% if trigger.id == 'cfw' and f | is_number and t | is_number and f != t %}cfw
          {% elif trigger.id == 'stock' and as_datetime(f, none) is not none
               and as_datetime(t, none) is not none
               and as_datetime(t, none) > as_datetime(f, none) %}stock
          {% else %}{{ this.state }}{% endif %}
```

```yaml
type: custom:nintendo-switch-card
mode: auto
firmware_entity: sensor.switch_1_firmware
entity: nintendo_switch            # homebrew telemetry
stock_entities:                    # stock firmware (Nintendo), used while stock
  screen_time_used: sensor.switch_1_used_screen_time
  screen_time_remaining: sensor.switch_1_screen_time_remaining
  screen_time_limit: number.switch_1_max_screen_time_today
  last_sync: sensor.switch_1_last_sync
  game_running: binary_sensor.switch_1_game_running
  in_use: binary_sensor.switch_1_in_use
  current_game: sensor.switch_1_current_game
  active_player: sensor.switch_1_active_player
  games_today: sensor.switch_1_games_today
```

---

## Pulsante del caricatore

Se il dock o il caricatore è alimentato tramite una presa smart, imposta `power_switch` sulla sua entità (`switch`, `input_boolean` o `light` nell'editor). La card mostra allora un pulsante **Caricatore** nell'angolo in alto a destra dell'intestazione. Chiama `<domain>.toggle` su quell'entità (ad esempio `switch.toggle`), diventa verde mentre la presa è accesa ed è disattivato mentre la presa è `unavailable` o `unknown`. Senza `power_switch` l'intestazione mostra solo la carica e la batteria.

---

## Catalogo dei giochi in Home Assistant

Conserva tutti i nomi dei giochi in Home Assistant invece che in `titles.txt` sulla scheda SD. Altrimenti homebrew, port e forwarder vengono mostrati con il loro title ID di 16 cifre, e modificare la scheda SD significa estrarla.

1. Copia `home-assistant/titles.txt` da [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) in `/config/nintendo_switch/titles.txt` (l'elenco ufficiale, circa 17.700 titoli).
2. Copia [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) in `/config/packages/` (i package devono essere abilitati), adatta i due ID entità della console all'inizio del file, verifica la configurazione e riavvia Home Assistant una volta. Vengono creati:
   - `script.nintendo_switch_catalog_save` (campi `title_id` e `name`; un nome vuoto elimina la voce);
   - `sensor.nintendo_switch_game_catalog` (attributo `games`, ripristinato dopo un riavvio);
   - la ricerca nell'elenco ufficiale;
   - `sensor.nintendo_switch_current_game_name`: il nome del catalogo, poi l'elenco ufficiale, poi il nome fornito dalla console, poi il title ID.
3. Collega la card a questi elementi con `entities.current_game`, `catalog_entity` e `catalog_script` (vedi l'[esempio](#esempi)).

Quando la console segnala un titolo solo tramite il suo ID, la card mostra "Press and hold to name this game". Tieni premuta la riga del gioco (funzionano anche il clic destro o Invio) per aprire l'editor, digita il nome e premi **Save**. Lo stesso editor corregge o elimina un nome salvato, e **Catalog** elenca tutte le voci in modo che ognuna possa essere modificata, non solo il gioco attuale. Un nome del catalogo ha inoltre la precedenza su un nome che la console conosce già. Senza queste due opzioni la card è in sola lettura.

### Aggiungere un gioco non identificato

Un homebrew, un port, un forwarder sphaira o un gioco assente dall'elenco ufficiale appare come un title ID di 16 cifre (ad esempio `05D9D711F4910000`). Per dargli un nome:

1. **Avvia il gioco sulla console** e attendi che la card lo mostri: la riga del gioco riporta "Press and hold to name this game".
2. **Tieni premuta quella riga** (su un computer, clic destro, oppure selezionala e premi Invio). L'editor si apre con il title ID già compilato.
3. **Digita il nome** come vuoi vederlo (puoi incollarlo; accenti e simboli come ™ vanno bene) e premi **Save**. Il nome compare subito e viene mantenuto dopo i riavvii.
4. **Facoltativo, aggiungi la sua icona:** salva un'immagine quadrata come `/config/www/switch_icons/<TITLE ID>.jpg` (vedi [Icone dei giochi](#icone-dei-giochi)). Compare sullo schermo della console entro un minuto, senza ricaricare.

Buono a sapersi:

- **Correggere o eliminare:** tieni di nuovo premuto il gioco, oppure apri **Catalog** per modificare qualsiasi voce anche quando quel gioco non è in esecuzione. Salvare un nome vuoto elimina la voce.
- **Forwarder:** il title ID di un forwarder sphaira deriva dal percorso del NRO, e il percorso distingue maiuscole e minuscole. Rinominare o spostare il NRO (`dusk.nro` → `Dusk.nro`) genera un nuovo ID, quindi il gioco va rinominato; mantieni stabile il percorso.
- **Senza la card:** chiama `script.nintendo_switch_catalog_save` da *Strumenti per sviluppatori → Azioni* con `title_id` e `name`.
- Se la riga non propone mai di dare un nome al gioco, verifica che `catalog_entity` e `catalog_script` siano impostati; senza di essi la card è in sola lettura.

### Icone dei giochi

Metti un'immagine quadrata per titolo in `/config/www/switch_icons/`, chiamata come il suo title ID (`05D9D711F4910000.jpg`; 256 x 256 come il menu HOME), e imposta `game_icon_url: /local/switch_icons/{title_id}.jpg`. Per un forwarder sphaira il title ID deriva dal percorso del NRO, quindi lo stesso file di icona continua a funzionare quando il forwarder viene ricreato per quel percorso. Un NRO homebrew contiene già un'icona JPEG 256 x 256 nella sua sezione ASET, che è un buon punto di partenza. I titoli senza file mantengono semplicemente lo schermo neutro. Un'icona mancante viene richiesta di nuovo dopo un minuto (con un parametro di query che aggira la cache, perché Home Assistant chiede ai browser di memorizzare un 404 di `/local/` per un mese), così un'icona aggiunta in seguito compare senza ricaricare.

---

## Architettura e tecnologie

- **[Lit 3](https://lit.dev/) + TypeScript:** la card (`src/nintendo-switch-card.ts`) e il suo editor (`src/editor.ts`) sono elementi Lit.
- **Rollup:** raggruppa tutto in un unico file, `dist/nintendo-switch-card.js`.
- **Vitest + jsdom:** test unitari e di rendering in `tests/`.
- **Editor visuale:** basato su `ha-form` di Home Assistant, caricato su richiesta tramite `loadCardHelpers` quando non è ancora registrato.
- **Disegno della console:** l'SVG viene generato dal tema in scala reale (`src/assets/switch-svg.ts`, 1 mm = 2,5 unità).
- **Screenshot:** `scripts/screenshot.mjs` genera le immagini del README con Chrome headless e un Home Assistant simulato.
- **GitHub Actions:** lint, controllo dei tipi e test (`lint.yml`), validazione HACS (`hacs.yml`) e build della release sui tag `v*` (`release.yml`).

---

## Sviluppo

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` rigenera `assets/card.png`, `assets/card-stock.png` e `assets/themes.png` dal bundle compilato con Chrome headless e un Home Assistant simulato (imposta `CHROME` se Chrome non si trova nel percorso predefinito). Eseguilo dopo `npm run build` a ogni modifica visiva. I passaggi di rilascio e le regole della documentazione sono in [docs/MAINTAINING.md](../MAINTAINING.md) (in inglese).

---

## Autore e licenza

Mantenuto da **Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

Questo è un port derivato di [Nintendo Switch Card di Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). Il suo codice sorgente, il suo design e la sua licenza MIT sono la base di questo lavoro; l'avviso di copyright originale è conservato in [LICENSE](../../LICENSE) e l'attribuzione del port si trova in [NOTICE.md](../../NOTICE.md).
