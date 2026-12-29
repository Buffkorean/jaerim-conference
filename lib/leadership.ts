/**
 * JAERIM 2027 leadership roster — fill this in as appointments are confirmed.
 *
 * Each row appears in the “2027 Leadership & Board” section. Leave `name` empty and the
 * row shows a neutral “To be announced” badge. Add `photo` with a path under
 * /public/images/committee/ (portrait, square works best) when a headshot is available.
 *
 * Example of a filled row:
 *   {
 *     role: { en: 'President', ko: '회장' },
 *     name: 'Jaehwa Shim',
 *     affiliation: { en: 'GP ShimveLily Institute Director', ko: 'GP 심브릴리 연구소장' },
 *     photo: '/images/committee/jaehwa-shim.jpg',
 *   },
 */
export type Leader = {
  role: { en: string; ko: string }
  name?: string
  affiliation?: { en: string; ko: string }
  photo?: string
}

export const leaders2027: Leader[] = [
  { role: { en: 'President', ko: '회장' } },
  { role: { en: 'General Vice President', ko: '부회장' } },
  { role: { en: 'VP of Programming', ko: '프로그램 담당' } },
  { role: { en: 'VP of Evangelism', ko: '전도 담당' } },
  { role: { en: 'Treasurer · VP of Logistics', ko: '재무 · 총무' } },
  { role: { en: 'VP of Marketing', ko: '마케팅 담당' } },
  { role: { en: 'Board of Directors', ko: '이사회' } },
]

export type LeaderPortrait = {
  name: string
  photo: string
}

/**
 * 2027 leadership portraits — the seven headshots Daniel Zita (Marketing - JAERIM)
 * sent on 2026-12-29: “here are all 7 leadership photos for the website. Full quality,
 * zipped.” They are the 2027 leadership team, but the roster above has not been paired
 * to roles yet, so they sit in their own row instead of inside a role.
 *
 * Names are as they came with the files; the full name is used where the site or the
 * WhatsApp sender already gives it (Jaehwa Shim, Daniel Zita). When the 2027 roster is
 * confirmed, move each photo into its `leaders2027` row.
 */
export const leadershipPortraits2027: LeaderPortrait[] = [
  { name: 'Jaehwa Shim', photo: '/images/committee/jaehwa-shim.jpg' },
  { name: 'Simphiwe', photo: '/images/committee/simphiwe.jpg' },
  { name: 'Base', photo: '/images/committee/base.jpg' },
  { name: 'Kie', photo: '/images/committee/kie.jpg' },
  { name: 'Leisa', photo: '/images/committee/leisa.jpg' },
  { name: 'Nons', photo: '/images/committee/nons.jpg' },
  { name: 'Daniel Zita', photo: '/images/committee/daniel-zita.jpg' },
]
