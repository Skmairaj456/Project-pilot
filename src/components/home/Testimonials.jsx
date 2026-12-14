import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Eyebrow, SplitHeading } from '../fx/Text'
import FxButton from '../fx/FxButton'

const QUOTES = [
  { quote: 'Project Pilot built our site and set up lead capture. We went from scattered inquiries to a clear pipeline in weeks.', author: 'Founder', context: 'SaaS startup' },
  { quote: 'They understood our audience and made the site convert. Sign-ups and demo requests both went up noticeably.', author: 'Marketing Lead', context: 'B2B services' },
  { quote: 'Fast, professional, and focused on results. Our mobile experience and checkout flow are finally where they should be.', author: 'Operations', context: 'E-commerce' },
]

export default function Testimonials() {
  const viewport = useRef(null)
  const track = useRef(null)
  const [limit, setLimit] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (!viewport.current || !track.current) return
      setLimit(Math.max(0, track.current.scrollWidth - viewport.current.offsetWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(viewport.current)
    return () => ro.disconnect()
  }, [])

  return (
    <section id="trust" data-theme="dark" className="relative bg-charcoal text-cream py-28 sm:py-40 overflow-hidden" aria-labelledby="trust-heading">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[110vw] h-[60vw] bg-[radial-gradient(closest-side,rgba(212,196,168,.11),transparent)] pointer-events-none" aria-hidden="true" />
      <div className="fx-wrap relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <Eyebrow n="06" dark className="mb-6">Testimonials</Eyebrow>
            <SplitHeading id="trust-heading" dark parts={[{ t: "Don't take" }, { t: 'our word for it.', em: true, br: true }]} style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }} />
          </div>
          <p className="fx-mono text-cream/45 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-cream/30" /> Drag to explore
          </p>
        </div>

        <div ref={viewport} className="overflow-visible" data-cursor="Drag">
          <motion.ul
            ref={track}
            className="flex gap-4 sm:gap-5 w-max cursor-grab active:cursor-grabbing touch-pan-y"
            drag="x"
            dragConstraints={{ left: -limit, right: 0 }}
            dragElastic={0.12}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
          >
            {QUOTES.map((q, i) => (
              <motion.li
                key={i}
                className="w-[84vw] sm:w-[520px] shrink-0 rounded-[28px] border border-cream/[0.09] bg-gradient-to-b from-graphite/70 to-graphite/20 p-7 sm:p-10 flex flex-col justify-between min-h-[380px] select-none"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <div>
                  <span className="fx-serif text-brand-orange text-[5rem] leading-[0.6] block h-10" aria-hidden="true">&ldquo;</span>
                  <blockquote className="fx-display text-[clamp(1.35rem,2vw,1.85rem)] leading-[1.25] tracking-[-0.025em] text-cream/90 mt-4">
                    {q.quote}
                  </blockquote>
                </div>
                <footer className="mt-10 flex items-center gap-4">
                  <span className="grid place-items-center w-12 h-12 rounded-full bg-champagne text-charcoal fx-serif text-2xl">{q.author[0]}</span>
                  <span>
                    <span className="block font-display font-medium">{q.author}</span>
                    <span className="block fx-mono text-cream/45 mt-1">{q.context}</span>
                  </span>
                </footer>
              </motion.li>
            ))}
            <li className="w-[84vw] sm:w-[420px] shrink-0 rounded-[28px] bg-brand-orange text-charcoal p-7 sm:p-10 flex flex-col justify-between min-h-[380px]">
              <span className="fx-mono">Next in line</span>
              <div>
                <p className="fx-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.02]">Your story <span className="fx-serif">could be</span> next.</p>
                <div className="mt-8"><FxButton href="/book" variant="dark">Let&apos;s talk</FxButton></div>
              </div>
            </li>
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
