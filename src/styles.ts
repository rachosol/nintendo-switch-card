import { css } from "lit";

export const cardStyles = css`
  :host {
    display: block;
  }
  ha-card {
    overflow: hidden;
    container-type: inline-size;
    font-family: var(--primary-font-family, -apple-system, system-ui, sans-serif);
  }
  .header {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: 12px 16px 0;
    font-size: 14px;
    color: var(--secondary-text-color, #666);
  }
  .header-item {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  .header-item ha-icon {
    --mdc-icon-size: 18px;
    opacity: 0.75;
  }
  .header-item.power-slot { justify-self: end; }
  .header-stack { display: flex; flex-direction: column; gap: 2px; }
  .header-stack .sync { font-size: 12px; opacity: 0.85; }
  .header-item.charge.charging ha-icon { color: #00a854; opacity: 1; }
  .header-item.telemetry { justify-self: center; }
  .header-item.telemetry.offline { opacity: 0.45; }
  .charging-pulse .stat-value {
    color: #00a854;
    animation: pulse 1.5s ease-in-out infinite;
  }
  .battery-low .stat-value {
    color: #d32f2f;
    animation: battery-low 1s ease-in-out infinite;
  }

  .hero {
    padding: 18px 12px 8px;
    display: flex;
    justify-content: center;
  }
  .hero svg, .hero img {
    width: 100%;
    max-width: 460px;
    height: auto;
  }
  .hero.unavailable { opacity: 0.5; }
  .hero.holdable { cursor: pointer; -webkit-touch-callout: none; user-select: none; touch-action: manipulation; }
  .name {
    text-align: center;
    font-weight: 600;
    font-size: 20px;
    margin: 4px 0 2px;
    color: var(--primary-text-color, #2c2c2c);
  }
  .state {
    text-align: center;
    font-size: 14px;
    margin-bottom: 14px;
    color: var(--secondary-text-color, #666);
  }
  .state.charging { color: #00a854; font-weight: 500; }
  .state.error { color: #d32f2f; font-weight: 500; }
  /* The title is centred between two rules above the values, so the four
     values read as one group (all of them are battery data). */
  .stats {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 16px 14px;
    font-size: 14px;
    color: var(--secondary-text-color, #666);
  }
  .stats-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .stats-title::before,
  .stats-title::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--divider-color, rgba(127, 127, 127, 0.3));
  }
  .header-item.player { justify-content: center; gap: 6px; font-weight: 500; color: var(--primary-text-color); }
  .avatar { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; }
  .games-today { display: flex; flex-direction: column; gap: 8px; padding: 0 16px 14px; font-size: 12px; color: var(--secondary-text-color, #666); }
  .games-row { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
  .game { display: flex; flex-direction: column; align-items: center; gap: 2px; flex: 0 0 auto; }
  .game img, .game-initial { width: 40px; height: 40px; border-radius: 8px; object-fit: cover; }
  .game-initial { display: flex; align-items: center; justify-content: center; background: var(--secondary-background-color, #eee); font-weight: 600; }
  .game-minutes { font-size: 11px; white-space: nowrap; }
  /* One row, one column per stat: the items never wrap to a second line,
     even on a narrow phone. */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(var(--stat-count, 4), minmax(0, 1fr));
    gap: 8px;
    align-items: center;
  }
  .stat {
    display: flex;
    gap: 4px;
    align-items: center;
    justify-content: center;
    min-width: 0;
    white-space: nowrap;
  }
  .stat:first-child { justify-content: flex-start; }
  .stat:last-child:not(:first-child) { justify-content: flex-end; }
  .stat ha-icon {
    --mdc-icon-size: 18px;
    opacity: 0.75;
    flex: none;
  }
  .stat-value, .stat-label { overflow: hidden; text-overflow: ellipsis; }
  @container (max-width: 360px) {
    .stats { font-size: 13px; }
    .stat ha-icon { --mdc-icon-size: 16px; }
    .stats-row { gap: 4px; }
  }
  .stat-value { color: var(--primary-text-color, #2c2c2c); }
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    border-top: 1px solid var(--divider-color, #eee);
  }
  .tool-group { display: flex; gap: 14px; }
  .tool {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color, #666);
    cursor: pointer;
    border-radius: 6px;
    background: none;
    border: none;
    padding: 0;
    transition: transform 80ms ease;
  }
  .tool:hover { background: var(--secondary-background-color, #f0f0f0); color: var(--primary-text-color, #222); }
  .tool:active { transform: scale(0.92); }
  .tool:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); }
  .tool.power {
    width: auto;
    gap: 4px;
    padding: 0 10px 0 6px;
    height: 26px;
    border-radius: 13px;
    font-size: 13px;
    font-weight: 500;
    border: 1px solid var(--divider-color, #ddd);
  }
  .tool.power ha-icon { --mdc-icon-size: 18px; opacity: 1; }
  .tool.power.on {
    color: #00a854;
    border-color: #00a854;
    background: rgba(0, 168, 84, 0.1);
  }
  .tool.power:disabled { opacity: 0.45; cursor: default; }
  .compact .stats, .compact .toolbar { display: none; }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }
  @keyframes battery-low {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
  @media (prefers-reduced-motion: reduce) {
    .charging-pulse .stat-value,
    .battery-low .stat-value { animation: none; }
    .tool { transition: none; }
  }
  .state.editable {
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    touch-action: manipulation;
  }
  .catalog-hint {
    text-align: center;
    font-size: 12px;
    color: var(--secondary-text-color, #666);
    padding: 2px 16px 0;
  }
  .catalog-hint.ok { color: #00a854; }
  .catalog-hint.error { color: #d32f2f; }
  .catalog {
    margin: 8px 16px 4px;
    padding: 12px;
    border-radius: 12px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .catalog-title { font-weight: 600; font-size: 14px; }
  .catalog-id {
    font-family: var(--code-font-family, monospace);
    font-size: 12px;
    color: var(--secondary-text-color, #666);
  }
  .catalog-input {
    font: inherit;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #ccc);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #000);
  }
  .catalog-actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .catalog button {
    font: inherit;
    font-size: 13px;
    padding: 6px 12px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #ccc);
    background: transparent;
    color: var(--primary-text-color, #000);
    cursor: pointer;
  }
  .catalog button.catalog-save {
    background: var(--primary-color, #03a9f4);
    border-color: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }
  .catalog button.catalog-delete { color: #d32f2f; border-color: #d32f2f; }
  .catalog button:disabled { opacity: 0.5; cursor: default; }
  .catalog button.catalog-toggle { align-self: flex-start; border: none; padding: 4px 0; color: var(--primary-color, #03a9f4); }
  .catalog-list { list-style: none; margin: 0; padding: 0; max-height: 220px; overflow-y: auto; }
  .catalog-list li + li { border-top: 1px solid var(--divider-color, #ddd); }
  .catalog button.catalog-entry {
    width: 100%;
    border: none;
    border-radius: 0;
    display: flex;
    justify-content: space-between;
    gap: 8px;
    text-align: left;
    padding: 8px 4px;
  }
  .catalog button.catalog-entry.current { font-weight: 600; }
  .entry-id {
    font-family: var(--code-font-family, monospace);
    font-size: 11px;
    color: var(--secondary-text-color, #666);
    white-space: nowrap;
  }
`;
