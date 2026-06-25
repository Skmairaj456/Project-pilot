import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/content'
import { useDevice } from '../../portfolio/hooks/useDevice'

const HeroScene = lazy(() => import('../three/HeroScene'))

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }
const item = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }

export default function FounderHero() {
  const { mobile, reducedMotion, ready } = useDevice()
  const show3D = ready && !reducedMotion

  return (
    <section className="relative min-h-[100vh] min-h-[100dvh] flex flex-col justify-center bg-gradient-cta text-cream overflow-hidden" aria-labelledby="founder-name">
      <div className="hero-grain" aria-hidden />

      {/* 3D Neural Network — right half only so content stays readable */}
      <div className="absolute inset-0 z-[1]" aria-hidden>
        <div className="absolute right-0 top-0 w-full md:w-[60%] h-full opacity-[0.65] md:opacity-100">
          {show3D && (
            <Suspense fallback={null}>
              <HeroScene reduced={mobile} />
            </Suspense>
          )}
        </div>
        {/* Vignette — ensure left content is always readable */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(100deg, #1a1a1a 0%, #1a1a1a 38%, rgba(26,26,26,0.88) 55%, rgba(26,26,26,0.3) 100%)' }}
        />
      </div>

      <div className="relative z-10 max-w-content w-full mx-auto px-4 sm:px-6 md:px-10 pt-28 pb-20">
        <motion.div className="max-w-xl" variants={container} initial="hidden" animate="visible">
          <motion.p variants={item} className="eyebrow text-champagne mb-6">
            Founder · AI Engineer · Software Architect
          </motion.p>

          <motion.h1
            id="founder-name"
            variants={item}
            className="font-heading font-bold tracking-tight"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 5rem)', lineHeight: 0.96, letterSpacing: '-0.04em' }}
          >
            {PROFILE.name.toUpperCase()}
          </motion.h1>

          <motion.div variants={item} className="mt-5 space-y-0.5">
            {PROFILE.titles.map((t, i) => (
              <p key={t} className="font-heading text-xl sm:text-2xl" style={{ color: i === 0 ? '#faf9f6' : 'rgba(250,249,246,0.65)' }}>
                {t}
              </p>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-6">
            {PROFILE.description.map((line) => (
              <p key={line} className="text-cream/55 text-sm sm:text-base leading-relaxed">{line}</p>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-2">
            {PROFILE.credentials.map((c) => (
              <span key={c} className="px-3 py-1.5 rounded border border-cream/10 bg-cream/[0.06] text-[11px] font-heading text-cream/75 tracking-wide">
                {c}
              </span>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3 items-center">
            <a href="#projects" className="btn-primary-invert">View Projects</a>
            <a href={`mailto:${PROFILE.resumeMail}`} className="font-heading text-[13px] font-semibold text-cream/75 hover:text-cream link-underline py-3 min-h-[48px] inline-flex items-center transition-colors">
              Resume
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="font-heading text-[13px] font-semibold text-cream/75 hover:text-cream link-underline py-3 min-h-[48px] inline-flex items-center transition-colors">
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="font-heading text-[13px] font-semibold text-cream/75 hover:text-cream link-underline py-3 min-h-[48px] inline-flex items-center transition-colors">
              Contact
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-4 sm:left-6 md:left-12 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <a href="#about" className="flex flex-col items-center gap-1.5 text-cream/30 hover:text-cream/70 transition-colors p-2 min-h-[44px] justify-end" aria-label="Scroll down">
          <span className="text-[10px] font-heading uppercase tracking-[0.2em]">Scroll</span>
          <motion.span className="block w-px h-10 bg-current origin-top" animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ delay: 1.5, duration: 2, repeat: Infinity }} />
        </a>
      </motion.div>
    </section>
  )
}
