/**
 * CharacterHero — Optimised split-screen founder hero.
 *
 * Performance contract:
 *   ONE useSpring pair (rawX/rawY → springX/springY)
 *   ALL layer transforms are useTransform derived from those 2 springs.
 *   No redundant hooks. No useSpring inside useTransform.
 *
 *   Particles use CSS @keyframes (compositor thread, zero JS per frame).
 *   Framer Motion is used only for entrance + character idle.
 *
 *   Mobile:
 *     - Parallax disabled (no mouse events)
 *     - Particles hidden (display:none via media / isMobile flag)
 *     - Character centered below text
 *     - Reduced glow intensity
 */

import { useCallback } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useDevice } from '../../portfolio/hooks/useDevice'

/* ─── config ─────────────────────────────────────────── */
const FOUNDER_IMG   = '/founder-v2.png'
const ACCENT_BLUE   = '#4F7CFF'
const ACCENT_INDIGO = '#6D5DFC'

const STATS = [
  { value: '20+', label: 'Projects' },
  { value: '8+',  label: 'AI Systems' },
  { value: '15+', label: 'Deployments' },
]

const PANELS = [
  { label: 'AI Systems',           stat: '94% accuracy',  color: ACCENT_BLUE,   left: '58%', top: '16%', ry: -14, delay: 0.9, float: 4.2 },
  { label: 'Enterprise Software',  stat: '99.9% uptime',  color: ACCENT_INDIGO, left: '76%', top: '46%', ry: -10, delay: 1.3, float: 5.0 },
  { label: 'Automation Platforms', stat: '80% ops saved', color: ACCENT_BLUE,   left: '60%', top: '72%', ry:  -8, delay: 0.6, float: 4.6 },
]

/* ─── seeded particles — deterministic, no Math.random in render ─ */
const BG_DOTS = Array.from({ length: 14 }, (_, i) => ({
  x:   (i * 43 + 11) % 100,
  y:   (i * 67 + 17) % 100,
  s:    1 + (i % 3),
  dur:  5 + (i % 4),
  del:  (i % 6) * 0.9,
  col:  i % 3 === 0 ? ACCENT_BLUE : i % 3 === 1 ? ACCENT_INDIGO : '#d4c4a8',
  op:   0.10 + (i % 5) * 0.04,
}))

const FG_DOTS = Array.from({ length: 8 }, (_, i) => ({
  x:   (i * 59 + 23) % 100,
  y:   (i * 79 + 19) % 100,
  s:    2 + (i % 2),
  dur:  3 + (i % 3),
  del:  (i % 5) * 0.75,
  col:  i % 2 === 0 ? '#d4c4a8' : ACCENT_BLUE,
  op:   0.16 + (i % 4) * 0.05,
}))

const ease = [0.22, 1, 0.36, 1]

/* ─── one holographic panel ─────────────────────────── */
function HoloPanel({ panel }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: panel.left, top: panel.top, zIndex: 20 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: panel.delay, duration: 0.75, ease }}
    >
      <motion.div
        animate={{ y: [0, -(panel.float * 2), 0] }}
        transition={{ duration: panel.float + 1, repeat: Infinity, ease: 'easeInOut', delay: panel.delay }}
      >
        <div
          className="rounded-2xl border backdrop-blur-sm"
          style={{
            padding: '8px 14px',
            background: 'rgba(4,6,20,0.68)',
            borderColor: `${panel.color}44`,
            boxShadow: `0 0 24px ${panel.color}18, 0 4px 16px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)`,
            transform: `perspective(500px) rotateY(${panel.ry}deg) rotateX(2deg)`,
            minWidth: 128,
          }}
        >
          <div className="absolute top-0 left-4 right-4 h-px rounded-full"
            style={{ background: `linear-gradient(90deg,transparent,${panel.color}70,transparent)` }} />
          <div className="flex items-center gap-1.5 mb-1">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: panel.color, boxShadow: `0 0 6px ${panel.color}` }} />
            <span className="font-mono text-[7px] uppercase tracking-widest" style={{ color: `${panel.color}88` }}>
              active
            </span>
          </div>
          <p className="font-heading text-[12px] font-semibold leading-tight" style={{ color: 'rgba(250,249,246,0.88)' }}>
            {panel.label}
          </p>
          <p className="font-mono text-[9px] mt-0.5" style={{ color: 'rgba(255,255,255,0.30)' }}>
            {panel.stat}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ─── root ─────────────────────────────────────────────── */
