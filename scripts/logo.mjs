// Renders assets/logo.png (the README icon): the neon Switch drawn by the card
// itself, on a rounded dark tile with a transparent background.
// Usage: npm run build && node scripts/logo.mjs   (set CHROME if needed)
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const chrome =
  process.env.CHROME ??
  ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/usr/bin/chromium",
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found: set CHROME=/path/to/chrome");

const SIZE = 512;
const THEME = "standard_neon";
const bundle = readFileSync(join(root, "dist/nintendo-switch-card.js"), "utf8");
const states = {
  "sensor.ns_battery_level": "80",
  "binary_sensor.ns_is_charging": "off",
};

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;background:transparent}
  .tile{width:${SIZE}px;height:${SIZE}px;border-radius:${SIZE * 0.22}px;
    background:linear-gradient(160deg,#2a2d34,#15171b);display:flex;align-items:center;justify-content:center}
  .tile svg{width:88%;height:auto;filter:drop-shadow(0 ${SIZE * 0.02}px ${SIZE * 0.03}px rgba(0,0,0,.45))}
</style></head><body><div class="tile" id="tile"></div>
<script>
customElements.define("ha-card",class extends HTMLElement{});
customElements.define("ha-icon",class extends HTMLElement{});
const S=${JSON.stringify(states)};
window.__hass={states:Object.fromEntries(Object.entries(S).map(([k,v])=>[k,{entity_id:k,state:v,attributes:{}}])),
  locale:{language:"en"},callService:async()=>{}};
</script>
<script>${bundle.replace(/<\/script/gi, "<\\/script")}</script>
<script>
(async()=>{
  const c=document.createElement("nintendo-switch-card");
  c.setConfig({type:"custom:nintendo-switch-card",entity:"ns",theme:${JSON.stringify(THEME)}});
  c.hass=window.__hass;c.style.position="absolute";c.style.left="-9999px";document.body.appendChild(c);
  await c.updateComplete;
  document.getElementById("tile").innerHTML=c.shadowRoot.querySelector(".hero svg").outerHTML;
  c.remove();
})();
</script></body></html>`;

const work = mkdtempSync(join(tmpdir(), "nsc-logo-"));
const page = join(work, "logo.html");
writeFileSync(page, html);
const out = join(root, "assets", "logo.png");
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${join(work, "profile")}`,
  "--virtual-time-budget=4000", "--default-background-color=00000000", `--window-size=${SIZE},${SIZE}`,
  `--screenshot=${out}`, pathToFileURL(page).href], { stdio: "ignore" });
console.log(out);
