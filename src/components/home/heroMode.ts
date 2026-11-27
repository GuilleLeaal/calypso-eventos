import { useSyncExternalStore } from "react";

export type HeroMode = "day" | "night";

const montevideoHour = new Intl.DateTimeFormat("es-UY", {
  hour: "numeric",
  hourCycle: "h23",
  timeZone: "America/Montevideo",
});

function getStorageKey() {
  const hour = Number(montevideoHour.format(new Date()));
  const period = hour >= 7 && hour < 17 ? "daytime" : "nighttime";
  return `calypso:hero-mode:${period}`;
}

function readHeroMode(): HeroMode {
  try {
    return window.localStorage.getItem(getStorageKey()) === "night" ? "night" : "day";
  } catch {
    return "day";
  }
}

let currentMode = readHeroMode();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setHeroMode(mode: HeroMode) {
  try {
    window.localStorage.setItem(getStorageKey(), mode);
  } catch {
    // La selección sigue funcionando durante la visita sin almacenamiento local.
  }

  if (mode === currentMode) return;
  currentMode = mode;
  listeners.forEach((listener) => listener());
}

export function useHeroMode() {
  return useSyncExternalStore(subscribe, () => currentMode);
}
