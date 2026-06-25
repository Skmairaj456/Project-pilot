import { motion } from 'framer-motion'
import { useCountUp } from '../../portfolio/hooks/useCountUp'

export default function FounderMetric({ value, suffix = '', label, start, delay = 0 }) {
  const count = useCountUp(value, { duration: 2000, start })

  return (
    <motion.div
      className="card-soft flex flex-col px-5 py-5 sm:px-7 sm:py-6 text-center sm:text-left"
      initial={{ opacity: 0, y: 16 }}
      animate={start ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="font-heading text-3xl sm:text-4xl font-bold text-charcoal tracking-tight tabular-nums">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="font-sans text-graphite text-[13px] sm:text-[14px] mt-2">{label}</span>
    </motion.div>
  )
}
