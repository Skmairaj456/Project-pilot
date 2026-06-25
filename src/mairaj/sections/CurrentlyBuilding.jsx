import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BUILDING_NOW } from '../data/content'
import { SectionLabel } from '../components/FounderHeader'
import { Suspense, lazy } from 'react'
import { useDevice } from '../../portfolio/hooks/useDevice'

const AmbientField = lazy(() => import('../three/AmbientField'))

gsap.registerPlugin(ScrollTrigger)

/* 3D-perspective floating panel using CSS transform3d */
function BuildCard({ item, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.25 })
  const cardRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const rx = ((e.clientY - cy) / rect.height) * -8
      const ry = ((e.clientX - cx) / rect.width) * 10
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`
    }
    const onLeave = () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
    }

    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseleave', onLeave)
    return () => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, rotateX: '8deg' }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: '0deg' } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '800px' }}
    >
      <div
        ref={cardRef}
        className="rounded-xl border border-cream/10 bg-cream/[0.04] p-6 sm:p-8 h-full cursor-default"
        style={{ transition: 'transform 0.3s ease', transformStyle: 'preserve-3d' }}
      >
        {/* Glowing top edge */}
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent rounded-full" />

        <div className="flex items-start justify-between gap-4 mb-5">
          <h3 className="font-heading text-xl sm:text-2xl font-bold">{item.name}</h3>
          <span className="text-[10px] uppercase tracking-wider font-heading px-2.5 py-1 rounded border border-champagne/25 text-champagne shrink-0">
            {item.status}
          </span>
        </div>

        <p className="text-[10px] uppercase tracking-[0.15em] text-cream/35 font-heading mb-1">Current Focus</p>
        <p className="text-cream/65 text-sm leading-relaxed mb-5">{item.focus}</p>

        <p className="text-[10px] uppercase tracking-[0.15em] text-cream/35 font-heading mb-1">Goal</p>
        <p className="text-cream/50 text-sm leading-relaxed mb-6">{item.goal}</p>

        <div className="flex justify-between text-[11px] font-mono text-cream/35 mb-2">
          <span>Progress</span>
          <span>{item.progress}%</span>
        </div>
        <div className="h-1 rounded-full bg-cream/[0.08] overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #d4c4a8, rgba(212,196,168,0.5))' }}
            initial={{ width: 0 }}
            animate={isInView ? { width: `${item.progress}%` } : {}}
            transition={{ duration: 1.3, delay: 0.3 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* Active indicator */}
        {item.status === 'Active' || item.status === 'Production' ? (
          <div className="mt-4 flex items-center gap-2 text-[10px] font-mono text-champagne/60">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Live in production
          </div>
        ) : null}
      </div>
    </motion.div>
  )
}

export default function CurrentlyBuilding() {
  const { reducedMotion } = useDevice()

  return (
    <section id="building" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 bg-charcoal text-cream overflow-hidden">
      <div className="hero-grain opacity-50" aria-hidden />

      {!reducedMotion && (
        <Suspense fallback={null}>
          <AmbientField count={180} className="opacity-40" />
        </Suspense>
      )}

      <div className="max-w-content mx-auto relative z-10">
        <SectionLabel num="03"><span className="text-champagne">Currently Building</span></SectionLabel>
        <h2 className="font-heading text-display-sm font-bold mb-2">Active right now</h2>
        <p className="text-cream/50 text-sm sm:text-base max-w-lg mb-12 sm:mb-14">
          Systems in motion — not portfolio archives. This is what I&apos;m engineering today.
        </p>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {BUILDING_NOW.map((item, i) => (
            <BuildCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
