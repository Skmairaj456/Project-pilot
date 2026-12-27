import { useState } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/** Accordion of { q, a } items; the first one starts open. */
export default function FaqList({ items, className = '' }) {
  const [open, setOpen] = useState(0)
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {items.map(({ q, a }, i) => {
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
                <span className="fx-mono text-graphite/85">0{i + 1}</span>
                <span className="fx-display text-[1.15rem] sm:text-[1.35rem] leading-snug tracking-[-0.025em]">{q}</span>
              </span>
              <span className={`relative shrink-0 grid place-items-center w-10 h-10 rounded-full transition-colors duration-500 ${isOpen ? 'bg-charcoal text-cream' : 'bg-charcoal/[0.05] text-charcoal'}`} aria-hidden="true">
                <span className="absolute w-3.5 h-[1.5px] bg-current" />
                <span className={`absolute w-3.5 h-[1.5px] bg-current transition-transform duration-500 ${isOpen ? 'rotate-0' : 'rotate-90'}`} />
              </span>
            </button>
            {/* closed answers stay in the page, so search engines can read them */}
            <motion.div
              id={`faq-panel-${i}`}
              aria-hidden={!isOpen}
              initial={false}
              animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="overflow-hidden"
            >
              <p className="px-6 sm:px-8 pb-7 sm:pl-[4.6rem] text-graphite/80 text-[15.5px] leading-relaxed max-w-[62ch]">{a}</p>
            </motion.div>
          </li>
        )
      })}
    </ul>
  )
}
