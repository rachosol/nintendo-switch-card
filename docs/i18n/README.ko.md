<div align="center">

<img src="../../assets/logo.png" alt="Nintendo Switch Card 로고" width="96">

# Nintendo Switch Card

**Nintendo Switch 또는 Switch 2용 Home Assistant Lovelace 카드: MQTT를 통한 홈브루 텔레메트리, 또는 Nintendo 자녀 보호 기능을 통한 순정 펌웨어 지원.**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#작성자-및-라이선스)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <strong>한국어</strong> · <a href="README.ru.md">Русский</a></p>

</div>

Hudson Brendon의 [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card)를 포팅한 것으로, [Switch HA Native](https://github.com/rachosol/switch-ha-native-port)가 게시하는 네이티브 MQTT 텔레메트리에 맞게 수정했습니다. 호환성을 위해 카드 유형은 여전히 `custom:nintendo-switch-card`입니다. 원래 Switch Assistant 구성의 스트리밍, 알림, 원격 전원, 오디오, 컨트롤러, 충전기 유형 기능은 이 포팅에 포함되지 않습니다.

---

## 스크린샷

<table>
  <tr>
    <td align="center" width="30%">
      <img src="../../assets/card.png" alt="충전 상태, 텔레메트리, 충전기 버튼, 현재 게임, 배터리 행이 표시된 카드" width="100%"><br/>
      <sub><strong>홈브루 텔레메트리</strong><br/>헤더의 충전 상태, 텔레메트리, 충전기 버튼, 게임 아이콘이 있는 콘솔, 현재 게임, 배터리 행</sub>
    </td>
    <td align="center" width="30%">
      <img src="../../assets/card-stock.png" alt="Switch 2의 순정 펌웨어 모드: 마지막 동기화, 활성 사용자, 화면 속 게임, 플레이 시간, 오늘 플레이한 게임" width="100%"><br/>
      <sub><strong>순정 펌웨어</strong><br/>Switch 2(젤다 40주년 테마): 마지막 동기화, 활성 사용자, 화면 속 게임, 플레이 시간, 오늘 플레이한 게임</sub>
    </td>
    <td align="center" width="40%">
      <img src="../../assets/themes.png" alt="콘솔 색상 테마 37종 전체" width="100%"><br/>
      <sub><strong>콘솔 색상</strong><br/>37종 테마 전체: 오리지널 모델, OLED 모델, Lite, Switch 2</sub>
    </td>
  </tr>
</table>

---

## 주요 기능

- **깔끔한 헤더:** 충전 상태와 배터리 잔량(%)에 더해, 오른쪽 위에 선택 사항인 **충전기** 버튼(`power_switch`)을 표시해 독이나 충전기에 전원을 공급하는 스마트 플러그를 켜고 끌 수 있습니다.
- **순정 펌웨어 모드:** 홈브루 없이도 Nintendo 자녀 보호 기능이 아는 정보를 보여 줍니다: 사용한 플레이 시간, 남은 시간과 제한, 플러그 전력, 아바타가 있는 활성 사용자, 화면에 이미지로 표시되는 플레이 중인 게임, 오늘 플레이한 게임. Home Assistant 공식 통합과 [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras)가 필요합니다. [순정 펌웨어](#순정-펌웨어)를 참조하세요.
- **케이스:** 콘솔 위에 케이스를 그립니다: 범퍼, 그립, 스틱·버튼 캡, 콘솔이 꺼져 있는 동안 닫히는 전면 커버. [케이스](#케이스) 참고.
- **실제 비율의 콘솔:** 콘솔은 실제 축척의 SVG로 그려집니다(오리지널 모델, OLED 모델, Lite, Switch 2).
- **37가지 색상 테마:** `theme`으로 공식 에디션을 고르고, `colors`로 `left`·`right` Joy-Con, `body`, Lite의 `buttons`를 원하는 16진수 색상으로 덮어쓸 수 있습니다.
- **시각적 편집기:** Home Assistant 기본 양식(`ha-form`)으로 `stats`, `actions`, `notify_action`을 제외한 모든 옵션을 편집합니다. 이 세 가지는 YAML 모드에서 설정합니다.
- **화면의 게임 아이콘:** `game_icon_url`은 HOME 메뉴 타일처럼 실행 중인 게임의 아이콘을 콘솔 화면에 그립니다. 아이콘이 없는 게임은 기본 화면을 유지합니다.
- **Home Assistant의 게임 카탈로그:** 현재 게임을 길게 눌러 SD 카드를 빼지 않고도 홈브루, 포팅작, 알 수 없는 타이틀에 이름을 붙이거나 이름을 수정할 수 있습니다. 공식 이름은 Switch HA Native에 포함된 목록에서 가져오며 [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml)이 조회합니다.
- **엔티티 재정의:** MQTT 검색 정리 후 `_2` 같은 접미사가 붙은 엔티티 ID에서도 작동합니다.
- **배터리 행:** 배터리의 충전량, 상태(최대 100 %), 온도, 전압을 "배터리" 제목 아래에 헤더와 같은 방식(아이콘 + 값, 마우스를 올리면 이름)으로 표시합니다. 텔레메트리 하트비트는 헤더에 있습니다.
- **3개 언어:** 영어, 스페인어, 브라질 포르투갈어 UI를 지원합니다.
- **군더더기 없음:** `actions`를 구성하거나 오디오 엔티티가 있을 때를 제외하면 새로 고침 버튼, 메뉴, 도구 모음이 없습니다.

---

## 설치 및 요구 사항

**요구 사항**

- Home Assistant 2024.1 이상(2026.12.0에서 테스트됨).
- [Switch HA Native](https://github.com/rachosol/switch-ha-native-port)를 실행하는 Nintendo Switch. 콘솔 텔레메트리를 MQTT 검색을 통해 Home Assistant에 게시합니다. 카드는 해당 엔티티를 읽기만 합니다.

### HACS

1. HACS에서 메뉴 → **Custom repositories**를 열고 `https://github.com/rachosol/nintendo-switch-card`를 유형 **Dashboard**로 추가합니다.
2. **Nintendo Switch Card**를 다운로드하고 브라우저를 새로 고칩니다.
3. 대시보드에 카드를 추가합니다(**카드 추가 → Nintendo Switch Card** 또는 아래 YAML).

### 수동 설치

1. [최신 릴리스](https://github.com/rachosol/nintendo-switch-card/releases/latest)에서 `nintendo-switch-card.js`를 다운로드합니다.
2. Home Assistant의 `/config/www/`에 복사합니다.
3. **설정 → 대시보드 → 리소스**에서 `/local/nintendo-switch-card.js`를 JavaScript 모듈로 추가합니다.
4. 대시보드에 카드를 추가합니다.

---

## 구성

`stats`, `actions`, `notify_action`을 제외한 모든 항목은 시각적 편집기(**카드 편집**)에서 설정할 수 있으며, 아래 YAML과 동일합니다. `entity`(접두사) 또는 `entities.battery_level`과 `entities.is_charging` 둘 다가 필요합니다.

### 옵션

| 옵션 | 유형 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `type` | 문자열 | — | `custom:nintendo-switch-card` |
| `mode` | 문자열 | 자동 | `telemetry`(홈브루) 또는 `stock`(순정 펌웨어). 자동: `entities.screen_time_used`가 설정되어 있고 `battery_level`이 없으면 `stock`. `auto`: `firmware_entity`를 따릅니다. |
| `time_format` | 문자열 | 사용자 프로필 | 순정 펌웨어: 마지막 동기화 시각을 `"12"`시간제 또는 `"24"`시간제로 표시. |
| `charging_threshold` | 숫자 | `2` | 순정 펌웨어: `is_charging`이 없을 때 플러그 전력(W)이 이 값 이상이면 충전 중으로 봅니다. |
| `firmware_entity` | 엔티티 ID | — | `mode: auto`에서 사용: 상태가 `stock` 또는 `cfw`인 엔티티. [펌웨어 자동 감지](#펌웨어-자동-감지) 참고. |
| `stock_entities` | 맵 | — | `mode: auto`에서 사용: 순정 화면의 엔티티로, 순정 펌웨어일 때 사용합니다. |
| `case` | 문자열 또는 맵 | — | 콘솔 위에 그리는 케이스([케이스](#케이스) 참고). |
| `entity` | 문자열 | — | 엔티티 접두사(예: `nintendo_switch`). 각 엔티티 키는 `<domain>.<prefix>_<suffix>`로 해석됩니다(아래 참조). |
| `entities` | 맵 | — | 엔티티 키별 명시적 엔티티 ID. 접두사보다 우선합니다. |
| `name` | 문자열 | `Nintendo Switch` | 카드에 표시되는 콘솔 이름. |
| `theme` | 문자열 | `oled_white` | 콘솔 색상 테마([콘솔 색상](#콘솔-색상) 참조). |
| `colors` | 맵 | — | 테마 위에 적용하는 16진수 색상: `left`, `right`, `body`, `buttons`. |
| `power_switch` | 엔티티 ID | — | **충전기** 버튼으로 표시되는 켜기/끄기 엔티티(`<domain>.toggle` 호출). |
| `hold_action` | 맵 | — | 충전기 버튼을 길게 누르기(또는 오른쪽 클릭)(`power_switch`; 탭하면 계속 플러그를 켜고 끔): `action: navigate` + `navigation_path`(예: `/lovelace/switch`), `url` + `url_path`, `more-info` + `entity`(기본값 `power_switch`) 또는 `none`. YAML 전용. |
| `catalog_entity` | 엔티티 ID | — | `games` 속성으로 타이틀 ID를 이름에 매핑하는 센서. |
| `catalog_script` | 엔티티 ID | — | 카탈로그 항목을 저장하는 `script.*`(필드 `title_id`, `name`; 이름이 비어 있으면 삭제). |
| `language` | 문자열 | Home Assistant 언어, 없으면 `en` | `en`, `es` 또는 `pt-BR`. |
| `compact` | 불리언 | `false` | 통계와 도구 모음을 숨깁니다. |
| `game_icon_url` | 문자열 | — | `{title_id}`(대문자 16진수 16자리)를 포함한 경로 또는 URL(예: `/local/switch_icons/{title_id}.jpg`). 실행 중인 게임의 아이콘이 화면에 그려지며, 파일이 없으면(404) 기본 화면을 유지합니다. |
| `image` | 문자열 | `switch-default` | `switch-default`(그림), `/local/...` 경로, 또는 그림을 대체하는 절대 URL. |
| `stats` | 목록 | 충전량, 상태, 온도, 전압 | 최대 4개 항목: `entity`, `subtitle`(텍스트, 또는 번역되는 `stat.voltage`, `stat.temperature`, `stat.health`, `stat.telemetry`…), 선택 사항 `icon`, `unit`, `multiply`, `precision`, `suffix`, `max`(상한; 새 배터리는 100 %를 약간 넘게 보고할 수 있어 기본 배터리 상태는 100을 사용). 사용할 수 없는 통계는 숨겨집니다. YAML 전용. |
| `stats_title` | 문자열 | `Battery`(기본 통계) | 통계 행의 제목. 사용자 정의 통계는 설정하지 않으면 제목이 없습니다. YAML 전용. |
| `actions` | 목록 | 없음 | 도구 모음 버튼: `service`(`domain.service`), 선택 사항 `service_data`, `target`, `icon`(기본값 `mdi:flash`), `name` 또는 `name_key`. YAML 전용. |
| `notify_action` | 맵 | — | `service`, 선택 사항 `target`, `service_data`. 편집기가 받아들이고 보존하지만 현재 카드는 사용하지 않습니다. YAML 전용. |

### 엔티티 키

`entity: nintendo_switch`를 사용하면 각 키는 표시된 ID로 해석됩니다. 어느 것이든 `entities`에서 재정의할 수 있습니다.

| 키 | 기본 엔티티 ID | 용도 |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | 헤더 배터리(필수) |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | 헤더 충전 표시 및 상태 줄(필수) |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | 기본 통계 |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | 기본 통계 |
| `battery_health` | `sensor.nintendo_switch_battery_health` | 기본 통계 |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | 기본 통계 |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | 상태 줄 |
| `current_game` | `sensor.nintendo_switch_current_game` | 게임 이름 |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | 카탈로그용 타이틀 ID |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | 사용 가능할 때 도구 모음에 스피커 아이콘 표시 |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | `entities`에서 명시적으로 설정한 경우에만: `off`인 동안 실행 중인 게임을 미확인으로 표시 |
| `charger_type` | `sensor.nintendo_switch_charger_type` | 호환성을 위해 유지; 표시되지 않음 |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | 호환성을 위해 유지; 표시되지 않음 |
| `screen` | `sensor.nintendo_switch_screen` | 호환성을 위해 유지; 표시되지 않음 |
| `volume` | `sensor.nintendo_switch_volume` | 호환성을 위해 유지; 표시되지 않음 |
| `player_count` | `sensor.nintendo_switch_player_count` | 호환성을 위해 유지; 표시되지 않음 |

순정 펌웨어용 키(`entities`에서 설정; [순정 펌웨어](#순정-펌웨어) 참조): `screen_time_used`(필수), `screen_time_remaining`, `screen_time_limit`, `last_sync`, `plug_power`, `active_player`, `in_use`, `last_game`, `games_today`, 그리고 `game_running`, `current_game`, `current_game_id`.

### 예시

최소 구성(깨끗한 MQTT 검색의 경우):

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # or es, pt-BR
```

`_2` 접미사가 붙은 엔티티 ID(**설정 → 기기 및 서비스 → 구성요소**에 나열된 ID 사용):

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

충전기 버튼:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

테마와 색상:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # the original card's look
colors:                       # optional
  right: "#ff3278"
```

게임 카탈로그([Home Assistant의 게임 카탈로그](#home-assistant의-게임-카탈로그) 참조):

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## 콘솔 색상

`theme`은 공식 에디션의 색상을 선택합니다(기본값 `oled_white`). `colors`는 그중 어떤 것이든 16진수 값으로 덮어씁니다: `left`와 `right` Joy-Con, `body`(콘솔 전면 또는 Lite의 외장 전체), `buttons`(Lite의 버튼과 스틱). 특별 에디션은 로고나 아트워크 없이 단순한 형태로만 표현합니다. `image`를 지정하면 그림 전체가 대체됩니다.

**Nintendo Switch**

| 테마 | 이름 |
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

**Nintendo Switch – OLED 모델**

| 테마 | 이름 |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2**(Joy-Con 2는 자석으로 부착: 에디션은 각 스틱 아래의 링과 안쪽 커넥터로 구분되며, 색상은 보도 사진을 바탕으로 한 근사값입니다)

| 테마 | 이름 |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| 테마 | 이름 |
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

## 순정 펌웨어

순정 펌웨어(홈브루 없음) 콘솔에는 배터리나 게임 텔레메트리가 없습니다. 그래도 카드는 Home Assistant 공식 [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) 통합과 [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras)(현재 게임, 활성 사용자, 오늘의 게임)를 통해 Nintendo 자녀 보호 서비스가 보고하는 정보를 표시할 수 있습니다. Switch 2와 순정 펌웨어를 사용하는 Switch 1에서 작동합니다.

- **헤더:** Nintendo와의 마지막 동기화 시각, 아바타가 있는 활성 사용자, 충전기 버튼.
- **충전:** 동기화 시각 위에 `Charging` / `Not charging`을 표시합니다. `is_charging`이 있으면 그 값을, 없으면 플러그를 봅니다: `power_switch`가 켜져 있고 `plug_power`가 `charging_threshold` W 이상이면 충전 중입니다.
- **화면:** 플레이 중인 게임의 이미지(Nintendo의 이미지 또는 `game_icon_url`을 통한 자체 아이콘).
- **플레이 시간 행:** 오늘 사용한 시간, 남은 시간, 일일 제한, 플러그 전력(`plug_power`, 예: 독의 스마트 플러그).
- **오늘 플레이:** 오늘 플레이한 각 게임의 이미지와 플레이 시간(분).

Nintendo는 게임을 플레이하는 동안 약 10분마다 사용 기록을 업로드하므로 게임은 그만큼 늦게 표시됩니다.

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

엔티티 ID는 콘솔 이름과 언어에 따라 다릅니다. 시각적 편집기 또는 **설정 → 기기 및 서비스**에서 선택하세요.

---

## 케이스

`case`는 콘솔 색상을 바꾸지 않고 모든 모델 위에 케이스를 그립니다. 도형만 사용하며 로고는 없습니다.

<p align="center"><img src="../../assets/cases.png" alt="Switch 2, OLED, Switch, Lite에 씌운 Savage Raven FissionGrip 젤다 케이스" width="100%"></p>

| 프리셋 | 케이스 |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · 젤다의 전설: 호박색 범퍼, 반짝이가 든 청록색 그립, 대각선 리브가 있는 초록색 전면 커버 |

| 키 | 기본값 | 설명 |
| --- | --- | --- |
| `preset` | — | 프리셋 이름. `case: <프리셋>`은 짧은 형식입니다. |
| `cover` | `auto` | 전면 커버: `auto`(콘솔이 꺼져 있는 동안 닫힘: 텔레메트리 없음, 또는 순정 펌웨어에서 사용 안 함), `open`, `closed`. 닫힌 커버는 화면을 가립니다. |
| `grips` | `true` | 아래쪽 모서리 뒤의 그립. |
| `thumb_grips` | `false` | 스틱 캡. |
| `button_caps` | `false` | 버튼 캡. |
| `colors` | — | 16진 색상: `bumper`, `grip`, `cover`, `caps`. |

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

### 펌웨어 자동 감지

커스텀 펌웨어와 순정 펌웨어로 모두 부팅하는 콘솔은 카드 하나로 충분합니다: `firmware_entity`가 `stock`이면 `mode: auto`가 순정 화면을, 그 밖에는 텔레메트리 화면을 보여 줍니다. 두 화면의 엔티티를 모두 설정하세요.

펌웨어 엔티티는 확실한 증거가 있을 때만 바뀌어야 합니다. 꺼진 콘솔은 아무것도 보내지 않으며, 신호가 없다고 순정 펌웨어인 것은 아닙니다. 트리거 기반 템플릿은 마지막 상태를 유지합니다. 다음 두 신호가 잘 맞습니다:

- **커스텀 펌웨어:** 홈브루의 하트비트 카운터가 한 숫자에서 다른 숫자로 바뀝니다. 재시작 후 MQTT에 보존된 값(`unknown` → 값)은 세지 않습니다.
- **순정 펌웨어:** Nintendo와의 마지막 동기화 시각이 앞으로 갑니다. Nintendo 서버를 차단하는 커스텀 펌웨어는 동기화하지 않습니다.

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

## 충전기 버튼

독이나 충전기에 스마트 플러그로 전원을 공급한다면 `power_switch`를 해당 엔티티로 설정하세요(편집기에서는 `switch`, `input_boolean` 또는 `light`). 그러면 카드 헤더 오른쪽 위에 **충전기** 버튼이 표시됩니다. 이 버튼은 해당 엔티티에 `<domain>.toggle`(예: `switch.toggle`)을 호출하고, 플러그가 켜져 있는 동안 녹색이 되며, 플러그가 `unavailable` 또는 `unknown`인 동안에는 비활성화됩니다. `power_switch`가 없으면 헤더에는 충전 표시와 배터리만 나타납니다.

---

## Home Assistant의 게임 카탈로그

모든 게임 이름을 SD 카드의 `titles.txt` 대신 Home Assistant에 보관합니다. 그렇지 않으면 홈브루, 포팅작, forwarder는 16자리 타이틀 ID로 표시되며, SD 카드를 편집하려면 카드를 빼야 합니다.

1. [Switch HA Native](https://github.com/rachosol/switch-ha-native-port)의 `home-assistant/titles.txt`를 `/config/nintendo_switch/titles.txt`로 복사합니다(공식 목록, 약 17,700개 타이틀).
2. [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml)을 `/config/packages/`로 복사하고(packages가 활성화되어 있어야 함), 파일 맨 위의 콘솔 엔티티 ID 두 개를 조정한 뒤 구성을 확인하고 Home Assistant를 한 번 재시작합니다. 다음이 생성됩니다:
   - `script.nintendo_switch_catalog_save`(필드 `title_id`와 `name`; 이름이 비어 있으면 항목 삭제);
   - `sensor.nintendo_switch_game_catalog`(속성 `games`, 재시작 후 복원);
   - 공식 목록 조회;
   - `sensor.nintendo_switch_current_game_name`: 카탈로그 이름, 그다음 공식 목록, 그다음 콘솔이 보고한 이름, 마지막으로 타이틀 ID.
3. `entities.current_game`, `catalog_entity`, `catalog_script`로 카드가 이들을 가리키도록 합니다([예시](#예시) 참조).

콘솔이 타이틀을 ID로만 보고하면 카드에 "Press and hold to name this game"이 표시됩니다. 게임 줄을 길게 눌러(마우스 오른쪽 클릭이나 Enter도 가능) 편집기를 열고, 이름을 입력한 뒤 **Save**를 누릅니다. 같은 편집기에서 저장된 이름을 수정하거나 삭제할 수 있고, **Catalog**는 모든 항목을 나열하므로 현재 게임뿐 아니라 어떤 항목이든 편집할 수 있습니다. 카탈로그 이름은 콘솔이 이미 알고 있는 이름보다도 우선합니다. 이 두 옵션이 없으면 카드는 읽기 전용입니다.

### 식별되지 않은 게임 추가

홈브루, 포팅작, sphaira forwarder 또는 공식 목록에 없는 게임은 16자리 타이틀 ID(예: `05D9D711F4910000`)로 표시됩니다. 이름을 붙이려면:

1. **콘솔에서 게임을 실행**하고 카드에 표시될 때까지 기다립니다. 게임 줄에 "Press and hold to name this game"이 표시됩니다.
2. **그 줄을 길게 누릅니다**(컴퓨터에서는 마우스 오른쪽 클릭, 또는 포커스를 맞추고 Enter). 타이틀 ID가 미리 채워진 상태로 편집기가 열립니다.
3. 보고 싶은 대로 **이름을 입력**하고(붙여 넣어도 되며, 악센트나 ™ 같은 기호도 사용 가능) **Save**를 누릅니다. 이름이 즉시 표시되고 재시작 후에도 유지됩니다.
4. **선택 사항, 아이콘 추가:** 정사각형 이미지를 `/config/www/switch_icons/<TITLE ID>.jpg`로 저장합니다([게임 아이콘](#게임-아이콘) 참조). 새로 고침 없이 1분 안에 콘솔 화면에 나타납니다.

알아 두면 좋은 점:

- **수정 또는 삭제:** 게임을 다시 길게 누르거나 **Catalog**를 열면 해당 게임이 실행 중이 아니어도 어떤 항목이든 편집할 수 있습니다. 빈 이름을 저장하면 항목이 삭제됩니다.
- **Forwarder:** sphaira forwarder의 타이틀 ID는 NRO 경로에서 파생되며, 경로는 대소문자를 구분합니다. NRO의 이름을 바꾸거나 옮기면(`dusk.nro` → `Dusk.nro`) 새 ID가 되어 게임 이름을 다시 붙여야 하므로 경로를 그대로 유지하세요.
- **카드 없이:** *개발자 도구 → 액션*에서 `title_id`와 `name`으로 `script.nintendo_switch_catalog_save`를 호출합니다.
- 게임 줄이 이름 붙이기를 전혀 제안하지 않으면 `catalog_entity`와 `catalog_script`가 설정되어 있는지 확인하세요. 이들이 없으면 카드는 읽기 전용입니다.

### 게임 아이콘

`/config/www/switch_icons/`에 타이틀마다 정사각형 이미지를 하나씩, 타이틀 ID를 파일 이름으로 하여 넣고(`05D9D711F4910000.jpg`; HOME 메뉴처럼 256 x 256), `game_icon_url: /local/switch_icons/{title_id}.jpg`를 설정합니다. sphaira forwarder의 경우 타이틀 ID가 NRO 경로에서 파생되므로, 같은 경로로 forwarder를 다시 만들어도 같은 아이콘 파일이 계속 작동합니다. 홈브루 NRO는 ASET 섹션에 이미 256 x 256 JPEG 아이콘을 담고 있어 좋은 출발점이 됩니다. 파일이 없는 타이틀은 그냥 기본 화면을 유지합니다. 없는 아이콘은 1분 후 다시 요청되므로(Home Assistant가 브라우저에 `/local/` 404를 한 달 동안 캐시하도록 지시하기 때문에 캐시를 우회하는 쿼리를 붙임), 나중에 추가한 아이콘도 새로 고침 없이 나타납니다.

---

## 아키텍처 및 기술 스택

- **[Lit 3](https://lit.dev/) + TypeScript:** 카드(`src/nintendo-switch-card.ts`)와 편집기(`src/editor.ts`)는 Lit 요소입니다.
- **Rollup:** 모든 것을 단일 파일 `dist/nintendo-switch-card.js`로 번들링합니다.
- **Vitest + jsdom:** `tests/`의 단위 테스트와 렌더링 테스트.
- **시각적 편집기:** Home Assistant의 `ha-form`을 기반으로 하며, 아직 등록되지 않았으면 `loadCardHelpers`를 통해 필요할 때 불러옵니다.
- **콘솔 그림:** SVG는 테마로부터 실제 축척으로 생성됩니다(`src/assets/switch-svg.ts`, 1 mm = 2.5 단위).
- **스크린샷:** `scripts/screenshot.mjs`가 헤드리스 Chrome과 모의 Home Assistant로 README 이미지를 렌더링합니다.
- **GitHub Actions:** lint, 타입 검사, 테스트(`lint.yml`), HACS 검증(`hacs.yml`), `v*` 태그에서의 릴리스 빌드(`release.yml`).

---

## 개발

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot`은 빌드된 번들에서 헤드리스 Chrome과 모의 Home Assistant를 사용해 `assets/card.png`, `assets/card-stock.png`, `assets/themes.png`를 다시 생성합니다(Chrome이 기본 경로에 없으면 `CHROME`을 설정하세요). 시각적 변경이 있을 때마다 `npm run build` 다음에 실행하세요. 릴리스 절차와 문서 규칙은 [docs/MAINTAINING.md](../MAINTAINING.md)(영어)에 있습니다.

---

## 작성자 및 라이선스

관리자: **Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

이 프로젝트는 [Hudson Brendon의 Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card)에서 파생된 포팅입니다. 그 소스 코드, 디자인, MIT 라이선스가 이 작업의 기반이며, 원래 저작권 고지는 [LICENSE](../../LICENSE)에, 포팅 출처 표시는 [NOTICE.md](../../NOTICE.md)에 있습니다.
