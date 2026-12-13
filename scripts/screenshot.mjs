// Renders README screenshots with headless Chrome and a mock Home Assistant:
//   assets/card.png    the card (dark theme, Hyrule Warriors, charger off, placeholder game icon)
//   assets/card-stock.png  stock-firmware mode (Switch 2, Zelda 40th theme, placeholder pictures)
//   assets/themes.png  every console colour preset
//   assets/cases.png   the case presets over several models
// Usage: npm run build && npm run screenshot   (CHROME=/path/to/chrome to override)
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import * as mdi from "@mdi/js";

const root = resolve(import.meta.dirname, "..");
const chrome =
  process.env.CHROME ??
  ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/usr/bin/chromium",
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found: set CHROME=/path/to/chrome");

const bundle = readFileSync(join(root, "dist/nintendo-switch-card.js"), "utf8");
const src = readFileSync(join(root, "src/assets/switch-svg.ts"), "utf8");
const themes = [...src.matchAll(/^\s{2}([a-z0-9_]+): (?:std|oled|lite|sw2)\(/gm)].map((m) => m[1]);
const iconNames = new Set(
  [...readFileSync(join(root, "src/nintendo-switch-card.ts"), "utf8").matchAll(/mdi:([a-z0-9-]+)/g)].map((m) => m[1])
);
const icons = {};
for (const n of iconNames) {
  const key = "mdi" + n.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
  if (mdi[key]) icons[`mdi:${n}`] = mdi[key];
}

const P = "nintendo_switch";
// Neutral placeholder for the game icon (no game art in the repository).
const GAME_ICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" data-id="{title_id}">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0ab9e6"/><stop offset="1" stop-color="#5b2bd6"/></linearGradient></defs>' +
      '<rect width="256" height="256" fill="url(#g)"/><path d="M100 76 L188 128 L100 180 Z" fill="#fff" opacity="0.92"/></svg>'
  ).replace("%7Btitle_id%7D", "{title_id}");
const states = {
  [`sensor.${P}_battery_level`]: "79",
  [`sensor.${P}_battery_voltage`]: "3920",
  [`sensor.${P}_battery_health`]: "101",
  [`sensor.${P}_battery_temperature`]: "36",
  [`binary_sensor.${P}_is_charging`]: "off",
  [`sensor.${P}_charger_type`]: "none",
  [`sensor.${P}_audio_output_target`]: "unavailable",
  [`binary_sensor.${P}_game_running`]: "on",
  [`sensor.${P}_current_game`]: "Hyrule Warriors: Age of Calamity",
  [`sensor.${P}_current_game_id`]: "01002B00111A2000",
  [`sensor.${P}_telemetry_heartbeat`]: "230",
  [`binary_sensor.${P}_telemetry_online`]: "on",
  "switch.charger": "off",
};
// Stock firmware (Nintendo parental controls + extras); [state, attributes].
const pic = (c1, c2, t) =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><text x="32" y="42" font-size="28" font-family="sans-serif" fill="#fff" text-anchor="middle">${t}</text></svg>`);
const S2 = "sw2";
const stock = {
  [`sensor.${S2}_used`]: ["35"],
  [`sensor.${S2}_remaining`]: ["25"],
  [`number.${S2}_limit`]: ["60"],
  [`sensor.${S2}_sync`]: [new Date(Date.now() - 4 * 60000).toISOString()],
  [`binary_sensor.${S2}_playing`]: ["on"],
  [`binary_sensor.${S2}_in_use`]: ["on"],
  [`sensor.${S2}_game`]: ["Adventure Game", { entity_picture: GAME_ICON }],
  [`sensor.${S2}_game_id`]: ["0100000000010000"],
  [`sensor.${S2}_last_game`]: ["Adventure Game"],
  [`sensor.${S2}_player`]: ["Player 1", { entity_picture: pic("#f5a623", "#d0021b", "P") }],
  [`sensor.${S2}_games_today`]: ["3", { games: [
    { name: "Adventure Game", image_url: GAME_ICON, minutes: 25 },
    { name: "Racing Game", image_url: pic("#7ed321", "#417505", "R"), minutes: 7 },
    { name: "Puzzle Game", image_url: "", minutes: 3 },
  ] }],
  [`sensor.${S2}_power`]: ["8.2"],
  "switch.charger_sw2": ["on"],
};
const stockEntities = {
  screen_time_used: `sensor.${S2}_used`, screen_time_remaining: `sensor.${S2}_remaining`,
  screen_time_limit: `number.${S2}_limit`, last_sync: `sensor.${S2}_sync`,
  game_running: `binary_sensor.${S2}_playing`, in_use: `binary_sensor.${S2}_in_use`,
  current_game: `sensor.${S2}_game`, current_game_id: `sensor.${S2}_game_id`, last_game: `sensor.${S2}_last_game`,
  active_player: `sensor.${S2}_player`, games_today: `sensor.${S2}_games_today`, plug_power: `sensor.${S2}_power`,
};

const page = (body, width) => `<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;background:#111111;font-family:Roboto,"Segoe UI",system-ui,sans-serif}
  #root{padding:16px;width:${width}px;
    --primary-text-color:#e1e1e1;--secondary-text-color:#9b9b9b;--divider-color:rgba(225,225,225,0.12);
    --secondary-background-color:#282828;--primary-color:#03a9f4}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .tile{background:#1c1c1c;border:1px solid #2c2c2c;border-radius:12px;padding:10px 10px 8px;color:#bdbdbd;
    font:12px/1.3 Roboto,"Segoe UI",system-ui,sans-serif;text-align:center}
  .tile svg{width:100%;height:auto;display:block;margin-bottom:6px}
