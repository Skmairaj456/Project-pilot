/**
 * MAIRAJ OS v1.0
 *
 * The visitor boots into an engineering workspace and explores
 * how software is designed, built, deployed, and maintained.
 *
 * Boot → Desktop → Six app workspaces:
 *   /user/profile     — Identity + founder character
 *   /applications     — Products as OS app library
 *   /modules          — Tech stack as installed packages
 *   /runtime          — How I deliver (active processes)
 *   /mission-control  — Current focus + ProjectPilot
 *   /connect          — Contact
 */

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EMAIL    = 'skmairaj04@gmail.com'
const GITHUB   = 'https://github.com/Skmairaj456'
const PP       = 'https://projectpilot.co.in'
const LINKEDIN = 'https://www.linkedin.com/in/mairaj-shaik'

const ease = [0.22, 1, 0.36, 1]

function useReveal(amount = 0.12) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount })
  return [ref, inView]
}

/* ══════════════════════════════════════════════════════════
   BOOT SCREEN
══════════════════════════════════════════════════════════ */
const BOOT_MESSAGES = [
  { msg: 'Checking user credentials',    key: 'cred'  },
  { msg: 'Loading application modules',  key: 'mods'  },
  { msg: 'Initialising workspace',       key: 'wksp'  },
  { msg: 'Mounting runtime services',    key: 'rt'    },
  { msg: 'Starting Mairaj OS',           key: 'start' },
]

