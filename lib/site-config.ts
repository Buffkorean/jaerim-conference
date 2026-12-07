/**
 * Conference-level settings for JAERIM 2027.
 * Change these in one place; the hero, countdown and metadata pick them up.
 */
export const conference = {
  /** ISO timestamp of the conference opening, used by the countdown. */
  startsAt: '2027-10-08T00:00:00+09:00',
  /** Countdown target (first moment of October 8, 2027 in Seoul). */
  year: 2027,
  /** Registration for 2027 is not open yet; set a URL here when it opens. */
  registrationUrl: '',
} as const

export const countdownTarget = new Date(conference.startsAt).getTime()
