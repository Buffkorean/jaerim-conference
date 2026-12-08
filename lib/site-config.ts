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

/**
 * One-tap giving links. Leave a value empty to show the button in its
 * "coming soon" state — tapping it then copies the KakaoBank account number
 * and highlights it instead of leaving the page.
 */
export const donationLinks: { kakaoPayUrl: string; tossPayUrl: string } = {
  kakaoPayUrl: '',
  tossPayUrl: '',
}

/**
 * Direct messaging channels for the contact section.
 * `whatsappUrl` is intentionally empty until the office opens a WhatsApp line;
 * the button renders as "WhatsApp (coming soon)" until it is filled in.
 */
export const contactChannels: { kakaoOpenChatUrl: string; whatsappUrl: string } = {
  kakaoOpenChatUrl: 'https://invite.kakao.com/tc/76Tv5B7FKX',
  whatsappUrl: '',
}