export default function CharacterHero() {
  const { mobile, reducedMotion } = useDevice()

  /* ── ONE spring pair — all layer transforms derive from these ── */
  const rawX   = useMotionValue(0)
  const rawY   = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 36, damping: 18 })
  const springY = useSpring(rawY, { stiffness: 36, damping: 18 })

  /* Layer parallax — all derived via useTransform, no extra springs */
  const bgX     = useTransform(springX, v => v * 0.12)
  const bgY     = useTransform(springY, v => v * 0.10)
  const glX     = useTransform(springX, v => v * 0.22)
  const glY     = useTransform(springY, v => v * 0.18)
  const chX     = useTransform(springX, v => v * 0.10)
  const chY     = useTransform(springY, v => v * 0.08)
  const paX     = useTransform(springX, v => v * 0.30)
  const paY     = useTransform(springY, v => v * 0.24)
  const charRotY = useTransform(springX, [-40, 40], [-6,  6])
  const charRotX = useTransform(springY, [-30, 30], [ 4, -4])

  const onMouseMove = useCallback((e) => {
    rawX.set((e.clientX / window.innerWidth  - 0.5) * 40)
    rawY.set((e.clientY / window.innerHeight - 0.5) * 30)
  }, [rawX, rawY])

  /* Text entrance variants */
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } }
  const up = {
    hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
    show:   { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { duration: 0.75, ease } },
  }

  return (
    <section
      className="relative overflow-hidden portfolio-page"
      style={{ background: '#050816', minHeight: '100svh' }}
      onMouseMove={(!mobile && !reducedMotion) ? onMouseMove : undefined}
    >
      {/* ── Layer 1: BG particles (CSS-animated — compositor thread) ── */}
      {!mobile && !reducedMotion && (
        <motion.div className="absolute inset-0 pointer-events-none" style={{ x: bgX, y: bgY }} aria-hidden>
          {BG_DOTS.map((d, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left:       `${d.x}%`,
                top:        `${d.y}%`,
                width:      d.s,
                height:     d.s,
                background: d.col,
                opacity:    d.op,
                filter:     'blur(0.5px)',
                animation:  `particleFloat ${d.dur}s ${d.del}s ease-in-out infinite`,
              }}
            />
          ))}
        </motion.div>
      )}

      {/* ── Layer 2: Ambient glow — right half only ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          right: '-2%', top: '8%',
          width: '52vw', height: '80vh',
          x: (!mobile && !reducedMotion) ? glX : 0,
          y: (!mobile && !reducedMotion) ? glY : 0,
          background: `radial-gradient(ellipse 52% 62% at 58% 50%,${ACCENT_BLUE}18 0%,${ACCENT_INDIGO}12 45%,transparent 70%)`,
          filter: 'blur(72px)',
        }}
        aria-hidden
      />

      {/* ── MAIN LAYOUT ─────────────────────────────────── */}
      <div
        className="relative z-10 flex flex-col lg:flex-row lg:items-center min-h-[100svh]"
        style={{ paddingTop: mobile ? '6rem' : '5.5rem' }}
      >
        {/* ── LEFT: Typography ── */}
        <div
          className="w-full lg:w-[52%] px-5 sm:px-10 md:px-16 pb-8 flex flex-col justify-center"
          style={{ paddingTop: mobile ? '1rem' : '2rem', paddingBottom: mobile ? '2rem' : '4rem' }}
        >
          <motion.div variants={container} initial="hidden" animate="show">

            <motion.p
              variants={up}
              className="font-mono uppercase mb-5"
              style={{ fontSize: '0.6rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.6)' }}
            >
              Founder · AI Engineer · Portfolio 2026
            </motion.p>

            {/* Name */}
            <div className="mb-5">
              {['MAIRAJ', 'SHAIK'].map((word, wi) => (
                <div key={word} style={{ overflow: 'hidden' }}>
                  <motion.h1
                    className="font-heading font-bold text-white leading-none"
                    style={{ fontSize: 'clamp(3.25rem, 8vw, 8rem)', letterSpacing: '-0.05em' }}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.05, ease, delay: 0.15 + wi * 0.07 }}
                  >
                    {word}
                  </motion.h1>
                </div>
              ))}
            </div>

            {/* Divider */}
            <motion.div
              variants={up}
              className="w-16 h-px mb-5"
              style={{ background: `linear-gradient(90deg,${ACCENT_BLUE}80,transparent)` }}
            />

            {/* Roles */}
            <motion.div variants={up} className="flex flex-wrap gap-x-4 gap-y-1 mb-5">
              {['AI Engineer', 'Full Stack Engineer', 'Founder'].map((role, i) => (
                <span key={role} className="font-heading font-semibold"
                  style={{ fontSize: 'clamp(0.9rem, 1.9vw, 1.45rem)', letterSpacing: '-0.02em', color: i === 0 ? 'rgba(250,249,246,0.88)' : 'rgba(250,249,246,0.28)' }}>
                  {role}
                </span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p variants={up} className="font-sans leading-relaxed mb-9 max-w-[42ch]"
              style={{ fontSize: 'clamp(0.78rem, 1.1vw, 0.9rem)', color: 'rgba(255,255,255,0.40)', lineHeight: 1.8 }}>
              I design and build production-ready software products — from AI-powered applications and business platforms to scalable backend systems and automation solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={up} className="flex flex-wrap gap-3 mb-9">
              <a href="#products" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase text-[#050816] hover:opacity-90 px-6 py-3 rounded-lg transition-opacity" style={{ minHeight: 44, background: '#ffffff' }}>
                View My Work
              </a>
              <a href="mailto:skmairaj04@gmail.com" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-6 py-3 rounded-lg transition-all hover:border-white/30 hover:text-white/90" style={{ minHeight: 44, color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.12)' }}>
                Contact Me
              </a>
              <a href="https://github.com/Skmairaj456" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-5 py-3 rounded-lg transition-all hover:border-white/22 hover:text-white/70" style={{ minHeight: 44, color: 'rgba(255,255,255,0.40)', borderColor: 'rgba(255,255,255,0.08)' }}>
                GitHub
              </a>
              <a href="mailto:skmairaj04@gmail.com?subject=Resume%20Request" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-5 py-3 rounded-lg transition-all hover:border-white/22 hover:text-white/70" style={{ minHeight: 44, color: 'rgba(255,255,255,0.40)', borderColor: 'rgba(255,255,255,0.08)' }}>
                Resume
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={up} className="flex gap-7">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p
                    className="font-heading font-bold text-white"
                    style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', letterSpacing: '-0.04em' }}
                  >
                    {s.value}
                  </p>
                  <p className="font-mono text-[8px] uppercase tracking-widest mt-0.5" style={{ color: 'rgba(255,255,255,0.26)' }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* ── RIGHT spacer (character is absolute on desktop) ── */}
        <div className="hidden lg:block lg:w-[48%]" style={{ minHeight: '100svh' }} aria-hidden />
      </div>

      {/* ── Layer 3: Character — absolute right on desktop, below text on mobile ── */}
      {mobile ? (
        /* Mobile: centered, normal flow after text */
        <motion.div
          className="relative z-10 flex justify-center pb-8 overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.0, ease }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src={FOUNDER_IMG}
              alt="Mairaj Shaik — AI Engineer and Founder"
              className="select-none"
              draggable={false}
              width={360}
              height={480}
              style={{
                height: 'min(55vh, 380px)',
                width: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 16px 40px rgba(79,124,255,0.28))',
              }}
            />
          </motion.div>
        </motion.div>
      ) : (
        /* Desktop: absolute, right side, full height */
        <motion.div
          className="absolute pointer-events-none"
          style={{
            right: '2%',
            bottom: 0,
            height: 'min(94vh, 720px)',
            x: chX,
            y: chY,
            rotateY: (!reducedMotion) ? charRotY : 0,
            rotateX: (!reducedMotion) ? charRotX : 0,
            transformPerspective: 1200,
            transformStyle: 'preserve-3d',
            zIndex: 12,
            willChange: 'transform',
          }}
          initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1.00, filter: 'blur(0px)' }}
          transition={{ delay: 0.3, duration: 1.2, ease }}
        >
          <motion.div
            style={{ height: '100%' }}
            animate={reducedMotion ? {} : { y: [-14, 14, -14], scale: [1, 1.018, 1] }}
            transition={{ y: { duration: 6, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
          >
            <img
              src={FOUNDER_IMG}
              alt="Mairaj Shaik — AI Engineer and Founder"
              className="select-none h-full w-auto object-contain"
              draggable={false}
              style={{
                filter: 'drop-shadow(0 20px 50px rgba(79,124,255,0.28)) drop-shadow(0 0 28px rgba(109,93,252,0.16))',
              }}
            />
          </motion.div>
        </motion.div>
      )}

      {/* ── Layer 4: Holographic panels (desktop only) ── */}
      {!mobile && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ x: paX, y: paY }}
        >
          {PANELS.map((panel) => (
            <HoloPanel key={panel.label} panel={panel} />
          ))}
        </motion.div>
      )}

      {/* ── Layer 5: Foreground particles (desktop, CSS-animated) ── */}
      {!mobile && !reducedMotion && (
        <motion.div className="absolute inset-0 pointer-events-none" style={{ zIndex: 18, x: useTransform(springX, v => v * 0.50), y: useTransform(springY, v => v * 0.40) }} aria-hidden>
          {FG_DOTS.map((d, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left:       `${d.x}%`,
                top:        `${d.y}%`,
                width:      d.s + 1,
                height:     d.s + 1,
                background: d.col,
                opacity:    d.op,
                filter:     'blur(0.3px)',
                animation:  `particleFloatFg ${d.dur}s ${d.del}s ease-in-out infinite`,
              }}
            />
          ))}
        </motion.div>
      )}

      {/* Scroll indicator */}
      {!mobile && (
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30 pointer-events-none"
          style={{ color: 'rgba(255,255,255,0.18)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <span className="font-mono text-[8px] uppercase tracking-[0.5em]">Scroll</span>
          <motion.div
            className="w-px h-6 bg-current origin-top"
            animate={{ scaleY: [0.3, 1, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </motion.div>
      )}
    </section>
  )
}
