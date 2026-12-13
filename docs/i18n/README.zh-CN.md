<div align="center">

<img src="../../assets/logo.png" alt="Nintendo Switch Card 标志" width="96">

# Nintendo Switch Card

**一张用于 Home Assistant 的 Lovelace 卡片，面向 Nintendo Switch 或 Switch 2：通过 MQTT 上报自制软件遥测，或通过 Nintendo 家长控制支持原厂固件。**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#作者与许可证)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <strong>简体中文</strong> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a></p>

</div>

本项目移植自 Hudson Brendon 的 [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card)，并适配了 [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) 发布的原生 MQTT 遥测数据。为保持兼容，卡片类型仍为 `custom:nintendo-switch-card`。原版 Switch Assistant 方案中的串流、通知、远程开关机、音频、手柄和充电器类型功能不包含在此移植版中。

---

## 截图

<table>
  <tr>
    <td align="center" width="30%">
      <img src="../../assets/card.png" alt="显示充电状态、遥测、充电器按钮、当前游戏和电池行的卡片" width="100%"><br/>
      <sub><strong>自制软件遥测</strong><br/>标题栏中的充电状态、遥测和充电器按钮，带游戏图标的主机、当前游戏以及电池行</sub>
    </td>
    <td align="center" width="30%">
      <img src="../../assets/card-stock.png" alt="Switch 2 上的原厂固件模式：上次同步、当前用户、屏幕上的游戏、游戏时间和今天玩过的游戏" width="100%"><br/>
      <sub><strong>原厂固件</strong><br/>Switch 2（塞尔达 40 周年主题）：上次同步、当前用户、屏幕上的游戏、游戏时间以及今天玩过的游戏</sub>
    </td>
    <td align="center" width="40%">
      <img src="../../assets/themes.png" alt="全部 37 种主机配色主题" width="100%"><br/>
      <sub><strong>主机配色</strong><br/>全部 37 种主题：原版机型、OLED 机型、Lite 和 Switch 2</sub>
    </td>
  </tr>
</table>

---

## 主要功能

