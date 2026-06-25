/**
 * THE DIGITAL FOUNDRY
 *
 * Five interconnected rooms. One journey.
 * The visitor walks through the workshop where software is
 * imagined, engineered, tested, deployed and shipped.
 *
 * Room 01 · Blueprint Room  — Introduction + wireframe sketches
 * Room 02 · Engineering Bay — Products under construction
 * Room 03 · Testing Lab     — Systems coming to life
 * Room 04 · Deployment Center — Infrastructure and pipelines
 * Room 05 · Mission Control   — Current focus, vision, contact
 */

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useDevice } from '../../portfolio/hooks/useDevice'

const PROFILE_EMAIL   = 'skmairaj04@gmail.com'
const PROFILE_GITHUB  = 'https://github.com/Skmairaj456'
const PROFILE_PP      = 'https://projectpilot.co.in'
const PROFILE_LINKEDIN = 'https://www.linkedin.com/in/mairaj-shaik'

const ease = [0.22, 1, 0.36, 1]

function useReveal(amount = 0.12) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount })
  return [ref, inView]
}

/* ═══════════════════════════════════════════════════════════
   ROOM ENTRY SIGN — each room announces itself
═══════════════════════════════════════════════════════════ */
function RoomSign({ number, name, color, inView }) {
  return (
    <motion.div className="flex items-center gap-4 mb-10 sm:mb-12"
      initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, ease }}>
      <div className="h-px flex-1" style={{ background: `linear-gradient(90deg,transparent,${color}40)`, maxWidth: 40 }} />
      <span className="font-mono text-[9px] uppercase tracking-[0.45em]" style={{ color: `${color}80` }}>ROOM {number}</span>
      <div className="w-1.5 h-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
      <span className="font-mono text-[9px] uppercase tracking-[0.35em]" style={{ color: `${color}65` }}>{name}</span>
      <div className="h-px flex-1" style={{ background: `linear-gradient(90deg,${color}40,transparent)`, maxWidth: 60 }} />
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════
   BUILDING NAVIGATOR — fixed right side
═══════════════════════════════════════════════════════════ */
const ROOMS = [
  { n:'01', label:'Blueprint Room',    color:'#0ea5e9' },
  { n:'02', label:'Engineering Bay',   color:'#f59e0b' },
  { n:'03', label:'Testing Lab',       color:'#22c55e' },
  { n:'04', label:'Deployment Center', color:'#8b5cf6' },
  { n:'05', label:'Mission Control',   color:'#d4c4a8' },
]

