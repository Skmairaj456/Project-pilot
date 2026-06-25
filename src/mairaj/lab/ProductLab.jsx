/**
 * THE PRODUCT LAB
 *
 * One environment. One scroll journey.
 * No section walls — beats overlap, morph, and bleed
 * into each other inside a fixed ambient world.
 */

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import LabEnvironment from './LabEnvironment'
import { useLabScroll } from './useLabScroll'
import { useDevice } from '../../hooks/useDevice'
import {
  StoryAI, StoryERP, StoryAutomation, StoryCloud, StorySaaS, StoryEngineeringTrace,
} from './ProductStories'
import { PROFILE, ACHIEVEMENTS, FEATURED_PROJECTS } from '../data/content'

const EMAIL    = 'skmairaj04@gmail.com'
const GITHUB   = 'https://github.com/Skmairaj456'
const PP       = 'https://projectpilot.co.in'
const LINKEDIN = 'https://www.linkedin.com/in/mairaj-shaik'
const FOUNDER_WEBP = '/founder-v2.webp'
const FOUNDER_PNG  = '/founder-v2.png'

const ROLES = PROFILE.titles
const STATS = ACHIEVEMENTS.slice(0, 3).map(({ suffix, label, value }) => ({
  value: `${value}${suffix}`,
  label,
}))

const STUDIO_DOTS = Array.from({ length: 12 }, (_, i) => ({
  x: (i * 47 + 15) % 100,
  y: (i * 61 + 20) % 100,
  s: 1.5 + (i % 2),
  dur: 4 + (i % 4),
  delay: (i % 5) * 0.5,
}))

const ease = [0.22, 1, 0.36, 1]

const BEATS = [
  { id: 'studio',      range: [0, 0.14] },
  { id: 'ideas',       range: [0.12, 0.32] },
  { id: 'engineering', range: [0.28, 0.50] },
  { id: 'showcase',    range: [0.46, 0.72] },
  { id: 'impact',      range: [0.68, 0.88] },
  { id: 'future',      range: [0.84, 1.0] },
]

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
          <div className="flex flex-col">
            <span className="font-heading font-bold text-charcoal text-sm tracking-tight leading-tight">Mairaj Shaik</span>
            <span className="font-sans text-[10px] text-graphite/55 hidden sm:block">AI Engineer &amp; Founder</span>
          </div>
        </div>
        <a href={PP} className="font-heading text-[10px] sm:text-[11px] font-semibold text-graphite/60 hover:text-charcoal border border-charcoal/10 hover:border-charcoal/25 px-2.5 sm:px-3.5 py-1.5 rounded-lg transition-all shrink-0">
          <span className="hidden xs:inline">ProjectPilot </span>↗
        </a>
      </header>

      <div className="lab-progress lab-progress--rail" aria-hidden>
        {BEATS.map((b) => (
          <span
            key={b.id}
            className={`lab-progress__dot ${active.id === b.id ? 'lab-progress__dot--active' : ''}`}
          />
        ))}
      </div>

      <div className="lab-progress lab-progress--mobile" aria-hidden>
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