function BootScreen({ onComplete }) {
  const [step, setStep]         = useState(-1)
  const [progress, setProgress] = useState(0)
  const [done, setDone]         = useState(false)

  useEffect(() => {
    let timer
    const advance = (s) => {
      if (s < BOOT_MESSAGES.length) {
        timer = setTimeout(() => {
          setStep(s)
          setProgress(Math.round(((s + 1) / BOOT_MESSAGES.length) * 100))
          advance(s + 1)
        }, s === -1 ? 400 : 580)
      } else {
        timer = setTimeout(() => { setDone(true); setTimeout(onComplete, 700) }, 500)
      }
    }
    advance(0)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: '#030508' }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.7, ease }}
    >
      {/* Logo */}
      <motion.div className="mb-10 text-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
        <div className="inline-flex items-center gap-3 mb-2">
          <img src="/favicon-48.png" alt="" className="w-8 h-8" width="48" height="48" />
          <span className="font-heading font-bold text-white" style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Mairaj OS</span>
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.35em]" style={{ color: 'rgba(255,255,255,0.25)' }}>v1.0.0 · Engineering Workspace</p>
      </motion.div>

      {/* Log lines */}
      <div style={{ width: 340, marginBottom: 20 }}>
        {BOOT_MESSAGES.map((m, i) => (
          <motion.div key={m.key}
            className="flex items-center justify-between py-1"
            initial={{ opacity: 0, x: -8 }}
            animate={step >= i ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.35, ease }}
          >
            <div className="flex items-center gap-2.5">
              <span style={{ fontSize: 8, color: step > i ? '#22c55e' : 'rgba(255,255,255,0.2)' }}>●</span>
              <span className="font-mono text-[10px]" style={{ color: step >= i ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.2)' }}>{m.msg}</span>
            </div>
            {step > i && <span className="font-mono text-[9px]" style={{ color: '#22c55e' }}>[ OK ]</span>}
            {step === i && !done && <span className="font-mono text-[9px]" style={{ color: 'rgba(255,255,255,0.4)' }}>[ .. ]</span>}
          </motion.div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{ width: 340, height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
        <motion.div style={{ height: '100%', background: 'linear-gradient(90deg,#4F7CFF,#22c55e)', borderRadius: 1 }}
          animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease }} />
      </div>
      <p className="font-mono text-[9px] mt-2" style={{ color: 'rgba(255,255,255,0.20)' }}>{progress}%</p>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════
   OS STATUS BAR (fixed top)
══════════════════════════════════════════════════════════ */
function StatusBar({ currentPath }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    setTime(fmt())
    const id = setInterval(() => setTime(fmt()), 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="os-status-bar fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center gap-3">
        <img src="/favicon-48.png" alt="" className="w-4 h-4" width="48" height="48" />
        <span className="font-heading text-xs font-bold text-white/80">Mairaj OS</span>
        <span style={{ color: 'rgba(255,255,255,0.18)' }}>·</span>
        <AnimatePresence mode="wait">
          <motion.span key={currentPath} className="font-mono" style={{ fontSize: 10, color: 'rgba(79,124,255,0.8)' }}
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.25 }}>
            {currentPath}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3">
        <span>● Connected</span>
        {time && <span>{time}</span>}
        <a href={PP} className="hover:text-white/70 transition-colors">ProjectPilot ↗</a>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   OS WINDOW FRAME — reusable
══════════════════════════════════════════════════════════ */
function Window({ path, children, accent = '#4F7CFF', className = '', inView = true, delay = 0 }) {
  return (
    <motion.div className={`os-window ${className}`}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.65, delay, ease }}>
      <div className="os-chrome">
        {['#ff5f57','#ffbd2e', accent].map((c, i) => <span key={i} className="os-dot" style={{ background: c, opacity: 0.9 }} />)}
        <span className="os-path">{path}</span>
      </div>
      {children}
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION NAVIGATOR (fixed right)
══════════════════════════════════════════════════════════ */
const NAV_ITEMS = [
  { path: '/user/profile',    label: 'Profile',   color: '#4F7CFF' },
  { path: '/applications',    label: 'Apps',      color: '#f59e0b' },
  { path: '/modules',         label: 'Modules',   color: '#22c55e' },
  { path: '/runtime',         label: 'Runtime',   color: '#8b5cf6' },
  { path: '/mission-control', label: 'Mission',   color: '#38bdf8' },
  { path: '/connect',         label: 'Connect',   color: '#d4c4a8' },
]

function SectionNavigator({ active }) {
  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 pointer-events-none select-none hidden md:flex">
      {NAV_ITEMS.map((item, i) => {
        const isActive = active === i
        return (
          <div key={item.path} className="flex items-center justify-end gap-2.5">
            <motion.span className="font-mono text-[8px] uppercase tracking-widest"
              style={{ color: isActive ? item.color : 'rgba(255,255,255,0.15)' }}
              animate={{ opacity: isActive ? 1 : 0 }} transition={{ duration: 0.3 }}>
              {item.label}
            </motion.span>
            <motion.div className="rounded-full"
              style={{ background: isActive ? item.color : 'rgba(255,255,255,0.14)', boxShadow: isActive ? `0 0 8px ${item.color}` : 'none' }}
              animate={{ width: isActive ? 8 : 5, height: isActive ? 8 : 5 }} transition={{ duration: 0.3 }} />
          </div>
        )
      })}
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   /user/profile — Identity workspace
══════════════════════════════════════════════════════════ */
function ProfileSection({ onVisible }) {
  const [ref, inView] = useReveal(0.15)
  useEffect(() => { if (inView) onVisible(0) }, [inView, onVisible])

  /* Ambient particles (CSS-animated) */
  const dots = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 47 + 13) % 100, y: (i * 73 + 17) % 100,
    s: 1 + (i % 3), dur: 4 + (i % 4), del: (i % 6) * 0.7,
    col: i % 2 === 0 ? '#4F7CFF' : '#d4c4a8', op: 0.10 + (i % 5) * 0.04,
  }))

  return (
    <section className="relative min-h-screen overflow-hidden px-5 sm:px-10 md:px-16 py-16"
      style={{ background: '#050816', paddingTop: '5rem' }}>
      {/* Ambient particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {dots.map((d, i) => (
          <div key={i} className="absolute rounded-full"
            style={{ left:`${d.x}%`, top:`${d.y}%`, width:d.s, height:d.s, background:d.col, opacity:d.op, animation:`particleFloat ${d.dur}s ${d.del}s ease-in-out infinite` }} />
        ))}
      </div>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 55% 45% at 70% 50%,rgba(79,124,255,0.06) 0%,transparent 70%)' }} aria-hidden />

      {/* Character — appears only here */}
      <motion.div className="absolute right-0 bottom-0 pointer-events-none hidden lg:block"
        style={{ height: 'min(88vh,680px)', zIndex: 2 }}
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 0.9, x: 0 }} transition={{ delay: 0.4, duration: 1.2, ease }}>
        <motion.img src="/founder-v2.png" alt="Mairaj Shaik" draggable={false} className="h-full w-auto object-contain select-none"
          style={{ filter: 'drop-shadow(0 0 50px rgba(79,124,255,0.22)) drop-shadow(0 20px 40px rgba(79,124,255,0.14))' }}
          animate={{ y: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.div>

      <div ref={ref} className="relative z-10 max-w-[660px]">
        <Window path="/user/profile" accent="#4F7CFF" inView={inView} delay={0.1}>
          <div style={{ padding: '20px 24px' }}>
            <div className="flex items-center gap-3 mb-5">
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(79,124,255,0.12)', border: '1px solid rgba(79,124,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src="/favicon-48.png" alt="" className="w-6 h-6" width="48" height="48" />
              </div>
              <div>
                <p className="font-heading font-bold text-white" style={{ fontSize: '1rem', letterSpacing: '-0.02em' }}>Mairaj Shaik</p>
                <p className="font-mono text-[9px]" style={{ color: 'rgba(79,124,255,0.7)', letterSpacing: '0.1em' }}>AI ENGINEER · FULL STACK · FOUNDER</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {['Founder of ProjectPilot','20+ Systems Shipped','8+ AI Platforms','Production-grade software'].map(c => (
                <span key={c} style={{ fontSize: 9, padding: '3px 8px', borderRadius: 4, background: 'rgba(79,124,255,0.08)', color: 'rgba(79,124,255,0.75)', border: '1px solid rgba(79,124,255,0.18)', fontFamily: 'monospace' }}>{c}</span>
              ))}
            </div>
            <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.85 }}>
              I design and build production-ready software products — from AI-powered applications and business platforms to scalable backend systems and automation solutions.
            </p>
          </div>
        </Window>

        <motion.div className="mt-6"
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4, duration: 0.7, ease }}>
          {[['MAIRAJ', 'SHAIK']].map((words) => words.map((word, wi) => (
            <div key={word} style={{ overflow: 'hidden' }}>
              <motion.h1 className="font-heading font-bold leading-none text-white"
                style={{ fontSize: 'clamp(4rem,10vw,9rem)', letterSpacing: '-0.055em' }}
                initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.1, ease, delay: 0.2 + wi * 0.07 }}>
                {word}
              </motion.h1>
            </div>
          )))}
        </motion.div>

        <motion.div className="flex flex-wrap gap-3 mt-8"
          initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.65, ease }}>
          <a href="#applications" style={{ background: '#4F7CFF', color: '#fff', minHeight: 44 }}
            className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase px-6 py-3 rounded-lg hover:opacity-90 transition-opacity">
            Open Workspace
          </a>
          <a href={`mailto:${EMAIL}`} style={{ color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.12)', minHeight: 44 }}
            className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-6 py-3 rounded-lg hover:border-white/28 hover:text-white/80 transition-all">
            Contact
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.38)', borderColor: 'rgba(255,255,255,0.08)', minHeight: 44 }}
            className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-5 py-3 rounded-lg hover:border-white/20 hover:text-white/60 transition-all">
            GitHub
          </a>
          <a href={`mailto:${EMAIL}?subject=Resume%20Request`} style={{ color: 'rgba(255,255,255,0.38)', borderColor: 'rgba(255,255,255,0.08)', minHeight: 44 }}
            className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-5 py-3 rounded-lg hover:border-white/20 hover:text-white/60 transition-all">
            Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   /applications — Installed product library
