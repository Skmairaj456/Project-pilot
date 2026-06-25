import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ACHIEVEMENTS } from '../data/content'
import { SectionLabel } from '../components/FounderHeader'
import FounderMetric from '../components/FounderMetric'

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <section ref={ref} className="relative py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 bg-gradient-section border-y border-charcoal/[0.06]">
      <div className="max-w-content mx-auto relative">
        <SectionLabel num="06">Achievements</SectionLabel>
        <h2 className="font-heading text-display-sm font-bold text-charcoal mb-12">Proof of execution</h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {ACHIEVEMENTS.map((a, i) => (
            <FounderMetric key={a.label} value={a.value} suffix={a.suffix} label={a.label} start={inView} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
