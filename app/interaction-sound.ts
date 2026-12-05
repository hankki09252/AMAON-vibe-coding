"use client";

export type InteractionSound = "type" | "select" | "open";

const preferenceKey = "amaon-interaction-sound";
let enabled = true;
let context: AudioContext | null = null;
let lastTypeAt = 0;

export function loadSoundPreference() {
  try { enabled = window.localStorage.getItem(preferenceKey) !== "off"; } catch { /* Storage can be unavailable. */ }
  return enabled;
}

export function setSoundPreference(next: boolean) {
  enabled = next;
  try { window.localStorage.setItem(preferenceKey, next ? "on" : "off"); } catch { /* Keep the in-memory choice. */ }
}

export function playInteractionSound(kind: InteractionSound) {
  if (!enabled || typeof window === "undefined" || document.hidden) return;
  if (kind === "type") {
    const now = performance.now();
    if (now - lastTypeAt < 85) return;
    lastTypeAt = now;
  }
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    const start = context.currentTime;
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    const notes = kind === "type" ? [590, 460] : kind === "select" ? [420, 620] : [310, 740];
    const duration = kind === "type" ? 0.045 : kind === "select" ? 0.09 : 0.14;
    oscillator.type = kind === "type" ? "sine" : "triangle";
    oscillator.frequency.setValueAtTime(notes[0], start);
    oscillator.frequency.exponentialRampToValueAtTime(notes[1], start + duration);
    volume.gain.setValueAtTime(kind === "type" ? 0.018 : 0.035, start);
    volume.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(volume);
    volume.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration);
    oscillator.onended = () => { oscillator.disconnect(); volume.disconnect(); };
  } catch { /* Audio is optional when a browser or device blocks it. */ }
}
