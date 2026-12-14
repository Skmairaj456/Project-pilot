import { motion, useScroll, useTransform } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <motion.div
      className="fixed left-0 right-0 z-[100] h-0.5 origin-left bg-brand-orange"
      style={{ top: 'env(safe-area-inset-top, 0px)', scaleX }}
      aria-hidden="true"
    />
  )
}
