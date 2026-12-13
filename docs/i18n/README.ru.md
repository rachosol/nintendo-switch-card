<div align="center">

<img src="../../assets/logo.png" alt="Логотип Nintendo Switch Card" width="96">

# Nintendo Switch Card

**Карточка Lovelace для Home Assistant для Nintendo Switch или Switch 2: телеметрия homebrew по MQTT или стоковая прошивка через родительский контроль Nintendo.**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#автор-и-лицензия)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <strong>Русский</strong></p>

</div>

Порт [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) от Hudson Brendon, адаптированный к нативной MQTT-телеметрии, которую публикует [Switch HA Native](https://github.com/rachosol/switch-ha-native-port). Для совместимости тип карточки по-прежнему `custom:nintendo-switch-card`. Функции стриминга, уведомлений, удалённого включения, звука, контроллеров и типа зарядного устройства из исходной конфигурации Switch Assistant в этот порт не входят.

---

## Скриншоты

<table>
  <tr>
    <td align="center" width="30%">
      <img src="../../assets/card.png" alt="Карточка с состоянием зарядки, телеметрией, кнопкой зарядного устройства, текущей игрой и строкой батареи" width="100%"><br/>
      <sub><strong>Телеметрия homebrew</strong><br/>Состояние зарядки, телеметрия и кнопка зарядного устройства в заголовке, консоль со значком игры, текущая игра и строка батареи</sub>
    </td>
    <td align="center" width="30%">
      <img src="../../assets/card-stock.png" alt="Режим стоковой прошивки на Switch 2: последняя синхронизация, активный пользователь, игра на экране, экранное время и игры, сыгранные сегодня" width="100%"><br/>
      <sub><strong>Стоковая прошивка</strong><br/>Switch 2 (тема к 40-летию Zelda): последняя синхронизация, активный пользователь, игра на экране, экранное время и игры, сыгранные сегодня</sub>
    </td>
    <td align="center" width="40%">
      <img src="../../assets/themes.png" alt="Все 37 цветовых тем консоли" width="100%"><br/>
      <sub><strong>Цвета консоли</strong><br/>Все 37 тем: оригинальная модель, модель OLED, Lite и Switch 2</sub>
    </td>
  </tr>
</table>

---

## Основные возможности

- **Аккуратный заголовок:** состояние зарядки и процент батареи, а также необязательная кнопка **Зарядное устройство** (`power_switch`) в правом верхнем углу, которая переключает умную розетку, питающую док-станцию или зарядное устройство.
- **Режим стоковой прошивки:** без homebrew карточка показывает то, что известно родительскому контролю Nintendo: использованное и оставшееся экранное время и лимит, мощность розетки, активного пользователя с аватаром, текущую игру с её изображением на экране и игры, сыгранные сегодня. Нужны официальная интеграция Home Assistant и [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras). См. [Стоковая прошивка](#стоковая-прошивка).
- **Чехлы:** рисует ваш чехол поверх консоли: бампер, рукоятки, накладки на стики и кнопки и переднюю крышку, закрытую, пока консоль выключена. См. [Чехлы](#чехлы).
- **Консоль в реальных пропорциях:** консоль рисуется в SVG в реальном масштабе (оригинальная модель, модель OLED, Lite и Switch 2).
- **37 цветовых тем:** `theme` выбирает официальное издание; `colors` заменяет Joy-Con `left` и `right`, `body` и `buttons` у Lite вашими собственными hex-цветами.
- **Визуальный редактор:** штатная форма Home Assistant (`ha-form`) редактирует все параметры, кроме `stats`, `actions` и `notify_action`, которые остаются в режиме YAML.
- **Значок игры на экране:** `game_icon_url` рисует значок запущенной игры на экране консоли, как плитку в меню HOME; игры без значка оставляют экран пустым.
- **Каталог игр в Home Assistant:** удерживайте текущую игру, чтобы дать имя homebrew, порту или неизвестному тайтлу либо исправить имя, не извлекая SD-карту. Официальные названия берутся из списка, поставляемого с Switch HA Native, и ищутся через [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml).
- **Переопределение сущностей:** работает с ID сущностей, имеющими суффикс вроде `_2` после очистки MQTT discovery.
- **Строка батареи:** заряд, состояние (не выше 100 %), температура и напряжение батареи, оформленные как заголовок (значок + значение, название при наведении) под заголовком «Батарея». Пульс телеметрии находится в заголовке.
- **Три языка:** интерфейс на английском, испанском и бразильском португальском.
- **Ничего лишнего:** нет кнопки обновления, меню и панели инструментов, если вы не настроили `actions` или не доступна аудиосущность.

---

## Установка и требования

**Требования**

- Home Assistant 2024.1 или новее (проверено на 2026.12.0).
- Nintendo Switch с [Switch HA Native](https://github.com/rachosol/switch-ha-native-port), который публикует телеметрию консоли в Home Assistant через MQTT discovery. Карточка только читает эти сущности.

### HACS

1. В HACS откройте меню → **Custom repositories**, добавьте `https://github.com/rachosol/nintendo-switch-card` с типом **Dashboard**.
2. Скачайте **Nintendo Switch Card** и перезагрузите браузер.
3. Добавьте карточку на панель (**Добавить карточку → Nintendo Switch Card** или YAML ниже).

### Вручную

1. Скачайте `nintendo-switch-card.js` из [последнего релиза](https://github.com/rachosol/nintendo-switch-card/releases/latest).
2. Скопируйте его в `/config/www/` в Home Assistant.
3. Добавьте `/local/nintendo-switch-card.js` в **Настройки → Панели → Ресурсы** как модуль JavaScript.
4. Добавьте карточку на панель.

---

## Настройка

Всё, кроме `stats`, `actions` и `notify_action`, можно задать в визуальном редакторе (**Изменить карточку**); YAML ниже эквивалентен. Требуется либо `entity` (префикс), либо одновременно `entities.battery_level` и `entities.is_charging`.

### Параметры

| Параметр | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `type` | строка | — | `custom:nintendo-switch-card` |
| `mode` | строка | автоматически | `telemetry` (homebrew) или `stock` (стоковая прошивка). Автоматически: `stock`, если задан `entities.screen_time_used` и нет `battery_level`. `auto`: следует за `firmware_entity`. |
| `time_format` | строка | профиль пользователя | Стоковая прошивка: `"12"`- или `"24"`-часовой формат времени последней синхронизации. |
| `charging_threshold` | число | `2` | Оригинальная прошивка: мощность розетки (Вт), с которой консоль считается заряжающейся, если нет `is_charging`. |
| `firmware_entity` | ID объекта | — | С `mode: auto`: объект с состоянием `stock` или `cfw`. См. [Автоопределение прошивки](#автоопределение-прошивки). |
| `stock_entities` | словарь | — | С `mode: auto`: объекты оригинального вида, используются, пока работает оригинальная прошивка. |
| `case` | строка или словарь | — | Чехол поверх консоли (см. [Чехлы](#чехлы)). |
| `entity` | строка | — | Префикс сущностей, например `nintendo_switch`. Каждый ключ сущности разрешается в `<domain>.<prefix>_<suffix>` (см. ниже). |
| `entities` | словарь | — | Явные ID сущностей для каждого ключа; имеют приоритет над префиксом. |
| `name` | строка | `Nintendo Switch` | Название консоли на карточке. |
| `theme` | строка | `oled_white` | Цветовая тема консоли (см. [Цвета консоли](#цвета-консоли)). |
| `colors` | словарь | — | Hex-цвета поверх темы: `left`, `right`, `body`, `buttons`. |
| `power_switch` | ID сущности | — | Сущность вкл./выкл., отображаемая как кнопка **Зарядное устройство** (вызывает `<domain>.toggle`). |
| `hold_action` | словарь | — | Долгое нажатие (или правый клик) на кнопку зарядки (`power_switch`; короткое нажатие по-прежнему переключает розетку): `action: navigate` + `navigation_path` (например, `/lovelace/switch`), `url` + `url_path`, `more-info` + `entity` (по умолчанию `power_switch`) или `none`. Только YAML. |
| `catalog_entity` | ID сущности | — | Сенсор, атрибут `games` которого сопоставляет title ID с названиями. |
| `catalog_script` | ID сущности | — | `script.*`, сохраняющий запись каталога (поля `title_id`, `name`; пустое имя удаляет запись). |
| `language` | строка | Язык Home Assistant, иначе `en` | `en`, `es` или `pt-BR`. |
| `compact` | логический | `false` | Скрывает статистику и панель инструментов. |
| `game_icon_url` | строка | — | Путь или URL с `{title_id}` (16 шестнадцатеричных цифр в верхнем регистре), например `/local/switch_icons/{title_id}.jpg`. Значок запущенной игры рисуется на экране; если файла нет (404), экран остаётся пустым. |
| `image` | строка | `switch-default` | `switch-default` (рисунок), путь `/local/...` или абсолютный URL, заменяющий рисунок. |
| `stats` | список | заряд, состояние, температура, напряжение | До 4 элементов: `entity`, `subtitle` (текст или `stat.voltage`, `stat.temperature`, `stat.health`, `stat.telemetry`…, переводятся), необязательные `icon`, `unit`, `multiply`, `precision`, `suffix`, `max` (верхняя граница; для состояния батареи по умолчанию используется 100, так как новая батарея может показывать чуть больше 100 %). Недоступные показатели скрываются. Только YAML. |
| `stats_title` | строка | `Battery` (показатели по умолчанию) | Заголовок строки показателей. У пользовательских показателей заголовка нет, если он не задан. Только YAML. |
| `actions` | список | нет | Кнопки панели инструментов: `service` (`domain.service`), необязательные `service_data`, `target`, `icon` (по умолчанию `mdi:flash`), `name` или `name_key`. Только YAML. |
| `notify_action` | словарь | — | `service`, необязательные `target`, `service_data`. Принимается и сохраняется редактором; текущая карточка его не использует. Только YAML. |

### Ключи сущностей

При `entity: nintendo_switch` каждый ключ разрешается в указанный ID. Любой из них можно переопределить в `entities`.

| Ключ | ID сущности по умолчанию | Назначение |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | Батарея в заголовке (обязательно) |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | Зарядка в заголовке и строка состояния (обязательно) |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | Показатель по умолчанию |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | Показатель по умолчанию |
| `battery_health` | `sensor.nintendo_switch_battery_health` | Показатель по умолчанию |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | Показатель по умолчанию |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | Строка состояния |
| `current_game` | `sensor.nintendo_switch_current_game` | Название игры |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | Title ID для каталога |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | Значок динамика на панели инструментов, если доступен |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | Только если задан явно в `entities`: помечает запущенную игру как неподтверждённую, пока значение `off` |
| `charger_type` | `sensor.nintendo_switch_charger_type` | Сохранён для совместимости; не отображается |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | Сохранён для совместимости; не отображается |
| `screen` | `sensor.nintendo_switch_screen` | Сохранён для совместимости; не отображается |
| `volume` | `sensor.nintendo_switch_volume` | Сохранён для совместимости; не отображается |
| `player_count` | `sensor.nintendo_switch_player_count` | Сохранён для совместимости; не отображается |

Ключи для стоковой прошивки (задаются в `entities`; см. [Стоковая прошивка](#стоковая-прошивка)): `screen_time_used` (обязательный), `screen_time_remaining`, `screen_time_limit`, `last_sync`, `plug_power`, `active_player`, `in_use`, `last_game`, `games_today`, а также `game_running`, `current_game` и `current_game_id`.

### Примеры

Минимальный вариант для чистого MQTT discovery:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # or es, pt-BR
```

ID сущностей с суффиксом `_2` (используйте ID из **Настройки → Устройства и службы → Объекты**):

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

Кнопка зарядного устройства:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

Тема и цвета:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # the original card's look
colors:                       # optional
  right: "#ff3278"
```

Каталог игр (см. [Каталог игр в Home Assistant](#каталог-игр-в-home-assistant)):

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## Цвета консоли

`theme` выбирает цвета официального издания (по умолчанию `oled_white`). `colors` заменяет любой из них hex-значениями: Joy-Con `left` и `right`, `body` (лицевая панель консоли или весь корпус Lite) и `buttons` (кнопки и стики Lite). Специальные издания передаются только простыми формами, без логотипов и рисунков. `image` полностью заменяет рисунок.

**Nintendo Switch**

| Тема | Название |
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

**Nintendo Switch – модель OLED**

| Тема | Название |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2** (Joy-Con 2 крепятся на магнитах: издания различаются кольцом под каждым стиком и внутренним разъёмом; цвета приблизительные, по пресс-фотографиям)

| Тема | Название |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| Тема | Название |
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

## Стоковая прошивка

Консоль на оригинальной прошивке (без homebrew) не передаёт телеметрию батареи и игр. Карточка всё равно может показывать то, что сообщает сервис родительского контроля Nintendo, через официальную интеграцию Home Assistant [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) и [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras) (текущая игра, активный пользователь, игры за сегодня). Это работает для Switch 2 и для Switch 1 на стоковой прошивке.

- **Заголовок:** время последней синхронизации с Nintendo, активный пользователь с аватаром и кнопка зарядного устройства.
- **Зарядка:** `Charging` / `Not charging` над временем синхронизации. Берётся из `is_charging`, если задан, иначе из розетки: зарядка, пока `plug_power` не ниже `charging_threshold` Вт и `power_switch` включён.
- **Экран:** изображение текущей игры (изображение от Nintendo или ваш собственный значок через `game_icon_url`).
- **Строка экранного времени:** использовано сегодня, осталось, дневной лимит и мощность розетки (`plug_power`, например умная розетка док-станции).
- **Сыграно сегодня:** изображение и минуты каждой игры, в которую играли сегодня.

Во время игры Nintendo загружает данные об использовании примерно каждые 10 минут, поэтому игра появляется с такой задержкой.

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

ID сущностей зависят от имени и языка вашей консоли: выберите их в визуальном редакторе или в **Настройки → Устройства и службы**.

---

## Чехлы

`case` рисует чехол поверх любой модели, не меняя цвета консоли. Только фигуры, без логотипов.

<p align="center"><img src="../../assets/cases.png" alt="Чехол Savage Raven FissionGrip Zelda на Switch 2, OLED, Switch и Lite" width="100%"></p>

| Пресет | Чехол |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · The Legend of Zelda: янтарный бампер, сине-зелёные рукоятки с блёстками, зелёная передняя крышка с диагональными рёбрами |

| Ключ | По умолчанию | Описание |
| --- | --- | --- |
| `preset` | — | Имя пресета. `case: <пресет>` — краткая форма. |
| `cover` | `auto` | Передняя крышка: `auto` (закрыта, пока консоль выключена: нет телеметрии или не используется на оригинальной прошивке), `open` или `closed`. Закрытая крышка скрывает экран. |
| `grips` | `true` | Рукоятки за нижними углами. |
| `thumb_grips` | `false` | Накладки на стики. |
| `button_caps` | `false` | Накладки на кнопки. |
| `colors` | — | Цвета hex: `bumper`, `grip`, `cover`, `caps`. |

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

### Автоопределение прошивки

Консоли, которая загружает и модифицированную, и оригинальную прошивку, хватит одной карточки: `mode: auto` показывает оригинальный вид, пока `firmware_entity` равен `stock`, иначе — вид телеметрии. Настройте объекты обоих видов.

Объект прошивки должен меняться только при положительном признаке. Выключенная консоль ничего не отправляет, и тишина не означает оригинальную прошивку. Шаблон с триггерами сохраняет последнее состояние; хорошо работают два сигнала:

- **Модифицированная прошивка:** счётчик пульса homebrew меняется с одного числа на другое. Сохранённое значение MQTT после перезапуска (`unknown` → значение) не считается.
- **Оригинальная прошивка:** время последней синхронизации с Nintendo сдвигается вперёд. Модифицированная прошивка, блокирующая серверы Nintendo, никогда не синхронизируется.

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

## Кнопка зарядного устройства

Если док-станция или зарядное устройство питается через умную розетку, укажите её сущность в `power_switch` (`switch`, `input_boolean` или `light` в редакторе). Тогда карточка покажет кнопку **Зарядное устройство** в правом верхнем углу заголовка. Она вызывает `<domain>.toggle` для этой сущности (например, `switch.toggle`), становится зелёной, пока розетка включена, и неактивна, пока розетка в состоянии `unavailable` или `unknown`. Без `power_switch` в заголовке отображаются только зарядка и батарея.

---

## Каталог игр в Home Assistant

Храните все названия игр в Home Assistant, а не в `titles.txt` на SD-карте. Иначе homebrew, порты и forwarder'ы отображаются по своему 16-значному title ID, а чтобы отредактировать SD-карту, её нужно извлечь.

1. Скопируйте `home-assistant/titles.txt` из [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) в `/config/nintendo_switch/titles.txt` (официальный список, около 17 700 тайтлов).
2. Скопируйте [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) в `/config/packages/` (packages должны быть включены), исправьте два ID сущностей консоли в начале файла, проверьте конфигурацию и один раз перезапустите Home Assistant. Будут созданы:
   - `script.nintendo_switch_catalog_save` (поля `title_id` и `name`; пустое имя удаляет запись);
   - `sensor.nintendo_switch_game_catalog` (атрибут `games`, восстанавливается после перезапуска);
   - поиск по официальному списку;
   - `sensor.nintendo_switch_current_game_name`: имя из каталога, затем из официального списка, затем имя от консоли, затем title ID.
3. Направьте карточку на них с помощью `entities.current_game`, `catalog_entity` и `catalog_script` (см. [пример](#примеры)).

Когда консоль сообщает тайтл только по ID, карточка показывает «Press and hold to name this game». Удерживайте строку игры (также работают правый клик или Enter), чтобы открыть редактор, введите название и нажмите **Save**. Тот же редактор исправляет или удаляет сохранённое имя, а **Catalog** показывает все записи, так что можно изменить любую, а не только текущую игру. Имя из каталога также имеет приоритет над именем, которое консоль уже знает. Без этих двух параметров карточка работает только на чтение.

### Добавление неопознанной игры

Homebrew, порт, forwarder sphaira или игра, отсутствующая в официальном списке, отображается как 16-значный title ID (например, `05D9D711F4910000`). Чтобы дать ей имя:

1. **Запустите игру на консоли** и дождитесь, пока карточка её покажет: в строке игры будет написано «Press and hold to name this game».
2. **Удерживайте эту строку** (на компьютере щёлкните правой кнопкой или установите на неё фокус и нажмите Enter). Откроется редактор с уже заполненным title ID.
3. **Введите название** так, как хотите его видеть (можно вставить; диакритика и символы вроде ™ допустимы), и нажмите **Save**. Название появится сразу и сохранится после перезапусков.
4. **Необязательно, добавьте значок:** сохраните квадратное изображение как `/config/www/switch_icons/<TITLE ID>.jpg` (см. [Значки игр](#значки-игр)). Оно появится на экране консоли в течение минуты, без перезагрузки.

Полезно знать:

- **Исправление или удаление:** снова удерживайте игру или откройте **Catalog**, чтобы изменить любую запись, даже если эта игра не запущена. Сохранение пустого имени удаляет запись.
- **Forwarder'ы:** title ID forwarder'а sphaira выводится из пути к NRO, а путь чувствителен к регистру. Переименование или перемещение NRO (`dusk.nro` → `Dusk.nro`) даёт новый ID, и игре придётся снова дать имя; держите путь неизменным.
- **Без карточки:** вызовите `script.nintendo_switch_catalog_save` в *Панель разработчика → Действия* с `title_id` и `name`.
- Если строка никогда не предлагает дать игре имя, проверьте, что заданы `catalog_entity` и `catalog_script`; без них карточка работает только на чтение.

### Значки игр

Положите по одному квадратному изображению на тайтл в `/config/www/switch_icons/`, назвав его по title ID (`05D9D711F4910000.jpg`; 256 x 256, как в меню HOME), и задайте `game_icon_url: /local/switch_icons/{title_id}.jpg`. Для forwarder'а sphaira title ID выводится из пути к NRO, поэтому тот же файл значка продолжит работать, если forwarder пересоздать для этого пути. Homebrew NRO уже содержит JPEG-значок 256 x 256 в секции ASET — хорошая отправная точка. Тайтлы без файла просто оставляют экран пустым. Отсутствующий значок запрашивается повторно через минуту (с параметром запроса для обхода кэша, поскольку Home Assistant велит браузерам кэшировать 404 для `/local/` на месяц), так что значок, добавленный позже, появляется без перезагрузки.

---

## Архитектура и технологии

- **[Lit 3](https://lit.dev/) + TypeScript:** карточка (`src/nintendo-switch-card.ts`) и её редактор (`src/editor.ts`) — элементы Lit.
- **Rollup:** собирает всё в один файл, `dist/nintendo-switch-card.js`.
- **Vitest + jsdom:** модульные тесты и тесты рендеринга в `tests/`.
- **Визуальный редактор:** построен на `ha-form` из Home Assistant, загружается по требованию через `loadCardHelpers`, если ещё не зарегистрирован.
- **Рисунок консоли:** SVG генерируется из темы в реальном масштабе (`src/assets/switch-svg.ts`, 1 мм = 2,5 единицы).
- **Скриншоты:** `scripts/screenshot.mjs` рендерит изображения для README с помощью headless Chrome и имитации Home Assistant.
- **GitHub Actions:** lint, проверка типов и тесты (`lint.yml`), проверка HACS (`hacs.yml`) и сборка релиза по тегам `v*` (`release.yml`).

---

## Разработка

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` заново создаёт `assets/card.png`, `assets/card-stock.png` и `assets/themes.png` из собранного бандла с помощью headless Chrome и имитации Home Assistant (задайте `CHROME`, если Chrome находится не по стандартному пути). Запускайте его после `npm run build` при каждом визуальном изменении. Шаги выпуска релиза и правила документации описаны в [docs/MAINTAINING.md](../MAINTAINING.md) (на английском).

---

## Автор и лицензия

Сопровождает **Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

Это производный порт [Nintendo Switch Card от Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). Его исходный код, дизайн и лицензия MIT лежат в основе этой работы; исходное уведомление об авторских правах сохранено в [LICENSE](../../LICENSE), а указание авторства порта находится в [NOTICE.md](../../NOTICE.md).
