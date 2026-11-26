import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Eyebrow from '../components/ui/Eyebrow'
import Head from '../components/ui/Head'
import Fade from '../components/ui/Fade'
import Btn from '../components/ui/Btn'
import Ring from '../components/ui/Ring'
import { PROGRESS_MESSAGES, QUESTIONS } from '../data/content'
import { EASE } from '../lib/motion'

const TAGS = [
  ['Problem–solution fit', 'Ideal customer profile (ICP)'], ['Validation', 'Minimum viable product (MVP)', 'Product–market fit (PMF)'],
  ['Market size (TAM)', 'Competitor mapping', 'Positioning'], ['Unit economics', 'Gross margin', 'Pricing'],
  ['Entity structure', 'Founders’ agreement', 'Cap table'], ['Runway', 'Burn rate', 'Bootstrapping vs. funding'],
  ['Go-to-market', 'Customer acquisition cost (CAC)', 'Early traction'], ['SOPs', 'KPIs', 'Delegation'],
]
const T = QUESTIONS.length

export default function Roadmap({ done, setDone }) {
  const [i, setI] = useState(0) // 0..T-1 = question, T = result
  const [seen, setSeen] = useState(() => Array(T).fill(false))
  const n = done.filter(Boolean).length
  const msg = PROGRESS_MESSAGES[n === 0 ? 0 : n < 3 ? 1 : n < 5 ? 2 : n < 8 ? 3 : 4]
  const answer = (yes) => {
    setDone(done.map((v, j) => (j === i ? yes : v)))
    setSeen(seen.map((v, j) => (j === i ? true : v)))
    setI(i + 1)
  }
  const restart = () => { setDone(Array(T).fill(false)); setSeen(Array(T).fill(false)); setI(0) }
  const q = QUESTIONS[i]
  const ghost = 'rounded-[3px] border border-line/30 px-6 py-3.5 text-[15px] font-medium transition-colors duration-300 hover:border-ink'

  return (
    <section id="roadmap" data-th="tint" className="bg-paper py-20 text-ink sm:py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:gap-24">
        <div className="lg:col-span-4">
          <Eyebrow>The Founder’s Roadmap</Eyebrow>
          <Head text="Eight questions every founder has to answer." className="font-serif text-[clamp(2.2rem,3.4vw,3.1rem)] leading-[1.05] tracking-[-.015em]" />
          <Fade d={0.15}>
            <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-ink/70">Answer one at a time, honestly. Nobody is watching.</p>
            <div className="mt-9 flex items-center gap-6">
              <div className="shrink-0"><Ring n={n} size={120} /></div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[.22em] text-mute">Your progress</p>
                <p className="mt-2 max-w-[13rem] text-[14.5px] leading-snug text-ink/70" aria-live="polite">{msg}</p>
              </div>
            </div>
          </Fade>
        </div>

        <div className="lg:col-span-8">
          <div className="flex gap-2" role="tablist" aria-label="Questions">
            {QUESTIONS.map((x, j) => (
              <button key={x.label} type="button" role="tab" aria-selected={j === i} aria-label={'Question ' + (j + 1) + ': ' + x.label} onClick={() => setI(j)} className="group flex-1 py-3">
                <span className={'block h-[3px] transition-colors duration-500 ' + (j === i ? 'bg-ink' : done[j] ? 'bg-accent' : seen[j] ? 'bg-ink/35' : 'bg-line/15 group-hover:bg-line/30')} />
              </button>
            ))}
          </div>

          <div className="mt-4 flex min-h-[420px] flex-col border border-line/15 bg-soft p-7 sm:p-10 md:min-h-[440px] md:p-14">
            <AnimatePresence mode="wait">
              {i < T ? (
                <motion.div key={'q' + i} className="flex flex-1 flex-col" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                  <p className="text-[11px] font-medium uppercase tracking-[.2em] text-mute">0{i + 1} / 0{T} · {q.label}</p>
                  <p className="mt-6 font-serif text-[clamp(1.7rem,2.8vw,2.5rem)] leading-[1.22]">{q.text}</p>
                  <p className="mt-6 flex flex-wrap gap-2">{TAGS[i].map((t) => <span key={t} className="rounded-full border border-line/20 px-3 py-0.5 text-[12.5px] text-mute">{t}</span>)}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
                    <button type="button" onClick={() => answer(true)} className="rounded-[3px] bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-accent">Yes, I can answer this</button>
                    <button type="button" onClick={() => answer(false)} className={ghost}>Not yet</button>
                    {i > 0 && <button type="button" onClick={() => setI(i - 1)} className="ml-auto text-sm text-mute underline underline-offset-4 hover:text-ink">Back</button>}
                  </div>
                </motion.div>
              ) : (
                <motion.div key="r" className="flex flex-1 flex-col" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                  <p className="text-[11px] font-medium uppercase tracking-[.2em] text-mute">Your result</p>
                  <p className="mt-6 font-serif text-[clamp(3.5rem,7vw,5rem)] leading-none tabular-nums">{n}<span className="text-[.45em] text-mute"> / {T}</span></p>
                  <p className="mt-4 max-w-md font-serif text-[1.5rem] leading-snug">{msg}</p>
                  <p className="mt-3 text-sm text-mute">These are eight of 56.</p>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
                    <Btn href="#/contact">Talk through the rest</Btn>
                    <button type="button" onClick={restart} className={ghost}>Start again</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <p className="mt-5 text-sm text-mute">Prefer to see everything at once? <a className="font-semibold text-ink underline underline-offset-4" href="#/startup-founder">Open the full roadmap</a></p>
        </div>
      </div>
    </section>
  )
}
