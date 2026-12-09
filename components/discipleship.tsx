'use client'

import { motion } from 'framer-motion'
import { useLang } from './lang-provider'
import { SectionMark, ToneSeam, TrackIn, cn, useReducedMotionSafe } from './ui'

const spring = { type: 'spring', stiffness: 120, damping: 22, mass: 0.6 } as const

export function Discipleship() {
  const { t } = useLang()
  const reduced = useReducedMotionSafe()

  return (
    <section id="discipleship" className="relative overflow-hidden bg-ink text-paper">
      <ToneSeam />
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <SectionMark index="02" label={t.discipleship.eyebrow} />

        <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] md:items-end md:gap-16">
          <h2 className="d-xl max-w-[13em] text-paper">
            {t.discipleship.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="serif-italic text-amber">{t.discipleship.title.split(' ').slice(-1)}</span>
          </h2>
          <p className="lede max-w-[26rem] text-paper/50 md:pb-2">{t.discipleship.subtitle}</p>
        </div>

        <motion.ol
          className="mt-14 border-t border-paper/12 md:mt-20"
          initial={reduced ? false : 'hidden'}
          whileInView={reduced ? undefined : 'show'}
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } }}
        >
          {t.discipleship.steps.map((step, index) => (
            <motion.li
              key={step.title}
              variants={{
                hidden: { opacity: 0, y: 26 },
                show: { opacity: 1, y: 0, transition: spring },
              }}
              className="group relative border-b border-paper/12"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-paper/[0.035] transition-transform duration-500 ease-silk group-hover:scale-y-100"
              />
              <div className="relative grid gap-3 py-7 md:grid-cols-[64px_minmax(0,0.8fr)_minmax(0,1fr)] md:items-baseline md:gap-8 md:py-9">
                <span className="label-sm tabular text-amber/80 transition-colors duration-500 group-hover:text-amber">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="d-md max-w-[16em] text-paper/90 transition-transform duration-500 ease-silk group-hover:translate-x-1.5">
                  {step.title}
                </h3>
                <p className="body-copy max-w-[34rem] text-paper/45">{step.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <TrackIn text={t.discipleship.eyebrow} className="label text-paper/25" to="0.24em" />
          <a href="#contact" className="bracket label text-paper/60 transition-colors duration-300 hover:text-paper">
            {t.hero.ctaPrimary}
          </a>
        </div>
      </div>
    </section>
  )
}
