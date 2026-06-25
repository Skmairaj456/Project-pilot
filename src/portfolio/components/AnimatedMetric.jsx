import { motion } from 'framer-motion'
import { useCountUp } from '../hooks/useCountUp'

export default function AnimatedMetric({ prefix = '', value, suffix = '', label, start, delay = 0 }) {
  const count = useCountUp(value, { duration: 2200, start })

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 24 }}
      animate={start ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white tabular-nums">
        <span className="text-portfolio-accent">{prefix}</span>
        {count.toLocaleString()}
        <span className="text-portfolio-accent">{suffix}</span>
      </p>
      <p className="mt-2 font-sans text-sm sm:text-base text-white/50 tracking-wide">{label}</p>
    </motion.div>
  )
}
