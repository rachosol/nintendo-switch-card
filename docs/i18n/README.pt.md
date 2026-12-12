<div align="center">

<img src="../../assets/logo.png" alt="Nintendo Switch Card logo" width="96">

# Nintendo Switch Card

**Um card Lovelace do Home Assistant para um Nintendo Switch que envia dados por MQTT.**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#autor-e-licença)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <a href="README.es.md">Español</a> · <strong>Português</strong> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a></p>

</div>

Port do [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) de Hudson Brendon, adaptado à telemetria MQTT nativa publicada pelo [Switch HA Native](https://github.com/rachosol/switch-ha-native-port). O tipo do card continua sendo `custom:nintendo-switch-card` por compatibilidade. Os recursos de streaming, notificações, ligar/desligar remoto, áudio, controles e tipo de carregador da configuração original do Switch Assistant não fazem parte deste port.

---

## Capturas de tela

<table>
  <tr>
    <td align="center" width="40%">
      <img src="../../assets/card.png" alt="O card com o estado de carga, a telemetria, o botão Carregador, o jogo atual e a linha da bateria" width="100%"><br/>
      <sub><strong>Card</strong><br/>Estado de carga, telemetria e botão Carregador no cabeçalho, o console com o ícone do jogo, o jogo atual e a linha da bateria</sub>
    </td>
    <td align="center" width="60%">
      <img src="../../assets/themes.png" alt="Os 33 temas de cor do console" width="100%"><br/>
      <sub><strong>Cores do console</strong><br/>Os 33 temas: modelo original, modelo OLED e Lite</sub>
    </td>
  </tr>
</table>

---

## Principais recursos

- **Cabeçalho limpo:** estado de carga e porcentagem da bateria, além de um botão **Carregador** opcional (`power_switch`) no canto superior direito, que liga e desliga a tomada inteligente que alimenta a base ou o carregador.
- **Console em proporções reais:** o console é desenhado como SVG em escala real (modelo original, modelo OLED e Lite).
- **33 temas de cor:** `theme` escolhe uma edição oficial; `colors` substitui os Joy-Con `left` e `right`, o `body` e os `buttons` do Lite pelas suas próprias cores hexadecimais.
- **Editor visual:** o próprio formulário do Home Assistant (`ha-form`) edita todas as opções, exceto `stats`, `actions` e `notify_action`, que continuam no modo YAML.
- **Ícone do jogo na tela:** `game_icon_url` desenha o ícone do jogo em execução na tela do console, como o bloco do menu HOME; jogos sem ícone mantêm a tela normal.
- **Catálogo de jogos no Home Assistant:** mantenha pressionado o jogo atual para nomear um homebrew, um port ou um título desconhecido, ou para corrigir um nome, sem retirar o cartão SD. Os nomes oficiais vêm da lista incluída no Switch HA Native e são consultados por [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml).
- **IDs de entidade explícitos:** funciona com IDs de entidade que têm um sufixo como `_2` após uma limpeza da descoberta MQTT.
- **Linha da bateria:** carga, saúde (limitada a 100 %), temperatura e tensão da bateria, no mesmo estilo do cabeçalho (ícone + valor, nome ao passar o mouse) sob o título "Bateria". O pulso de telemetria fica no cabeçalho.
- **Três idiomas:** interface em inglês, espanhol e português do Brasil.
- **Sem poluição visual:** sem botão de atualizar, menu ou barra de ferramentas, a menos que você configure `actions` ou haja uma entidade de áudio disponível.

---

## Instalação e requisitos

**Requisitos**

- Home Assistant 2024.1 ou posterior (testado no 2026.12.0).
- Um Nintendo Switch com o [Switch HA Native](https://github.com/rachosol/switch-ha-native-port), que publica a telemetria do console no Home Assistant pela descoberta MQTT. O card apenas lê essas entidades.

### HACS

1. No HACS, abra o menu → **Custom repositories** e adicione `https://github.com/rachosol/nintendo-switch-card` com o tipo **Dashboard**.
2. Baixe **Nintendo Switch Card** e recarregue o navegador.
3. Adicione o card a um painel (**Adicionar card → Nintendo Switch Card**, ou o YAML abaixo).

### Manual

1. Baixe `nintendo-switch-card.js` da [versão mais recente](https://github.com/rachosol/nintendo-switch-card/releases/latest).
2. Copie-o para `/config/www/` no Home Assistant.
3. Adicione `/local/nintendo-switch-card.js` em **Configurações → Painéis → Recursos** como módulo JavaScript.
4. Adicione o card a um painel.

---

## Configuração

Tudo, exceto `stats`, `actions` e `notify_action`, pode ser ajustado no editor visual (**Editar card**); o YAML abaixo é equivalente. É obrigatório `entity` (o prefixo) ou então `entities.battery_level` e `entities.is_charging`.

### Opções

| Opção | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `type` | texto | — | `custom:nintendo-switch-card` |
| `entity` | texto | — | Prefixo das entidades, por exemplo `nintendo_switch`. Cada chave de entidade é resolvida como `<domínio>.<prefixo>_<sufixo>` (veja abaixo). |
| `entities` | mapa | — | IDs de entidade explícitos por chave; têm prioridade sobre o prefixo. |
| `name` | texto | `Nintendo Switch` | Nome do console exibido no card. |
| `theme` | texto | `oled_white` | Tema de cor do console (veja [Cores do console](#cores-do-console)). |
| `colors` | mapa | — | Cores hexadecimais aplicadas sobre o tema: `left`, `right`, `body`, `buttons`. |
| `power_switch` | ID de entidade | — | Entidade liga/desliga exibida como botão **Carregador** (chama `<domínio>.toggle`). |
| `catalog_entity` | ID de entidade | — | Sensor cujo atributo `games` associa Title IDs a nomes. |
| `catalog_script` | ID de entidade | — | `script.*` que salva uma entrada do catálogo (campos `title_id`, `name`; um nome vazio a exclui). |
| `language` | texto | Idioma do Home Assistant, senão `en` | `en`, `es` ou `pt-BR`. |
| `compact` | booleano | `false` | Oculta as métricas e a barra de ferramentas. |
| `game_icon_url` | texto | — | Caminho ou URL com `{title_id}` (16 dígitos hexadecimais em maiúsculas), ex. `/local/switch_icons/{title_id}.jpg`. O ícone do jogo em execução é desenhado na tela; se o arquivo não existir (404), a tela fica normal. |
| `image` | texto | `switch-default` | `switch-default` (o desenho), um caminho `/local/...` ou uma URL absoluta que substitui o desenho. |
| `stats` | lista | carga, saúde, temperatura, tensão | Até 4 itens: `entity`, `subtitle` (texto, ou `stat.voltage`, `stat.temperature`, `stat.health`, `stat.telemetry`…, traduzidos) e, opcionalmente, `icon`, `unit`, `multiply`, `precision`, `suffix`, `max` (limite superior; a saúde da bateria padrão usa 100, porque uma bateria nova pode marcar um pouco mais de 100 %). Métricas indisponíveis são ocultadas. Somente YAML. |
| `stats_title` | texto | `Bateria` (métricas padrão) | Título da linha de métricas. Métricas personalizadas não têm título se não for definido. Somente YAML. |
| `actions` | lista | nenhuma | Botões da barra: `service` (`domínio.serviço`) e, opcionalmente, `service_data`, `target`, `icon` (padrão `mdi:flash`), `name` ou `name_key`. Somente YAML. |
| `notify_action` | mapa | — | `service` e, opcionalmente, `target`, `service_data`. Aceito e preservado pelo editor; o card atual não o usa. Somente YAML. |

### Chaves de entidade

Com `entity: nintendo_switch`, cada chave é resolvida para o ID indicado. Qualquer uma pode ser substituída em `entities`.

| Chave | ID de entidade padrão | Uso |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | Bateria no cabeçalho (obrigatória) |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | Carga no cabeçalho e linha de estado (obrigatória) |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | Métrica padrão |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | Métrica padrão |
| `battery_health` | `sensor.nintendo_switch_battery_health` | Métrica padrão |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | Métrica padrão |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | Linha de estado |
| `current_game` | `sensor.nintendo_switch_current_game` | Nome do jogo |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | Title ID para o catálogo |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | Ícone de alto-falante na barra quando disponível |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | Só quando definida explicitamente em `entities`: com `off`, marca o jogo em execução como não confirmado |
| `charger_type` | `sensor.nintendo_switch_charger_type` | Mantida por compatibilidade; não é exibida |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | Mantida por compatibilidade; não é exibida |
| `screen` | `sensor.nintendo_switch_screen` | Mantida por compatibilidade; não é exibida |
| `volume` | `sensor.nintendo_switch_volume` | Mantida por compatibilidade; não é exibida |
| `player_count` | `sensor.nintendo_switch_player_count` | Mantida por compatibilidade; não é exibida |

### Exemplos

Mínimo, para uma descoberta MQTT limpa:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # ou es, pt-BR
```

IDs de entidade com sufixo `_2` (use os IDs listados em **Configurações → Dispositivos e serviços → Entidades**):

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

Botão do carregador:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

Tema e cores:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # a aparência do card original
colors:                       # opcional
  right: "#ff3278"
```

Catálogo de jogos (veja [Catálogo de jogos no Home Assistant](#catálogo-de-jogos-no-home-assistant)):

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## Cores do console

`theme` escolhe as cores de uma edição oficial (padrão `oled_white`). `colors` substitui qualquer uma delas por valores hexadecimais: Joy-Con `left` e `right`, `body` (a frente do console, ou toda a carcaça do Lite) e `buttons` (botões e analógicos do Lite). As edições especiais são sugeridas apenas com formas simples, sem logotipos nem ilustrações. Uma `image` substitui o desenho por completo.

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

**Nintendo Switch – modelo OLED**

| Tema | Nome |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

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

## Botão do carregador

Se a base ou o carregador for alimentado por uma tomada inteligente, defina a entidade dela em `power_switch` (`switch`, `input_boolean` ou `light` no editor). O card passa a exibir um botão **Carregador** no canto superior direito do cabeçalho. Ele chama `<domínio>.toggle` nessa entidade (por exemplo `switch.toggle`), fica verde enquanto a tomada está ligada e fica desativado enquanto a tomada está `unavailable` ou `unknown`. Sem `power_switch`, o cabeçalho mostra apenas a carga e a bateria.

---

## Catálogo de jogos no Home Assistant

Guarde todos os nomes de jogos no Home Assistant em vez de `titles.txt` no cartão SD. Caso contrário, homebrews, ports e forwarders aparecem pelo Title ID de 16 dígitos, e editar o cartão SD exige retirá-lo.

1. Copie `home-assistant/titles.txt` do [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) para `/config/nintendo_switch/titles.txt` (a lista oficial, cerca de 17.700 títulos).
2. Copie [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) para `/config/packages/` (os pacotes precisam estar habilitados), ajuste os dois IDs de entidade do console no início do arquivo, verifique a configuração e reinicie o Home Assistant uma vez. Ele cria:
   - `script.nintendo_switch_catalog_save` (campos `title_id` e `name`; um nome vazio exclui a entrada);
   - `sensor.nintendo_switch_game_catalog` (atributo `games`, restaurado após uma reinicialização);
   - a consulta à lista oficial;
   - `sensor.nintendo_switch_current_game_name`: o nome do catálogo, senão o da lista oficial, senão o do console e, por fim, o Title ID.
3. Aponte o card para eles com `entities.current_game`, `catalog_entity` e `catalog_script` (veja o [exemplo](#exemplos)).

Quando o console informa um título apenas pelo ID, o card mostra "Mantenha pressionado para nomear este jogo". Mantenha pressionada a linha do jogo (clique direito ou Enter também funcionam) para abrir o editor, digite o nome e toque em **Salvar**. O mesmo editor corrige ou exclui um nome salvo, e **Catálogo** lista todas as entradas para que qualquer uma possa ser editada, não só a do jogo atual. Um nome do catálogo também tem prioridade sobre um nome que o console já conhece. Sem essas duas opções, o card é somente leitura.

### Adicionar um jogo não identificado

Um homebrew, um port, um forwarder do sphaira ou um jogo que não está na lista oficial aparece com o Title ID de 16 dígitos (por exemplo `05D9D711F4910000`). Para dar um nome a ele:

1. **Abra o jogo no console** e espere o card mostrá-lo: a linha do jogo diz "Mantenha pressionado para nomear este jogo".
2. **Mantenha pressionada essa linha** (no computador, clique com o botão direito, ou selecione-a e pressione Enter). O editor abre com o Title ID já preenchido.
3. **Digite o nome** como quer vê-lo (pode colar; acentos e símbolos como ™ funcionam) e toque em **Salvar**. O nome aparece na hora e é mantido após reiniciar.
4. **Opcional, adicione o ícone:** salve uma imagem quadrada como `/config/www/switch_icons/<TITLE ID>.jpg` (veja [Ícones dos jogos](#ícones-dos-jogos)). Ela aparece na tela do console em menos de um minuto, sem recarregar.

Bom saber:

- **Corrigir ou excluir:** mantenha pressionado o jogo de novo, ou abra **Catálogo** para editar qualquer entrada mesmo sem o jogo aberto. Salvar um nome vazio exclui a entrada.
- **Forwarders:** o Title ID de um forwarder do sphaira vem do caminho do NRO, e o caminho diferencia maiúsculas. Renomear ou mover o NRO (`dusk.nro` → `Dusk.nro`) gera um ID novo e o jogo precisa ser nomeado de novo; mantenha o caminho estável.
- **Sem o card:** chame `script.nintendo_switch_catalog_save` em *Ferramentas do desenvolvedor → Ações* com `title_id` e `name`.
- Se a linha nunca oferecer nomear o jogo, confira se `catalog_entity` e `catalog_script` estão configurados; sem eles o card é somente leitura.

### Ícones dos jogos

Coloque uma imagem quadrada por título em `/config/www/switch_icons/` com o Title ID como nome (`05D9D711F4910000.jpg`; 256 x 256 como o menu HOME) e configure `game_icon_url: /local/switch_icons/{title_id}.jpg`. Em um forwarder do sphaira o Title ID vem do caminho do NRO, então o mesmo ícone continua valendo se o forwarder for recriado para esse caminho. Um NRO homebrew já traz um ícone JPEG de 256 x 256 na seção ASET, um bom ponto de partida. Títulos sem arquivo mantêm a tela normal. Um ícone ausente é pedido de novo depois de um minuto (com um parâmetro que evita o cache, porque o Home Assistant manda o navegador guardar um 404 de `/local/` por um mês), então um ícone adicionado depois aparece sem recarregar.

---

## Arquitetura e tecnologias

- **[Lit 3](https://lit.dev/) + TypeScript:** o card (`src/nintendo-switch-card.ts`) e o editor (`src/editor.ts`) são elementos Lit.
- **Rollup:** empacota tudo em um único arquivo, `dist/nintendo-switch-card.js`.
- **Vitest + jsdom:** testes unitários e de renderização em `tests/`.
- **Editor visual:** construído sobre o `ha-form` do Home Assistant, carregado sob demanda via `loadCardHelpers` quando ainda não está registrado.
- **Desenho do console:** o SVG é gerado a partir do tema em escala real (`src/assets/switch-svg.ts`, 1 mm = 2,5 unidades).
- **Capturas de tela:** `scripts/screenshot.mjs` gera as imagens do README com Chrome headless e um Home Assistant simulado.
- **GitHub Actions:** lint, verificação de tipos e testes (`lint.yml`), validação do HACS (`hacs.yml`) e build da versão em tags `v*` (`release.yml`).

---

## Desenvolvimento

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` regenera `assets/card.png` e `assets/themes.png` a partir do bundle compilado com Chrome headless e um Home Assistant simulado (defina `CHROME` se o Chrome não estiver no caminho padrão). Execute-o depois de `npm run build` a cada mudança visual. Os passos de publicação e as regras da documentação estão em [docs/MAINTAINING.md](../MAINTAINING.md) (em inglês).

---

## Autor e licença

Mantido por **Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

Este é um port derivado do [Nintendo Switch Card de Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). O código, o design e a licença MIT dele são a base deste trabalho; o aviso de copyright original é mantido em [LICENSE](../../LICENSE) e a atribuição do port está em [NOTICE.md](../../NOTICE.md).
