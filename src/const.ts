export const CARD_NAME = "nintendo-switch-card";
export const EDITOR_NAME = `${CARD_NAME}-editor`;
export const CARD_VERSION = "0.3.3";

export const ENTITY_SUFFIXES = {
  battery_level: "battery_level",
  battery_health: "battery_health",
  battery_temperature: "battery_temperature",
  battery_voltage: "battery_voltage",
  is_charging: "is_charging",
  charger_type: "charger_type",
  screen_brightness: "screen_brightness",
  screen: "screen",
  volume: "volume",
  audio_output: "audio_output_target",
  game_running: "game_running",
  current_game: "current_game",
  current_game_id: "current_game_id",
  player_count: "player_count",
  telemetry_heartbeat: "telemetry_heartbeat",
  telemetry_online: "telemetry_online",
  // Stock firmware (Nintendo parental controls + ha-nintendo-parental-extras)
  in_use: "in_use",
  last_game: "last_game",
  active_player: "active_player",
  games_today: "games_today",
  screen_time_used: "screen_time_used",
  screen_time_remaining: "screen_time_remaining",
  screen_time_limit: "screen_time_limit",
  last_sync: "last_sync",
  plug_power: "plug_power",
} as const;

export type EntityKey = keyof typeof ENTITY_SUFFIXES;
