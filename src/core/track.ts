/**
 * Anonymous play counts, through the Umami script the page already loads
 * (stats.protu.lv, no cookies, no personal data). A few events, so that «how
 * many people finished» has a number behind it instead of a guess:
 *
 *   started        a hero was chosen and a run began
 *   village        the opening narration is over, with seconds since the start
 *   sickle-taken   the sickle came down from its hook
 *   field-arrived  the rye field opened, with seconds since the start
 *   first-stroke   the first stroke that cut any rye, with seconds since the start
 *   field-settled  how the field ended (leave / take / all / spare)
 *   bog-settled    what was handed over at the bog, and whether the riddles held
 *   finished       the tally came up, with minutes played and beliefs found
 *   question       the one-tap answer on the last screen: whether the player
 *                  knew who Jumis was before (knew / heard / new)
 *   avoti-opened   the sources page was opened, and from where
 *
 * Nothing here may ever break the game: no script, a blocker, a throw — all
 * of it ends in silence.
 */

type Data = Record<string, string | number | boolean>;

const T0_KEY = 'vecasvaras.t0';

/** Marks the start of a run, for the two events that report time played. */
export function markStart(): void {
  try {
    localStorage.setItem(T0_KEY, String(Date.now()));
  } catch {
    /* no storage, no timing */
  }
}

/** Seconds since the run began, or -1 when that is not known. */
export function secondsIn(): number {
  try {
    const t0 = Number(localStorage.getItem(T0_KEY));
    if (!t0) return -1;
    const s = Math.round((Date.now() - t0) / 1000);
    // A run picked up days later says nothing about how long it took.
    return s >= 0 && s < 6 * 3600 ? s : -1;
  } catch {
    return -1;
  }
}

export function track(name: string, data?: Data): void {
  try {
    const u = (window as unknown as { umami?: { track: (n: string, d?: Data) => void } }).umami;
    u?.track(name, data);
  } catch {
    /* counting is never worth an error */
  }
}