══════════════════════════════════════════════════════════ */
const APPS = [
  { id:'ai',    name:'AI Platform',           icon:'⬡', desc:'Predictive intelligence, ML inference and NLP interfaces shipped to production.',          version:'v2.3.1', status:'STABLE', color:'#8b5cf6' },
  { id:'erp',   name:'ERP System',            icon:'⬢', desc:'Unified manufacturing and operations — orders, inventory, production and reporting.',       version:'v1.8.4', status:'STABLE', color:'#38bdf8' },
  { id:'ecom',  name:'E-Commerce Platform',   icon:'⬡', desc:'Headless storefronts with intelligent search, checkout optimisation and fulfilment.',      version:'v3.1.0', status:'STABLE', color:'#fb923c' },
  { id:'dash',  name:'Analytics Dashboard',   icon:'⬢', desc:'Live metrics and operational intelligence — revenue, orders and conversion in real time.',  version:'v2.0.2', status:'STABLE', color:'#22c55e' },
  { id:'admin', name:'Admin Portal',           icon:'⬡', desc:'Internal management tools for users, content, permissions and configuration.',             version:'v1.5.7', status:'STABLE', color:'#6d5dfc' },
  { id:'auto',  name:'Automation Engine',     icon:'⬢', desc:'Event-driven workflow orchestration that eliminates manual operational work.',              version:'v1.2.0', status:'BETA',   color:'#f59e0b' },
  { id:'saas',  name:'SaaS Product',          icon:'⬡', desc:'Multi-tenant cloud software built for scale from day one.',                                version:'v2.4.0', status:'STABLE', color:'#4F7CFF' },
  { id:'custom',name:'Custom Business Tool',  icon:'⬢', desc:'Specialised systems built around exact business processes that standard software cannot fit.',version:'v1.0.0', status:'STABLE', color:'#f87171' },
]

