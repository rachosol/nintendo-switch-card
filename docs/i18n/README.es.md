<div align="center">

<img src="../../assets/logo.png" alt="Nintendo Switch Card logo" width="96">

# Nintendo Switch Card

**Una tarjeta Lovelace de Home Assistant para una Nintendo Switch o Switch 2: telemetría homebrew por MQTT, o firmware de fábrica mediante el control parental de Nintendo.**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#autor-y-licencia)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <strong>Español</strong> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a></p>

</div>

Port de [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) de Hudson Brendon, adaptado a la telemetría MQTT nativa que publica [Switch HA Native](https://github.com/rachosol/switch-ha-native-port). El tipo de tarjeta sigue siendo `custom:nintendo-switch-card` por compatibilidad. Las funciones de streaming, notificaciones, encendido remoto, audio, mandos y tipo de cargador del esquema original de Switch Assistant no forman parte de este port.

---

## Capturas de pantalla

<table>
  <tr>
    <td align="center" width="30%">
      <img src="../../assets/card.png" alt="La tarjeta con el estado de carga, la telemetría, el botón Cargador, el juego actual y la fila de batería" width="100%"><br/>
      <sub><strong>Telemetría homebrew</strong><br/>Estado de carga, telemetría y botón Cargador en el encabezado, la consola con el icono del juego, el juego actual y la fila de batería</sub>
    </td>
    <td align="center" width="30%">
      <img src="../../assets/card-stock.png" alt="Modo de firmware de fábrica en una Switch 2: última sincronización, usuario activo, el juego en pantalla, tiempo de pantalla y juegos jugados hoy" width="100%"><br/>
      <sub><strong>Firmware de fábrica</strong><br/>Switch 2 (tema Zelda 40 aniversario): última sincronización, usuario activo, el juego en pantalla, tiempo de pantalla y los juegos jugados hoy</sub>
    </td>
    <td align="center" width="40%">
      <img src="../../assets/themes.png" alt="Los 37 temas de color de la consola" width="100%"><br/>
      <sub><strong>Colores de la consola</strong><br/>Los 37 temas: modelo original, modelo OLED, Lite y Switch 2</sub>
    </td>
  </tr>
</table>

---

## Funciones principales

- **Encabezado limpio:** estado de carga y porcentaje de batería, más un botón **Cargador** opcional (`power_switch`) en la esquina superior derecha que enciende y apaga el enchufe inteligente que alimenta la base o el cargador.
- **Modo de firmware de fábrica:** sin homebrew, la tarjeta muestra lo que sabe el control parental de Nintendo: tiempo de pantalla usado, restante y límite, la potencia del enchufe, el usuario activo con su avatar, el juego en curso con su imagen en la pantalla y los juegos jugados hoy. Necesita la integración oficial de Home Assistant más [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras). Ver [Firmware de fábrica](#firmware-de-fábrica).
- **Fundas:** dibuja tu funda sobre la consola: bordes, grips, tapas de sticks y botones, y una tapa frontal que se cierra mientras la consola está apagada. Ver [Fundas](#fundas).
- **Consola en proporciones reales:** la consola se dibuja como SVG a escala real (modelo original, modelo OLED, Lite y Switch 2).
- **37 temas de color:** `theme` elige una edición oficial; `colors` sustituye los Joy-Con `left` y `right`, el `body` y los `buttons` de la Lite por tus propios colores hexadecimales.
- **Editor visual:** el formulario propio de Home Assistant (`ha-form`) edita todas las opciones salvo `stats`, `actions` y `notify_action`, que siguen en modo YAML.
- **Icono del juego en la pantalla:** `game_icon_url` dibuja el icono del juego en curso en la pantalla de la consola, como la ficha del menú HOME; los juegos sin icono dejan la pantalla como siempre.
- **Catálogo de juegos en Home Assistant:** mantén presionado el juego actual para nombrar un homebrew, un port o un título desconocido, o para corregir un nombre, sin sacar la tarjeta SD. Los nombres oficiales vienen de la lista que incluye Switch HA Native y se buscan con [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml).
- **IDs de entidad explícitos:** funciona con IDs de entidad que llevan un sufijo como `_2` tras una limpieza del descubrimiento MQTT.
- **Fila de batería:** carga, estado (con tope de 100 %), temperatura y voltaje de la batería, con el mismo estilo que la cabecera (icono + valor, nombre al pasar el ratón) bajo el título "Batería". El pulso de telemetría va en la cabecera.
- **Tres idiomas:** interfaz en inglés, español y portugués de Brasil.
- **Sin ruido:** sin botón de recarga, menú ni barra de herramientas salvo que configures `actions` o haya una entidad de audio disponible.

---

## Instalación y requisitos

**Requisitos**

- Home Assistant 2024.1 o posterior (probado en 2026.12.0).
- Una Nintendo Switch con [Switch HA Native](https://github.com/rachosol/switch-ha-native-port), que publica la telemetría de la consola en Home Assistant mediante el descubrimiento MQTT. La tarjeta solo lee esas entidades.

### HACS

1. En HACS, abre el menú → **Custom repositories** y añade `https://github.com/rachosol/nintendo-switch-card` con el tipo **Dashboard**.
2. Descarga **Nintendo Switch Card** y recarga el navegador.
3. Añade la tarjeta a un panel (**Añadir tarjeta → Nintendo Switch Card**, o el YAML de abajo).

### Manual

1. Descarga `nintendo-switch-card.js` de la [última versión](https://github.com/rachosol/nintendo-switch-card/releases/latest).
2. Cópialo a `/config/www/` en Home Assistant.
3. Añade `/local/nintendo-switch-card.js` en **Ajustes → Paneles de control → Recursos** como módulo JavaScript.
4. Añade la tarjeta a un panel.

---

## Configuración

Todo salvo `stats`, `actions` y `notify_action` se puede ajustar desde el editor visual (**Editar tarjeta**); el YAML de abajo es equivalente. Hace falta `entity` (el prefijo) o bien `entities.battery_level` y `entities.is_charging`.

### Opciones

| Opción | Tipo | Predeterminado | Descripción |
| --- | --- | --- | --- |
| `type` | texto | — | `custom:nintendo-switch-card` |
| `mode` | texto | automático | `telemetry` (homebrew) o `stock` (firmware de fábrica). Automático: `stock` cuando `entities.screen_time_used` está definido y no hay `battery_level`. `auto`: sigue a `firmware_entity`. |
| `time_format` | texto | perfil del usuario | Firmware de fábrica: reloj de `"12"` o `"24"` horas para la hora de la última sincronización. |
| `charging_threshold` | número | `2` | Firmware de fábrica: consumo del enchufe (W) a partir del cual la consola cuenta como cargando, si no hay `is_charging`. |
| `firmware_entity` | ID de entidad | — | Con `mode: auto`: entidad cuyo estado es `stock` o `cfw`. Ver [Detección automática del firmware](#detección-automática-del-firmware). |
| `stock_entities` | mapa | — | Con `mode: auto`: entidades de la vista de fábrica, usadas mientras el firmware es el original. |
| `case` | texto o mapa | — | Funda dibujada sobre la consola (ver [Fundas](#fundas)). |
| `entity` | texto | — | Prefijo de entidades, p. ej. `nintendo_switch`. Cada clave de entidad se resuelve como `<dominio>.<prefijo>_<sufijo>` (ver abajo). |
| `entities` | mapa | — | IDs de entidad explícitos por clave; tienen prioridad sobre el prefijo. |
| `name` | texto | `Nintendo Switch` | Nombre de la consola que muestra la tarjeta. |
| `theme` | texto | `oled_white` | Tema de color de la consola (ver [Colores de la consola](#colores-de-la-consola)). |
| `colors` | mapa | — | Colores hexadecimales sobre el tema: `left`, `right`, `body`, `buttons`. |
| `power_switch` | ID de entidad | — | Entidad de encendido/apagado que se muestra como botón **Cargador** (llama a `<dominio>.toggle`). |
| `hold_action` | mapa | — | Mantener pulsado (o clic derecho) el botón del cargador (`power_switch`; un toque sigue encendiendo o apagando el enchufe): `action: navigate` + `navigation_path` (p. ej. `/lovelace/switch`), `url` + `url_path`, `more-info` + `entity` (por defecto, `power_switch`) o `none`. Solo YAML. |
| `catalog_entity` | ID de entidad | — | Sensor cuyo atributo `games` asocia Title IDs con nombres. |
| `catalog_script` | ID de entidad | — | `script.*` que guarda una entrada del catálogo (campos `title_id`, `name`; un nombre vacío la borra). |
| `language` | texto | Idioma de Home Assistant, si no `en` | `en`, `es` o `pt-BR`. |
| `compact` | booleano | `false` | Oculta las métricas y la barra de herramientas. |
| `game_icon_url` | texto | — | Ruta o URL con `{title_id}` (16 dígitos hexadecimales en mayúsculas), p. ej. `/local/switch_icons/{title_id}.jpg`. Se dibuja el icono del juego en curso en la pantalla; si el archivo no existe (404), la pantalla queda como siempre. |
| `image` | texto | `switch-default` | `switch-default` (el dibujo), una ruta `/local/...` o una URL absoluta que sustituye el dibujo. |
| `stats` | lista | carga, estado, temperatura, voltaje | Hasta 4 elementos: `entity`, `subtitle` (texto, o `stat.voltage`, `stat.temperature`, `stat.health`, `stat.telemetry`…, traducidos), y opcionalmente `icon`, `unit`, `multiply`, `precision`, `suffix`, `max` (tope; el estado de batería predeterminado usa 100, porque una batería nueva puede marcar algo más de 100 %). Las métricas no disponibles se ocultan. Solo YAML. |
| `stats_title` | texto | `Batería` (métricas predeterminadas) | Título de la fila de métricas. Las métricas personalizadas no llevan título si no se indica. Solo YAML. |
| `actions` | lista | ninguna | Botones de la barra: `service` (`dominio.servicio`), y opcionalmente `service_data`, `target`, `icon` (predeterminado `mdi:flash`), `name` o `name_key`. Solo YAML. |
| `notify_action` | mapa | — | `service`, y opcionalmente `target`, `service_data`. Se acepta y el editor lo conserva; la tarjeta actual no lo usa. Solo YAML. |

### Claves de entidad

Con `entity: nintendo_switch`, cada clave se resuelve al ID indicado. Cualquiera se puede sustituir en `entities`.

| Clave | ID de entidad predeterminado | Uso |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | Batería del encabezado (obligatoria) |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | Carga del encabezado y línea de estado (obligatoria) |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | Métrica predeterminada |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | Métrica predeterminada |
| `battery_health` | `sensor.nintendo_switch_battery_health` | Métrica predeterminada |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | Métrica predeterminada |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | Línea de estado |
| `current_game` | `sensor.nintendo_switch_current_game` | Nombre del juego |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | Title ID para el catálogo |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | Icono de altavoz en la barra cuando está disponible |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | Solo si se define explícitamente en `entities`: con `off` marca el juego en curso como no confirmado |
| `charger_type` | `sensor.nintendo_switch_charger_type` | Se conserva por compatibilidad; no se muestra |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | Se conserva por compatibilidad; no se muestra |
| `screen` | `sensor.nintendo_switch_screen` | Se conserva por compatibilidad; no se muestra |
| `volume` | `sensor.nintendo_switch_volume` | Se conserva por compatibilidad; no se muestra |
| `player_count` | `sensor.nintendo_switch_player_count` | Se conserva por compatibilidad; no se muestra |

Claves del firmware de fábrica (defínelas en `entities`; ver [Firmware de fábrica](#firmware-de-fábrica)): `screen_time_used` (obligatoria), `screen_time_remaining`, `screen_time_limit`, `last_sync`, `plug_power`, `active_player`, `in_use`, `last_game`, `games_today`, además de `game_running`, `current_game` y `current_game_id`.

### Ejemplos

Mínimo, para un descubrimiento MQTT limpio:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # o es, pt-BR
```

IDs de entidad con sufijo `_2` (usa los IDs que aparecen en **Ajustes → Dispositivos y servicios → Entidades**):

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

Botón del cargador:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

Tema y colores:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # el aspecto de la tarjeta original
colors:                       # opcional
  right: "#ff3278"
```

Catálogo de juegos (ver [Catálogo de juegos en Home Assistant](#catálogo-de-juegos-en-home-assistant)):

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## Colores de la consola

`theme` elige los colores de una edición oficial (predeterminado `oled_white`). `colors` sustituye cualquiera de ellos con valores hexadecimales: Joy-Con `left` y `right`, `body` (el frontal de la consola, o toda la carcasa de la Lite) y `buttons` (botones y palancas de la Lite). Las ediciones especiales se sugieren solo con formas simples, sin logotipos ni ilustraciones. Una `image` sustituye el dibujo por completo.

**Nintendo Switch**

| Tema | Nombre |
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

**Nintendo Switch – modelo OLED**

| Tema | Nombre |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2** (los Joy-Con 2 se fijan con imanes: las ediciones se diferencian en el aro bajo cada palanca y el conector interior; los colores son aproximaciones a partir de fotos de prensa)

| Tema | Nombre |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| Tema | Nombre |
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

## Firmware de fábrica

Una consola con su firmware original (sin homebrew) no tiene telemetría de batería ni de juegos. Aun así, la tarjeta puede mostrar lo que informa el servicio de control parental de Nintendo, mediante la integración oficial de Home Assistant [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) y [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras) (juego actual, usuario activo, juegos de hoy). Funciona con una Switch 2 y con una Switch 1 que use el firmware de fábrica.

- **Encabezado:** hora de la última sincronización con Nintendo, el usuario activo con su avatar y el botón Cargador.
- **Carga:** `Cargando` / `Sin carga` encima de la hora de sincronización. Sale de `is_charging` si está definido; si no, del enchufe: cargando mientras `plug_power` llega a `charging_threshold` vatios y el `power_switch` está encendido.
- **Pantalla:** la imagen del juego en curso (la imagen de Nintendo, o tu propio icono mediante `game_icon_url`).
- **Fila de tiempo de pantalla:** usado hoy, restante, límite diario y potencia del enchufe (`plug_power`, por ejemplo el enchufe inteligente de la base).
- **Jugado hoy:** la imagen y los minutos de cada juego jugado hoy.

Nintendo sube el uso más o menos cada 10 minutos mientras se juega, así que el juego aparece con ese retraso.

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

Los IDs de entidad dependen del nombre y el idioma de tu consola: elígelos en el editor visual o en **Ajustes → Dispositivos y servicios**.

---

## Fundas

`case` dibuja una funda sobre cualquier modelo sin cambiar los colores de la consola. Solo formas, sin logotipos.

<p align="center"><img src="../../assets/cases.png" alt="La funda Savage Raven FissionGrip Zelda sobre una Switch 2, una OLED, una Switch y una Lite" width="100%"></p>

| Preajuste | Funda |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · The Legend of Zelda: borde ámbar, grips verde azulado con brillos, tapa frontal verde con nervios diagonales |

| Clave | Por defecto | Descripción |
| --- | --- | --- |
| `preset` | — | Nombre del preajuste. `case: <preajuste>` es la forma corta. |
| `cover` | `auto` | Tapa frontal: `auto` (cerrada mientras la consola está apagada: sin telemetría, o sin uso en firmware de fábrica), `open` o `closed`. La tapa cerrada oculta la pantalla. |
| `grips` | `true` | Grips detrás de las esquinas inferiores. |
| `thumb_grips` | `false` | Tapas en los sticks. |
| `button_caps` | `false` | Tapas en los botones. |
| `colors` | — | Colores hex: `bumper`, `grip`, `cover`, `caps`. |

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

### Detección automática del firmware

Una consola que arranca un firmware modificado y también el original puede usar una sola tarjeta: `mode: auto` muestra la vista de fábrica cuando `firmware_entity` vale `stock`, y la de telemetría en otro caso. Configura las entidades de ambas vistas.

La entidad de firmware solo debe cambiar ante una prueba positiva. Una consola apagada no envía nada, y el silencio no significa firmware de fábrica. Una plantilla con disparadores conserva su último estado; estas dos señales funcionan bien:

- **Firmware modificado:** el contador de latidos del homebrew pasa de un número a otro. Un valor MQTT retenido tras un reinicio (`unknown` → valor) no cuenta.
- **Firmware de fábrica:** avanza la hora de la última sincronización con Nintendo. Un firmware modificado que bloquea los servidores de Nintendo nunca sincroniza.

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

## Botón del cargador

Si la base o el cargador se alimenta con un enchufe inteligente, pon su entidad en `power_switch` (`switch`, `input_boolean` o `light` en el editor). La tarjeta muestra entonces un botón **Cargador** en la esquina superior derecha del encabezado. Llama a `<dominio>.toggle` sobre esa entidad (por ejemplo `switch.toggle`), se pone verde mientras el enchufe está encendido y queda deshabilitado mientras el enchufe está `unavailable` o `unknown`. Sin `power_switch` el encabezado muestra solo la carga y la batería.

---

## Catálogo de juegos en Home Assistant

Guarda todos los nombres de juegos en Home Assistant en lugar de `titles.txt` en la tarjeta SD. De lo contrario, los homebrew, ports y forwarders se muestran con su Title ID de 16 dígitos, y editar la SD obliga a sacarla.

1. Copia `home-assistant/titles.txt` de [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) a `/config/nintendo_switch/titles.txt` (la lista oficial, unos 17 700 títulos).
2. Copia [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) a `/config/packages/` (los paquetes deben estar habilitados), ajusta los dos IDs de entidad de la consola que hay al principio, comprueba la configuración y reinicia Home Assistant una vez. Crea:
   - `script.nintendo_switch_catalog_save` (campos `title_id` y `name`; un nombre vacío borra la entrada);
   - `sensor.nintendo_switch_game_catalog` (atributo `games`, restaurado tras un reinicio);
   - la búsqueda en la lista oficial;
   - `sensor.nintendo_switch_current_game_name`: el nombre del catálogo, si no el de la lista oficial, si no el de la consola y, por último, el Title ID.
3. Apunta la tarjeta a ellos con `entities.current_game`, `catalog_entity` y `catalog_script` (ver el [ejemplo](#ejemplos)).

Cuando la consola informa un título solo por su ID, la tarjeta muestra «Mantén presionado para nombrar este juego». Mantén presionada la línea del juego (también sirven el clic derecho o Intro) para abrir el editor, escribe el nombre y pulsa **Guardar**. El mismo editor corrige o borra un nombre guardado, y **Catálogo** lista todas las entradas para que cualquiera se pueda editar, no solo la del juego actual. Un nombre del catálogo también tiene prioridad sobre el que la consola ya conoce. Sin estas dos opciones la tarjeta es de solo lectura.

### Añadir un juego no identificado

Un homebrew, un port, un forwarder de sphaira o un juego que no está en la lista oficial aparece con su ID de título de 16 dígitos (por ejemplo `05D9D711F4910000`). Para ponerle nombre:

1. **Abre el juego en la consola** y espera a que la tarjeta lo muestre: la línea del juego dice «Mantén presionado para nombrar este juego».
2. **Mantén presionada esa línea** (en un ordenador, clic derecho, o selecciónala y pulsa Intro). Se abre el editor con el ID de título ya puesto.
3. **Escribe el nombre** como quieras verlo (puedes pegarlo; los acentos y símbolos como ™ sirven) y pulsa **Guardar**. El nombre aparece al momento y se conserva tras reiniciar.
4. **Opcional, añade su icono:** guarda una imagen cuadrada como `/config/www/switch_icons/<ID DE TÍTULO>.jpg` (ver [Iconos de los juegos](#iconos-de-los-juegos)). Aparece en la pantalla de la consola en menos de un minuto, sin recargar.

Conviene saber:

- **Corregir o borrar:** mantén presionado el juego otra vez, o abre **Catálogo** para editar cualquier entrada aunque ese juego no esté abierto. Guardar un nombre vacío borra la entrada.
- **Forwarders:** el ID de título de un forwarder de sphaira sale de la ruta del NRO, y la ruta distingue mayúsculas. Renombrar o mover el NRO (`dusk.nro` → `Dusk.nro`) da un ID nuevo y habrá que nombrarlo otra vez; mantén la ruta estable.
- **Sin la tarjeta:** llama a `script.nintendo_switch_catalog_save` desde *Herramientas para desarrolladores → Acciones* con `title_id` y `name`.
- Si la línea nunca ofrece nombrar el juego, comprueba que `catalog_entity` y `catalog_script` estén configurados; sin ellos la tarjeta es de solo lectura.

### Iconos de los juegos

Pon una imagen cuadrada por título en `/config/www/switch_icons/` con su ID de título como nombre (`05D9D711F4910000.jpg`; 256 x 256 como el menú HOME) y configura `game_icon_url: /local/switch_icons/{title_id}.jpg`. En un forwarder de sphaira el ID de título sale de la ruta del NRO, así que el mismo icono sigue sirviendo si se vuelve a crear el forwarder para esa ruta. Un NRO homebrew ya trae un icono JPEG de 256 x 256 en su sección ASET, que sirve como punto de partida. Los títulos sin archivo dejan la pantalla como siempre. Un icono que falta se vuelve a pedir al cabo de un minuto (con un parámetro que evita la caché, porque Home Assistant pide al navegador guardar un 404 de `/local/` durante un mes), así que un icono añadido después aparece sin recargar.

---

## Arquitectura y tecnologías

- **[Lit 3](https://lit.dev/) + TypeScript:** la tarjeta (`src/nintendo-switch-card.ts`) y su editor (`src/editor.ts`) son elementos Lit.
- **Rollup:** empaqueta todo en un único archivo, `dist/nintendo-switch-card.js`.
- **Vitest + jsdom:** pruebas unitarias y de renderizado en `tests/`.
- **Editor visual:** construido sobre `ha-form` de Home Assistant, que se carga bajo demanda mediante `loadCardHelpers` cuando aún no está registrado.
- **Dibujo de la consola:** el SVG se genera a partir del tema a escala real (`src/assets/switch-svg.ts`, 1 mm = 2,5 unidades).
- **Capturas:** `scripts/screenshot.mjs` genera las imágenes del README con Chrome sin interfaz y un Home Assistant simulado.
- **GitHub Actions:** lint, comprobación de tipos y pruebas (`lint.yml`), validación de HACS (`hacs.yml`) y compilación de la versión con etiquetas `v*` (`release.yml`).

---

## Desarrollo

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` regenera `assets/card.png`, `assets/card-stock.png` y `assets/themes.png` a partir del paquete compilado con Chrome sin interfaz y un Home Assistant simulado (define `CHROME` si Chrome no está en su ruta predeterminada). Ejecútalo después de `npm run build` con cada cambio visual. Los pasos de publicación y las reglas de la documentación están en [docs/MAINTAINING.md](../MAINTAINING.md) (en inglés).

---

## Autor y licencia

Mantenido por **Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

Este es un port derivado de [Nintendo Switch Card de Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). Su código, su diseño y su licencia MIT son la base de este trabajo; el aviso de copyright original se conserva en [LICENSE](../../LICENSE) y la atribución del port está en [NOTICE.md](../../NOTICE.md).
