"use client";

export type InteractionSound = "type" | "select" | "open";

const preferenceKey = "amaon-interaction-sound";
let enabled = true;
let lastTypeAt = 0;
const players: Partial<Record<InteractionSound, HTMLAudioElement>> = {};

function getPlayer(kind: InteractionSound) {
  if (!players[kind]) {
    const player = new Audio(`/sounds/${kind}.wav`);
    player.preload = "auto";
    player.volume = kind === "type" ? 0.7 : 0.9;
    players[kind] = player;
  }
  return players[kind]!;
}

export function loadSoundPreference() {
  try { enabled = window.localStorage.getItem(preferenceKey) !== "off"; } catch { /* Storage can be unavailable. */ }
  if (enabled) (["type", "select", "open"] as const).forEach((kind) => getPlayer(kind).load());
  return enabled;
}

export function setSoundPreference(next: boolean) {
  enabled = next;
  try { window.localStorage.setItem(preferenceKey, next ? "on" : "off"); } catch { /* Keep the in-memory choice. */ }
}

export function playInteractionSound(kind: InteractionSound): Promise<boolean> {
  if (!enabled || typeof window === "undefined") return Promise.resolve(false);
  if (kind === "type") {
    const now = performance.now();
    if (now - lastTypeAt < 90) return Promise.resolve(false);
    lastTypeAt = now;
  }
  try {
    const player = getPlayer(kind);
    if (!player.paused) player.pause();
    if (player.readyState > 0 && player.currentTime > 0) player.currentTime = 0;
    return player.play().then(() => true).catch(() => false);
  } catch {
    return Promise.resolve(false);
  }
}
