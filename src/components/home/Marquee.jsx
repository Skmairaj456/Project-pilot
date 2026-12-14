import { useRef } from 'react'
import { motion, useScroll, useVelocity, useSpring, useTransform, useMotionValue, useAnimationFrame, useInView, useReducedMotion } from 'framer-motion'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/** Endless row whose speed, direction and skew react to scroll velocity. */
function VelocityRow({ children, base = 2 }) {
  const reduce = useReducedMotion()
  const row = useRef(null)
  const inView = useInView(row)
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false })
  const skew = useTransform(smooth, [-3000, 0, 3000], [10, 0, -10])
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return
    let move = dir.current * base * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * f
    baseX.set(baseX.get() + move)
  })

  return (
    <div ref={row} className="overflow-hidden flex whitespace-nowrap">
      <motion.div className="flex whitespace-nowrap" style={{ x, skewX: skew }}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k > 0 || undefined}>{children}</div>
        ))}
      </motion.div>
    </div>
  )
}

const sectors = ['Manufacturing', 'Distribution', 'Logistics', 'FMCG', 'Retail', 'SaaS', 'E-commerce']
const clients = ['AbhiBus', 'Britannia', 'EventHub', 'Delhivery', 'Urban Company']

export default function Marquee() {
  return (
    <section data-theme="dark" className="relative bg-charcoal text-cream py-14 sm:py-20 overflow-hidden border-t border-cream/[0.06]" aria-label="Industries and clients">
      <div className="fx-wrap mb-8 flex items-center justify-between fx-mono text-cream/70">
        <span>Trusted by teams in</span>
        <span className="hidden sm:inline">Scroll faster — it listens</span>
      </div>
      <VelocityRow base={-1.6}>
        {sectors.map((s, i) => (
          <span key={s} className="flex items-center">
            <span
              className={`px-6 sm:px-10 ${i % 2 ? 'fx-serif text-champagne' : 'fx-display'}`}
              style={{ fontSize: 'clamp(2.75rem, 7vw, 6.5rem)', lineHeight: 1.1 }}
            >
              {s}
            </span>
            <svg width="28" height="28" viewBox="0 0 24 24" className="text-brand-orange shrink-0" aria-hidden="true">
              <path d="M12 0 14.2 9.8 24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </VelocityRow>
      <div className="mt-2 sm:mt-4">
        <VelocityRow base={1.2}>
          {clients.map((c) => (
            <span key={c} className="flex items-center">
              <span className="fx-display fx-outline px-6 sm:px-10" style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)', lineHeight: 1.15 }}>{c}</span>
              <span className="w-2 h-2 rounded-full bg-cream/20" aria-hidden="true" />
            </span>
          ))}
        </VelocityRow>
      </div>
      <p className="sr-only">Industries: {sectors.join(', ')}. Clients include {clients.join(', ')}.</p>
    </section>
  )
}