function BuildingNavigator({ active }) {
  const { mobile } = useDevice()
  if (mobile) return null
  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 pointer-events-none select-none">
      {ROOMS.map((room, i) => {
        const isActive = active === i
        return (
          <div key={room.n} className="flex items-center justify-end gap-2.5">
            <motion.span className="font-mono text-[8px] uppercase tracking-widest" style={{ color: isActive ? room.color : 'rgba(255,255,255,0.15)' }}
              animate={{ opacity: isActive ? 1 : 0 }} transition={{ duration: 0.4 }}>
              {room.label}
            </motion.span>
            <motion.div className="rounded-full" style={{ background: isActive ? room.color : 'rgba(255,255,255,0.15)', boxShadow: isActive ? `0 0 8px ${room.color}` : 'none' }}
              animate={{ width: isActive ? 8 : 5, height: isActive ? 8 : 5 }} transition={{ duration: 0.4 }} />
          </div>
        )
      })}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   ROOM 01 · BLUEPRINT ROOM
   The drafting table. Ideas exist here before code.
═══════════════════════════════════════════════════════════ */

function BlueprintWireframe({ top, right, left, bottom, w, h, delay, rows = 3 }) {
  return (
    <motion.div className="absolute pointer-events-none"
      style={{ top, right, left, bottom, width: w, height: h, border: '1px solid rgba(14,165,233,0.2)', borderRadius: 4 }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: [0, 0.6, 0.4], y: [0, -8, 0] }}
      transition={{ opacity: { delay, duration: 1.2 }, y: { delay: delay + 0.8, duration: 4.5, repeat: Infinity, ease: 'easeInOut' } }}>
      <div style={{ margin: 8 }}>
        <div style={{ height: 4, borderRadius: 2, background: 'rgba(14,165,233,0.18)', marginBottom: 6 }} />
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} style={{ height: 3, borderRadius: 2, background: 'rgba(14,165,233,0.1)', marginBottom: 4, width: `${70 + i * 10}%` }} />
        ))}
        {h > 100 && (
          <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
            {[40, 35, 25].map((w, i) => (
              <div key={i} style={{ width: `${w}%`, height: 16, borderRadius: 2, border: '1px solid rgba(14,165,233,0.15)', background: 'rgba(14,165,233,0.04)' }} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

function BlueprintRoom({ onVisible }) {
  const [ref, inView] = useReveal(0.2)
  const { mobile } = useDevice()

  useEffect(() => { if (inView) onVisible(0) }, [inView, onVisible])

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }
  const up = { hidden: { opacity: 0, y: 22, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } } }

  return (
    <section className="relative min-h-screen overflow-hidden px-5 sm:px-10 md:px-16 py-24 sm:py-32"
      style={{
        background: '#050e1e',
        backgroundImage: 'linear-gradient(rgba(14,165,233,0.055) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,0.055) 1px,transparent 1px)',
        backgroundSize: '48px 48px',
      }}>
      {/* Blueprint glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 20% 50%,rgba(14,165,233,0.06) 0%,transparent 70%)' }} aria-hidden />

      {/* Floating wireframe sketches */}
      {!mobile && (
        <>
          <BlueprintWireframe top="10%" right="3%" w={220} h={140} delay={0.8} rows={4} />
          <BlueprintWireframe top="35%" right="8%" w={160} h={100} delay={1.2} rows={2} />
          <BlueprintWireframe top="60%" right="2%" w={180} h={180} delay={1.6} rows={5} />
          <BlueprintWireframe top="15%" right="28%" w={110} h={80} delay={2.0} rows={2} />
        </>
      )}

      {/* Character */}
      {!mobile && (
        <motion.div className="absolute right-0 bottom-0 pointer-events-none" style={{ height: 'min(90vh,700px)', zIndex: 2 }}
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 0.92, x: 0 }} transition={{ delay: 0.5, duration: 1.2, ease }}>
          <motion.img src="/founder-v2.png" alt="Mairaj Shaik" draggable={false} className="h-full w-auto object-contain select-none"
            style={{ filter: 'drop-shadow(0 0 60px rgba(14,165,233,0.20)) drop-shadow(0 20px 50px rgba(14,165,233,0.12))' }}
            animate={{ y: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }} />
        </motion.div>
      )}

      <div ref={ref} className="relative z-10 max-w-[640px]">
        <RoomSign number="01" name="Blueprint Room" color="#0ea5e9" inView={inView} />

        <motion.div variants={container} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          <motion.p variants={up} className="font-mono uppercase mb-6" style={{ fontSize: '0.6rem', letterSpacing: '0.42em', color: 'rgba(14,165,233,0.6)' }}>
            FOUNDRY_ENTRANCE.init()
          </motion.p>

          {['MAIRAJ', 'SHAIK'].map((word, wi) => (
            <div key={word} style={{ overflow: 'hidden' }}>
              <motion.h1 className="font-heading font-bold leading-none" style={{ fontSize: 'clamp(4rem,10vw,9.5rem)', letterSpacing: '-0.055em', color: '#f0f8ff' }}
                initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.1, ease, delay: 0.2 + wi * 0.08 }}>
                {word}
              </motion.h1>
            </div>
          ))}

          <motion.div variants={up} className="flex flex-wrap gap-x-5 gap-y-1 mt-5 mb-5">
            {['AI Engineer', 'Full Stack Engineer', 'Founder'].map((r, i) => (
              <span key={r} className="font-heading font-semibold" style={{ fontSize: 'clamp(0.9rem,1.9vw,1.45rem)', letterSpacing: '-0.02em', color: i === 0 ? 'rgba(14,165,233,0.9)' : 'rgba(240,248,255,0.28)' }}>{r}</span>
            ))}
          </motion.div>

          <motion.p variants={up} className="font-sans leading-relaxed mb-9 max-w-[40ch]" style={{ fontSize: 'clamp(0.8rem,1.1vw,0.95rem)', color: 'rgba(240,248,255,0.40)', lineHeight: 1.8 }}>
            I design and build production-ready software products — from AI-powered applications and business platforms to scalable backend systems and automation solutions.
          </motion.p>

          <motion.div variants={up} className="flex flex-wrap gap-3">
            <a href="#engineering-bay" className="inline-flex items-center font-heading font-semibold text-[11px] tracking-widest uppercase px-6 py-3 rounded-lg transition-all" style={{ minHeight: 44, background: '#0ea5e9', color: '#030d18' }}>
              Enter the Foundry
            </a>
            <a href={`mailto:${PROFILE_EMAIL}`} className="inline-flex items-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-6 py-3 rounded-lg transition-all" style={{ minHeight: 44, color: 'rgba(14,165,233,0.65)', borderColor: 'rgba(14,165,233,0.25)' }}>
              Contact Me
            </a>
            <a href={PROFILE_GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center font-heading font-semibold text-[11px] tracking-widest uppercase border px-5 py-3 rounded-lg transition-all" style={{ minHeight: 44, color: 'rgba(240,248,255,0.35)', borderColor: 'rgba(255,255,255,0.08)' }}>
              GitHub
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   ROOM 02 · ENGINEERING BAY
   Six open workstations. Software under construction.
═══════════════════════════════════════════════════════════ */
const WORKSTATIONS = [
  { id:'ai',    label:'AI Platform',        emoji:'🤖', status:'BUILDING', progress:78, task:'training.inference_pipeline()', stack:['Python','TensorFlow','FastAPI'], color:'#8b5cf6' },
  { id:'erp',   label:'ERP System',         emoji:'⚙️', status:'ACTIVE',   progress:94, task:'sync.inventory_ledger(now)',    stack:['React','FastAPI','PostgreSQL'],  color:'#38bdf8' },
  { id:'biz',   label:'Business Platform',  emoji:'📊', status:'BUILDING', progress:71, task:'render.dashboard_module()',     stack:['Next.js','TypeScript','Node'],   color:'#f59e0b' },
  { id:'auto',  label:'Automation Engine',  emoji:'⚡', status:'TESTING',  progress:88, task:'orchestrate.workflow(triggers)',stack:['Python','Redis','FastAPI'],      color:'#4ade80' },
  { id:'ecom',  label:'E-Commerce Store',   emoji:'🛒', status:'ACTIVE',   progress:96, task:'checkout.process_order(cart)',  stack:['Next.js','Stripe','Postgres'],   color:'#fb923c' },
  { id:'admin', label:'Admin Portal',       emoji:'🔐', status:'BUILDING', progress:65, task:'auth.rbac_middleware(req)',     stack:['React','FastAPI','PostgreSQL'],  color:'#e879f9' },
]

function Workstation({ ws, index }) {
  const [ref, inView] = useReveal(0.15)

  return (
    <motion.div ref={ref}
      style={{ borderRadius: 10, overflow: 'hidden', border: `1px solid rgba(245,158,11,0.12)`, background: 'rgba(13,10,0,0.95)' }}
      initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: (index % 3) * 0.08, ease }}
      whileHover={{ y: -4, borderColor: `${ws.color}44`, transition: { duration: 0.25 } }}>
      {/* Terminal header */}
      <div style={{ padding: '7px 12px', borderBottom: '1px solid rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(20,15,0,0.8)' }}>
        {['#ff5f57','#ffbd2e','#28c840'].map((c,i) => <span key={i} style={{ width:7,height:7,borderRadius:'50%',background:c,display:'block',flexShrink:0 }} />)}
        <span style={{ fontSize: 8.5, color: 'rgba(245,158,11,0.7)', fontFamily: 'monospace', marginLeft: 4 }}>{ws.emoji} {ws.label}</span>
        <span style={{ marginLeft: 'auto', fontSize: 7.5, padding: '1.5px 6px', borderRadius: 3, fontFamily: 'monospace', background: `${ws.color}18`, color: ws.color, border: `1px solid ${ws.color}33` }}>{ws.status}</span>
      </div>
      {/* Body */}
      <div style={{ padding: '12px', fontFamily: 'monospace' }}>
        <div style={{ fontSize: 8, color: 'rgba(245,158,11,0.4)', marginBottom: 6 }}>
          <span style={{ color: 'rgba(34,197,94,0.7)' }}>●</span> {ws.task}
        </div>
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
            <span style={{ fontSize: 7.5, color: 'rgba(255,255,255,0.28)' }}>BUILD PROGRESS</span>
            <span style={{ fontSize: 8, color: ws.color, fontWeight: 700 }}>{ws.progress}%</span>
          </div>
          <div style={{ height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.06)' }}>
            <motion.div style={{ height: '100%', borderRadius: 2, background: ws.color }}
              initial={{ width: 0 }} animate={inView ? { width: `${ws.progress}%` } : {}} transition={{ duration: 1.2, delay: 0.3, ease }} />
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {ws.stack.map(t => <span key={t} style={{ fontSize: 7.5, padding: '1.5px 5px', borderRadius: 3, background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.30)', border: '1px solid rgba(255,255,255,0.06)' }}>{t}</span>)}
        </div>
      </div>
    </motion.div>
  )
}

function EngineeringBay({ onVisible }) {
  const [ref, inView] = useReveal(0.1)
  useEffect(() => { if (inView) onVisible(1) }, [inView, onVisible])

  return (
    <section id="engineering-bay" className="relative min-h-screen overflow-hidden px-5 sm:px-10 md:px-16 py-24 sm:py-32"
      style={{ background: 'linear-gradient(180deg,#0d0900 0%,#0d0d00 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 30%,rgba(245,158,11,0.04) 0%,transparent 65%)' }} aria-hidden />
      {/* Amber floor strip */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(245,158,11,0.3),transparent)' }} />

      <div className="max-w-content mx-auto">
        <div ref={ref}>
          <RoomSign number="02" name="Engineering Bay" color="#f59e0b" inView={inView} />
          <motion.div style={{ overflow: 'hidden' }} className="mb-4">
            <motion.h2 className="font-heading font-bold leading-none" style={{ fontSize: 'clamp(2rem,5.5vw,5rem)', letterSpacing: '-0.045em', color: '#fff8f0' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.0, ease }}>
              Under construction.
            </motion.h2>
          </motion.div>
          <motion.p className="font-sans mb-10 max-w-[44ch]" style={{ fontSize: 'clamp(0.8rem,1.05vw,0.92rem)', color: 'rgba(255,248,240,0.38)', lineHeight: 1.8 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            Six active workstations. Each one a different category of software. Every session active, every pipeline running.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORKSTATIONS.map((ws, i) => <Workstation key={ws.id} ws={ws} index={i} />)}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   ROOM 03 · TESTING LAB
   Systems coming to life. Live interfaces. Active data.
═══════════════════════════════════════════════════════════ */
function AIConversation({ active }) {
  const messages = [
    { role: 'user', text: 'Analyse Q3 leads. Show top conversion signals.' },
    { role: 'ai',   text: 'Processing 847 records... Found 94 high-intent leads. Top signal: 3+ product page visits within 48hrs. Confidence: 94%.' },
  ]
  const [typingDone, setTypingDone] = useState(false)
  useEffect(() => { if (active) { const t = setTimeout(() => setTypingDone(true), 2000); return () => clearTimeout(t) } }, [active])

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: 12, gap: 8, background: 'rgba(0,10,2,0.95)', borderRadius: 8, border: '1px solid rgba(34,197,94,0.15)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingBottom: 8, borderBottom: '1px solid rgba(34,197,94,0.1)' }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', animation: 'pulse 2s infinite' }} />
        <span style={{ fontSize: 8, fontFamily: 'monospace', color: 'rgba(34,197,94,0.7)', letterSpacing: '0.1em' }}>AI PLATFORM · LIVE SESSION</span>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {messages.map((m, i) => (
          <motion.div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}
            initial={{ opacity: 0, y: 6 }} animate={active ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.6, duration: 0.5 }}>
            <div style={{ maxWidth: '85%', padding: '5px 9px', borderRadius: m.role === 'user' ? '8px 8px 2px 8px' : '8px 8px 8px 2px', background: m.role === 'user' ? '#22c55e' : 'rgba(34,197,94,0.08)', border: m.role === 'ai' ? '1px solid rgba(34,197,94,0.2)' : 'none', fontSize: 8.5, color: m.role === 'user' ? '#fff' : 'rgba(220,255,220,0.75)', lineHeight: 1.55 }}>
              {m.text}
            </div>
          </motion.div>
        ))}
        {active && !typingDone && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ padding: '5px 9px', borderRadius: '8px 8px 8px 2px', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)' }}>
              {['·','·','·'].map((d, i) => (
                <motion.span key={i} style={{ fontSize: 12, color: '#22c55e', marginRight: 2 }}
                  animate={{ opacity: [0, 1, 0] }} transition={{ delay: i * 0.3, duration: 1, repeat: Infinity }}>{d}</motion.span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function LiveChart({ active }) {
  const bars = [62, 45, 78, 55, 91, 73, 88]
  const labels = ['M','T','W','T','F','S','S']
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: 12, background: 'rgba(0,10,2,0.95)', borderRadius: 8, border: '1px solid rgba(34,197,94,0.15)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, paddingBottom: 8, borderBottom: '1px solid rgba(34,197,94,0.1)' }}>
        <span style={{ fontSize: 8, fontFamily: 'monospace', color: 'rgba(34,197,94,0.7)', letterSpacing: '0.1em' }}>ANALYTICS · LIVE DATA</span>
        <span style={{ fontSize: 7.5, color: '#22c55e', fontFamily: 'monospace' }}>STREAMING</span>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        {[['Revenue','$124k'],['Orders','847'],['Conv.','3.8%']].map(([l,v]) => (
          <div key={l} style={{ flex: 1, padding: '5px 6px', borderRadius: 5, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.12)' }}>
            <div style={{ fontSize: 6.5, color: 'rgba(34,197,94,0.5)', fontFamily: 'monospace' }}>{l}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#22c55e', lineHeight: 1 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 50 }}>
          {bars.map((h, i) => (
            <motion.div key={i} style={{ flex: 1, borderRadius: '2px 2px 0 0', background: i === 5 ? '#22c55e' : 'rgba(34,197,94,0.25)' }}
              initial={{ height: 0 }} animate={active ? { height: `${h}%` } : {}} transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
          {labels.map(l => <span key={l} style={{ fontSize: 6.5, color: 'rgba(34,197,94,0.4)', fontFamily: 'monospace' }}>{l}</span>)}
        </div>
      </div>
    </div>
  )
}

function LiveDataTable({ active }) {
  const rows = [['INV-2041','Apex Mfg','$42,800','Verified'],['INV-2040','Vance Ltd','$18,200','Processing'],['INV-2039','RedLine Co','$9,500','Shipped']]
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: 12, background: 'rgba(0,10,2,0.95)', borderRadius: 8, border: '1px solid rgba(34,197,94,0.15)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, paddingBottom: 8, borderBottom: '1px solid rgba(34,197,94,0.1)' }}>
        <span style={{ fontSize: 8, fontFamily: 'monospace', color: 'rgba(34,197,94,0.7)', letterSpacing: '0.1em' }}>ERP SYSTEM · LIVE</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e', animation: 'pulse 1.5s infinite' }} />
          <span style={{ fontSize: 7.5, color: '#22c55e', fontFamily: 'monospace' }}>3 ACTIVE</span>
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr 0.9fr 0.8fr', padding: '4px 0', borderBottom: '1px solid rgba(34,197,94,0.08)' }}>
          {['ID','Client','Amount','Status'].map(h => <span key={h} style={{ fontSize: 7, color: 'rgba(34,197,94,0.4)', fontFamily: 'monospace' }}>{h}</span>)}
        </div>
        {rows.map(([id,c,a,s],i) => (
          <motion.div key={id} style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr 0.9fr 0.8fr', padding: '6px 0', borderBottom: '1px solid rgba(34,197,94,0.05)', alignItems: 'center' }}
            initial={{ opacity: 0 }} animate={active ? { opacity: 1 } : {}} transition={{ delay: 0.2 + i*0.15, duration: 0.5 }}>
            <span style={{ fontSize: 8, color: 'rgba(34,197,94,0.6)', fontFamily: 'monospace' }}>{id}</span>
            <span style={{ fontSize: 8, color: 'rgba(220,255,220,0.55)' }}>{c}</span>
            <span style={{ fontSize: 8.5, fontWeight: 700, color: '#22c55e' }}>{a}</span>
            <span style={{ fontSize: 7.5, padding: '2px 5px', borderRadius: 3, background: 'rgba(34,197,94,0.12)', color: '#22c55e', fontFamily: 'monospace', border: '1px solid rgba(34,197,94,0.2)' }}>{s}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function TestingLab({ onVisible }) {
  const [ref, inView] = useReveal(0.1)
  useEffect(() => { if (inView) onVisible(2) }, [inView, onVisible])

  return (
    <section id="testing-lab" className="relative min-h-screen overflow-hidden px-5 sm:px-10 md:px-16 py-24 sm:py-32"
      style={{ background: 'linear-gradient(180deg,#001208 0%,#001a0a 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 35% at 50% 20%,rgba(34,197,94,0.05) 0%,transparent 65%)' }} aria-hidden />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(34,197,94,0.35),transparent)' }} />

      <div className="max-w-content mx-auto">
        <div ref={ref}>
          <RoomSign number="03" name="Testing Lab" color="#22c55e" inView={inView} />
          <motion.div style={{ overflow: 'hidden' }} className="mb-4">
            <motion.h2 className="font-heading font-bold leading-none" style={{ fontSize: 'clamp(2rem,5.5vw,5rem)', letterSpacing: '-0.045em', color: '#f0fff4' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.0, ease }}>
              Systems coming to life.
            </motion.h2>
          </motion.div>
          <motion.p className="font-sans mb-10 max-w-[44ch]" style={{ fontSize: 'clamp(0.8rem,1.05vw,0.92rem)', color: 'rgba(240,255,244,0.38)', lineHeight: 1.8 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            Three screens. Three systems. Live data flowing. Everything built and verified before deployment.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { el: <AIConversation active={inView} />, label: 'AI PLATFORM · SESSION 14' },
            { el: <LiveChart active={inView} />,      label: 'ANALYTICS · WEEKLY REPORT' },
            { el: <LiveDataTable active={inView} />,  label: 'ERP SYSTEM · ORDERS LIVE' },
          ].map((panel, i) => (
            <motion.div key={i} style={{ height: 'clamp(220px,30vh,280px)', borderRadius: 10, overflow: 'hidden' }}
              initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1, duration: 0.65, ease }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}>
              {panel.el}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   ROOM 04 · DEPLOYMENT CENTER
   The pipeline. From commit to production.
═══════════════════════════════════════════════════════════ */
const PIPELINE = [
  { id:'git',     label:'Commit',   icon:'⬢', desc:'Code pushed',      color:'#8b5cf6' },
  { id:'build',   label:'Build',    icon:'⬡', desc:'Docker build',     color:'#4F7CFF' },
  { id:'test',    label:'Test',     icon:'⬢', desc:'Suite passing',    color:'#38bdf8' },
  { id:'push',    label:'Push',     icon:'⬡', desc:'Registry pushed',  color:'#22c55e' },
  { id:'deploy',  label:'Deploy',   icon:'⬢', desc:'AWS ECS rolling',  color:'#f59e0b' },
  { id:'monitor', label:'Monitor',  icon:'⬡', desc:'Metrics healthy',  color:'#22c55e' },
]

const INFRA = [
  { label:'FastAPI',        detail:'8 instances · 98ms avg',    status:'HEALTHY', col:'#22c55e' },
  { label:'PostgreSQL',     detail:'3 replicas · 1.2ms query',  status:'HEALTHY', col:'#22c55e' },
  { label:'Redis Cache',    detail:'Hit rate 94% · 0.1ms',      status:'HEALTHY', col:'#22c55e' },
  { label:'Next.js CDN',    detail:'Global · 23ms p99',         status:'SCALING', col:'#f59e0b' },
  { label:'ML Inference',   detail:'GPU cluster · 120ms avg',   status:'HEALTHY', col:'#22c55e' },
  { label:'Worker Queue',   detail:'0 pending · 847/hr',        status:'HEALTHY', col:'#22c55e' },
]

function DeploymentCenter({ onVisible }) {
  const [ref, inView] = useReveal(0.1)
  useEffect(() => { if (inView) onVisible(3) }, [inView, onVisible])

  return (
    <section id="deployment-center" className="relative min-h-screen overflow-hidden px-5 sm:px-10 md:px-16 py-24 sm:py-32"
      style={{ background: 'linear-gradient(180deg,#050818 0%,#070520 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 65% 40% at 50% 30%,rgba(139,92,246,0.06) 0%,transparent 65%)' }} aria-hidden />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(139,92,246,0.35),transparent)' }} />

      <div className="max-w-content mx-auto">
        <div ref={ref}>
          <RoomSign number="04" name="Deployment Center" color="#8b5cf6" inView={inView} />
          <motion.div style={{ overflow: 'hidden' }} className="mb-4">
            <motion.h2 className="font-heading font-bold leading-none" style={{ fontSize: 'clamp(2rem,5.5vw,5rem)', letterSpacing: '-0.045em', color: '#f0eeff' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.0, ease }}>
              Code to production.
            </motion.h2>
          </motion.div>
          <motion.p className="font-sans mb-12 max-w-[44ch]" style={{ fontSize: 'clamp(0.8rem,1.05vw,0.92rem)', color: 'rgba(240,236,255,0.38)', lineHeight: 1.8 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            Every system running here was shipped with confidence. Monitored, load-tested and deployed with rollback strategies in place.
          </motion.p>
        </div>

        {/* Pipeline */}
        <div className="mb-12 overflow-x-auto">
          <div style={{ display: 'flex', alignItems: 'center', gap: 0, minWidth: 'max-content', padding: '0 4px' }}>
            {PIPELINE.map((step, i) => (
              <div key={step.id} style={{ display: 'flex', alignItems: 'center' }}>
                <motion.div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 8px' }}
                  initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease }}>
                  <motion.div style={{ width: 44, height: 44, borderRadius: 10, background: `${step.color}15`, border: `1.5px solid ${step.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, marginBottom: 6 }}
                    animate={inView ? { boxShadow: [`0 0 0px ${step.color}`, `0 0 16px ${step.color}44`, `0 0 0px ${step.color}`] } : {}}
                    transition={{ delay: 0.5 + i * 0.2, duration: 2, repeat: Infinity }}>
                    {step.icon}
                  </motion.div>
                  <span style={{ fontSize: 8, fontWeight: 700, color: step.color, fontFamily: 'monospace', letterSpacing: '0.05em' }}>{step.label}</span>
                  <span style={{ fontSize: 7, color: 'rgba(255,255,255,0.28)', fontFamily: 'monospace', marginTop: 2 }}>{step.desc}</span>
                </motion.div>
                {i < PIPELINE.length - 1 && (
                  <div style={{ position: 'relative', width: 32, height: 2 }}>
                    <div style={{ height: '100%', background: 'rgba(255,255,255,0.06)', borderRadius: 1 }} />
                    <motion.div style={{ position: 'absolute', top: 0, left: 0, height: '100%', borderRadius: 1, background: `linear-gradient(90deg,${PIPELINE[i].color},${PIPELINE[i+1].color})` }}
                      initial={{ width: 0 }} animate={inView ? { width: '100%' } : {}} transition={{ delay: 0.6 + i * 0.18, duration: 0.6 }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Infrastructure grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {INFRA.map((svc, i) => (
            <motion.div key={svc.label} style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.12)' }}
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 + i * 0.06, duration: 0.55, ease }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                <span style={{ fontSize: 8.5, fontWeight: 700, color: 'rgba(240,236,255,0.75)' }}>{svc.label}</span>
                <span style={{ fontSize: 6.5, padding: '1px 4px', borderRadius: 2, background: `${svc.col}18`, color: svc.col, fontFamily: 'monospace' }}>{svc.status}</span>
              </div>
              <span style={{ fontSize: 7, color: 'rgba(255,255,255,0.28)', fontFamily: 'monospace' }}>{svc.detail}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   ROOM 05 · MISSION CONTROL
   The command station. Vision. Direction. Contact.
═══════════════════════════════════════════════════════════ */
const ACTIVE_PROJECTS = [
  { name:'ProjectPilot',             status:'LIVE',     progress:88, note:'AI integrations & client delivery',       col:'#d4c4a8' },
  { name:'ERP Enterprise Module',    status:'SHIPPING', progress:94, note:'Manufacturing analytics layer',            col:'#f59e0b' },
  { name:'Zarlss Platform',          status:'BUILDING', progress:72, note:'Real-time SaaS collaboration system',       col:'#38bdf8' },
  { name:'AI Automation Engine',     status:'R&D',      progress:60, note:'Agent orchestration for operations',        col:'#8b5cf6' },
]

function MissionControl({ onVisible }) {
  const [ref, inView] = useReveal(0.1)
  useEffect(() => { if (inView) onVisible(4) }, [inView, onVisible])

  return (
    <section id="mission-control" className="relative min-h-screen overflow-hidden px-5 sm:px-10 md:px-16 py-24 sm:py-32"
      style={{ background: 'linear-gradient(180deg,#080508 0%,#050308 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 40%,rgba(212,196,168,0.04) 0%,transparent 70%)' }} aria-hidden />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(212,196,168,0.35),transparent)' }} />

      <div className="max-w-content mx-auto">
        <div ref={ref}>
          <RoomSign number="05" name="Mission Control" color="#d4c4a8" inView={inView} />
          <motion.div style={{ overflow: 'hidden' }} className="mb-4">
            <motion.h2 className="font-heading font-bold leading-none" style={{ fontSize: 'clamp(2rem,5.5vw,5rem)', letterSpacing: '-0.045em', color: '#faf9f6' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.0, ease }}>
              Current mission.
            </motion.h2>
          </motion.div>
          <motion.p className="font-sans mb-10 max-w-[44ch]" style={{ fontSize: 'clamp(0.8rem,1.05vw,0.92rem)', color: 'rgba(250,249,246,0.38)', lineHeight: 1.8 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            Four active builds. One foundry. Every system designed to outlast the project that started it.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-14">
          {/* Active Projects */}
          <div>
            <p className="font-mono text-[8px] uppercase tracking-widest mb-5" style={{ color: 'rgba(212,196,168,0.5)' }}>Active Systems</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {ACTIVE_PROJECTS.map((p, i) => (
                <motion.div key={p.name} style={{ padding: '12px 14px', borderRadius: 8, background: 'rgba(212,196,168,0.03)', border: '1px solid rgba(212,196,168,0.08)' }}
                  initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.1, duration: 0.65, ease }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 9, fontWeight: 600, color: 'rgba(250,249,246,0.78)' }}>{p.name}</span>
                    <span style={{ fontSize: 7, padding: '2px 6px', borderRadius: 3, fontFamily: 'monospace', background: `${p.col}15`, color: p.col, border: `1px solid ${p.col}30` }}>{p.status}</span>
                  </div>
                  <p style={{ fontSize: 7.5, color: 'rgba(255,255,255,0.28)', marginBottom: 6 }}>{p.note}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                    <span style={{ fontSize: 7, color: 'rgba(255,255,255,0.20)', fontFamily: 'monospace' }}>PROGRESS</span>
                    <span style={{ fontSize: 7.5, color: p.col, fontFamily: 'monospace', fontWeight: 700 }}>{p.progress}%</span>
                  </div>
                  <div style={{ height: 2.5, borderRadius: 2, background: 'rgba(255,255,255,0.06)' }}>
                    <motion.div style={{ height: '100%', borderRadius: 2, background: `linear-gradient(90deg,${p.col},${p.col}66)` }}
                      initial={{ width: 0 }} animate={inView ? { width: `${p.progress}%` } : {}} transition={{ duration: 1.2, delay: 0.4 + i * 0.1, ease }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Vision + ProjectPilot */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <motion.div style={{ padding: '20px', borderRadius: 10, background: 'rgba(212,196,168,0.04)', border: '1px solid rgba(212,196,168,0.12)', flex: 1 }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.35, duration: 0.7, ease }}>
              <p className="font-mono text-[8px] uppercase tracking-widest mb-4" style={{ color: 'rgba(212,196,168,0.5)' }}>Vision</p>
              <p className="font-heading font-bold mb-4" style={{ fontSize: 'clamp(1rem,1.6vw,1.3rem)', letterSpacing: '-0.025em', color: 'rgba(250,249,246,0.85)', lineHeight: 1.35 }}>
                Software companies should be built, not just software.
              </p>
              <p style={{ fontSize: 'clamp(0.75rem,0.95vw,0.85rem)', color: 'rgba(255,255,255,0.35)', lineHeight: 1.85 }}>
                ProjectPilot exists because businesses deserve engineering quality without enterprise bureaucracy. Every product here is a step toward that.
              </p>
              <a href={PROFILE_PP} className="inline-flex items-center gap-2 mt-5 font-heading text-[10px] uppercase tracking-widest transition-all" style={{ color: 'rgba(212,196,168,0.65)' }}
                onMouseEnter={e => e.currentTarget.style.color='rgba(212,196,168,0.9)'} onMouseLeave={e => e.currentTarget.style.color='rgba(212,196,168,0.65)'}>
                Visit ProjectPilot ↗
              </a>
            </motion.div>
          </div>
        </div>

        {/* CTA */}
        <motion.div className="text-center py-14 border-t" style={{ borderColor: 'rgba(212,196,168,0.08)' }}
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.55, duration: 0.8, ease }}>
          <p className="font-heading font-bold mb-8" style={{ fontSize: 'clamp(1.75rem,4.5vw,4rem)', letterSpacing: '-0.045em', color: '#faf9f6', lineHeight: 1.1 }}>
            Have something<br /><span style={{ color: 'rgba(250,249,246,0.25)' }}>worth building?</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={`mailto:${PROFILE_EMAIL}`} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase bg-white text-[#050308] hover:bg-white/90 px-7 py-3.5 rounded-lg transition-opacity" style={{ minHeight: 48 }}>
              Start a Conversation
            </a>
            <a href={PROFILE_GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-white/[0.12] hover:border-white/28 text-white/55 hover:text-white px-7 py-3.5 rounded-lg transition-all" style={{ minHeight: 48 }}>
              GitHub
            </a>
            <a href={PROFILE_LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-white/[0.12] hover:border-white/28 text-white/55 hover:text-white px-7 py-3.5 rounded-lg transition-all" style={{ minHeight: 48 }}>
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   FOUNDRY NAV
═══════════════════════════════════════════════════════════ */
function FoundryNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-10 md:px-16 py-4 flex items-center justify-between"
      style={{ background: 'rgba(5,8,14,0.82)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="flex items-center gap-3">
        <img src="/favicon-48.png" alt="" className="w-6 h-6" width="48" height="48" />
        <div>
          <p className="font-heading text-sm font-bold text-white leading-tight">Mairaj Shaik</p>
          <p className="font-mono text-[8px] uppercase tracking-widest" style={{ color: 'rgba(212,196,168,0.5)', letterSpacing: '0.3em' }}>The Digital Foundry</p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        {[['#engineering-bay','Bay'],['#testing-lab','Lab'],['#deployment-center','Deploy'],['#mission-control','Mission']].map(([h,l]) => (
          <a key={h} href={h} className="font-heading text-[10px] text-white/30 hover:text-white/70 transition-colors tracking-widest uppercase hidden sm:block">{l}</a>
        ))}
        <a href={PROFILE_PP} className="font-heading text-[10px] font-semibold text-white/45 hover:text-white border border-white/[0.08] hover:border-white/22 px-3 py-1.5 rounded-lg transition-all">
          ProjectPilot ↗
        </a>
      </div>
    </header>
  )
}

/* ═══════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════ */
function FoundryFooter() {
  return (
    <footer className="py-7 px-5 sm:px-10 md:px-16" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(5,3,8,0.98)' }}>
      <div className="max-w-content mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[10px]" style={{ color: 'rgba(255,255,255,0.20)' }}>© 2026 · Mairaj Shaik · <a href={PROFILE_PP} style={{ color: 'rgba(255,255,255,0.32)' }}>ProjectPilot</a></p>
        <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'rgba(212,196,168,0.28)' }}>The Digital Foundry</p>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════════ */
export default function DigitalFoundry() {
  const [activeRoom, setActiveRoom] = useState(0)

  const setRoom = (n) => setActiveRoom(n)

  return (
    <div className="font-sans antialiased" style={{ background: '#050816', color: '#fff', overflowX: 'hidden' }}>
      <FoundryNav />
      <BuildingNavigator active={activeRoom} />
      <main>
        <BlueprintRoom    onVisible={setRoom} />
        <EngineeringBay   onVisible={setRoom} />
        <TestingLab       onVisible={setRoom} />
        <DeploymentCenter onVisible={setRoom} />
        <MissionControl   onVisible={setRoom} />
      </main>
      <FoundryFooter />
    </div>
  )
}
