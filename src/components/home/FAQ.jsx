import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eyebrow, SplitHeading, Reveal } from '../fx/Text'

const FAQS = [
  { q: 'How fast can you launch?', a: "Most websites take about a week. Automation, AI and bigger systems take longer, depending on how much they need to do. We work in phases, so you're already using the first pieces while we finish the rest." },
  { q: 'Do you only build websites?', a: "Not even close. We build ERPs, CRMs, inventory and operations systems, client portals, dashboards and custom SaaS. Each one is shaped around how your team really works, and you start using the first modules early instead of waiting for one big launch." },
  { q: 'What do you need from me?', a: 'A conversation to start with: your goals, what is getting in the way, and your timeline. We design it, you approve it, we build it and we support you after launch. You get regular updates along the way, so you never have to chase us.' },
  { q: 'Will this really bring me more customers?', a: "That's the goal. But anyone who promises a number before seeing your business is guessing: results depend on your traffic and where you're starting from. We audit your current site, find what's putting people off, and agree on clear targets before we build." },
  { q: 'What happens after launch?', a: 'You get between 2 weeks and 3 months of support, depending on your plan. After that you can keep us on a retainer. Most clients do, for updates and improvements.' },
  { q: 'Will it work with the tools I already use?', a: "Almost always. CRM, email, chat, analytics, payments: we connect to what you have. If something won't play nicely, we'll tell you early and suggest a better option." },
]

const EASE = [0.22, 1, 0.36, 1]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="relative bg-cream py-28 sm:py-40" aria-labelledby="faq-heading">
      <div className="fx-wrap grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <Eyebrow n="07" className="mb-6">FAQ</Eyebrow>
          <SplitHeading id="faq-heading" parts={[{ t: 'Fair' }, { t: 'questions.', em: true, br: true }]} style={{ fontSize: 'clamp(2.75rem, 5vw, 4.75rem)' }} />
          <Reveal className="mt-8 text-graphite/75 text-[15px]">
            Still curious?{' '}
            <a href="mailto:services@projectpilot.co.in" className="text-charcoal underline decoration-brand-orange decoration-2 underline-offset-4 hover:decoration-charcoal transition-colors">Ask us directly</a>
          </Reveal>
        </div>
        <ul className="lg:col-span-8 flex flex-col gap-3">
          {FAQS.map(({ q, a }, i) => {
            const isOpen = open === i
            return (
              <li key={q} className={`rounded-[22px] border transition-colors duration-500 ${isOpen ? 'bg-white border-charcoal/10 shadow-[0_24px_50px_-30px_rgba(26,26,26,.3)]' : 'border-charcoal/[0.08] hover:bg-white/60'}`}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="w-full flex items-center justify-between gap-6 text-left px-6 sm:px-8 py-6"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="fx-mono text-graphite/45">0{i + 1}</span>
                    <span className="fx-display text-[1.15rem] sm:text-[1.35rem] leading-snug tracking-[-0.025em]">{q}</span>
                  </span>
                  <span className={`relative shrink-0 grid place-items-center w-10 h-10 rounded-full transition-colors duration-500 ${isOpen ? 'bg-charcoal text-cream' : 'bg-charcoal/[0.05] text-charcoal'}`} aria-hidden="true">
                    <span className="absolute w-3.5 h-[1.5px] bg-current" />
                    <span className={`absolute w-3.5 h-[1.5px] bg-current transition-transform duration-500 ${isOpen ? 'rotate-0' : 'rotate-90'}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 sm:px-8 pb-7 sm:pl-[4.6rem] text-graphite/80 text-[15.5px] leading-relaxed max-w-[62ch]">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