</style></head><body><div id="root">${body}</div>
<script>
const ICONS=${JSON.stringify(icons)};
customElements.define("ha-card",class extends HTMLElement{constructor(){super();this.attachShadow({mode:"open"}).innerHTML=
  '<style>:host{display:block;background:#1c1c1c;border:1px solid #2c2c2c;border-radius:12px;color:#e1e1e1}</style><slot></slot>';}});
customElements.define("ha-icon",class extends HTMLElement{static get observedAttributes(){return["icon"]}
  connectedCallback(){this.r()} attributeChangedCallback(){this.r()}
  r(){const d=ICONS[this.getAttribute("icon")]||"";this.style.display="inline-flex";
    (this.shadowRoot||this.attachShadow({mode:"open"})).innerHTML='<svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);fill:currentColor"><path d="'+d+'"/></svg>';}});
const S=${JSON.stringify(states)};
const ST=${JSON.stringify(stock)};
const hass={states:{...Object.fromEntries(Object.entries(S).map(([k,v])=>[k,{entity_id:k,state:v,attributes:{},last_updated:new Date().toISOString()}])),
  ...Object.fromEntries(Object.entries(ST).map(([k,v])=>[k,{entity_id:k,state:v[0],attributes:v[1]||{},last_updated:new Date().toISOString()}]))},
  locale:{language:"en",time_format:"12"},callService:async()=>{}};
