import { MINDFUL_MOMENTS } from "@/data/mindfulMoments";

const STORAGE_KEY = "lastMindfulMoment";

function pickRandom(except?: string): string {
  if (!MINDFUL_MOMENTS.length) return "";
  if (MINDFUL_MOMENTS.length === 1) return MINDFUL_MOMENTS[0];

  let choice = MINDFUL_MOMENTS[Math.floor(Math.random() * MINDFUL_MOMENTS.length)];
  // Avoid immediate repeat if possible
  if (except && MINDFUL_MOMENTS.length > 1) {
    let safety = 0;
    while (choice === except && safety < 10) {
      choice = MINDFUL_MOMENTS[Math.floor(Math.random() * MINDFUL_MOMENTS.length)];
      safety++;
    }
  }
  return choice;
}

/**
 * Returns a random mindful moment and stores it in sessionStorage
 * to avoid immediate repetition across page reloads within the same session.
 * Safe on SSR: guards window usage.
 */
export function getMindfulMoment(): string {
  if (typeof window === "undefined") {
    // SSR: just return a deterministic fallback (first item) — will re-pick on client mount
    return MINDFUL_MOMENTS[0] ?? "";
  }

  try {
    const last = window.sessionStorage.getItem(STORAGE_KEY) || undefined;
    const next = pickRandom(last);
    window.sessionStorage.setItem(STORAGE_KEY, next);
    return next;
  } catch {
    // If sessionStorage fails (e.g., privacy mode), still return a random string
    return pickRandom();
  }
}
