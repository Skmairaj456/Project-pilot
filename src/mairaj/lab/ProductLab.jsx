/**
 * THE PRODUCT LAB
 *
 * One environment. One scroll journey.
 * No section walls — beats overlap, morph, and bleed
 * into each other inside a fixed ambient world.
 */

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import LabEnvironment from './LabEnvironment'
import { useLabScroll } from './useLabScroll'
import {
  StoryAI, StoryERP, StoryAutomation, StoryCloud, StorySaaS, StoryEngineeringTrace,
} from './ProductStories'

const EMAIL    = 'skmairaj04@gmail.com'
const GITHUB   = 'https://github.com/Skmairaj456'
const PP       = 'https://projectpilot.co.in'
const LINKEDIN = 'https://www.linkedin.com/in/mairaj-shaik'

const ease = [0.22, 1, 0.36, 1]

const BEATS = [
  { id: 'studio',      range: [0, 0.14] },
  { id: 'ideas',       range: [0.12, 0.32] },
  { id: 'engineering', range: [0.28, 0.50] },
  { id: 'showcase',    range: [0.46, 0.72] },
  { id: 'impact',      range: [0.68, 0.88] },
  { id: 'future',      range: [0.84, 1.0] },
]

function useReveal(amount = 0.12) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount })
  return [ref, inView]
}

function getActiveBeat(progress) {
  return BEATS.find((b) => progress >= b.range[0] && progress < b.range[1]) ?? BEATS[BEATS.length - 1]
}

/* ── Nav + progress ── */
function LabNav({ progress }) {
  const [scrolled, setScrolled] = useState(false)
  const active = getActiveBeat(progress)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <header className={`lab-nav ${scrolled ? 'lab-nav--scrolled' : ''}`}>
        <div className="flex items-center gap-3">
          <img src="/favicon-48.png" alt="" className="w-7 h-7" width="48" height="48" />
          <span className="font-heading font-bold text-white text-sm tracking-tight">The Product Lab</span>
        </div>
        <a href={PP} className="font-heading text-[11px] font-semibold text-white/45 hover:text-white border border-white/[0.1] hover:border-white/25 px-3.5 py-1.5 rounded-lg transition-all">
          ProjectPilot ↗
        </a>
      </header>

      <div className="lab-progress" aria-hidden>
        {BEATS.map((b) => (
          <span
            key={b.id}
            className={`lab-progress__dot ${active.id === b.id ? 'lab-progress__dot--active' : ''}`}
          />
        ))}
      </div>
    </>
  )
}

function BeatBridge() {
  return (
    <div className="lab-bridge" aria-hidden>
      <div className="lab-bridge__line" />
    </div>
  )
}