- **简洁的标题栏：** 显示充电状态和电量百分比，右上角还有一个可选的 **充电器** 按钮（`power_switch`），用于切换为底座或充电器供电的智能插座。
- **原厂固件模式：** 无需自制软件，卡片即可显示 Nintendo 家长控制掌握的信息：已用、剩余和上限游戏时间，插座功率，带头像的当前用户，正在玩的游戏（其图片显示在屏幕上），以及今天玩过的游戏。需要 Home Assistant 官方集成以及 [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras)。见[原厂固件](#原厂固件)。
- **保护壳：** 在主机上绘制你的保护壳：边框、握把、摇杆帽和按键帽，以及在主机关闭时合上的前盖。参见[保护壳](#保护壳)。
- **真实比例的主机：** 主机以真实比例的 SVG 绘制（原版机型、OLED 机型、Lite 和 Switch 2）。
- **37 种配色主题：** `theme` 选择一款官方版本；`colors` 可用自定义十六进制颜色覆盖 `left` 和 `right` Joy-Con、`body` 以及 Lite 的 `buttons`。
- **可视化编辑器：** 使用 Home Assistant 自带的表单（`ha-form`）编辑除 `stats`、`actions` 和 `notify_action` 之外的所有选项，这三项仍需在 YAML 模式下设置。
- **屏幕上的游戏图标：** `game_icon_url` 会像 HOME 菜单图块一样，在主机屏幕上绘制正在运行的游戏图标；没有图标的游戏保持素色屏幕。
- **Home Assistant 中的游戏目录：** 长按当前游戏即可为自制软件、移植作品或未知游戏命名，或更正名称，无需取出 SD 卡。官方名称来自 Switch HA Native 附带的列表，由 [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) 查询。
- **实体覆盖：** 支持在清理 MQTT 自动发现后带有 `_2` 等后缀的实体 ID。
- **电池行：** 在“电池”标题下显示电池的电量、健康度（上限 100 %）、温度和电压，样式与标题栏一致（图标 + 数值，悬停显示名称）。遥测心跳位于标题栏中。
- **三种语言：** 界面支持英语、西班牙语和巴西葡萄牙语。
- **无多余元素：** 除非配置了 `actions` 或存在可用的音频实体，否则不显示刷新按钮、菜单或工具栏。

---

## 安装与要求

**要求**

- Home Assistant 2024.1 或更高版本（已在 2026.12.0 上测试）。
- 一台运行 [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) 的 Nintendo Switch，它通过 MQTT 自动发现将主机遥测数据发布到 Home Assistant。卡片只读取这些实体。

### HACS

1. 在 HACS 中打开菜单 → **Custom repositories**，添加 `https://github.com/rachosol/nintendo-switch-card`，类型选择 **Dashboard**。
2. 下载 **Nintendo Switch Card** 并刷新浏览器。
3. 将卡片添加到仪表盘（**添加卡片 → Nintendo Switch Card**，或使用下面的 YAML）。

### 手动安装

1. 从[最新版本](https://github.com/rachosol/nintendo-switch-card/releases/latest)下载 `nintendo-switch-card.js`。
2. 将其复制到 Home Assistant 的 `/config/www/`。
3. 在 **设置 → 仪表盘 → 资源** 中将 `/local/nintendo-switch-card.js` 添加为 JavaScript 模块。
4. 将卡片添加到仪表盘。

---

## 配置

除 `stats`、`actions` 和 `notify_action` 外，所有选项都可以在可视化编辑器（**编辑卡片**）中设置；下面的 YAML 与之等效。必须提供 `entity`（前缀），或同时提供 `entities.battery_level` 和 `entities.is_charging`。

### 选项

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | 字符串 | — | `custom:nintendo-switch-card` |
| `mode` | 字符串 | 自动 | `telemetry`（自制软件）或 `stock`（原厂固件）。自动：设置了 `entities.screen_time_used` 且没有 `battery_level` 时为 `stock`。 `auto`：跟随 `firmware_entity`。 |
| `time_format` | 字符串 | 用户资料 | 原厂固件：上次同步时间使用 `"12"` 或 `"24"` 小时制。 |
| `charging_threshold` | 数字 | `2` | 原厂固件：未设置 `is_charging` 时，插座功率（W）达到该值即视为正在充电。 |
| `firmware_entity` | 实体 ID | — | 配合 `mode: auto`：状态为 `stock` 或 `cfw` 的实体。参见[自动识别固件](#自动识别固件)。 |
| `stock_entities` | 映射 | — | 配合 `mode: auto`：原厂视图的实体，在原厂固件下使用。 |
| `case` | 字符串或映射 | — | 绘制在主机上的保护壳（参见[保护壳](#保护壳)）。 |
| `entity` | 字符串 | — | 实体前缀，例如 `nintendo_switch`。每个实体键解析为 `<domain>.<prefix>_<suffix>`（见下文）。 |
| `entities` | 映射 | — | 按实体键指定的显式实体 ID，优先于前缀。 |
| `name` | 字符串 | `Nintendo Switch` | 卡片上显示的主机名称。 |
| `theme` | 字符串 | `oled_white` | 主机配色主题（见[主机配色](#主机配色)）。 |
| `colors` | 映射 | — | 叠加在主题之上的十六进制颜色：`left`、`right`、`body`、`buttons`。 |
| `power_switch` | 实体 ID | — | 显示为 **充电器** 按钮的开关实体（调用 `<domain>.toggle`）。 |
| `hold_action` | 映射 | — | 长按（或右键单击）充电器按钮（`power_switch`；轻点仍切换插座）：`action: navigate` + `navigation_path`（如 `/lovelace/switch`）、`url` + `url_path`、`more-info` + `entity`（默认 `power_switch`）或 `none`。仅 YAML。 |
| `catalog_entity` | 实体 ID | — | 传感器，其 `games` 属性将 Title ID 映射为名称。 |
| `catalog_script` | 实体 ID | — | 保存目录条目的 `script.*`（字段 `title_id`、`name`；名称为空则删除）。 |
| `language` | 字符串 | Home Assistant 的语言，否则为 `en` | `en`、`es` 或 `pt-BR`。 |
| `compact` | 布尔值 | `false` | 隐藏统计项和工具栏。 |
| `game_icon_url` | 字符串 | — | 包含 `{title_id}`（16 位大写十六进制数字）的路径或 URL，例如 `/local/switch_icons/{title_id}.jpg`。正在运行的游戏图标会绘制在屏幕上；文件不存在（404）时保持素色屏幕。 |
| `image` | 字符串 | `switch-default` | `switch-default`（绘制图）、`/local/...` 路径或替换绘制图的绝对 URL。 |
| `stats` | 列表 | 电量、健康度、温度、电压 | 最多 4 项：`entity`、`subtitle`（文本，或 `stat.voltage`、`stat.temperature`、`stat.health`、`stat.telemetry`…，会被翻译），以及可选的 `icon`、`unit`、`multiply`、`precision`、`suffix`、`max`（上限；默认的电池健康度使用 100，因为新电池可能报告略高于 100 %）。不可用的统计项会被隐藏。仅限 YAML。 |
| `stats_title` | 字符串 | `Battery`（默认统计项） | 统计行的标题。自定义统计项除非设置，否则没有标题。仅限 YAML。 |
| `actions` | 列表 | 无 | 工具栏按钮：`service`（`domain.service`），以及可选的 `service_data`、`target`、`icon`（默认 `mdi:flash`）、`name` 或 `name_key`。仅限 YAML。 |
| `notify_action` | 映射 | — | `service`，以及可选的 `target`、`service_data`。编辑器会接受并保留它；当前卡片不使用。仅限 YAML。 |

### 实体键

使用 `entity: nintendo_switch` 时，每个键会解析为所示的 ID。任何一个都可以在 `entities` 下覆盖。

| 键 | 默认实体 ID | 用途 |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | 标题栏电量（必需） |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | 标题栏充电状态和状态行（必需） |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | 默认统计项 |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | 默认统计项 |
| `battery_health` | `sensor.nintendo_switch_battery_health` | 默认统计项 |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | 默认统计项 |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | 状态行 |
| `current_game` | `sensor.nintendo_switch_current_game` | 游戏名称 |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | 用于目录的 Title ID |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | 可用时在工具栏显示扬声器图标 |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | 仅在 `entities` 下显式设置时生效：为 `off` 时将正在运行的游戏标记为未确认 |
| `charger_type` | `sensor.nintendo_switch_charger_type` | 为兼容而保留；不显示 |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | 为兼容而保留；不显示 |
| `screen` | `sensor.nintendo_switch_screen` | 为兼容而保留；不显示 |
| `volume` | `sensor.nintendo_switch_volume` | 为兼容而保留；不显示 |
| `player_count` | `sensor.nintendo_switch_player_count` | 为兼容而保留；不显示 |

原厂固件的键（在 `entities` 下设置；见[原厂固件](#原厂固件)）：`screen_time_used`（必需）、`screen_time_remaining`、`screen_time_limit`、`last_sync`、`plug_power`、`active_player`、`in_use`、`last_game`、`games_today`，以及 `game_running`、`current_game` 和 `current_game_id`。

### 示例

最简配置，适用于干净的 MQTT 自动发现：

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # or es, pt-BR
```

带 `_2` 后缀的实体 ID（使用 **设置 → 设备与服务 → 实体** 中列出的 ID）：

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

充电器按钮：

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

主题与颜色：

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # the original card's look
colors:                       # optional
  right: "#ff3278"
```

游戏目录（见 [Home Assistant 中的游戏目录](#home-assistant-中的游戏目录)）：

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## 主机配色

`theme` 选择某个官方版本的配色（默认 `oled_white`）。`colors` 可用十六进制值覆盖其中任意颜色：`left` 和 `right` Joy-Con、`body`（主机正面，或 Lite 的整个外壳）以及 `buttons`（Lite 的按键和摇杆）。特别版仅用简单形状示意，不含标志或图案。设置 `image` 会完全替换绘制图。

**Nintendo Switch**

| 主题 | 名称 |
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

**Nintendo Switch – OLED 机型**

| 主题 | 名称 |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2**（Joy-Con 2 通过磁吸连接：各版本的区别在于每根摇杆下方的圆环和内侧接口；颜色根据新闻图片近似得出）

| 主题 | 名称 |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| 主题 | 名称 |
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

## 原厂固件

运行原厂固件（未安装自制软件）的主机没有电池或游戏遥测。卡片仍然可以通过 Home Assistant 官方的 [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) 集成和 [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras)（当前游戏、当前用户、今天的游戏），显示 Nintendo 家长控制服务上报的信息。适用于 Switch 2，以及运行原厂固件的 Switch 1。

- **标题栏：** 与 Nintendo 上次同步的时间、带头像的当前用户以及充电器按钮。
- **充电：** 同步时间上方显示 `Charging` / `Not charging`。若设置了 `is_charging` 则以其为准，否则看插座：`power_switch` 开启且 `plug_power` 达到 `charging_threshold` 瓦时为充电中。
- **屏幕：** 正在玩的游戏的图片（Nintendo 提供的图片，或通过 `game_icon_url` 使用你自己的图标）。
- **游戏时间行：** 今日已用、剩余、每日上限和插座功率（`plug_power`，例如底座的智能插座）。
- **今天玩过：** 今天玩过的每款游戏的图片和分钟数。

玩游戏时 Nintendo 大约每 10 分钟上传一次使用数据，因此游戏会延迟相应的时间才显示。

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

实体 ID 取决于主机的名称和语言：请在可视化编辑器中或在 **设置 → 设备与服务** 中选择。

---

## 保护壳

`case` 可在任意机型上绘制保护壳，不改变主机配色。仅为图形，不含标志。

<p align="center"><img src="../../assets/cases.png" alt="Savage Raven FissionGrip 塞尔达保护壳套在 Switch 2、OLED、Switch 和 Lite 上" width="100%"></p>

| 预设 | 保护壳 |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · 塞尔达传说：琥珀色边框、带闪粉的青绿色握把、带斜向凸纹的绿色前盖 |

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `preset` | — | 预设名称。`case: <预设>` 为简写。 |
| `cover` | `auto` | 前盖：`auto`（主机关闭时合上：无遥测数据，或原厂固件下未在使用）、`open` 或 `closed`。合上的前盖会遮住屏幕。 |
| `grips` | `true` | 底角后方的握把。 |
| `thumb_grips` | `false` | 摇杆帽。 |
| `button_caps` | `false` | 按键帽。 |
| `colors` | — | 十六进制颜色：`bumper`、`grip`、`cover`、`caps`。 |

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

### 自动识别固件

同时启动自制固件和原厂固件的主机可以只用一张卡片：当 `firmware_entity` 为 `stock` 时，`mode: auto` 显示原厂视图，否则显示遥测视图。请配置两种视图的实体。

固件实体只应在有正面证据时改变。关机的主机什么也不发送，沉默并不代表原厂固件。基于触发器的模板会保留上一次的状态；以下两个信号很可靠：

- **自制固件：** 自制软件的心跳计数器从一个数字变为另一个数字。重启后 MQTT 保留的值（`unknown` → 值）不算。
- **原厂固件：** 与任天堂最后同步的时间向前推进。屏蔽任天堂服务器的自制固件永远不会同步。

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

## 充电器按钮

如果底座或充电器通过智能插座供电，请将 `power_switch` 设置为该插座的实体（在编辑器中可选 `switch`、`input_boolean` 或 `light`）。卡片随后会在标题栏右上角显示一个 **充电器** 按钮。它会对该实体调用 `<domain>.toggle`（例如 `switch.toggle`），插座开启时变为绿色，插座为 `unavailable` 或 `unknown` 时按钮禁用。未设置 `power_switch` 时，标题栏只显示充电状态和电量。

---

## Home Assistant 中的游戏目录

将所有游戏名称保存在 Home Assistant 中，而不是 SD 卡上的 `titles.txt`。否则，自制软件、移植作品和 forwarder 只会显示 16 位 Title ID，而编辑 SD 卡又必须将其取出。

1. 将 [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) 中的 `home-assistant/titles.txt` 复制到 `/config/nintendo_switch/titles.txt`（官方列表，约 17,700 个游戏）。
2. 将 [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) 复制到 `/config/packages/`（需启用 packages），修改文件顶部的两个主机实体 ID，检查配置并重启 Home Assistant 一次。它会创建：
   - `script.nintendo_switch_catalog_save`（字段 `title_id` 和 `name`；名称为空则删除条目）；
   - `sensor.nintendo_switch_game_catalog`（属性 `games`，重启后恢复）；
   - 官方列表查询；
   - `sensor.nintendo_switch_current_game_name`：依次使用目录名称、官方列表、主机提供的名称，最后是 Title ID。
3. 通过 `entities.current_game`、`catalog_entity` 和 `catalog_script` 将卡片指向它们（见[示例](#示例)）。

当主机只上报游戏的 ID 时，卡片会显示 “Press and hold to name this game”。长按游戏行（也可右键或按 Enter）打开编辑器，输入名称后点击 **Save**。同一个编辑器可以更正或删除已保存的名称，**Catalog** 则列出所有条目，任何条目都可编辑，而不仅限于当前游戏。目录中的名称也会覆盖主机已知的名称。未设置这两个选项时，卡片为只读。

### 添加未识别的游戏

自制软件、移植作品、sphaira forwarder 或官方列表中没有的游戏会显示为 16 位 Title ID（例如 `05D9D711F4910000`）。为其命名的步骤如下：

1. **在主机上启动游戏**，等待卡片显示它：游戏行会显示 “Press and hold to name this game”。
2. **长按该行**（在电脑上可右键，或将焦点移到该行后按 Enter）。编辑器打开时已填好 Title ID。
3. **输入名称**，即你希望看到的样子（可以粘贴；重音符号和 ™ 等符号都可以），然后点击 **Save**。名称会立即显示，并在重启后保留。
4. **可选，添加图标：** 将一张正方形图片保存为 `/config/www/switch_icons/<TITLE ID>.jpg`（见[游戏图标](#游戏图标)）。一分钟内就会出现在主机屏幕上，无需刷新。

注意事项：

- **更正或删除：** 再次长按游戏，或打开 **Catalog** 编辑任意条目，即使该游戏没有运行。保存空名称会删除条目。
- **Forwarder：** sphaira forwarder 的 Title ID 由 NRO 路径推导而来，且路径区分大小写。重命名或移动 NRO（`dusk.nro` → `Dusk.nro`）会产生新的 ID，需要重新命名游戏；请保持路径不变。
- **不使用卡片：** 在 *开发者工具 → 动作* 中调用 `script.nintendo_switch_catalog_save`，传入 `title_id` 和 `name`。
- 如果游戏行始终不提示命名，请检查是否设置了 `catalog_entity` 和 `catalog_script`；未设置时卡片为只读。

### 游戏图标

在 `/config/www/switch_icons/` 中为每个游戏放一张正方形图片，以其 Title ID 命名（`05D9D711F4910000.jpg`；与 HOME 菜单一样为 256 x 256），并设置 `game_icon_url: /local/switch_icons/{title_id}.jpg`。对于 sphaira forwarder，Title ID 由 NRO 路径推导，因此为同一路径重新创建 forwarder 时，同一个图标文件依然有效。自制 NRO 的 ASET 段中已带有一个 256 x 256 的 JPEG 图标，可作为不错的起点。没有图标文件的游戏保持素色屏幕。缺失的图标会在一分钟后重新请求（带有绕过缓存的查询参数，因为 Home Assistant 会让浏览器将 `/local/` 的 404 缓存一个月），因此之后添加的图标无需刷新即可显示。

---

## 架构与技术栈

- **[Lit 3](https://lit.dev/) + TypeScript：** 卡片（`src/nintendo-switch-card.ts`）及其编辑器（`src/editor.ts`）均为 Lit 元素。
- **Rollup：** 将所有内容打包为单个文件 `dist/nintendo-switch-card.js`。
- **Vitest + jsdom：** 单元测试和渲染测试位于 `tests/`。
- **可视化编辑器：** 基于 Home Assistant 的 `ha-form` 构建，尚未注册时通过 `loadCardHelpers` 按需加载。
- **主机绘制：** SVG 根据主题以真实比例生成（`src/assets/switch-svg.ts`，1 mm = 2.5 单位）。
- **截图：** `scripts/screenshot.mjs` 使用无头 Chrome 和模拟的 Home Assistant 渲染 README 中的图片。
- **GitHub Actions：** lint、类型检查和测试（`lint.yml`），HACS 验证（`hacs.yml`），以及在 `v*` 标签上构建发布版本（`release.yml`）。

---

## 开发

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` 使用无头 Chrome 和模拟的 Home Assistant，从构建好的包重新生成 `assets/card.png`、`assets/card-stock.png` 和 `assets/themes.png`（如果 Chrome 不在默认路径，请设置 `CHROME`）。每次视觉改动后，请在 `npm run build` 之后运行它。发布步骤和文档规则见 [docs/MAINTAINING.md](../MAINTAINING.md)（英文）。

---

## 作者与许可证

由 **Ramiro Choperena** 维护 — [github.com/rachosol](https://github.com/rachosol)

本项目是 [Hudson Brendon 的 Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) 的衍生移植版。其源代码、设计和 MIT 许可证是本项目的基础；原始版权声明保留在 [LICENSE](../../LICENSE) 中，移植署名见 [NOTICE.md](../../NOTICE.md)。
