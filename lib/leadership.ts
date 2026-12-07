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