function AppTile({ app, index, inView }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      style={{ borderRadius: 10, padding: '16px', background: 'rgba(12,16,26,0.85)', border: `1px solid rgba(255,255,255,${hovered?'0.1':'0.06'})`, cursor: 'default', transition: 'border-color 0.25s', position: 'relative' }}
      initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -5 }}>
      <div style={{ height: 2, background: `linear-gradient(90deg,${app.color},transparent)`, borderRadius: 1, marginBottom: 14 }} />
      <div className="flex items-start justify-between mb-3">
        <div style={{ width: 36, height: 36, borderRadius: 8, background: `${app.color}18`, border: `1px solid ${app.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
          {app.icon}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
          <span style={{ fontSize: 7.5, padding: '2px 6px', borderRadius: 3, background: `${app.color}15`, color: app.color, border: `1px solid ${app.color}30`, fontFamily: 'monospace' }}>{app.status}</span>
          <span style={{ fontSize: 7, color: 'rgba(255,255,255,0.22)', fontFamily: 'monospace' }}>{app.version}</span>
        </div>
      </div>
      <p style={{ fontSize: '0.875rem', fontWeight: 600, color: app.color, marginBottom: 6, fontFamily: 'Syne,sans-serif', letterSpacing: '-0.01em' }}>{app.name}</p>
      <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.38)', lineHeight: 1.7 }}>{app.desc}</p>
    </motion.div>
  )
}

function ApplicationsSection({ onVisible }) {
  const [ref, inView] = useReveal(0.08)
  useEffect(() => { if (inView) onVisible(1) }, [inView, onVisible])

  return (
    <section id="applications" className="relative min-h-screen overflow-hidden px-5 sm:px-10 md:px-16 py-24"
      style={{ background: 'linear-gradient(180deg,#050816 0%,#0a0800 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(245,158,11,0.25),transparent)' }} />

      <div className="max-w-content mx-auto">
        <div ref={ref} className="mb-10">
          <Window path="/applications" accent="#f59e0b" inView={inView} delay={0.05}>
            <div style={{ padding: '16px 20px' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: 'rgba(245,158,11,0.6)' }}>Installed Applications</p>
                  <p className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)', letterSpacing: '-0.04em' }}>Product Library</p>
                </div>
                <div className="font-mono text-[9px]" style={{ color: 'rgba(255,255,255,0.25)', textAlign: 'right' }}>
                  <p>8 applications</p>
                  <p style={{ color: '#22c55e' }}>7 stable · 1 beta</p>
                </div>
              </div>
            </div>
          </Window>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {APPS.map((app, i) => <AppTile key={app.id} app={app} index={i} inView={inView} />)}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   /modules — Installed packages
══════════════════════════════════════════════════════════ */
const MODULES = [
  { name:'react',       version:'18.3.1',  cat:'frontend', color:'#61dafb', dep:['next','typescript'] },
  { name:'next',        version:'15.0.0',  cat:'frontend', color:'#e2e8f0', dep:['react','typescript','fastapi'] },
  { name:'typescript',  version:'5.4.0',   cat:'frontend', color:'#3178c6', dep:[] },
  { name:'python',      version:'3.12.0',  cat:'ai/ml',    color:'#3776ab', dep:['fastapi','tensorflow','pytorch'] },
  { name:'fastapi',     version:'0.115.0', cat:'backend',  color:'#009688', dep:['python','postgresql'] },
  { name:'postgresql',  version:'16.2',    cat:'database', color:'#336791', dep:['fastapi'] },
  { name:'docker',      version:'25.0.0',  cat:'infra',    color:'#2496ed', dep:['aws','azure'] },
  { name:'aws-sdk',     version:'3.x',     cat:'cloud',    color:'#ff9900', dep:['docker','next'] },
  { name:'azure-sdk',   version:'1.x',     cat:'cloud',    color:'#0078d4', dep:['docker'] },
  { name:'tensorflow',  version:'2.17.0',  cat:'ai/ml',    color:'#ff6f00', dep:['python'] },
]

const CAT_COLORS = { frontend:'#61dafb', 'ai/ml':'#8b5cf6', backend:'#009688', database:'#336791', infra:'#2496ed', cloud:'#ff9900' }

function ModulesSection({ onVisible }) {
  const [ref, inView] = useReveal(0.1)
  const [hovered, setHovered] = useState(null)
  useEffect(() => { if (inView) onVisible(2) }, [inView, onVisible])

  const deps = hovered ? MODULES.find(m => m.name === hovered)?.dep ?? [] : []

  return (
    <section id="modules" className="relative overflow-hidden px-5 sm:px-10 md:px-16 py-24"
      style={{ background: 'linear-gradient(180deg,#0a0800 0%,#001008 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(34,197,94,0.25),transparent)' }} />

      <div className="max-w-content mx-auto">
        <div ref={ref} className="mb-8">
          <Window path="/modules" accent="#22c55e" inView={inView}>
            <div style={{ padding: '16px 20px' }}>
              <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: 'rgba(34,197,94,0.6)' }}>System Packages</p>
              <p className="font-heading font-bold text-white mb-2" style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)', letterSpacing: '-0.04em' }}>Technology Modules</p>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.38)' }}>
                {hovered ? `Hover to see dependencies · ${hovered} selected` : 'Hover a package to highlight its dependencies'}
              </p>
            </div>
          </Window>
        </div>

        <motion.div style={{ background: 'rgba(0,10,4,0.85)', borderRadius: 10, border: '1px solid rgba(34,197,94,0.1)', overflow: 'hidden' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2, duration: 0.65 }}>
          {/* Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 0.7fr 0.8fr', padding: '8px 16px', borderBottom: '1px solid rgba(34,197,94,0.08)', background: 'rgba(34,197,94,0.03)' }}>
            {['Package','Version','Category','Status'].map(h => <span key={h} style={{ fontSize: 9, color: 'rgba(34,197,94,0.45)', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{h}</span>)}
          </div>
          {MODULES.map((mod, i) => {
            const isHov = hovered === mod.name
            const isDep = deps.includes(mod.name)
            const col   = CAT_COLORS[mod.cat] ?? '#4F7CFF'
            return (
              <motion.div key={mod.name}
                style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 0.7fr 0.8fr', padding: '9px 16px', borderBottom: i < MODULES.length-1 ? '1px solid rgba(34,197,94,0.05)' : 'none', alignItems: 'center', cursor: 'default', background: isHov ? 'rgba(34,197,94,0.06)' : isDep ? 'rgba(34,197,94,0.03)' : 'transparent', transition: 'background 0.2s' }}
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
                onMouseEnter={() => setHovered(mod.name)} onMouseLeave={() => setHovered(null)}>
                <div className="flex items-center gap-2.5">
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: isHov || isDep ? '#22c55e' : 'rgba(255,255,255,0.12)', flexShrink: 0, boxShadow: isHov ? '0 0 8px #22c55e' : 'none', transition: 'all 0.2s' }} />
                  <span style={{ fontSize: 11.5, fontFamily: 'monospace', fontWeight: isHov ? 600 : 400, color: isHov ? '#22c55e' : isDep ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.45)' }}>{mod.name}</span>
                </div>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.28)', fontFamily: 'monospace' }}>{mod.version}</span>
                <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 3, background: `${col}15`, color: col, fontFamily: 'monospace', border: `1px solid ${col}25`, width: 'fit-content' }}>{mod.cat}</span>
                <span style={{ fontSize: 9, color: '#22c55e', fontFamily: 'monospace' }}>✓ installed</span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   /runtime — Active processes (How I deliver)
══════════════════════════════════════════════════════════ */
const PROCESSES = [
  { pid:'P01', cmd:'/usr/bin/understand_problem',    status:'RUNNING',  time:'00:48:23', desc:'Map the business, understand the real problem — not just the described one.', col:'#22c55e' },
  { pid:'P02', cmd:'/usr/bin/design_architecture',   status:'RUNNING',  time:'00:32:11', desc:'Data models, service boundaries and infrastructure designed before any code.', col:'#4F7CFF' },
  { pid:'P03', cmd:'/usr/bin/engineer_platform',     status:'RUNNING',  time:'01:24:05', desc:'Clean, testable, documented code. Every module independent.', col:'#8b5cf6' },
  { pid:'P04', cmd:'/usr/bin/automate_everything',   status:'ACTIVE',   time:'00:15:33', desc:'Testing, deployment and monitoring automated from the first day.', col:'#f59e0b' },
  { pid:'P05', cmd:'/usr/bin/deploy_with_confidence',status:'RUNNING',  time:'00:08:42', desc:'Monitoring, rollback strategies, zero-downtime releases.', col:'#38bdf8' },
  { pid:'P06', cmd:'/usr/bin/scale_intelligently',   status:'WAITING',  time:'—',        desc:'Infrastructure that grows with usage without proportional cost.', col:'#d4c4a8' },
]

function RuntimeSection({ onVisible }) {
  const [ref, inView] = useReveal(0.1)
  const [expanded, setExpanded] = useState(null)
  useEffect(() => { if (inView) onVisible(3) }, [inView, onVisible])

  return (
    <section id="runtime" className="relative overflow-hidden px-5 sm:px-10 md:px-16 py-24"
      style={{ background: 'linear-gradient(180deg,#001008 0%,#040512 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(139,92,246,0.25),transparent)' }} />

      <div className="max-w-content mx-auto">
        <div ref={ref} className="mb-8">
          <Window path="/runtime" accent="#8b5cf6" inView={inView}>
            <div style={{ padding: '16px 20px' }}>
              <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: 'rgba(139,92,246,0.6)' }}>Active Processes</p>
              <p className="font-heading font-bold text-white mb-2" style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)', letterSpacing: '-0.04em' }}>Engineering Runtime</p>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.38)' }}>Click a process to expand the description.</p>
            </div>
          </Window>
        </div>

        <motion.div style={{ background: 'rgba(4,5,18,0.85)', borderRadius: 10, border: '1px solid rgba(139,92,246,0.1)', overflow: 'hidden' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2, duration: 0.65 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '0.6fr 2fr 0.8fr 0.7fr', padding: '8px 16px', borderBottom: '1px solid rgba(139,92,246,0.08)', background: 'rgba(139,92,246,0.04)' }}>
            {['PID','Command','Status','Time'].map(h => <span key={h} style={{ fontSize: 9, color: 'rgba(139,92,246,0.45)', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{h}</span>)}
          </div>
          {PROCESSES.map((proc, i) => (
            <div key={proc.pid}>
              <motion.div style={{ display: 'grid', gridTemplateColumns: '0.6fr 2fr 0.8fr 0.7fr', padding: '10px 16px', borderBottom: '1px solid rgba(139,92,246,0.05)', alignItems: 'center', cursor: 'pointer', background: expanded === proc.pid ? 'rgba(139,92,246,0.06)' : 'transparent', transition: 'background 0.2s' }}
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                onClick={() => setExpanded(expanded === proc.pid ? null : proc.pid)}>
                <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.28)', fontFamily: 'monospace' }}>{proc.pid}</span>
                <span style={{ fontSize: 10, fontFamily: 'monospace', color: expanded === proc.pid ? '#8b5cf6' : 'rgba(255,255,255,0.6)', fontWeight: expanded === proc.pid ? 600 : 400 }}>{proc.cmd}</span>
                <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 3, background: `${proc.col}18`, color: proc.col, fontFamily: 'monospace', border: `1px solid ${proc.col}25`, width: 'fit-content' }}>{proc.status}</span>
                <span style={{ fontSize: 9, color: proc.status === 'WAITING' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.35)', fontFamily: 'monospace' }}>{proc.time}</span>
              </motion.div>
              <AnimatePresence>
                {expanded === proc.pid && (
                  <motion.div style={{ padding: '10px 16px 12px 48px', borderBottom: '1px solid rgba(139,92,246,0.08)', background: 'rgba(139,92,246,0.04)' }}
                    initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.50)', lineHeight: 1.75 }}>{proc.desc}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   /mission-control — Focus, vision, ProjectPilot
══════════════════════════════════════════════════════════ */
const MISSIONS = [
  { name:'ProjectPilot Platform',          status:'LIVE',     progress:88, note:'AI-powered delivery pipeline',              col:'#d4c4a8' },
  { name:'ERP Enterprise Module',          status:'SHIPPING', progress:94, note:'Manufacturing analytics layer',              col:'#f59e0b' },
  { name:'Zarlss SaaS Platform',           status:'BUILDING', progress:72, note:'Real-time collaboration system',             col:'#38bdf8' },
  { name:'AI Automation Engine',           status:'R&D',      progress:60, note:'Agent orchestration for operations',         col:'#8b5cf6' },
]

function MissionControlSection({ onVisible }) {
  const [ref, inView] = useReveal(0.1)
  useEffect(() => { if (inView) onVisible(4) }, [inView, onVisible])

  return (
    <section id="mission-control" className="relative overflow-hidden px-5 sm:px-10 md:px-16 py-24"
      style={{ background: 'linear-gradient(180deg,#040512 0%,#060408 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(212,196,168,0.3),transparent)' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 55% 40% at 50% 40%,rgba(212,196,168,0.03) 0%,transparent 70%)' }} aria-hidden />

      <div className="max-w-content mx-auto">
        <div ref={ref} className="mb-8">
          <Window path="/mission-control" accent="#d4c4a8" inView={inView}>
            <div style={{ padding: '16px 20px' }}>
              <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: 'rgba(212,196,168,0.6)' }}>Mission Control</p>
              <p className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)', letterSpacing: '-0.04em' }}>Current Operations</p>
            </div>
          </Window>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Active missions */}
          <motion.div style={{ background: 'rgba(6,4,8,0.85)', borderRadius: 10, border: '1px solid rgba(212,196,168,0.1)', overflow: 'hidden' }}
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2, duration: 0.65 }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(212,196,168,0.07)' }}>
              <span style={{ fontSize: 9, color: 'rgba(212,196,168,0.5)', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Active Builds</span>
            </div>
            {MISSIONS.map((m, i) => (
              <motion.div key={m.name} style={{ padding: '12px 16px', borderBottom: i < MISSIONS.length-1 ? '1px solid rgba(212,196,168,0.05)' : 'none' }}
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 9, fontWeight: 600, color: 'rgba(250,249,246,0.7)' }}>{m.name}</span>
                  <span style={{ fontSize: 7.5, padding: '1.5px 6px', borderRadius: 3, background: `${m.col}18`, color: m.col, fontFamily: 'monospace', border: `1px solid ${m.col}28` }}>{m.status}</span>
                </div>
                <p style={{ fontSize: 7.5, color: 'rgba(255,255,255,0.28)', marginBottom: 6, fontFamily: 'monospace' }}>{m.note}</p>
                <div style={{ height: 2.5, borderRadius: 2, background: 'rgba(255,255,255,0.05)' }}>
                  <motion.div style={{ height: '100%', borderRadius: 2, background: `linear-gradient(90deg,${m.col},${m.col}55)` }}
                    initial={{ width: 0 }} animate={inView ? { width: `${m.progress}%` } : {}} transition={{ duration: 1.2, delay: 0.4 + i * 0.1, ease }} />
                </div>
                <span style={{ fontSize: 7, color: m.col, fontFamily: 'monospace', float: 'right', marginTop: 2 }}>{m.progress}%</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Vision + ProjectPilot */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <motion.div style={{ flex: 1, background: 'rgba(6,4,8,0.85)', borderRadius: 10, border: '1px solid rgba(212,196,168,0.1)', padding: '20px' }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3, duration: 0.65 }}>
              <p className="font-mono text-[8px] uppercase tracking-widest mb-4" style={{ color: 'rgba(212,196,168,0.5)' }}>Vision Statement</p>
              <p className="font-heading font-bold text-white mb-4" style={{ fontSize: 'clamp(1rem,1.6vw,1.25rem)', letterSpacing: '-0.025em', lineHeight: 1.35 }}>
                Software companies should be built, not just software.
              </p>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.38)', lineHeight: 1.85 }}>
                ProjectPilot exists because businesses deserve engineering quality without enterprise bureaucracy. Every product here is a step toward that.
              </p>
              <a href={PP} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 16, fontSize: 10, color: 'rgba(212,196,168,0.6)', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                className="hover:text-[#d4c4a8] transition-colors">
                OPEN PROJECTPILOT ↗
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   /connect — Network interfaces
══════════════════════════════════════════════════════════ */
const CONNECTIONS = [
  { protocol:'SMTP',  address:EMAIL,   label:'Email',    desc:'Direct line for project discussions',   col:'#4F7CFF', href:`mailto:${EMAIL}` },
  { protocol:'HTTPS', address:'github.com/Skmairaj456',label:'GitHub',desc:'Repositories and open work',col:'#22c55e',href:GITHUB,ext:true },
  { protocol:'HTTPS', address:'linkedin.com/in/mairaj-shaik',label:'LinkedIn',desc:'Professional network',col:'#38bdf8',href:LINKEDIN,ext:true },
  { protocol:'HTTPS', address:'projectpilot.co.in',label:'ProjectPilot',desc:'The studio',col:'#d4c4a8',href:PP,ext:true },
]

function ConnectSection({ onVisible }) {
  const [ref, inView] = useReveal(0.15)
  useEffect(() => { if (inView) onVisible(5) }, [inView, onVisible])

  return (
    <section id="connect" className="relative overflow-hidden px-5 sm:px-10 md:px-16 py-24"
      style={{ background: 'linear-gradient(180deg,#060408 0%,#030508 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(79,124,255,0.3),transparent)' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 55% 40% at 50% 50%,rgba(79,124,255,0.05) 0%,transparent 70%)' }} aria-hidden />

      <div className="max-w-content mx-auto">
        <div ref={ref} className="mb-8">
          <Window path="/connect" accent="#4F7CFF" inView={inView}>
            <div style={{ padding: '16px 20px' }}>
              <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: 'rgba(79,124,255,0.6)' }}>Network Interfaces</p>
              <p className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)', letterSpacing: '-0.04em' }}>Establish Connection</p>
            </div>
          </Window>
        </div>

        <motion.div style={{ textAlign: 'center', marginBottom: 40 }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.15, ease }}>
          {["Have a product", "worth building?"].map((line, i) => (
            <div key={i} style={{ overflow: 'hidden' }}>
              <motion.p className="font-heading font-bold text-white leading-none"
                style={{ fontSize: 'clamp(2.5rem,7vw,6.5rem)', letterSpacing: '-0.055em', color: i === 1 ? 'rgba(255,255,255,0.22)' : '#faf9f6' }}
                initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.0, ease, delay: i * 0.07 }}>
                {line}
              </motion.p>
            </div>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONNECTIONS.map((conn, i) => (
            <motion.a key={conn.protocol + conn.address} href={conn.href} target={conn.ext ? '_blank' : undefined} rel={conn.ext ? 'noopener noreferrer' : undefined}
              style={{ borderRadius: 10, padding: '16px', background: 'rgba(8,10,22,0.85)', border: `1px solid rgba(255,255,255,0.07)`, display: 'block', textDecoration: 'none' }}
              initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.07, ease }}
              whileHover={{ y: -4, borderColor: `${conn.col}44`, transition: { duration: 0.25 } }}>
              <div style={{ height: 2, background: `linear-gradient(90deg,${conn.col},transparent)`, borderRadius: 1, marginBottom: 12 }} />
              <span style={{ fontSize: 7.5, padding: '2px 6px', borderRadius: 3, background: `${conn.col}18`, color: conn.col, fontFamily: 'monospace', border: `1px solid ${conn.col}30` }}>{conn.protocol}</span>
              <p style={{ fontSize: '0.875rem', fontWeight: 700, color: conn.col, margin: '8px 0 4px', fontFamily: 'Syne,sans-serif' }}>{conn.label}</p>
              <p style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace', marginBottom: 6, wordBreak: 'break-all' }}>{conn.address}</p>
              <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.65 }}>{conn.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   ROOT
══════════════════════════════════════════════════════════ */
export default function MairajOS() {
  const [booted, setBooted]   = useState(false)
  const [activeSection, setActiveSection] = useState(0)
  const [currentPath, setCurrentPath]     = useState('/user/profile')

  const PATHS = ['/user/profile','/applications','/modules','/runtime','/mission-control','/connect']

  const setSection = useCallback((n) => {
    setActiveSection(n)
    setCurrentPath(PATHS[n])
  }, [])

  return (
    <div className="font-sans antialiased" style={{ background: '#030508', color: '#fff', overflowX: 'hidden' }}>
      {/* Boot screen */}
      <AnimatePresence>
        {!booted && <BootScreen key="boot" onComplete={() => setBooted(true)} />}
      </AnimatePresence>

      {booted && (
        <>
          <StatusBar currentPath={currentPath} />
          <SectionNavigator active={activeSection} />
          <main style={{ paddingTop: 32 }}>
            <ProfileSection    onVisible={setSection} />
            <ApplicationsSection onVisible={setSection} />
            <ModulesSection    onVisible={setSection} />
            <RuntimeSection    onVisible={setSection} />
            <MissionControlSection onVisible={setSection} />
            <ConnectSection    onVisible={setSection} />
          </main>
          <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '16px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(3,5,8,0.98)' }}>
            <span className="font-mono text-[9px]" style={{ color: 'rgba(255,255,255,0.2)' }}>MAIRAJ OS v1.0.0 · {new Date().getFullYear()}</span>
            <span className="font-mono text-[9px]" style={{ color: 'rgba(255,255,255,0.18)' }}>All systems operational</span>
          </footer>
        </>
      )}
    </div>
  )
}
