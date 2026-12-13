<div align="center">

<img src="../../assets/logo.png" alt="Nintendo Switch Card のロゴ" width="96">

# Nintendo Switch Card

**Nintendo Switch / Switch 2 向けの Home Assistant Lovelace カード。MQTT による自作ソフト（homebrew）のテレメトリ、または Nintendo のみまもり機能による純正ファームウェアに対応。**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#作者とライセンス)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.zh-CN.md">简体中文</a> · <strong>日本語</strong> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a></p>

</div>

Hudson Brendon による [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) の移植版で、[Switch HA Native](https://github.com/rachosol/switch-ha-native-port) が公開するネイティブの MQTT テレメトリに対応させたものです。互換性のため、カードタイプは引き続き `custom:nintendo-switch-card` です。元の Switch Assistant 構成にあったストリーミング、通知、リモート電源、オーディオ、コントローラー、充電器タイプの機能は、この移植版には含まれていません。

---

## スクリーンショット

<table>
  <tr>
    <td align="center" width="30%">
      <img src="../../assets/card.png" alt="充電状態、テレメトリ、充電器ボタン、現在のゲーム、バッテリー行を表示したカード" width="100%"><br/>
      <sub><strong>自作ソフトのテレメトリ</strong><br/>ヘッダーの充電状態・テレメトリ・充電器ボタン、ゲームアイコン付きの本体、現在のゲーム、バッテリー行</sub>
    </td>
    <td align="center" width="30%">
      <img src="../../assets/card-stock.png" alt="Switch 2 での純正ファームウェアモード：最終同期、アクティブなユーザー、画面上のゲーム、プレイ時間、今日遊んだゲーム" width="100%"><br/>
      <sub><strong>純正ファームウェア</strong><br/>Switch 2（ゼルダ 40 周年テーマ）：最終同期、アクティブなユーザー、画面上のゲーム、プレイ時間、今日遊んだゲーム</sub>
    </td>
    <td align="center" width="40%">
      <img src="../../assets/themes.png" alt="全 37 種類の本体カラーテーマ" width="100%"><br/>
      <sub><strong>本体カラー</strong><br/>全 37 テーマ：初代モデル、有機ELモデル、Lite、Switch 2</sub>
    </td>
  </tr>
</table>

---

## 主な機能

- **すっきりしたヘッダー：** 充電状態とバッテリー残量（%）に加え、右上に任意の **充電器** ボタン（`power_switch`）を表示でき、ドックや充電器に給電するスマートプラグを切り替えられます。
- **純正ファームウェアモード：** 自作ソフトなしでも、Nintendo のみまもり機能が把握している情報を表示します：使用済み・残り・上限のプレイ時間、プラグの電力、アバター付きのアクティブなユーザー、画面に画像が表示されるプレイ中のゲーム、今日遊んだゲーム。Home Assistant の公式インテグレーションと [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras) が必要です。[純正ファームウェア](#純正ファームウェア)を参照。
- **ケース：** 本体にケースを重ねて描きます：バンパー、グリップ、スティックとボタンのカバー、本体がオフの間は閉じるフロントカバー。[ケース](#ケース)を参照。
- **実寸比率の本体：** 本体は実寸スケールの SVG で描画されます（初代モデル、有機ELモデル、Lite、Switch 2）。
- **37 種類のカラーテーマ：** `theme` で公式エディションを選択し、`colors` で `left`・`right` の Joy-Con、`body`、Lite の `buttons` を任意の 16 進カラーで上書きできます。
- **ビジュアルエディター：** Home Assistant 標準のフォーム（`ha-form`）で、`stats`・`actions`・`notify_action` を除くすべてのオプションを編集できます。これら 3 つは YAML モードで設定します。
- **画面上のゲームアイコン：** `game_icon_url` を使うと、HOME メニューのタイルのように、実行中のゲームのアイコンを本体の画面に描画します。アイコンのないゲームは無地の画面のままです。
- **Home Assistant 内のゲームカタログ：** 現在のゲームを長押しすると、SD カードを取り出さずに自作ソフト（homebrew）、移植作品、不明なタイトルに名前を付けたり、名前を修正したりできます。公式名は Switch HA Native に同梱されたリストから取得され、[`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) で検索されます。
- **エンティティの上書き：** MQTT ディスカバリーの整理後に `_2` などのサフィックスが付いたエンティティ ID にも対応します。
- **バッテリー行：** バッテリーの残量、状態（上限 100 %）、温度、電圧を「バッテリー」という見出しの下に、ヘッダーと同じ形式（アイコン + 値、ホバーで名前）で表示します。テレメトリのハートビートはヘッダーにあります。
- **3 言語対応：** UI は英語、スペイン語、ブラジルポルトガル語に対応しています。
- **余計な要素なし：** `actions` を設定するかオーディオエンティティが利用可能な場合を除き、更新ボタン、メニュー、ツールバーは表示されません。

---

## インストールと要件

**要件**

- Home Assistant 2024.1 以降（2026.12.0 でテスト済み）。
- [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) を実行している Nintendo Switch。本体のテレメトリを MQTT ディスカバリー経由で Home Assistant に公開します。カードはそれらのエンティティを読み取るだけです。

### HACS

1. HACS でメニュー → **Custom repositories** を開き、`https://github.com/rachosol/nintendo-switch-card` をタイプ **Dashboard** で追加します。
2. **Nintendo Switch Card** をダウンロードし、ブラウザーを再読み込みします。
3. ダッシュボードにカードを追加します（**カードを追加 → Nintendo Switch Card**、または下記の YAML）。

### 手動インストール

1. [最新リリース](https://github.com/rachosol/nintendo-switch-card/releases/latest)から `nintendo-switch-card.js` をダウンロードします。
2. Home Assistant の `/config/www/` にコピーします。
3. **設定 → ダッシュボード → リソース** で `/local/nintendo-switch-card.js` を JavaScript モジュールとして追加します。
4. ダッシュボードにカードを追加します。

---

## 設定

`stats`・`actions`・`notify_action` 以外はすべてビジュアルエディター（**カードを編集**）から設定でき、下記の YAML と同等です。`entity`（プレフィックス）、または `entities.battery_level` と `entities.is_charging` の両方が必須です。

### オプション

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `type` | 文字列 | — | `custom:nintendo-switch-card` |
| `mode` | 文字列 | 自動 | `telemetry`（自作ソフト）または `stock`（純正ファームウェア）。自動：`entities.screen_time_used` が設定され、`battery_level` がない場合は `stock`。 `auto`：`firmware_entity` に従います。 |
| `time_format` | 文字列 | ユーザープロフィール | 純正ファームウェア：最終同期時刻を `"12"` 時間制または `"24"` 時間制で表示。 |
| `charging_threshold` | 数値 | `2` | 純正ファームウェア：`is_charging` がない場合、プラグの電力（W）がこの値以上なら充電中とみなします。 |
| `firmware_entity` | エンティティ ID | — | `mode: auto` 用：状態が `stock` または `cfw` のエンティティ。[ファームウェアの自動判定](#ファームウェアの自動判定)を参照。 |
| `stock_entities` | マップ | — | `mode: auto` 用：純正ビューのエンティティ。純正ファームウェアの間に使います。 |
| `case` | 文字列またはマップ | — | 本体に重ねて描くケース（[ケース](#ケース)を参照）。 |
| `entity` | 文字列 | — | エンティティのプレフィックス（例：`nintendo_switch`）。各エンティティキーは `<domain>.<prefix>_<suffix>` に解決されます（下記参照）。 |
| `entities` | マップ | — | エンティティキーごとの明示的なエンティティ ID。プレフィックスより優先されます。 |
| `name` | 文字列 | `Nintendo Switch` | カードに表示する本体名。 |
| `theme` | 文字列 | `oled_white` | 本体のカラーテーマ（[本体カラー](#本体カラー)を参照）。 |
| `colors` | マップ | — | テーマの上に適用する 16 進カラー：`left`、`right`、`body`、`buttons`。 |
| `power_switch` | エンティティ ID | — | **充電器** ボタンとして表示するオン/オフのエンティティ（`<domain>.toggle` を呼び出します）。 |
| `hold_action` | マップ | — | 充電器ボタンを長押し（または右クリック）（`power_switch`。タップは従来どおりプラグをオン/オフ）：`action: navigate` + `navigation_path`（例 `/lovelace/switch`）、`url` + `url_path`、`more-info` + `entity`（既定は `power_switch`）、または `none`。YAML のみ。 |
| `catalog_entity` | エンティティ ID | — | `games` 属性でタイトル ID を名前に対応付けるセンサー。 |
| `catalog_script` | エンティティ ID | — | カタログのエントリーを保存する `script.*`（フィールド `title_id`、`name`。名前が空なら削除）。 |
| `language` | 文字列 | Home Assistant の言語、なければ `en` | `en`、`es`、`pt-BR`。 |
| `compact` | 真偽値 | `false` | 統計とツールバーを非表示にします。 |
| `game_icon_url` | 文字列 | — | `{title_id}`（大文字 16 進 16 桁）を含むパスまたは URL（例：`/local/switch_icons/{title_id}.jpg`）。実行中のゲームのアイコンを画面に描画します。ファイルがない場合（404）は無地の画面のままです。 |
| `image` | 文字列 | `switch-default` | `switch-default`（描画）、`/local/...` パス、または描画を置き換える絶対 URL。 |
| `stats` | リスト | 残量、状態、温度、電圧 | 最大 4 項目：`entity`、`subtitle`（テキスト、または翻訳される `stat.voltage`、`stat.temperature`、`stat.health`、`stat.telemetry`…）、任意で `icon`、`unit`、`multiply`、`precision`、`suffix`、`max`（上限。新品のバッテリーは 100 % をわずかに超えることがあるため、デフォルトのバッテリー状態は 100 を使用）。利用できない統計は非表示になります。YAML のみ。 |
| `stats_title` | 文字列 | `Battery`（デフォルトの統計） | 統計行の見出し。カスタム統計は設定しない限り見出しがありません。YAML のみ。 |
| `actions` | リスト | なし | ツールバーのボタン：`service`（`domain.service`）、任意で `service_data`、`target`、`icon`（デフォルト `mdi:flash`）、`name` または `name_key`。YAML のみ。 |
| `notify_action` | マップ | — | `service`、任意で `target`、`service_data`。エディターは受け付けて保持しますが、現在のカードでは使用しません。YAML のみ。 |

### エンティティキー

`entity: nintendo_switch` の場合、各キーは表の ID に解決されます。どれも `entities` で上書きできます。

| キー | デフォルトのエンティティ ID | 用途 |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | ヘッダーのバッテリー（必須） |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | ヘッダーの充電表示と状態行（必須） |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | デフォルトの統計 |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | デフォルトの統計 |
| `battery_health` | `sensor.nintendo_switch_battery_health` | デフォルトの統計 |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | デフォルトの統計 |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | 状態行 |
| `current_game` | `sensor.nintendo_switch_current_game` | ゲーム名 |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | カタログ用のタイトル ID |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | 利用可能な場合、ツールバーにスピーカーアイコンを表示 |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | `entities` で明示的に設定した場合のみ：`off` の間は実行中のゲームを未確認として表示 |
| `charger_type` | `sensor.nintendo_switch_charger_type` | 互換性のため保持。表示はされません |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | 互換性のため保持。表示はされません |
| `screen` | `sensor.nintendo_switch_screen` | 互換性のため保持。表示はされません |
| `volume` | `sensor.nintendo_switch_volume` | 互換性のため保持。表示はされません |
| `player_count` | `sensor.nintendo_switch_player_count` | 互換性のため保持。表示はされません |

純正ファームウェア用のキー（`entities` で設定します。[純正ファームウェア](#純正ファームウェア)を参照）：`screen_time_used`（必須）、`screen_time_remaining`、`screen_time_limit`、`last_sync`、`plug_power`、`active_player`、`in_use`、`last_game`、`games_today`、さらに `game_running`、`current_game`、`current_game_id`。

### 例

最小構成（MQTT ディスカバリーがクリーンな場合）：

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # or es, pt-BR
```

`_2` サフィックス付きのエンティティ ID（**設定 → デバイスとサービス → エンティティ** に表示される ID を使用）：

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

充電器ボタン：

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

テーマとカラー：

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # the original card's look
colors:                       # optional
  right: "#ff3278"
```

ゲームカタログ（[Home Assistant のゲームカタログ](#home-assistant-のゲームカタログ)を参照）：

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## 本体カラー

`theme` は公式エディションのカラーを選択します（デフォルト `oled_white`）。`colors` はそのいずれかを 16 進値で上書きします：`left` と `right` の Joy-Con、`body`（本体前面、または Lite の筐体全体）、`buttons`（Lite のボタンとスティック）。特別エディションはロゴやアートワークを使わず、シンプルな形状で表現するだけです。`image` を指定すると描画全体が置き換わります。

**Nintendo Switch**

| テーマ | 名前 |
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

**Nintendo Switch – 有機ELモデル**

| テーマ | 名前 |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2**（Joy-Con 2 はマグネットで装着：エディションごとの違いは各スティック下のリングと内側のコネクター。色はプレス写真からの近似値です）

| テーマ | 名前 |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| テーマ | 名前 |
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

## 純正ファームウェア

純正ファームウェア（自作ソフトなし）の本体には、バッテリーやゲームのテレメトリがありません。それでもカードは、Home Assistant 公式の [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) インテグレーションと [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras)（現在のゲーム、アクティブなユーザー、今日のゲーム）を通じて、Nintendo のみまもりサービスが報告する情報を表示できます。Switch 2 と、純正ファームウェアで動作する Switch 1 で使えます。

- **ヘッダー：** Nintendo との最終同期時刻、アバター付きのアクティブなユーザー、充電器ボタン。
- **充電：** 同期時刻の上に `Charging` / `Not charging` を表示。`is_charging` があればそれを使い、なければプラグから判断します：`power_switch` がオンで `plug_power` が `charging_threshold` W 以上なら充電中です。
- **画面：** プレイ中のゲームの画像（Nintendo の画像、または `game_icon_url` による独自のアイコン）。
- **プレイ時間の行：** 今日の使用時間、残り時間、1 日の上限、プラグの電力（`plug_power`、たとえばドックのスマートプラグ）。
- **今日遊んだゲーム：** 今日遊んだ各ゲームの画像とプレイ時間（分）。

Nintendo はプレイ中におよそ 10 分ごとに利用状況をアップロードするため、ゲームはその分遅れて表示されます。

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

エンティティ ID は本体の名前と言語によって異なります。ビジュアルエディター、または **設定 → デバイスとサービス** で選択してください。

---

## ケース

`case` は本体の配色を変えずに、どのモデルにもケースを描きます。図形のみで、ロゴは描きません。

<p align="center"><img src="../../assets/cases.png" alt="Switch 2、有機ELモデル、Switch、Lite に重ねた Savage Raven FissionGrip ゼルダのケース" width="100%"></p>

| プリセット | ケース |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · ゼルダの伝説：琥珀色のバンパー、ラメ入りの青緑のグリップ、斜めのリブが入った緑のフロントカバー |

| キー | 既定値 | 説明 |
| --- | --- | --- |
| `preset` | — | プリセット名。`case: <プリセット>` は短縮形です。 |
| `cover` | `auto` | フロントカバー：`auto`（本体がオフの間は閉じる：テレメトリーなし、または純正ファームウェアで未使用）、`open`、`closed`。閉じたカバーは画面を隠します。 |
| `grips` | `true` | 下側の角の後ろにあるグリップ。 |
| `thumb_grips` | `false` | スティックのカバー。 |
| `button_caps` | `false` | ボタンのカバー。 |
| `colors` | — | 16 進カラー：`bumper`、`grip`、`cover`、`caps`。 |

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

### ファームウェアの自動判定

カスタムファームウェアと純正ファームウェアの両方で起動する本体は、1 枚のカードで済みます：`firmware_entity` が `stock` の間は `mode: auto` が純正ビューを、それ以外はテレメトリービューを表示します。両方のビューのエンティティを設定してください。

ファームウェアのエンティティは、確かな根拠があるときだけ変わるようにします。電源が切れた本体は何も送らず、無通信は純正ファームウェアを意味しません。トリガー型テンプレートは最後の状態を保持します。次の 2 つのシグナルが有効です：

- **カスタムファームウェア：** 自作ソフトのハートビートカウンターがある数値から別の数値へ変わる。再起動後に MQTT が保持していた値（`unknown` → 値）は数えません。
- **純正ファームウェア：** Nintendo との最終同期時刻が進む。Nintendo のサーバーをブロックするカスタムファームウェアは同期しません。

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

## 充電器ボタン

ドックや充電器にスマートプラグ経由で給電している場合は、そのエンティティを `power_switch` に設定します（エディターでは `switch`、`input_boolean`、`light`）。するとカードのヘッダー右上に **充電器** ボタンが表示されます。このボタンはそのエンティティに対して `<domain>.toggle`（例：`switch.toggle`）を呼び出し、プラグがオンの間は緑色になり、プラグが `unavailable` または `unknown` の間は無効になります。`power_switch` がない場合、ヘッダーには充電表示とバッテリーのみが表示されます。

---

## Home Assistant のゲームカタログ

ゲーム名はすべて、SD カード上の `titles.txt` ではなく Home Assistant に保存します。そうしないと、自作ソフト、移植作品、forwarder は 16 桁のタイトル ID で表示され、SD カードを編集するには取り出す必要があります。

1. [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) の `home-assistant/titles.txt` を `/config/nintendo_switch/titles.txt` にコピーします（公式リスト、約 17,700 タイトル）。
2. [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) を `/config/packages/` にコピーし（packages が有効になっている必要があります）、先頭にある本体の 2 つのエンティティ ID を調整して、設定を確認し、Home Assistant を一度再起動します。これにより次のものが作成されます：
   - `script.nintendo_switch_catalog_save`（フィールド `title_id` と `name`。名前が空ならエントリーを削除）
   - `sensor.nintendo_switch_game_catalog`（属性 `games`。再起動後に復元）
   - 公式リストの検索
   - `sensor.nintendo_switch_current_game_name`：カタログの名前、次に公式リスト、次に本体が報告する名前、最後にタイトル ID。
3. `entities.current_game`、`catalog_entity`、`catalog_script` でカードからそれらを参照します（[例](#例)を参照）。

本体がタイトルを ID だけで報告すると、カードには "Press and hold to name this game" と表示されます。ゲームの行を長押し（右クリックや Enter でも可）してエディターを開き、名前を入力して **Save** を押します。同じエディターで保存済みの名前を修正・削除でき、**Catalog** ではすべてのエントリーが一覧表示され、現在のゲームに限らずどれでも編集できます。カタログの名前は、本体がすでに知っている名前よりも優先されます。この 2 つのオプションがない場合、カードは読み取り専用です。

### 未識別のゲームを追加する

自作ソフト、移植作品、sphaira の forwarder、または公式リストにないゲームは、16 桁のタイトル ID（例：`05D9D711F4910000`）として表示されます。名前を付けるには：

1. **本体でゲームを起動**し、カードに表示されるまで待ちます。ゲームの行には "Press and hold to name this game" と表示されます。
2. **その行を長押し**します（パソコンでは右クリック、またはフォーカスして Enter）。タイトル ID が入力済みの状態でエディターが開きます。
3. 表示したい**名前を入力**し（貼り付けも可。アクセント記号や ™ などの記号も使えます）、**Save** を押します。名前はすぐに表示され、再起動後も保持されます。
4. **任意でアイコンを追加：** 正方形の画像を `/config/www/switch_icons/<TITLE ID>.jpg` として保存します（[ゲームアイコン](#ゲームアイコン)を参照）。再読み込みなしで、1 分以内に本体の画面に表示されます。

知っておくと便利なこと：

- **修正または削除：** もう一度ゲームを長押しするか、**Catalog** を開けば、そのゲームが実行中でなくても任意のエントリーを編集できます。空の名前を保存するとエントリーが削除されます。
- **Forwarder：** sphaira の forwarder のタイトル ID は NRO のパスから導出され、パスは大文字と小文字を区別します。NRO の名前変更や移動（`dusk.nro` → `Dusk.nro`）で新しい ID になり、ゲームに名前を付け直す必要があるため、パスは変えないでください。
- **カードを使わない場合：** *開発者ツール → アクション* から `title_id` と `name` を指定して `script.nintendo_switch_catalog_save` を呼び出します。
- 行がゲームの命名を一度も提案しない場合は、`catalog_entity` と `catalog_script` が設定されているか確認してください。これらがないとカードは読み取り専用です。

### ゲームアイコン

`/config/www/switch_icons/` にタイトルごとに正方形の画像を 1 枚、タイトル ID をファイル名にして置き（`05D9D711F4910000.jpg`。HOME メニューと同じ 256 x 256）、`game_icon_url: /local/switch_icons/{title_id}.jpg` を設定します。sphaira の forwarder ではタイトル ID が NRO のパスから導出されるため、同じパスで forwarder を作り直しても同じアイコンファイルがそのまま使えます。自作ソフトの NRO には ASET セクションに 256 x 256 の JPEG アイコンがすでに含まれているので、良い出発点になります。ファイルのないタイトルは無地の画面のままです。見つからないアイコンは 1 分後に再リクエストされるため（Home Assistant はブラウザーに `/local/` の 404 を 1 か月キャッシュさせるので、キャッシュを回避するクエリを付けます）、後から追加したアイコンも再読み込みなしで表示されます。

---

## アーキテクチャと技術スタック

- **[Lit 3](https://lit.dev/) + TypeScript：** カード（`src/nintendo-switch-card.ts`）とそのエディター（`src/editor.ts`）は Lit 要素です。
- **Rollup：** すべてを単一ファイル `dist/nintendo-switch-card.js` にバンドルします。
- **Vitest + jsdom：** `tests/` にユニットテストとレンダリングテストがあります。
- **ビジュアルエディター：** Home Assistant の `ha-form` 上に構築され、まだ登録されていない場合は `loadCardHelpers` 経由で必要に応じて読み込まれます。
- **本体の描画：** SVG はテーマから実寸スケールで生成されます（`src/assets/switch-svg.ts`、1 mm = 2.5 単位）。
- **スクリーンショット：** `scripts/screenshot.mjs` がヘッドレス Chrome とモックの Home Assistant で README の画像をレンダリングします。
- **GitHub Actions：** lint、型チェック、テスト（`lint.yml`）、HACS 検証（`hacs.yml`）、`v*` タグでのリリースビルド（`release.yml`）。

---

## 開発

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` は、ビルド済みバンドルからヘッドレス Chrome とモックの Home Assistant を使って `assets/card.png`、`assets/card-stock.png`、`assets/themes.png` を再生成します（Chrome がデフォルトのパスにない場合は `CHROME` を設定してください）。見た目を変更するたびに、`npm run build` の後に実行してください。リリース手順とドキュメントのルールは [docs/MAINTAINING.md](../MAINTAINING.md)（英語）にあります。

---

## 作者とライセンス

メンテナー：**Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

本プロジェクトは [Hudson Brendon による Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) の派生移植版です。そのソースコード、デザイン、MIT ライセンスが本作の基盤であり、元の著作権表示は [LICENSE](../../LICENSE) に、移植の帰属表示は [NOTICE.md](../../NOTICE.md) に記載されています。
