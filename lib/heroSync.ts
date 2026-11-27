/**
 * Session flag for the First Strike intro. Used so a repeat visit in the same
 * tab skips the short 3D intro and lands on the idle mark immediately.
 */
export const HERO_SESSION_KEY = "izmeel-hero-strike";

export function hasSeenHeroStrike(): boolean {
  try {
    return window.sessionStorage.getItem(HERO_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function markHeroStrikeSeen(): void {
  try {
    window.sessionStorage.setItem(HERO_SESSION_KEY, "1");
  } catch {
    /* private mode: replay next time, harmless */
  }
}