/* ── Floating wireframe fragments — desktop only ── */
function FloatingProto({ children, style, delay = 0, className = '' }) {
  return (
    <div
      className={`lab-floating-proto lab-floating-proto--drift ${className} absolute pointer-events-none lab-glass`}
      style={{ ...style, overflow: 'hidden', animationDelay: `${delay + 0.4}s` }}
    >
      {children}
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 1 · ARRIVAL — The Studio
══════════════════════════════════════════════════════════ */
function StudioBeat({ mouseX, mouseY, parallax }) {
  const charX = useTransform(mouseX, (v) => (parallax ? v * 5 : 0))
  const charY = useTransform(mouseY, (v) => (parallax ? v * 4 : 0))
  const [founderReady, setFounderReady] = useState(false)
  const founderRef = useRef(null)

  useEffect(() => {
    if (founderRef.current?.complete) setFounderReady(true)
  }, [])

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } } }
  const up = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
  }

  return (
    <section data-beat="studio" className="lab-beat lab-beat--studio">
      <div className="lab-studio-fade relative w-full min-h-[inherit]">
      <div className="lab-studio-grid" aria-hidden />
      <div className="lab-studio-blob" aria-hidden />
      <div className="lab-studio-blob lab-studio-blob--left" aria-hidden />
      <div className="lab-studio-grain" aria-hidden />
      <div className="lab-studio-dots" aria-hidden>
        {STUDIO_DOTS.map((d, i) => (
          <span
            key={i}
            className="lab-studio-dot"
            style={{
              left: `${d.x}%`,
              top: `${d.y}%`,
              width: d.s,
              height: d.s,
              animationDuration: `${d.dur}s`,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
      </div>

      <FloatingProto style={{ right: '2%', top: '12%', width: 200 }} delay={0.25} className="lab-floating-proto--desktop">
        <div className="lab-concept-fragment">
          <div className="lab-concept-fragment__line" style={{ width: '55%' }} />
          <p>Founder of<br />ProjectPilot</p>
        </div>
      </FloatingProto>

      <FloatingProto style={{ right: '20%', top: '8%', width: 160 }} delay={0.4} className="lab-floating-proto--desktop">
        <div className="lab-concept-fragment">
          <div className="lab-concept-node"><span className="lab-concept-node__dot" /><span>20+ projects</span></div>
          <div className="lab-concept-node"><span className="lab-concept-node__dot" /><span>8+ AI systems</span></div>
          <div className="lab-concept-node"><span className="lab-concept-node__dot" /><span>15+ deployments</span></div>
        </div>
      </FloatingProto>

      <FloatingProto style={{ right: '5%', bottom: '22%', width: 180 }} delay={0.55} className="lab-floating-proto--desktop">
        <div className="lab-concept-fragment">
          <p style={{ color: 'rgba(201,184,150,0.85)', marginBottom: 6 }}>idea → build → ship</p>
          <div className="lab-concept-fragment__line" style={{ width: '80%', background: 'rgba(212,196,168,0.5)' }} />
          <div className="lab-concept-fragment__line" style={{ width: '50%', background: 'rgba(212,196,168,0.3)' }} />
        </div>
      </FloatingProto>

      <FloatingProto style={{ right: '26%', bottom: '18%', width: 140 }} delay={0.7} className="lab-floating-proto--desktop">
        <div className="lab-concept-fragment">
          <p>for founders<br />&amp; growing teams</p>
        </div>
      </FloatingProto>

      <motion.div
        className="lab-character absolute right-0 bottom-0 pointer-events-none hidden lg:block"
        style={{
          height: 'min(90vh,700px)',
          zIndex: 3,
          x: charX,
          y: charY,
        }}
      >
        <div className="lab-character__plate" aria-hidden />
        <div className="lab-character__glow" aria-hidden />
        <div className={`lab-character__float h-full relative z-[1] ${founderReady ? 'lab-character__float--ready' : ''}`}>
          <picture>
            <source srcSet={FOUNDER_WEBP} type="image/webp" />
            <img
              ref={founderRef}
              src={FOUNDER_PNG}
              alt="Mairaj Shaik"
              draggable={false}
              width={1536}
              height={1024}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              onLoad={() => setFounderReady(true)}
              className="h-full w-auto object-contain select-none lab-character__img"
            />
          </picture>
        </div>
      </motion.div>

      <div className="lab-beat__inner relative z-10 max-w-[680px]">
        <motion.div variants={container} initial="hidden" animate="show" className="relative">
          <motion.div variants={up} className="mb-5 sm:mb-7">
            <p className="eyebrow">AI Engineer · Founder · Portfolio</p>
            <span className="mt-3 block w-14 h-0.5 rounded-full bg-gradient-to-r from-champagne to-transparent" aria-hidden />
          </motion.div>

          {['MAIRAJ', 'SHAIK'].map((word, wi) => (
            <div key={word} style={{ overflow: 'hidden' }}>
              <motion.h1
                className={`font-heading font-bold leading-none ${wi === 1 ? 'font-serif italic font-normal text-champagne' : 'text-charcoal'}`}
                style={{ fontSize: 'clamp(2.75rem, 13vw, 9rem)', letterSpacing: '-0.055em' }}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, ease, delay: 0.15 + wi * 0.06 }}
              >
                {word}
              </motion.h1>
            </div>
          ))}

          <motion.div variants={up} className="flex flex-wrap gap-x-3 gap-y-1 mt-5 sm:mt-6 mb-4 sm:mb-5">
            {ROLES.map((role, i) => (
              <span
                key={role}
                className={`font-heading font-semibold ${i === 0 ? 'text-charcoal' : 'text-graphite/50'}`}
                style={{ fontSize: 'clamp(0.82rem, 3.2vw, 1.25rem)', letterSpacing: '-0.02em' }}
              >
                {role}
              </span>
            ))}
          </motion.div>

          <motion.p variants={up} className="font-sans text-graphite max-w-[44ch] mb-6 sm:mb-8 text-[0.9rem] sm:text-base leading-relaxed">
            I design and build production-ready software — AI platforms, automation systems, enterprise products, and the backends that power them. Founder of ProjectPilot.
          </motion.p>

          <motion.div variants={up} className="lab-character-mobile lg:hidden mb-6 sm:mb-8">
              <div className="lab-character-mobile__glow" aria-hidden />
              <picture>
                <source srcSet={FOUNDER_WEBP} type="image/webp" />
                <img
                  src={FOUNDER_PNG}
                  alt="Mairaj Shaik"
                  draggable={false}
                  width={1536}
                  height={1024}
                  loading="eager"
                  decoding="async"
                  className="lab-character-mobile__img"
                />
              </picture>
            </motion.div>

          <motion.div variants={up} className="lab-glass lab-hero-stats-panel lab-hero-stats-panel--grid mb-8 sm:mb-10">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-heading font-bold text-charcoal" style={{ fontSize: 'clamp(1.25rem, 2vw, 1.65rem)', letterSpacing: '-0.04em' }}>
                  {s.value}
                </p>
                <p className="font-mono text-[8px] uppercase tracking-widest mt-0.5 text-graphite/50">{s.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div variants={up} className="lab-hero-cta flex flex-col xs:flex-row flex-wrap gap-3">
            <a href="#showcase" className="lab-btn-primary inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase px-7 py-3.5 rounded-lg bg-gradient-cta text-cream hover:opacity-90 transition-opacity min-h-[48px]">
              See My Work
            </a>
            <a href={`mailto:${EMAIL}`} className="lab-btn-secondary inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-charcoal/10 text-charcoal hover:border-charcoal/25 hover:text-graphite px-7 py-3.5 rounded-lg transition-all min-h-[48px]">
              Get In Touch
            </a>
          </motion.div>

          <motion.div
            variants={up}
            className="absolute bottom-6 left-4 sm:left-6 md:left-12 hidden sm:flex flex-col items-center gap-1.5 text-graphite/45"
            aria-hidden
          >
            <span className="text-[10px] font-heading uppercase tracking-[0.2em]">Scroll</span>
            <motion.span
              className="block w-px h-10 bg-champagne/60 origin-top"
              animate={{ scaleY: [0.35, 1, 0.35] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 2 · IDEAS EMERGE — engineering stories
══════════════════════════════════════════════════════════ */
const PRODUCT_ITEMS = [
  { id: 'ai', label: 'AI Systems', desc: 'I build models that surface decisions — not more dashboards.', accent: '#8b5cf6', Story: StoryAI },
  { id: 'erp', label: 'ERP Platforms', desc: 'I connect orders, inventory, and production into one flow clients actually use.', accent: '#38bdf8', Story: StoryERP },
  { id: 'auto', label: 'Automation', desc: 'I design workflows that classify, route, and resolve without someone watching the inbox.', accent: '#4ade80', Story: StoryAutomation },
  { id: 'cloud', label: 'Cloud Architecture', desc: 'I architect services that authenticate, scale, and stay reliable under real load.', accent: '#f59e0b', Story: StoryCloud },
  { id: 'saas', label: 'SaaS Products', desc: 'I ship multi-tenant products built around how teams adopt and get value fast.', accent: '#ec4899', Story: StorySaaS },
]

function ProductCard({ item }) {
  const { Story } = item

  return (
    <motion.div
      className="lab-glass lab-morph-in"
      style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
    >
      <div style={{ height: 2, background: `linear-gradient(90deg,${item.accent},transparent)` }} />
      <div style={{ padding: '10px 10px 0', height: 'clamp(180px, 28vw, 250px)', flexShrink: 0 }}>
        <Story />
      </div>
      <div style={{ padding: '4px 16px 18px' }}>
        <p style={{ fontSize: 'clamp(0.85rem,1.2vw,1rem)', fontWeight: 700, color: item.accent, marginBottom: 5, letterSpacing: '-0.02em', fontFamily: 'Syne,sans-serif' }}>{item.label}</p>
        <p className="text-graphite/70" style={{ fontSize: 'clamp(0.7rem,0.88vw,0.78rem)', lineHeight: 1.75 }}>{item.desc}</p>
      </div>
    </motion.div>
  )
}

function IdeasBeat() {
  return (
    <section id="ideas" data-beat="ideas" className="lab-beat lab-beat--overlap-deep">
      <div className="lab-beat__inner">
        <div className="mb-10 sm:mb-12 lab-morph-in">
          <p className="eyebrow mb-4">What I do</p>
          <h2 className="font-heading font-bold text-charcoal leading-none" style={{ fontSize: 'clamp(2rem,5vw,4.5rem)', letterSpacing: '-0.045em' }}>
            I build across the stack.
          </h2>
          <p className="mt-4 font-sans text-graphite max-w-[44ch]" style={{ fontSize: 'clamp(0.82rem,1.05vw,0.95rem)', lineHeight: 1.85 }}>
            AI, automation, enterprise software, cloud — these are the kinds of systems I design, engineer, and ship for clients and my own products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {PRODUCT_ITEMS.map((item) => <ProductCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 3 · SYSTEMS CONNECT
══════════════════════════════════════════════════════════ */
function EngineeringBeat() {
  return (
    <section id="engineering" data-beat="engineering" className="lab-beat lab-beat--overlap-deep">
      <div className="lab-beat__inner">
        <div className="mb-10 sm:mb-12 max-w-xl lab-morph-in">
          <p className="eyebrow mb-4">How I work</p>
          <h2 className="font-heading font-bold text-charcoal leading-none" style={{ fontSize: 'clamp(2rem,5vw,4.5rem)', letterSpacing: '-0.045em' }}>
            Architecture is my craft.
          </h2>
          <p className="mt-4 font-sans text-graphite" style={{ fontSize: 'clamp(0.82rem,1.05vw,0.95rem)', lineHeight: 1.85 }}>
            I think in full stacks — how a click moves from interface to service, data, and infrastructure. Every layer has to earn its place.
          </p>
        </div>

        <div className="lab-glass lab-morph-in lab-engineering-panel">
          <StoryEngineeringTrace />
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 4 · PRODUCT LAUNCH
══════════════════════════════════════════════════════════ */
const PROJECT_STORIES = {
  'projectpilot': StorySaaS,
  'manna-ai': StoryAI,
  'gpu-conservation': StoryCloud,
  'erp-platform': StoryERP,
  'zarlss': StoryCloud,
  'ruby-auto-parts': StoryAutomation,
}

const PROJECT_ACCENTS = {
  'projectpilot': '#d4c4a8',
  'manna-ai': '#8b5cf6',
  'gpu-conservation': '#f59e0b',
  'erp-platform': '#38bdf8',
  'zarlss': '#ec4899',
  'ruby-auto-parts': '#4ade80',
}

const PROJECT_HEADLINES = {
  'projectpilot': 'The studio I founded.',
  'manna-ai': 'AI I shipped to production.',
  'gpu-conservation': 'Compute I optimized at scale.',
  'erp-platform': 'Operations I unified for manufacturers.',
  'zarlss': 'Enterprise SaaS I rebuilt.',
  'ruby-auto-parts': 'Commerce I transformed for growth.',
}

const SHOWCASE = ['projectpilot', 'manna-ai', 'erp-platform', 'zarlss'].map((id) => {
  const p = FEATURED_PROJECTS.find((x) => x.id === id)
  return {
    id: p.id,
    project: p.name,
    category: p.tagline,
    accent: PROJECT_ACCENTS[p.id],
    headline: PROJECT_HEADLINES[p.id],
    problem: p.challenge,
    solution: p.solution,
    value: p.outcome,
    Story: PROJECT_STORIES[p.id],
    live: p.live,
    github: p.github,
  }
})

function ShowcasePanel({ item, index }) {
  const isEven = index % 2 === 0
  const { Story } = item

  return (
    <div className="lab-glass lab-morph-in relative overflow-hidden" style={{ marginBottom: 16 }}>
      <div style={{ height: 2, background: `linear-gradient(90deg,${item.accent},transparent)` }} />
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className={`p-4 sm:p-6 lg:p-8 ${isEven ? '' : 'lg:order-2'}`}>
          <div className="lab-showcase-story">
            <Story />
          </div>
        </div>

        <div className={`p-4 sm:p-6 lg:p-8 flex flex-col justify-center ${isEven ? '' : 'lg:order-1'}`}>
          <p className="font-mono uppercase mb-2" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: `${item.accent}99` }}>{item.category}</p>
          <p className="font-heading font-bold text-champagne mb-3" style={{ fontSize: 'clamp(1.1rem,2vw,1.5rem)', letterSpacing: '-0.03em' }}>{item.project}</p>
          <h3 className="font-heading font-bold text-charcoal mb-5" style={{ fontSize: 'clamp(1.35rem,2.5vw,2.25rem)', letterSpacing: '-0.04em', lineHeight: 1.15 }}>{item.headline}</h3>
          <div className="space-y-3">
            {[['The challenge', item.problem], ['What I built', item.solution], ['The result', item.value]].map(([l, t]) => (
              <div key={l} style={{ borderLeft: `2px solid ${item.accent}30`, paddingLeft: 12 }}>
                <p style={{ fontSize: '0.58rem', fontFamily: 'monospace', color: `${item.accent}80`, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 4 }}>{l}</p>
                <p className="text-graphite/70" style={{ fontSize: 'clamp(0.78rem,1vw,0.875rem)', lineHeight: 1.85 }}>{t}</p>
              </div>
            ))}
          </div>
          {(item.live || item.github) && (
            <div className="flex flex-wrap gap-3 mt-6">
              {item.live && (
                <a href={item.live} target="_blank" rel="noopener noreferrer" className="font-heading text-[10px] font-semibold uppercase tracking-widest text-charcoal link-underline">
                  View live ↗
                </a>
              )}
              {item.github && (
                <a href={item.github} target="_blank" rel="noopener noreferrer" className="font-heading text-[10px] font-semibold uppercase tracking-widest text-graphite/60 hover:text-charcoal transition-colors">
                  GitHub ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ShowcaseBeat() {
  return (
    <section id="showcase" data-beat="showcase" className="lab-beat lab-beat--overlap-deep">
      <div className="lab-beat__inner">
        <div className="mb-10 sm:mb-12 lab-morph-in">
          <p className="eyebrow mb-4">Selected work</p>
          <h2 className="font-heading font-bold text-charcoal leading-none" style={{ fontSize: 'clamp(2rem,5vw,4.5rem)', letterSpacing: '-0.045em' }}>
            Projects I've built.
          </h2>
          <p className="mt-4 font-sans text-graphite max-w-[44ch]" style={{ fontSize: 'clamp(0.82rem,1.05vw,0.95rem)', lineHeight: 1.85 }}>
            Real products for real teams — from my own ventures to client platforms I've engineered end to end.
          </p>
        </div>
        {SHOWCASE.map((item, i) => <ShowcasePanel key={item.id} item={item} index={i} />)}
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 5 · PRODUCT SCALES
══════════════════════════════════════════════════════════ */
const IMPACTS = [
  { headline: 'Clients get software that ships.', body: 'I\'ve delivered 20+ projects — from first commit to production deployment — without the hand-off chaos most teams expect.', Story: StoryERP },
  { headline: 'Teams stop drowning in manual work.', body: 'Automation systems I\'ve built classify, route, and resolve work that used to eat hours every week.', Story: StoryAutomation },
  { headline: 'Decisions surface faster.', body: 'AI products I\'ve engineered turn noisy data into clear next steps — not another dashboard nobody opens.', Story: StoryAI },
  { headline: 'Architecture survives growth.', body: 'Platforms I design hold up when traffic, users, and complexity scale — because the foundation was intentional.', Story: StoryCloud },
]

function ImpactCard({ item }) {
  const { Story } = item

  return (
    <div
      className="lab-glass lab-morph-in"
      style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}
    >
      <div style={{ height: 'clamp(160px,20vh,200px)', borderRadius: 8, overflow: 'hidden' }}>
        <Story compact />
      </div>
      <div>
        <p className="font-heading font-bold text-charcoal" style={{ fontSize: 'clamp(0.9rem,1.3vw,1.1rem)', letterSpacing: '-0.025em', marginBottom: 8, lineHeight: 1.25 }}>
          {item.headline}
        </p>
        <p className="text-graphite/70" style={{ fontSize: 'clamp(0.78rem,1vw,0.88rem)', lineHeight: 1.9 }}>
          {item.body}
        </p>
      </div>
    </div>
  )
}

function ImpactBeat() {
  return (
    <section data-beat="impact" className="lab-beat lab-beat--overlap-deep">
      <div className="lab-beat__inner">
        <div className="mb-10 sm:mb-12 lab-morph-in">
          <p className="eyebrow mb-4">What clients get</p>
          <h2 className="font-heading font-bold text-charcoal leading-none" style={{ fontSize: 'clamp(2rem,5vw,4.5rem)', letterSpacing: '-0.045em' }}>
            Outcomes I deliver.
          </h2>
          <p className="mt-4 font-sans text-graphite max-w-[44ch]" style={{ fontSize: 'clamp(0.82rem,1.05vw,0.95rem)', lineHeight: 1.85 }}>
            I partner with founders and growing businesses who need an engineer who thinks in products — not just tickets.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {IMPACTS.map((item, i) => <ImpactCard key={i} item={item} />)}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   BEAT 6 · THE FUTURE BEGINS
══════════════════════════════════════════════════════════ */
function FutureBeat() {
  return (
    <section id="contact" data-beat="future" className="lab-beat" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="lab-beat__inner w-full text-center">
        <div className="lab-morph-in">
          <p className="eyebrow mb-8">Let's work together</p>

          <div className="mx-auto mb-10 bg-charcoal/8" style={{ width: 'min(400px,70vw)', height: 2, borderRadius: 1 }} />

          <p className="font-heading font-bold text-graphite/60 max-w-[36rem] mx-auto mb-3" style={{ fontSize: 'clamp(0.85rem,1.2vw,1rem)', letterSpacing: '0.02em', lineHeight: 1.75 }}>
            I'm Mairaj — I build AI systems, automation platforms, and enterprise software for teams that need it done right.
          </p>

          {['Got a product', 'worth building?', "Let's talk."].map((line, i) => (
            <h2
              key={i}
              className={`font-heading font-bold leading-none ${i === 2 ? 'text-charcoal/25' : i === 1 ? 'font-serif italic font-normal text-champagne' : 'text-charcoal'}`}
              style={{ fontSize: 'clamp(2.5rem,7vw,7rem)', letterSpacing: '-0.055em' }}
            >
              {line}
            </h2>
          ))}

          <div className="lab-cta-stack flex flex-wrap justify-center gap-3 mt-10 sm:mt-12">
            <a href={`mailto:${EMAIL}`} className="lab-btn-primary inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase px-8 py-4 rounded-lg bg-gradient-cta text-cream hover:opacity-90 transition-opacity min-h-[50px]">
              Start a Conversation
            </a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-charcoal/10 text-charcoal hover:border-charcoal/25 hover:text-graphite px-8 py-4 rounded-lg transition-all min-h-[50px]">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-charcoal/10 text-charcoal hover:border-charcoal/25 hover:text-graphite px-8 py-4 rounded-lg transition-all min-h-[50px]">
              LinkedIn
            </a>
            <a href={PP} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-charcoal/10 text-charcoal hover:border-charcoal/25 hover:text-graphite px-8 py-4 rounded-lg transition-all min-h-[50px]">
              ProjectPilot ↗
            </a>
          </div>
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
  const { mobile, reducedMotion } = useDevice()
  const parallax = !mobile && !reducedMotion
  const [progress, setProgress] = useState(0)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    let raf = 0
    let latest = 0
    const unsub = scrollProgress.on('change', (v) => {
      latest = v
      if (!raf) {
        raf = requestAnimationFrame(() => {
          setProgress(latest)
          raf = 0
        })
      }
    })
    return () => {
      unsub()
      if (raf) cancelAnimationFrame(raf)
    }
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
            <StudioBeat mouseX={mouseX} mouseY={mouseY} parallax={parallax} />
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
            <p className="font-sans text-[11px] text-graphite/50">
              © 2026 Mairaj Shaik · <a href={PP} className="text-graphite/70 hover:text-charcoal transition-colors">ProjectPilot</a>
            </p>
            <p className="font-heading text-[10px] font-semibold uppercase tracking-widest text-champagne/70">
              AI Engineer &amp; Founder
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}
