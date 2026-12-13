<div align="center">

<img src="../../assets/logo.png" alt="Logo de Nintendo Switch Card" width="96">

# Nintendo Switch Card

**Une carte Lovelace pour Home Assistant destinée à une Nintendo Switch ou Switch 2 : télémétrie homebrew via MQTT, ou firmware d'origine via le contrôle parental de Nintendo.**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#auteur-et-licence)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt.md">Português</a> · <strong>Français</strong> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a></p>

</div>

Un port de [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) de Hudson Brendon, adapté à la télémétrie MQTT native publiée par [Switch HA Native](https://github.com/rachosol/switch-ha-native-port). Le type de carte reste `custom:nintendo-switch-card` pour des raisons de compatibilité. Les fonctions de streaming, de notifications, d'alimentation à distance, d'audio, de manettes et de type de chargeur de la configuration Switch Assistant d'origine ne font pas partie de ce port.

---

## Captures d'écran

<table>
  <tr>
    <td align="center" width="30%">
      <img src="../../assets/card.png" alt="La carte avec l'état de charge, la télémétrie, le bouton Chargeur, le jeu en cours et la ligne de batterie" width="100%"><br/>
      <sub><strong>Télémétrie homebrew</strong><br/>État de charge, télémétrie et bouton Chargeur dans l'en-tête, la console avec l'icône du jeu, le jeu en cours et la ligne de batterie</sub>
    </td>
    <td align="center" width="30%">
      <img src="../../assets/card-stock.png" alt="Mode firmware d'origine sur une Switch 2 : dernière synchronisation, utilisateur actif, le jeu à l'écran, temps d'écran et jeux joués aujourd'hui" width="100%"><br/>
      <sub><strong>Firmware d'origine</strong><br/>Switch 2 (thème Zelda 40e anniversaire) : dernière synchronisation, utilisateur actif, le jeu à l'écran, temps d'écran et les jeux joués aujourd'hui</sub>
    </td>
    <td align="center" width="40%">
      <img src="../../assets/themes.png" alt="Les 37 thèmes de couleur de la console" width="100%"><br/>
      <sub><strong>Couleurs de la console</strong><br/>Les 37 thèmes : modèle original, modèle OLED, Lite et Switch 2</sub>
    </td>
  </tr>
</table>

---

## Fonctionnalités principales

- **En-tête épuré :** état de charge et pourcentage de batterie, plus un bouton **Chargeur** facultatif (`power_switch`) dans le coin supérieur droit qui bascule la prise connectée alimentant le dock ou le chargeur.
- **Mode firmware d'origine :** sans homebrew, la carte affiche ce que sait le contrôle parental de Nintendo : temps d'écran utilisé, restant et limite, la puissance de la prise, l'utilisateur actif avec son avatar, le jeu en cours avec son image à l'écran et les jeux joués aujourd'hui. Nécessite l'intégration officielle de Home Assistant ainsi que [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras). Voir [Firmware d'origine](#firmware-dorigine).
- **Coques :** dessinez votre coque sur la console : bordure, grips, capuchons des sticks et des boutons, et un rabat avant fermé tant que la console est éteinte. Voir [Coques](#coques).
- **Console aux proportions réelles :** la console est dessinée en SVG à l'échelle réelle (modèle original, modèle OLED, Lite et Switch 2).
- **37 thèmes de couleur :** `theme` choisit une édition officielle ; `colors` remplace les Joy-Con `left` et `right`, le `body` et les `buttons` de la Lite par vos propres couleurs hexadécimales.
- **Éditeur visuel :** le formulaire natif de Home Assistant (`ha-form`) modifie toutes les options sauf `stats`, `actions` et `notify_action`, qui restent en mode YAML.
- **Icône du jeu à l'écran :** `game_icon_url` affiche l'icône du jeu en cours sur l'écran de la console, comme la vignette du menu HOME ; les jeux sans icône gardent l'écran neutre.
- **Catalogue de jeux dans Home Assistant :** appuyez longuement sur le jeu en cours pour nommer un homebrew, un port ou un titre inconnu, ou pour corriger un nom, sans retirer la carte SD. Les noms officiels proviennent de la liste fournie avec Switch HA Native et sont recherchés par [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml).
- **Remplacement des entités :** fonctionne avec des ID d'entité portant un suffixe comme `_2` après un nettoyage de la découverte MQTT.
- **Ligne de batterie :** charge, santé (plafonnée à 100 %), température et tension de la batterie, affichées comme l'en-tête (icône + valeur, nom au survol) sous un titre « Batterie ». Le battement de télémétrie se trouve dans l'en-tête.
- **Trois langues :** interface en anglais, espagnol et portugais du Brésil.
- **Sans encombrement :** pas de bouton d'actualisation, de menu ni de barre d'outils, sauf si vous configurez `actions` ou si une entité audio est disponible.

---

## Installation et prérequis

**Prérequis**

- Home Assistant 2024.1 ou ultérieur (testé sur 2026.12.0).
- Une Nintendo Switch exécutant [Switch HA Native](https://github.com/rachosol/switch-ha-native-port), qui publie la télémétrie de la console dans Home Assistant via la découverte MQTT. La carte ne fait que lire ces entités.

### HACS

1. Dans HACS, ouvrez le menu → **Custom repositories**, ajoutez `https://github.com/rachosol/nintendo-switch-card` avec le type **Dashboard**.
2. Téléchargez **Nintendo Switch Card** et rechargez le navigateur.
3. Ajoutez la carte à un tableau de bord (**Ajouter une carte → Nintendo Switch Card**, ou le YAML ci-dessous).

### Manuelle

1. Téléchargez `nintendo-switch-card.js` depuis la [dernière version](https://github.com/rachosol/nintendo-switch-card/releases/latest).
2. Copiez-le dans `/config/www/` de Home Assistant.
3. Ajoutez `/local/nintendo-switch-card.js` dans **Paramètres → Tableaux de bord → Ressources** en tant que module JavaScript.
4. Ajoutez la carte à un tableau de bord.

---

## Configuration

Tout sauf `stats`, `actions` et `notify_action` peut être réglé depuis l'éditeur visuel (**Modifier la carte**) ; le YAML ci-dessous est équivalent. Il faut soit `entity` (le préfixe), soit à la fois `entities.battery_level` et `entities.is_charging`.

### Options

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `type` | chaîne | — | `custom:nintendo-switch-card` |
| `mode` | chaîne | automatique | `telemetry` (homebrew) ou `stock` (firmware d'origine). Automatique : `stock` lorsque `entities.screen_time_used` est défini et qu'il n'y a pas de `battery_level`. `auto` : suit `firmware_entity`. |
| `time_format` | chaîne | profil de l'utilisateur | Firmware d'origine : horloge sur `"12"` ou `"24"` heures pour l'heure de la dernière synchronisation. |
| `charging_threshold` | nombre | `2` | Firmware d’origine : puissance de la prise (W) à partir de laquelle la console est en charge, sans `is_charging`. |
| `firmware_entity` | ID d’entité | — | Avec `mode: auto` : entité dont l’état est `stock` ou `cfw`. Voir [Détection automatique du firmware](#détection-automatique-du-firmware). |
| `stock_entities` | table | — | Avec `mode: auto` : entités de la vue d’origine, utilisées tant que le firmware est celui d’origine. |
| `case` | chaîne ou table | — | Coque dessinée sur la console (voir [Coques](#coques)). |
| `entity` | chaîne | — | Préfixe d'entité, p. ex. `nintendo_switch`. Chaque clé d'entité se résout en `<domain>.<prefix>_<suffix>` (voir ci-dessous). |
| `entities` | map | — | ID d'entité explicites par clé d'entité ; ils ont priorité sur le préfixe. |
| `name` | chaîne | `Nintendo Switch` | Nom de la console affiché sur la carte. |
| `theme` | chaîne | `oled_white` | Thème de couleur de la console (voir [Couleurs de la console](#couleurs-de-la-console)). |
| `colors` | map | — | Couleurs hexadécimales appliquées par-dessus le thème : `left`, `right`, `body`, `buttons`. |
| `power_switch` | ID d'entité | — | Entité marche/arrêt affichée comme bouton **Chargeur** (appelle `<domain>.toggle`). |
| `hold_action` | table | — | Appui long (ou clic droit) sur le bouton du chargeur (`power_switch` ; un appui court allume ou éteint toujours la prise) : `action: navigate` + `navigation_path` (ex. `/lovelace/switch`), `url` + `url_path`, `more-info` + `entity` (par défaut `power_switch`) ou `none`. YAML uniquement. |
| `catalog_entity` | ID d'entité | — | Capteur dont l'attribut `games` associe les title ID à des noms. |
| `catalog_script` | ID d'entité | — | `script.*` qui enregistre une entrée du catalogue (champs `title_id`, `name` ; un nom vide la supprime). |
| `language` | chaîne | Langue de Home Assistant, sinon `en` | `en`, `es` ou `pt-BR`. |
| `compact` | booléen | `false` | Masque les statistiques et la barre d'outils. |
| `game_icon_url` | chaîne | — | Chemin ou URL contenant `{title_id}` (16 chiffres hexadécimaux en majuscules), p. ex. `/local/switch_icons/{title_id}.jpg`. L'icône du jeu en cours est dessinée à l'écran ; un fichier absent (404) laisse l'écran neutre. |
| `image` | chaîne | `switch-default` | `switch-default` (le dessin), un chemin `/local/...` ou une URL absolue qui remplace le dessin. |
| `stats` | liste | charge, santé, température, tension | Jusqu'à 4 éléments : `entity`, `subtitle` (texte, ou `stat.voltage`, `stat.temperature`, `stat.health`, `stat.telemetry`…, traduits), et en option `icon`, `unit`, `multiply`, `precision`, `suffix`, `max` (borne supérieure ; la santé de batterie par défaut utilise 100, car une batterie neuve peut indiquer un peu plus de 100 %). Les statistiques indisponibles sont masquées. YAML uniquement. |
| `stats_title` | chaîne | `Battery` (statistiques par défaut) | Titre de la ligne de statistiques. Les statistiques personnalisées n'ont pas de titre sauf s'il est défini. YAML uniquement. |
| `actions` | liste | aucune | Boutons de la barre d'outils : `service` (`domain.service`), et en option `service_data`, `target`, `icon` (par défaut `mdi:flash`), `name` ou `name_key`. YAML uniquement. |
| `notify_action` | map | — | `service`, et en option `target`, `service_data`. Accepté et conservé par l'éditeur ; la carte actuelle ne l'utilise pas. YAML uniquement. |

### Clés d'entité

Avec `entity: nintendo_switch`, chaque clé se résout vers l'ID indiqué. Chacune peut être remplacée sous `entities`.

| Clé | ID d'entité par défaut | Utilisation |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | Batterie de l'en-tête (obligatoire) |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | Charge de l'en-tête et ligne d'état (obligatoire) |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | Statistique par défaut |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | Statistique par défaut |
| `battery_health` | `sensor.nintendo_switch_battery_health` | Statistique par défaut |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | Statistique par défaut |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | Ligne d'état |
| `current_game` | `sensor.nintendo_switch_current_game` | Nom du jeu |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | Title ID pour le catalogue |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | Icône de haut-parleur dans la barre d'outils lorsqu'elle est disponible |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | Uniquement si défini explicitement sous `entities` : marque un jeu en cours comme non confirmé tant qu'il vaut `off` |
| `charger_type` | `sensor.nintendo_switch_charger_type` | Conservé pour compatibilité ; non affiché |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | Conservé pour compatibilité ; non affiché |
| `screen` | `sensor.nintendo_switch_screen` | Conservé pour compatibilité ; non affiché |
| `volume` | `sensor.nintendo_switch_volume` | Conservé pour compatibilité ; non affiché |
| `player_count` | `sensor.nintendo_switch_player_count` | Conservé pour compatibilité ; non affiché |

Clés du firmware d'origine (à définir sous `entities` ; voir [Firmware d'origine](#firmware-dorigine)) : `screen_time_used` (obligatoire), `screen_time_remaining`, `screen_time_limit`, `last_sync`, `plug_power`, `active_player`, `in_use`, `last_game`, `games_today`, plus `game_running`, `current_game` et `current_game_id`.

### Exemples

Minimal, pour une découverte MQTT propre :

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # or es, pt-BR
```

ID d'entité avec un suffixe `_2` (utilisez les ID listés dans **Paramètres → Appareils et services → Entités**) :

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

Bouton du chargeur :

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

Thème et couleurs :

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # the original card's look
colors:                       # optional
  right: "#ff3278"
```

Catalogue de jeux (voir [Catalogue de jeux dans Home Assistant](#catalogue-de-jeux-dans-home-assistant)) :

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## Couleurs de la console

`theme` choisit les couleurs d'une édition officielle (par défaut `oled_white`). `colors` remplace n'importe laquelle d'entre elles par des valeurs hexadécimales : Joy-Con `left` et `right`, `body` (la façade de la console, ou toute la coque de la Lite) et `buttons` (boutons et sticks de la Lite). Les éditions spéciales sont seulement suggérées par des formes simples, sans logos ni illustrations. Une `image` remplace entièrement le dessin.

**Nintendo Switch**

| Thème | Nom |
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

**Nintendo Switch – modèle OLED**

| Thème | Nom |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2** (les Joy-Con 2 se fixent par aimants : les éditions diffèrent par l'anneau sous chaque stick et le connecteur intérieur ; les couleurs sont des approximations d'après des photos de presse)

| Thème | Nom |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| Thème | Nom |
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

## Firmware d'origine

Une console sous son firmware d'origine (sans homebrew) n'a pas de télémétrie de batterie ni de jeu. La carte peut tout de même afficher ce que remonte le service de contrôle parental de Nintendo, grâce à l'intégration officielle de Home Assistant [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) et à [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras) (jeu en cours, utilisateur actif, jeux du jour). Cela fonctionne pour une Switch 2 et pour une Switch 1 sous firmware d'origine.

- **En-tête :** heure de la dernière synchronisation avec Nintendo, l'utilisateur actif avec son avatar et le bouton Chargeur.
- **Charge :** `Charging` / `Not charging` au-dessus de l’heure de synchronisation. Vient de `is_charging` s’il est défini, sinon de la prise : en charge tant que `plug_power` atteint `charging_threshold` watts et que le `power_switch` est allumé.
- **Écran :** l'image du jeu en cours (l'image de Nintendo, ou votre propre icône via `game_icon_url`).
- **Ligne du temps d'écran :** utilisé aujourd'hui, restant, limite quotidienne et puissance de la prise (`plug_power`, par exemple la prise connectée du dock).
- **Joué aujourd'hui :** l'image et les minutes de chaque jeu joué aujourd'hui.

Nintendo envoie l'utilisation environ toutes les 10 minutes pendant une partie : le jeu apparaît donc avec ce délai.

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

Les ID d'entité dépendent du nom et de la langue de votre console : choisissez-les dans l'éditeur visuel ou dans **Paramètres → Appareils et services**.

---

## Coques

`case` dessine une coque sur n’importe quel modèle sans changer les couleurs de la console. Des formes uniquement, sans logo.

<p align="center"><img src="../../assets/cases.png" alt="La coque Savage Raven FissionGrip Zelda sur une Switch 2, une OLED, une Switch et une Lite" width="100%"></p>

| Préréglage | Coque |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · The Legend of Zelda : bordure ambre, grips bleu-vert pailletés, rabat avant vert à nervures diagonales |

| Clé | Défaut | Description |
| --- | --- | --- |
| `preset` | — | Nom du préréglage. `case: <préréglage>` est la forme courte. |
| `cover` | `auto` | Rabat avant : `auto` (fermé tant que la console est éteinte : pas de télémétrie, ou pas d’utilisation en firmware d’origine), `open` ou `closed`. Un rabat fermé cache l’écran. |
| `grips` | `true` | Grips derrière les coins inférieurs. |
| `thumb_grips` | `false` | Capuchons sur les sticks. |
| `button_caps` | `false` | Capuchons sur les boutons. |
| `colors` | — | Couleurs hex : `bumper`, `grip`, `cover`, `caps`. |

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

### Détection automatique du firmware

Une console qui démarre un firmware modifié et aussi son firmware d’origine peut utiliser une seule carte : `mode: auto` affiche la vue d’origine quand `firmware_entity` vaut `stock`, et la vue télémétrie sinon. Configurez les entités des deux vues.

L’entité de firmware ne doit changer que sur une preuve positive. Une console éteinte n’envoie rien, et le silence ne signifie pas firmware d’origine. Un modèle à déclencheurs garde son dernier état ; ces deux signaux fonctionnent bien :

- **Firmware modifié :** le compteur de pulsations du homebrew passe d’un nombre à un autre. Une valeur MQTT retenue après un redémarrage (`unknown` → valeur) ne compte pas.
- **Firmware d’origine :** l’heure de la dernière synchronisation avec Nintendo avance. Un firmware modifié qui bloque les serveurs de Nintendo ne se synchronise jamais.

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

## Bouton du chargeur

Si le dock ou le chargeur est alimenté par une prise connectée, indiquez son entité dans `power_switch` (`switch`, `input_boolean` ou `light` dans l'éditeur). La carte affiche alors un bouton **Chargeur** dans le coin supérieur droit de l'en-tête. Il appelle `<domain>.toggle` sur cette entité (par exemple `switch.toggle`), devient vert lorsque la prise est allumée et est désactivé tant que la prise est `unavailable` ou `unknown`. Sans `power_switch`, l'en-tête n'affiche que la charge et la batterie.

---

## Catalogue de jeux dans Home Assistant

Conservez tous les noms de jeux dans Home Assistant plutôt que dans `titles.txt` sur la carte SD. Sinon, les homebrews, ports et forwarders s'affichent avec leur title ID à 16 chiffres, et modifier la carte SD implique de la retirer.

1. Copiez `home-assistant/titles.txt` de [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) vers `/config/nintendo_switch/titles.txt` (la liste officielle, environ 17 700 titres).
2. Copiez [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) dans `/config/packages/` (les packages doivent être activés), adaptez les deux ID d'entité de la console en haut du fichier, vérifiez la configuration et redémarrez Home Assistant une fois. Cela crée :
   - `script.nintendo_switch_catalog_save` (champs `title_id` et `name` ; un nom vide supprime l'entrée) ;
   - `sensor.nintendo_switch_game_catalog` (attribut `games`, restauré après un redémarrage) ;
   - la recherche dans la liste officielle ;
   - `sensor.nintendo_switch_current_game_name` : le nom du catalogue, sinon celui de la liste officielle, sinon celui de la console, sinon le title ID.
3. Pointez la carte vers eux avec `entities.current_game`, `catalog_entity` et `catalog_script` (voir l'[exemple](#exemples)).

Lorsque la console ne remonte un titre que par son ID, la carte affiche « Press and hold to name this game ». Appuyez longuement sur la ligne du jeu (le clic droit ou Entrée fonctionnent aussi) pour ouvrir l'éditeur, saisissez le nom et cliquez sur **Save**. Le même éditeur corrige ou supprime un nom enregistré, et **Catalog** liste toutes les entrées pour pouvoir modifier n'importe laquelle, pas seulement le jeu en cours. Un nom du catalogue remplace aussi un nom que la console connaît déjà. Sans ces deux options, la carte est en lecture seule.

### Ajouter un jeu non identifié

Un homebrew, un port, un forwarder sphaira ou un jeu absent de la liste officielle apparaît sous la forme d'un title ID à 16 chiffres (par exemple `05D9D711F4910000`). Pour lui donner un nom :

1. **Lancez le jeu sur la console** et attendez que la carte l'affiche : la ligne du jeu indique « Press and hold to name this game ».
2. **Appuyez longuement sur cette ligne** (sur un ordinateur, faites un clic droit, ou donnez-lui le focus et appuyez sur Entrée). L'éditeur s'ouvre avec le title ID déjà renseigné.
3. **Saisissez le nom** tel que vous voulez le voir (vous pouvez le coller ; les accents et symboles comme ™ sont acceptés) et cliquez sur **Save**. Le nom apparaît immédiatement et est conservé après les redémarrages.
4. **En option, ajoutez son icône :** enregistrez une image carrée sous `/config/www/switch_icons/<TITLE ID>.jpg` (voir [Icônes des jeux](#icônes-des-jeux)). Elle apparaît sur l'écran de la console en moins d'une minute, sans rechargement.

Bon à savoir :

- **Corriger ou supprimer :** appuyez de nouveau longuement sur le jeu, ou ouvrez **Catalog** pour modifier n'importe quelle entrée même si le jeu n'est pas lancé. Enregistrer un nom vide supprime l'entrée.
- **Forwarders :** le title ID d'un forwarder sphaira est dérivé du chemin du NRO, et ce chemin est sensible à la casse. Renommer ou déplacer le NRO (`dusk.nro` → `Dusk.nro`) donne un nouvel ID, et le jeu doit être renommé ; gardez le chemin stable.
- **Sans la carte :** appelez `script.nintendo_switch_catalog_save` depuis *Outils de développement → Actions* avec `title_id` et `name`.
- Si la ligne ne propose jamais de nommer le jeu, vérifiez que `catalog_entity` et `catalog_script` sont définis ; sans eux, la carte est en lecture seule.

### Icônes des jeux

Placez une image carrée par titre dans `/config/www/switch_icons/`, nommée d'après son title ID (`05D9D711F4910000.jpg` ; 256 x 256 comme le menu HOME), et définissez `game_icon_url: /local/switch_icons/{title_id}.jpg`. Pour un forwarder sphaira, le title ID dérive du chemin du NRO : le même fichier d'icône continue donc de fonctionner si le forwarder est recréé pour ce chemin. Un NRO homebrew contient déjà une icône JPEG de 256 x 256 dans sa section ASET, ce qui constitue un bon point de départ. Les titres sans fichier gardent simplement l'écran neutre. Une icône manquante est redemandée au bout d'une minute (avec un paramètre de requête qui contourne le cache, car Home Assistant demande aux navigateurs de mettre en cache un 404 de `/local/` pendant un mois), si bien qu'une icône ajoutée plus tard apparaît sans rechargement.

---

## Architecture et technologies

- **[Lit 3](https://lit.dev/) + TypeScript :** la carte (`src/nintendo-switch-card.ts`) et son éditeur (`src/editor.ts`) sont des éléments Lit.
- **Rollup :** regroupe le tout dans un seul fichier, `dist/nintendo-switch-card.js`.
- **Vitest + jsdom :** tests unitaires et de rendu dans `tests/`.
- **Éditeur visuel :** construit sur `ha-form` de Home Assistant, chargé à la demande via `loadCardHelpers` lorsqu'il n'est pas encore enregistré.
- **Dessin de la console :** le SVG est généré à partir du thème à l'échelle réelle (`src/assets/switch-svg.ts`, 1 mm = 2,5 unités).
- **Captures d'écran :** `scripts/screenshot.mjs` génère les images du README avec Chrome headless et un Home Assistant simulé.
- **GitHub Actions :** lint, vérification des types et tests (`lint.yml`), validation HACS (`hacs.yml`) et build de version sur les tags `v*` (`release.yml`).

---

## Développement

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` régénère `assets/card.png`, `assets/card-stock.png` et `assets/themes.png` à partir du bundle compilé avec Chrome headless et un Home Assistant simulé (définissez `CHROME` si Chrome n'est pas à son emplacement par défaut). Exécutez-le après `npm run build` à chaque modification visuelle. Les étapes de publication et les règles de documentation se trouvent dans [docs/MAINTAINING.md](../MAINTAINING.md) (en anglais).

---

## Auteur et licence

Maintenu par **Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

Ceci est un port dérivé de [Nintendo Switch Card de Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). Son code source, son design et sa licence MIT sont le fondement de ce travail ; la mention de copyright d'origine est conservée dans [LICENSE](../../LICENSE) et l'attribution du port se trouve dans [NOTICE.md](../../NOTICE.md).
