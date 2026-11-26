import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Head from '../components/ui/Head'
import Fade from '../components/ui/Fade'
import { SITUATIONS, SITUATION_IDS } from '../data/content'
import { EASE } from '../lib/motion'

function Detail({ s, i }) {
  return (
    <div>
      <p className="text-sm text-mute">When you’re</p>
      <p className="mt-2 text-[17px] leading-relaxed text-ink/80">{s.when}</p>
      <p className="mt-8 text-sm text-mute">We help you</p>
      <p className="mt-2 font-serif text-[1.8rem] leading-tight">{s.help}</p>
      <p className="mt-3 text-[16px] leading-relaxed text-ink/70">{s.detail}</p>
      <a href={'#/contact?situation=' + SITUATION_IDS[i]} className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-accent">
        Talk this through <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
      </a>
    </div>
  )
}

export default function Situations() {
  const [o, setO] = useState(0)
  const S = SITUATIONS[o]
  return (
    <section id="situation" data-th="light" className="bg-paper py-20 text-ink sm:py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Head text="Find your situation." className="font-display text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.18] tracking-[.03em]" />
          <Fade d={0.15}>
            <p className="mt-5 max-w-xs text-[17px] leading-relaxed text-ink/70">Tell us where you are, and we’ll take it from there. Pick the one that sounds like you.</p>
            <a href="#/contact" className="group mt-7 inline-flex items-center gap-2 text-[15px] font-semibold underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink">
              Talk to us <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Fade>
        </div>

        <div className="lg:col-span-8">
          <div className="grid border-t border-line/15 lg:grid-cols-12 lg:border lg:border-line/15">
            <ol className="lg:col-span-5 lg:border-r lg:border-line/15">
              {SITUATIONS.map((s, i) => {
                const on = i === o
                return (
                  <li key={s.title} id={SITUATION_IDS[i]} className="scroll-mt-28 border-b border-line/15 last:border-b-0">
                    <button type="button" aria-expanded={on} onClick={() => setO(i)}
                      className={'flex w-full items-center gap-4 py-5 pl-4 pr-3 text-left transition-colors duration-300 lg:py-6 ' + (on ? 'bg-soft' : 'hover:bg-soft/60')}>
                      <span className="font-serif text-lg text-accent">0{i + 1}</span>
                      <span className={'font-serif text-[1.3rem] leading-snug transition-colors ' + (on ? 'text-ink' : 'text-ink/60')}>{s.title}</span>
                    </button>
                    {/* phones and tablets: the detail opens inline */}
                    <div className={'grid transition-[grid-template-rows] duration-500 lg:hidden ' + (on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                      <div className="overflow-hidden"><div className="px-4 pb-8 pt-3"><Detail s={s} i={i} /></div></div>
                    </div>
                  </li>
                )
              })}
            </ol>
            <div className="hidden bg-soft p-10 lg:col-span-7 lg:block xl:p-12">
              <AnimatePresence mode="wait">
                <motion.div key={o} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                  <S.Icon className="mb-8 size-9 text-accent" strokeWidth={1.2} />
                  <Detail s={S} i={o} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