</script>
<script>${bundle.replace(/<\/script/gi, "<\\/script")}</script>
<script>
const card=(cfg)=>{const c=document.createElement("nintendo-switch-card");c.setConfig({type:"custom:nintendo-switch-card",entity:"${P}",...cfg});c.hass=hass;return c;};
(async()=>{
  const mode=document.body.dataset.mode;
  const rootEl=document.getElementById("root");
  if(mode==="stock"){const c=document.createElement("nintendo-switch-card");c.setConfig({type:"custom:nintendo-switch-card",name:"Nintendo Switch 2",theme:"switch2_zelda_40th",power_switch:"switch.charger_sw2",entities:${JSON.stringify(stockEntities)}});c.hass=hass;rootEl.appendChild(c);await c.updateComplete;}
  else if(mode==="cases"){
    const grid=document.createElement("div");grid.className="grid";rootEl.appendChild(grid);
    const Z="savage_raven_fissiongrip_zelda";
    const shots=[
      ["switch2_zelda_40th",{preset:Z,cover:"open"},"Switch 2 · cover open"],
      ["switch2_zelda_40th",{preset:Z,cover:"closed"},"Switch 2 · cover closed (off)"],
      ["switch2_zelda_40th",{preset:Z,cover:"open",thumb_grips:true,button_caps:true},"Switch 2 · stick and button caps"],
      ["oled_white",{preset:Z,cover:"open"},"OLED · cover open"],
      ["standard_neon",{preset:Z,cover:"closed"},"Switch · cover closed"],
      ["lite_gray",{preset:Z,cover:"open",thumb_grips:true},"Lite · stick caps"],
    ];
    let i=0;
    for(const [t,k,label] of shots){
      const c=card({theme:t,case:k});c.style.position="absolute";c.style.left="-9999px";document.body.appendChild(c);await c.updateComplete;
      const svg=c.shadowRoot.querySelector(".hero svg").outerHTML.replace(/nsc(\\w+)/g,"nsc$1_"+(i++));
      c.remove();
      const tile=document.createElement("div");tile.className="tile";tile.innerHTML=svg+"<div>"+label+"</div>";grid.appendChild(tile);
    }
  }
  else if(mode==="card"){const c=card({power_switch:"switch.charger",game_icon_url:${JSON.stringify(GAME_ICON)}});rootEl.appendChild(c);await c.updateComplete;}
  else{
    const grid=document.createElement("div");grid.className="grid";rootEl.appendChild(grid);
    let i=0;
    for(const t of ${JSON.stringify(themes)}){
      const c=card({theme:t});c.style.position="absolute";c.style.left="-9999px";document.body.appendChild(c);await c.updateComplete;
      const svg=c.shadowRoot.querySelector(".hero svg").outerHTML.replace(/nsc(\\w+)/g,"nsc$1_"+(i++));
      c.remove();
      const tile=document.createElement("div");tile.className="tile";tile.innerHTML=svg+"<div>"+t+"</div>";grid.appendChild(tile);
    }
  }
  document.body.setAttribute("data-h",String(Math.ceil(rootEl.getBoundingClientRect().height)));
})();
</script></body></html>`;

const work = mkdtempSync(join(tmpdir(), "nsc-shot-"));
function shoot(name, mode, width) {
  const html = join(work, `${name}.html`);
  writeFileSync(html, page("", width).replace("<body>", `<body data-mode="${mode}">`));
  const url = pathToFileURL(html).href;
  const common = ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${join(work, "profile")}`];
  const dom = execFileSync(chrome, [...common, "--virtual-time-budget=4000", `--window-size=${width + 32},2000`, "--dump-dom", url],
    { encoding: "utf8", maxBuffer: 64 << 20 });
  const h = Number(/data-h="(\d+)"/.exec(dom)?.[1]);
  if (!h) throw new Error(`${name}: could not measure the page`);
  const out = join(root, "assets", `${name}.png`);
  execFileSync(chrome, [...common, "--virtual-time-budget=4000", "--force-device-scale-factor=2",
    `--window-size=${width + 32},${h + 120}`, `--screenshot=${out}`, url], { stdio: "ignore" });
  // Headless Chrome leaves the last ~40 px unpainted at the measured height:
  // shoot taller, then trim the empty band (skipped without Python + Pillow).
  try {
    execFileSync("python", [join(root, "scripts", "crop.py"), out], { stdio: "ignore" });
  } catch {
    /* keep the untrimmed picture */
  }
  console.log(`${out} (${width + 32}x${h} @2x)`);
}
shoot("card", "card", 448);
shoot("card-stock", "stock", 448);
shoot("themes", "themes", 900);
shoot("cases", "cases", 900);