/* ── Floating wireframe fragments — studio only, morph on scroll ── */
function FloatingProto({ children, style, delay = 0, floatY = 8 }) {
  return (
    <motion.div
      className="lab-floating-proto absolute pointer-events-none lab-glass"
      style={{ ...style, overflow: 'hidden' }}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: [0, -floatY, 0] }}
      transition={{
        opacity: { delay, duration: 0.8 },
        scale: { delay, duration: 0.8 },
        y: { delay: delay + 1, duration: 5 + delay, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      {children}
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 1 · ARRIVAL — The Studio
══════════════════════════════════════════════════════════ */
function StudioBeat({ onMouseMove }) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const sx = useSpring(rawX, { stiffness: 30, damping: 20 })
  const sy = useSpring(rawY, { stiffness: 30, damping: 20 })
  const charX = useTransform(sx, (v) => v * 0.08)
  const charY = useTransform(sy, (v) => v * 0.06)

  const handleMove = useCallback((e) => {
    rawX.set((e.clientX / window.innerWidth - 0.5) * 30)
    rawY.set((e.clientY / window.innerHeight - 0.5) * 20)
    onMouseMove?.(e)
  }, [rawX, rawY, onMouseMove])

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } } }
  const up = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  }

  return (
    <section data-beat="studio" className="lab-beat lab-morph-out" onMouseMove={handleMove}>
      <FloatingProto style={{ right: '2%', top: '12%', width: 200 }} delay={0.8} floatY={10}>
        <div className="lab-concept-fragment">
          <div className="lab-concept-fragment__line" style={{ width: '55%' }} />
          <p>Problem: five tools,<br />one spreadsheet</p>
        </div>
      </FloatingProto>

      <FloatingProto style={{ right: '20%', top: '8%', width: 160 }} delay={1.1} floatY={7}>
        <div className="lab-concept-fragment">
          <div className="lab-concept-node"><span className="lab-concept-node__dot" /><span>Order</span></div>
          <div className="lab-concept-node"><span className="lab-concept-node__dot" /><span>Inventory</span></div>
          <div className="lab-concept-node"><span className="lab-concept-node__dot" /><span>Ship</span></div>
        </div>
      </FloatingProto>

      <FloatingProto style={{ right: '5%', bottom: '22%', width: 180 }} delay={1.4} floatY={9}>
        <div className="lab-concept-fragment">
          <p style={{ color: 'rgba(139,92,246,0.7)', marginBottom: 6 }}>signal → pattern → decision</p>
          <div className="lab-concept-fragment__line" style={{ width: '80%', background: 'rgba(139,92,246,0.4)' }} />
          <div className="lab-concept-fragment__line" style={{ width: '50%', background: 'rgba(139,92,246,0.25)' }} />
        </div>
      </FloatingProto>

      <FloatingProto style={{ right: '26%', bottom: '18%', width: 140 }} delay={1.7} floatY={6}>
        <div className="lab-concept-fragment">
          <p>trigger → classify → route → done</p>
        </div>
      </FloatingProto>

      <motion.div
        className="lab-character absolute right-0 bottom-0 pointer-events-none hidden lg:block"
        style={{ height: 'min(90vh,700px)', zIndex: 3, x: charX, y: charY }}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 0.95, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.4, ease }}
      >
        <motion.img
          src="/founder-v2.png"
          alt="Mairaj Shaik"
          draggable={false}
          className="h-full w-auto object-contain select-none"
          style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.35))' }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      <div className="lab-beat__inner relative z-10 max-w-[680px]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={up} className="font-mono uppercase mb-7" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.55)' }}>
            The Product Lab
          </motion.p>

          {['MAIRAJ', 'SHAIK'].map((word, wi) => (
            <div key={word} style={{ overflow: 'hidden' }}>
              <motion.h1
                className="font-heading font-bold leading-none text-white"
                style={{ fontSize: 'clamp(4rem,10vw,9rem)', letterSpacing: '-0.055em' }}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease, delay: 0.2 + wi * 0.08 }}
              >
                {word}
              </motion.h1>
            </div>
          ))}

          <motion.p variants={up} className="font-sans max-w-[44ch] mt-6 mb-10" style={{ fontSize: 'clamp(0.85rem,1.1vw,1rem)', color: 'rgba(255,255,255,0.42)', lineHeight: 1.85 }}>
            Where software products are imagined, engineered, and launched.
          </motion.p>

          <motion.div variants={up} className="flex flex-wrap gap-3">
            <a href="#ideas" style={{ background: '#4F7CFF', color: '#fff', minHeight: 48 }} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase px-7 py-3.5 rounded-lg hover:opacity-90 transition-opacity">
              Enter the Lab
            </a>
            <a href={`mailto:${EMAIL}`} style={{ color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.12)', minHeight: 48 }} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-7 py-3.5 rounded-lg hover:border-white/28 hover:text-white/80 transition-all">
              Get In Touch
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 2 · IDEAS EMERGE — engineering stories
══════════════════════════════════════════════════════════ */
const PRODUCT_ITEMS = [
  { id: 'ai', label: 'AI Systems', desc: 'Models that find patterns in noise and surface decisions before humans would.', accent: '#8b5cf6', Story: StoryAI },
  { id: 'erp', label: 'ERP Platforms', desc: 'Orders, inventory, and production connected in one operational flow.', accent: '#38bdf8', Story: StoryERP },
  { id: 'auto', label: 'Automation', desc: 'Workflows that classify, route, and resolve without supervision.', accent: '#4ade80', Story: StoryAutomation },
  { id: 'cloud', label: 'Cloud Architecture', desc: 'Services that authenticate, process, queue, and persist reliably at scale.', accent: '#f59e0b', Story: StoryCloud },
  { id: 'saas', label: 'SaaS Products', desc: 'Software designed around how teams actually adopt and extract value.', accent: '#ec4899', Story: StorySaaS },
]

function ProductCard({ item, index }) {
  const [ref, inView] = useReveal(0.15)
  const { Story } = item

  return (
    <motion.div
      ref={ref}
      className="lab-glass lab-morph-in"
      style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
      initial={{ opacity: 0, y: 32, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease }}
      whileHover={{ y: -6, borderColor: `${item.accent}33`, transition: { duration: 0.3 } }}
    >
      <div style={{ height: 2, background: `linear-gradient(90deg,${item.accent},transparent)` }} />
      <div style={{ padding: '10px 10px 0', height: 'clamp(200px,26vh,250px)', flexShrink: 0 }}>
        <Story />
      </div>
      <div style={{ padding: '4px 16px 18px' }}>
        <p style={{ fontSize: 'clamp(0.85rem,1.2vw,1rem)', fontWeight: 700, color: item.accent, marginBottom: 5, letterSpacing: '-0.02em', fontFamily: 'Syne,sans-serif' }}>{item.label}</p>
        <p style={{ fontSize: 'clamp(0.7rem,0.88vw,0.78rem)', color: 'rgba(255,255,255,0.40)', lineHeight: 1.75 }}>{item.desc}</p>
      </div>
    </motion.div>
  )
}

function IdeasBeat() {
  const [ref, inView] = useReveal(0.08)

  return (
    <section id="ideas" data-beat="ideas" className="lab-beat lab-beat--overlap-deep">
      <div className="lab-beat__inner">
        <motion.div ref={ref} className="mb-10 sm:mb-12 lab-morph-in">
          <motion.p className="font-mono uppercase mb-4" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.45)' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            Ideas emerge
          </motion.p>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 className="font-heading font-bold text-white leading-none" style={{ fontSize: 'clamp(2rem,5vw,4.5rem)', letterSpacing: '-0.045em' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.95, ease }}>
              Interfaces take shape.
            </motion.h2>
          </div>
          <motion.p className="mt-4 font-sans max-w-[44ch]" style={{ fontSize: 'clamp(0.82rem,1.05vw,0.95rem)', color: 'rgba(255,255,255,0.38)', lineHeight: 1.85 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3, duration: 0.7 }}>
            Wireframes become engineering stories. Each visual explains a real problem being solved.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {PRODUCT_ITEMS.map((item, i) => <ProductCard key={item.id} item={item} index={i} />)}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 3 · SYSTEMS CONNECT
══════════════════════════════════════════════════════════ */
function EngineeringBeat() {
  const [ref, inView] = useReveal(0.1)

  return (
    <section id="engineering" data-beat="engineering" className="lab-beat lab-beat--overlap-deep">
      <div className="lab-beat__inner">
        <motion.div ref={ref} className="mb-10 sm:mb-12 max-w-xl lab-morph-in">
          <motion.p className="font-mono uppercase mb-4" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.45)' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            Systems connect
          </motion.p>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 className="font-heading font-bold text-white leading-none" style={{ fontSize: 'clamp(2rem,5vw,4.5rem)', letterSpacing: '-0.045em' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.95, ease }}>
              One click. Four layers.
            </motion.h2>
          </div>
          <motion.p className="mt-4 font-sans" style={{ fontSize: 'clamp(0.82rem,1.05vw,0.95rem)', color: 'rgba(255,255,255,0.38)', lineHeight: 1.85 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3, duration: 0.7 }}>
            Watch a single user action travel through interface, service, data, and infrastructure.
          </motion.p>
        </motion.div>

        <div className="lab-glass lab-morph-in" style={{ padding: '8px', maxWidth: 640 }}>
          <StoryEngineeringTrace />
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 4 · PRODUCT LAUNCH
══════════════════════════════════════════════════════════ */
const SHOWCASE = [
  {
    id: 'ai', category: 'AI Products', accent: '#8b5cf6',
    headline: 'Intelligence that ships.',
    problem: 'Thousands of signals. Humans miss what matters.',
    solution: 'Models detect patterns in noise and surface the decision — not more data.',
    value: 'Teams act on insight instead of searching for it.',
    Story: StoryAI,
  },
  {
    id: 'erp', category: 'Enterprise Software', accent: '#38bdf8',
    headline: 'Systems that work together.',
    problem: 'One order touches five disconnected tools.',
    solution: 'A single flow connects order, inventory, production, and shipment.',
    value: 'Operations run as one system instead of five arguments.',
    Story: StoryERP,
  },
  {
    id: 'auto', category: 'Automation', accent: '#4ade80',
    headline: 'Workflows that execute.',
    problem: 'Skilled people routing work software should handle.',
    solution: 'Triggers classify, route, and resolve — step by step, without supervision.',
    value: 'Manual hours become automated milliseconds.',
    Story: StoryAutomation,
  },
  {
    id: 'cloud', category: 'Cloud Architecture', accent: '#f59e0b',
    headline: 'Services that communicate.',
    problem: 'A platform that cannot route requests reliably breaks at scale.',
    solution: 'Authenticated requests flow through gateway, services, queue, and persistence.',
    value: 'Infrastructure that stays coherent as the product grows.',
    Story: StoryCloud,
  },
  {
    id: 'saas', category: 'SaaS Products', accent: '#ec4899',
    headline: 'Users who adopt.',
    problem: 'Software nobody uses solves nothing.',
    solution: 'Onboarding designed around signup, team invite, configuration, and first value.',
    value: 'Products people actually integrate into their work.',
    Story: StorySaaS,
  },
]

function ShowcasePanel({ item, index }) {
  const [ref, inView] = useReveal(0.12)
  const isEven = index % 2 === 0
  const { Story } = item

  return (
    <div ref={ref} className="lab-glass lab-morph-in relative overflow-hidden" style={{ marginBottom: 16 }}>
      <div style={{ height: 2, background: `linear-gradient(90deg,${item.accent},transparent)` }} />
      <div className={`grid lg:grid-cols-2 ${!isEven ? 'lg:direction-rtl' : ''}`}>
        <motion.div className={`p-6 sm:p-8 ${isEven ? '' : 'lg:order-2'}`}
          initial={{ opacity: 0, x: isEven ? -20 : 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75, ease }}>
          <div style={{ height: 'clamp(240px,32vh,320px)', borderRadius: 12, overflow: 'hidden' }}>
            <Story />
          </div>
        </motion.div>

        <motion.div
          className={`p-6 sm:p-8 flex flex-col justify-center ${isEven ? '' : 'lg:order-1'}`}
          initial={{ opacity: 0, x: isEven ? 20 : -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.12, ease }}
        >
          <p className="font-mono uppercase mb-3" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: `${item.accent}99` }}>{item.category}</p>
          <h3 className="font-heading font-bold text-white mb-5" style={{ fontSize: 'clamp(1.5rem,2.8vw,2.5rem)', letterSpacing: '-0.04em', lineHeight: 1.15 }}>{item.headline}</h3>
          <div className="space-y-3">
            {[['The problem', item.problem], ['The solution', item.solution], ['The value', item.value]].map(([l, t]) => (
              <div key={l} style={{ borderLeft: `2px solid ${item.accent}30`, paddingLeft: 12 }}>
                <p style={{ fontSize: '0.58rem', fontFamily: 'monospace', color: `${item.accent}80`, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 4 }}>{l}</p>
                <p style={{ fontSize: 'clamp(0.78rem,1vw,0.875rem)', color: 'rgba(255,255,255,0.45)', lineHeight: 1.85 }}>{t}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function ShowcaseBeat() {
  const [ref, inView] = useReveal(0.08)

  return (
    <section id="showcase" data-beat="showcase" className="lab-beat lab-beat--overlap-deep">
      <div className="lab-beat__inner">
        <motion.div ref={ref} className="mb-10 sm:mb-12 lab-morph-in">
          <motion.p className="font-mono uppercase mb-4" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.45)' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            Products launch
          </motion.p>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 className="font-heading font-bold text-white leading-none" style={{ fontSize: 'clamp(2rem,5vw,4.5rem)', letterSpacing: '-0.045em' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.95, ease }}>
              They leave the lab.
            </motion.h2>
          </div>
        </motion.div>
        {SHOWCASE.map((item, i) => <ShowcasePanel key={item.id} item={item} index={i} />)}
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 5 · PRODUCT SCALES
══════════════════════════════════════════════════════════ */
const IMPACTS = [
  { headline: 'Disconnected tools become one flow.', body: 'When order, inventory, and production share a single pipeline, nothing gets lost between systems.', Story: StoryERP },
  { headline: 'Manual routing becomes execution.', body: 'Workflows that classify and resolve without someone watching the inbox.', Story: StoryAutomation },
  { headline: 'Noise becomes a decision.', body: 'Intelligence means surfacing what to do next — not displaying more metrics.', Story: StoryAI },
  { headline: 'Architecture holds at scale.', body: 'Services that authenticate, queue, and persist — so the product survives growth.', Story: StoryCloud },
]

function ImpactCard({ item, index }) {
  const [iref, iinView] = useReveal(0.2)
  const { Story } = item

  return (
    <motion.div
      ref={iref}
      className="lab-glass lab-morph-in"
      style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}
      initial={{ opacity: 0, y: 22 }}
      animate={iinView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease }}
    >
      <div style={{ height: 'clamp(160px,20vh,200px)', borderRadius: 8, overflow: 'hidden' }}>
        <Story compact />
      </div>
      <div>
        <p style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 'clamp(0.9rem,1.3vw,1.1rem)', color: 'rgba(250,249,246,0.88)', letterSpacing: '-0.025em', marginBottom: 8, lineHeight: 1.25 }}>
          {item.headline}
        </p>
        <p style={{ fontSize: 'clamp(0.78rem,1vw,0.88rem)', color: 'rgba(255,255,255,0.40)', lineHeight: 1.9 }}>
          {item.body}
        </p>
      </div>
    </motion.div>
  )
}

function ImpactBeat() {
  const [ref, inView] = useReveal(0.08)

  return (
    <section data-beat="impact" className="lab-beat lab-beat--overlap-deep">
      <div className="lab-beat__inner">
        <motion.div ref={ref} className="mb-10 sm:mb-12 lab-morph-in">
          <motion.p className="font-mono uppercase mb-4" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.45)' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            Products scale
          </motion.p>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 className="font-heading font-bold text-white leading-none" style={{ fontSize: 'clamp(2rem,5vw,4.5rem)', letterSpacing: '-0.045em' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.95, ease }}>
              Software that works.
            </motion.h2>
          </div>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-5">
          {IMPACTS.map((item, i) => <ImpactCard key={i} item={item} index={i} />)}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 6 · THE FUTURE BEGINS
══════════════════════════════════════════════════════════ */
function FutureBeat() {
  const [ref, inView] = useReveal(0.15)
  const [showCursor, setShowCursor] = useState(false)

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setShowCursor(true), 600)
      return () => clearTimeout(t)
    }
  }, [inView])

  return (
    <section id="contact" data-beat="future" className="lab-beat" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="lab-beat__inner w-full text-center">
        <div ref={ref} className="lab-morph-in">
          <motion.p className="font-mono uppercase mb-8" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.45)' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            The future begins
          </motion.p>

          <motion.div className="mx-auto mb-10" style={{ width: 'min(400px,70vw)', height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 1 }}
            initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ delay: 0.2, duration: 0.8, ease }} />

          <div style={{ overflow: 'hidden' }} className="mb-3">
            <motion.p className="font-heading font-bold" style={{ fontSize: 'clamp(0.85rem,1.2vw,1rem)', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.02em' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.8, delay: 0.3, ease }}>
              Every finished product creates space for the next idea.
              {showCursor && <span className="os-cursor" style={{ background: 'rgba(255,255,255,0.4)', marginLeft: 3 }} />}
            </motion.p>
          </div>

          {["What's the next", 'problem worth', 'solving?'].map((line, i) => (
            <div key={i} style={{ overflow: 'hidden' }}>
              <motion.h2 className="font-heading font-bold leading-none" style={{ fontSize: 'clamp(2.5rem,7vw,7rem)', letterSpacing: '-0.055em', color: i < 2 ? '#faf9f6' : 'rgba(255,255,255,0.18)' }}
                initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.0, ease, delay: 0.5 + i * 0.07 }}>
                {line}
              </motion.h2>
            </div>
          ))}

          <motion.div className="flex flex-wrap justify-center gap-3 mt-12"
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9, ease }}>
            <a href={`mailto:${EMAIL}`} style={{ background: '#4F7CFF', color: '#fff', minHeight: 50 }} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase px-8 py-4 rounded-lg hover:opacity-90 transition-opacity">
              Start a Conversation
            </a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.12)', minHeight: 50 }} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-8 py-4 rounded-lg hover:border-white/28 hover:text-white transition-all">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.12)', minHeight: 50 }} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-8 py-4 rounded-lg hover:border-white/28 hover:text-white transition-all">
              LinkedIn
            </a>
            <a href={PP} style={{ color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.12)', minHeight: 50 }} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-8 py-4 rounded-lg hover:border-white/28 hover:text-white transition-all">
              ProjectPilot ↗
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   ROOT
══════════════════════════════════════════════════════════ */
export default function ProductLab() {
  const { rootRef, cameraRef, scrollProgress } = useLabScroll()
  const [progress, setProgress] = useState(0)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const unsub = scrollProgress.on('change', setProgress)
    return unsub
  }, [scrollProgress])

  const onMouseMove = useCallback((e) => {
    mouseX.set((e.clientX / window.innerWidth - 0.5) * 2)
    mouseY.set(-(e.clientY / window.innerHeight - 0.5) * 2)
  }, [mouseX, mouseY])

  return (
    <div className="lab-experience font-sans antialiased" onMouseMove={onMouseMove}>
      <LabEnvironment scrollProgress={scrollProgress} mouseX={mouseX} mouseY={mouseY} />
      <LabNav progress={progress} />

      <div ref={rootRef} className="relative z-[1]">
        <div ref={cameraRef} className="lab-camera">
          <main>
            <StudioBeat onMouseMove={onMouseMove} />
            <BeatBridge />
            <IdeasBeat />
            <BeatBridge />
            <EngineeringBeat />
            <BeatBridge />
            <ShowcaseBeat />
            <BeatBridge />
            <ImpactBeat />
            <BeatBridge />
            <FutureBeat />
          </main>

          <footer className="lab-footer">
            <p className="font-sans text-[11px]" style={{ color: 'rgba(255,255,255,0.20)' }}>
              © 2026 Mairaj Shaik · <a href={PP} style={{ color: 'rgba(255,255,255,0.32)' }}>ProjectPilot</a>
            </p>
            <p className="font-heading text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'rgba(212,196,168,0.28)' }}>
              The Product Lab
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}
