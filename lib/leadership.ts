/**
 * JAERIM 2027 leadership roster.
 *
 * Each row in the “2027 Leadership & Board” section shows the role, and — once confirmed —
 * the leader's name and square portrait right beside it. Leave `name` empty and the row
 * shows a neutral “To be announced” badge with an empty frame.
 *
 * The 2027 executive committee below is Jaehwa Shim's 2026-12-15 roster (sent in the
 * “Marketing - JAERIM” WhatsApp group), paired with the 900×900 headshots Daniel Zita sent
 * on 2026-12-29 and 2026-12-31 (stored in /public/images/committee/). On 2026-12-29 Timmy
 * confirmed that `Simphiwe.jpg` is the VP of Programming listed as Nomfundo, so the row
 * carries both names. Nons holds both Associate VP of Logistics and Associate VP of
 * Marketing, so she has a row under each title. VP of Evangelism is Chris — Jaehwa Shim
 * posted his photo in “Marketing - JAERIM” on 2026-12-31 captioned “Chris” / “VP of
 * Evangelism”, and Daniel Zita sent the matching 2400×2400 headshot that evening (“here's
 * Chris too (VP of Evangelism), same style for the website”).
 */
export type Leader = {
  role: { en: string; ko: string }
  name?: string
  affiliation?: { en: string; ko: string }
  photo?: string
}

export const leaders2027: Leader[] = [
  {
    role: { en: 'President of Executive Committee / Chairman of Board', ko: '집행위원장 · 이사회 의장' },
    name: 'Jaehwa Shim',
    photo: '/images/committee/jaehwa-shim.jpg',
  },
  {
    role: { en: 'Secretary / Treasurer', ko: '서기 · 재무' },
    name: 'Kie',
    photo: '/images/committee/kie.jpg',
  },
  {
    role: { en: 'VP of Programming', ko: '프로그램 담당' },
    name: 'Simphiwe (Nomfundo)',
    photo: '/images/committee/simphiwe.jpg',
  },
  {
    role: { en: 'Associate VP of Programming', ko: '프로그램 부담당' },
    name: 'Leisa',
    photo: '/images/committee/leisa.jpg',
  },
  {
    role: { en: 'VP of Logistics', ko: '총무' },
    name: 'Base',
    photo: '/images/committee/base.jpg',
  },
  {
    role: { en: 'Associate VP of Logistics', ko: '총무 부담당' },
    name: 'Nons',
    photo: '/images/committee/nons.jpg',
  },
  {
    role: { en: 'VP of Marketing', ko: '마케팅 담당' },
    name: 'Daniel Zita',
    photo: '/images/committee/daniel-zita.jpg',
  },
  {
    role: { en: 'Associate VP of Marketing', ko: '마케팅 부담당' },
    name: 'Nons',
    photo: '/images/committee/nons.jpg',
  },
  {
    role: { en: 'VP of Evangelism', ko: '전도 담당' },
    name: 'Chris',
    photo: '/images/committee/chris.jpg',
  },
]
