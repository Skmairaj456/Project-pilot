/**
 * PremiumPortfolio — definitive founder portfolio.
 *
 * Story: What I build (UI previews) → Featured software → How I work →
 *        Technology ecosystem (3D) → Contact (3D particles)
 *
 * Character appears in hero ONLY (CharacterHero component).
 * Four 3D moments: hero float, tech ecosystem, gallery depth, contact particles.
 * No buzzwords. No template cards. Specific, confident, engineering-led.
 */

import { useRef, useState, lazy, Suspense } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { PROFILE } from '../data/content'
import { useDevice } from '../../portfolio/hooks/useDevice'
import CharacterHero from './CharacterHero'

const TechEcosystem3D = lazy(() => import('./TechEcosystem3D'))
const ContactParticles = lazy(() => import('./ContactParticles'))

const ease = [0.22, 1, 0.36, 1]

function useReveal(amount = 0.12) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount })
  return [ref, inView]
}

/* ══════════════════════════════════════════════════════════
   NAV
══════════════════════════════════════════════════════════ */
function FounderNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-10 md:px-16 py-4 flex items-center justify-between"
      style={{ background: 'rgba(5,8,22,0.80)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <a href="#" className="font-heading text-sm font-bold text-white flex items-center gap-2.5 hover:opacity-70 transition-opacity">
        <img src="/favicon-48.png" alt="" className="w-7 h-7" width="48" height="48" />
        Mairaj Shaik
      </a>
      <div className="flex items-center gap-5">
        <a href="#products" className="font-heading text-[11px] text-white/35 hover:text-white/75 transition-colors tracking-widest uppercase hidden sm:block">Work</a>
        <a href="#tech"     className="font-heading text-[11px] text-white/35 hover:text-white/75 transition-colors tracking-widest uppercase hidden sm:block">Tech</a>
        <a href="#contact"  className="font-heading text-[11px] text-white/35 hover:text-white/75 transition-colors tracking-widest uppercase hidden sm:block">Contact</a>
        <a href={PROFILE.projectPilot} className="font-heading text-[11px] font-semibold text-white/50 hover:text-white border border-white/[0.1] hover:border-white/25 px-3.5 py-1.5 rounded-lg transition-all">
          ProjectPilot ↗
        </a>
      </div>
    </header>
  )
}

/* ══════════════════════════════════════════════════════════
   CSS UI MOCKUPS — lightweight product previews
══════════════════════════════════════════════════════════ */
const MC = 'rgba(10,14,24,0.95)'
const MC2 = 'rgba(18,24,36,0.95)'
const ML = 'rgba(255,255,255,0.06)'
const MD = 'rgba(255,255,255,0.30)'
const MB = 'rgba(255,255,255,0.75)'

function AppFrame({ title, dot = '#4F7CFF', children }) {
  return (
    <div style={{ background: MC, borderRadius: 8, height: '100%', overflow: 'hidden', border: `1px solid ${ML}` }}>
      <div style={{ padding: '7px 10px', borderBottom: `1px solid ${ML}`, display: 'flex', alignItems: 'center', gap: 5 }}>
        {['#ff5f57','#ffbd2e', dot].map((c,i) => <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: c, display: 'block' }} />)}
        <span style={{ fontSize: 8.5, color: MD, marginLeft: 5, fontFamily: 'monospace' }}>{title}</span>
      </div>
      <div style={{ padding: 9, height: 'calc(100% - 28px)', overflow: 'hidden' }}>{children}</div>
    </div>
  )
}

function Pill({ children, color = '#4F7CFF' }) {
  return <span style={{ fontSize: 7.5, padding: '1.5px 5px', borderRadius: 3, background: `${color}20`, color, fontFamily: 'monospace', whiteSpace: 'nowrap' }}>{children}</span>
}

function MiniBar({ w, color, h = 3.5 }) {
  return <div style={{ width: '100%', height: h, borderRadius: 2, background: 'rgba(255,255,255,0.06)' }}><div style={{ width: `${w}%`, height: '100%', borderRadius: 2, background: color }} /></div>
}

function MockupAI({ active }) {
  return (
    <AppFrame title="AI Platform" dot="#8b5cf6">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, height: '100%' }}>
        {[{ t:'user', m:'Analyse Q3 pipeline. Find high-intent leads.' }, { t:'ai', m:'Found 412 high-intent leads. Top 18% show buy signals.' }].map((m,i) => (
          <motion.div key={i} style={{ display: 'flex', justifyContent: m.t==='user' ? 'flex-end' : 'flex-start' }}
            initial={{ opacity: 0, y: 5 }} animate={active ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.25, duration: 0.5 }}>
            <div style={{ maxWidth: '85%', padding: '4px 8px', borderRadius: m.t==='user' ? '8px 8px 2px 8px' : '8px 8px 8px 2px', background: m.t==='user' ? '#4F7CFF' : MC2, border: m.t==='ai' ? `1px solid ${ML}` : 'none', fontSize: 8, color: MB, lineHeight: 1.5 }}>{m.m}</div>
          </motion.div>
        ))}
        <div style={{ marginTop: 'auto' }}>
          <div style={{ fontSize: 7, color: MD, marginBottom: 3, fontFamily: 'monospace' }}>Model confidence</div>
          <motion.div initial={{ width: 0 }} animate={active ? { width: '100%' } : {}} transition={{ delay: 0.7, duration: 0.8 }}>
            <MiniBar w={94} color="#8b5cf6" h={4} />
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
            <span style={{ fontSize: 7, color: MD }}>Accuracy</span>
            <span style={{ fontSize: 8, color: '#8b5cf6', fontWeight: 700 }}>94%</span>
          </div>
        </div>
      </div>
    </AppFrame>
  )
}

function MockupERP({ active }) {
  const rows = [['#1042','Apex Mfg','$12,400','Shipped','#4ade80'],['#1041','RedLine Co','$8,200','Processing','#fb923c'],['#1040','Vance Ltd','$5,800','Pending','#facc15']]
  return (
    <AppFrame title="Business ERP" dot="#4ade80">
      <div style={{ display: 'flex', gap: 5, marginBottom: 7 }}>
        {[['Orders','1,248','↑12%'],['Revenue','$84k','↑8%'],['Stock','3.4k','—']].map(([l,v,c]) => (
          <div key={l} style={{ flex:1, background: MC2, borderRadius: 5, padding: '4px 6px', border: `1px solid ${ML}` }}>
            <div style={{ fontSize: 6.5, color: MD }}>{l}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: MB, lineHeight: 1 }}>{v}</div>
            <div style={{ fontSize: 6.5, color: '#4ade80' }}>{c}</div>
          </div>
        ))}
      </div>
      <div style={{ background: MC2, borderRadius: 5, border: `1px solid ${ML}`, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr 0.9fr 0.8fr', padding: '4px 7px', borderBottom: `1px solid ${ML}` }}>
          {['ID','Customer','Amount','Status'].map(h => <span key={h} style={{ fontSize: 6.5, color: MD, fontFamily: 'monospace' }}>{h}</span>)}
        </div>
        {rows.map(([id,name,amt,st,c],i) => (
          <motion.div key={id} style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr 0.9fr 0.8fr', padding: '4px 7px', borderBottom: i<2 ? `1px solid ${ML}` : 'none', alignItems: 'center' }}
            initial={{ opacity: 0 }} animate={active ? { opacity: 1 } : {}} transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}>
            <span style={{ fontSize: 7.5, color: '#4F7CFF', fontFamily: 'monospace' }}>{id}</span>
            <span style={{ fontSize: 7.5, color: MD }}>{name}</span>
            <span style={{ fontSize: 7.5, color: MB, fontWeight: 600 }}>{amt}</span>
            <Pill color={c}>{st}</Pill>
          </motion.div>
        ))}
      </div>
    </AppFrame>
  )
}

function MockupEcommerce({ active }) {
  const products = [{ name:'Pro Headset',price:'$129',col:'#1e293b' },{ name:'Desk Lamp',price:'$49',col:'#1a2744' },{ name:'USB Hub',price:'$35',col:'#1e2040' },{ name:'Keyboard',price:'$189',col:'#1a2030' }]
  return (
    <AppFrame title="E-commerce Platform" dot="#fb923c">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: 9, fontWeight: 700, color: MB, fontFamily: 'monospace' }}>Store</span>
        <Pill color="#fb923c">Cart 3</Pill>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
        {products.map((p,i) => (
          <motion.div key={p.name} style={{ borderRadius: 5, overflow: 'hidden', border: `1px solid ${ML}` }}
            initial={{ opacity: 0, scale: 0.95 }} animate={active ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.12 + i*0.08, duration: 0.45 }}>
            <div style={{ height: 34, background: p.col, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 6.5, color: MD }}>IMG</span>
            </div>
            <div style={{ padding: '3px 5px', background: MC2 }}>
              <div style={{ fontSize: 7, color: MB, fontWeight: 600 }}>{p.name}</div>
              <span style={{ fontSize: 7.5, color: '#fb923c', fontWeight: 700 }}>{p.price}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </AppFrame>
  )
}

function MockupDashboard({ active }) {
  const bars = [55, 78, 42, 90, 65, 88, 50]
  return (
    <AppFrame title="Analytics Dashboard" dot="#38bdf8">
      <div style={{ display: 'flex', gap: 5, marginBottom: 7 }}>
        {[['Revenue','$124k','#38bdf8'],['Orders','847','#4ade80'],['Users','2.3k','#fb923c']].map(([l,v,c]) => (
          <div key={l} style={{ flex:1, background: MC2, borderRadius: 5, padding: '4px 6px', border: `1px solid ${ML}` }}>
            <div style={{ fontSize: 6.5, color: MD }}>{l}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: MB, lineHeight: 1 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ background: MC2, borderRadius: 5, padding: '6px', border: `1px solid ${ML}` }}>
        <div style={{ fontSize: 6.5, color: MD, marginBottom: 5, fontFamily: 'monospace' }}>Weekly Revenue</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 38 }}>
          {bars.map((h,i) => (
            <motion.div key={i} style={{ flex:1, borderRadius: '2px 2px 0 0', background: i===5?'#38bdf8':'rgba(56,189,248,0.28)' }}
              initial={{ height: 0 }} animate={active ? { height: `${h}%` } : {}} transition={{ delay: 0.25 + i*0.06, duration: 0.6, ease }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
          {['M','T','W','T','F','S','S'].map(d => <span key={d} style={{ fontSize: 5.5, color: MD }}>{d}</span>)}
        </div>
      </div>
    </AppFrame>
  )
}

function MockupAdmin({ active }) {
  const users = [{ init:'AK',name:'Alex Kumar',role:'Admin',st:'Active',c:'#4ade80' },{ init:'SL',name:'Sara Lin',role:'Editor',st:'Active',c:'#4ade80' },{ init:'MR',name:'Mike Ross',role:'Viewer',st:'Inactive',c:'#fb923c' }]
  return (
    <AppFrame title="Admin Panel" dot="#6d5dfc">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, alignItems: 'center' }}>
        <span style={{ fontSize: 8, fontWeight: 600, color: MB }}>Users</span>
        <Pill color="#6d5dfc">+ Add</Pill>
      </div>
      <div style={{ background: MC2, borderRadius: 5, border: `1px solid ${ML}`, overflow: 'hidden' }}>
        {users.map((u,i) => (
          <motion.div key={u.name} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 7px', borderBottom: i<2 ? `1px solid ${ML}` : 'none' }}
            initial={{ opacity: 0 }} animate={active ? { opacity: 1 } : {}} transition={{ delay: 0.15 + i*0.1, duration: 0.45 }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#6d5dfc', display:'flex',alignItems:'center',justifyContent:'center', fontSize: 6.5, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{u.init}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 7.5, fontWeight: 600, color: MB }}>{u.name}</div>
              <div style={{ fontSize: 6.5, color: MD }}>{u.role}</div>
            </div>
            <Pill color={u.c}>{u.st}</Pill>
          </motion.div>
        ))}
      </div>
    </AppFrame>
  )
}

function MockupWorkflow({ active }) {
  const steps = [{ icon:'📧',label:'Trigger',sub:'Email recv.',col:'#4ade80' },{ icon:'🤖',label:'AI Parse',sub:'Extract intent',col:'#4F7CFF' },{ icon:'⚡',label:'Route',sub:'Auto-assign',col:'#fb923c' },{ icon:'✅',label:'Resolve',sub:'Close & log',col:'#8b5cf6' }]
  return (
    <AppFrame title="Automation Workflow" dot="#4ade80">
      {steps.map((s,i) => (
        <div key={s.label}>
          <motion.div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px', borderRadius: 5, background: MC2, border: `1px solid ${s.col}28` }}
            initial={{ opacity: 0, x: -8 }} animate={active ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.15 + i*0.18, duration: 0.45 }}>
            <div style={{ width: 20, height: 20, borderRadius: 5, background: `${s.col}20`, display:'flex',alignItems:'center',justifyContent:'center', fontSize: 9, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 8, fontWeight: 600, color: MB }}>{s.label}</div>
              <div style={{ fontSize: 6.5, color: MD }}>{s.sub}</div>
            </div>
            <div style={{ marginLeft: 'auto', width: 5, height: 5, borderRadius: '50%', background: s.col }} />
          </motion.div>
          {i < steps.length-1 && <div style={{ display:'flex',justifyContent:'center',padding:'1.5px 0' }}><div style={{ width:1,height:8,background: ML }} /></div>}
        </div>
      ))}
    </AppFrame>
  )
}

function MockupSaaS({ active }) {
  const items = [{ name:'Client Portal',prog:88,col:'#4F7CFF' },{ name:'Inventory Module',prog:72,col:'#8b5cf6' },{ name:'Reporting Engine',prog:95,col:'#4ade80' }]
  return (
    <AppFrame title="SaaS Product" dot="#4F7CFF">
      <div style={{ display: 'flex', gap: 4, marginBottom: 7 }}>
        {[['Active','12'],['Done','8'],['Dev','4']].map(([l,v]) => (
          <div key={l} style={{ flex:1, background: MC2, borderRadius: 5, padding: '4px 6px', border: `1px solid ${ML}`, textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: MB }}>{v}</div>
            <div style={{ fontSize: 6.5, color: MD }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ background: MC2, borderRadius: 5, border: `1px solid ${ML}`, overflow: 'hidden' }}>
        {items.map((p,i) => (
          <motion.div key={p.name} style={{ padding: '5px 7px', borderBottom: i<2 ? `1px solid ${ML}` : 'none' }}
            initial={{ opacity: 0 }} animate={active ? { opacity: 1 } : {}} transition={{ delay: 0.18 + i*0.1, duration: 0.45 }}>
            <div style={{ display:'flex',justifyContent:'space-between',marginBottom:2 }}>
              <span style={{ fontSize: 7.5, color: MD }}>{p.name}</span>
              <span style={{ fontSize: 7.5, color: p.col, fontWeight: 700 }}>{p.prog}%</span>
            </div>
            <MiniBar w={p.prog} color={p.col} h={3} />
          </motion.div>
        ))}
      </div>
    </AppFrame>
  )
}

function MockupCustom({ active }) {
  return (
    <AppFrame title="Custom Business Tool" dot="#f87171">
      <div style={{ display: 'flex', gap: 4, marginBottom: 7 }}>
        {['Setup','Configure','Deploy'].map((step,i) => (
          <div key={step} style={{ flex:1, padding: '4px', borderRadius: 4, background: i===1?'rgba(248,113,113,0.12)':MC2, border: `1px solid ${i===1?'#f87171':ML}`, textAlign:'center' }}>
            <span style={{ fontSize: 7, color: i===1?'#f87171':MD, fontWeight: i===1?600:400 }}>{step}</span>
          </div>
        ))}
      </div>
      {[['Company','Apex Manufacturing'],['Industry','Automotive'],['Team Size','48 users']].map(([l,v],i) => (
        <motion.div key={l} style={{ display:'flex',justifyContent:'space-between',padding:'4px 0',borderBottom:`1px solid ${ML}`,alignItems:'center' }}
          initial={{ opacity: 0 }} animate={active ? { opacity: 1 } : {}} transition={{ delay: 0.15 + i*0.1, duration: 0.45 }}>
          <span style={{ fontSize: 7.5, color: MD }}>{l}</span>
          <span style={{ fontSize: 7.5, color: MB, fontWeight: 600 }}>{v}</span>
        </motion.div>
      ))}
      <div style={{ marginTop: 8, padding: '5px 8px', borderRadius: 5, background: '#f87171', textAlign: 'center', fontSize: 7.5, fontWeight: 700, color: '#fff' }}>Generate Config</div>
    </AppFrame>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 1 — WHAT I BUILD
══════════════════════════════════════════════════════════ */
const BUILD_ITEMS = [
  { id:'ai',        label:'AI Applications',          desc:'Predictive intelligence, NLP interfaces and ML inference built for production deployments — not just demos.',          tags:['Python','TensorFlow','FastAPI'],   Mockup: MockupAI,        dot:'#8b5cf6' },
  { id:'erp',       label:'Business Platforms',        desc:'Unified ERP and management systems replacing five disconnected tools with one that every team actually uses.',          tags:['React','FastAPI','PostgreSQL'],    Mockup: MockupERP,       dot:'#4ade80' },
  { id:'ecom',      label:'E-Commerce Platforms',      desc:'Online stores built to convert. Intelligent search, streamlined checkout and automated order fulfilment.',             tags:['Next.js','Stripe','Elasticsearch'],Mockup: MockupEcommerce, dot:'#fb923c' },
  { id:'dash',      label:'Analytics Dashboards',      desc:'Live metrics and operational intelligence that give every stakeholder the visibility they need to act.',               tags:['React','FastAPI','PostgreSQL'],    Mockup: MockupDashboard, dot:'#38bdf8' },
  { id:'admin',     label:'Admin Portals',             desc:'Internal tools for managing users, content, orders and permissions — without engineering every change.',               tags:['Next.js','TypeScript','Node'],     Mockup: MockupAdmin,     dot:'#6d5dfc' },
  { id:'workflow',  label:'Automation Workflows',      desc:'Event-driven systems that eliminate repetitive manual work across sales, support and operations pipelines.',            tags:['Python','FastAPI','Redis'],        Mockup: MockupWorkflow,  dot:'#4ade80' },
  { id:'saas',      label:'SaaS Products',             desc:'Multi-tenant cloud software designed for scale from day one — with the architecture to grow without proportional cost.',tags:['Next.js','Docker','AWS'],          Mockup: MockupSaaS,      dot:'#4F7CFF' },
  { id:'custom',    label:'Custom Business Software',  desc:'Specialised tools built around the exact process that off-the-shelf software cannot accommodate.',                    tags:['React','FastAPI','PostgreSQL'],    Mockup: MockupCustom,    dot:'#f87171' },
]

function BuildCard({ item, index }) {
  const [ref, inView] = useReveal(0.15)
  const [hovered, setHovered] = useState(false)
  const { Mockup } = item

  return (
    <motion.div ref={ref}
      style={{ borderRadius: 12, border: `1px solid rgba(255,255,255,0.07)`, overflow: 'hidden', background: 'rgba(10,14,28,0.8)', display: 'flex', flexDirection: 'column', cursor: 'default' }}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: (index % 2) * 0.08, ease }}
      whileHover={{ y: -5, borderColor: `${item.dot}44`, transition: { duration: 0.28 } }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ height: 2, background: `linear-gradient(90deg,${item.dot},transparent)` }} />
      <div style={{ padding: '12px 12px 8px', height: 'clamp(160px,22vh,210px)', flexShrink: 0 }}>
        <Mockup active={inView} />
      </div>
      <div style={{ padding: '4px 14px 16px' }}>
        <p style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 'clamp(0.82rem,1.2vw,1rem)', color: item.dot, marginBottom: 4, letterSpacing: '-0.02em' }}>{item.label}</p>
        <p style={{ fontFamily: 'DM Sans,sans-serif', fontSize: 'clamp(0.7rem,0.88vw,0.78rem)', color: 'rgba(255,255,255,0.40)', lineHeight: 1.7, marginBottom: 8 }}>{item.desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {item.tags.map(t => <span key={t} style={{ fontSize: 9, padding: '2px 6px', borderRadius: 3, background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace', border: '1px solid rgba(255,255,255,0.07)' }}>{t}</span>)}
        </div>
      </div>
    </motion.div>
  )
}

function WhatIBuildSection() {
  const [ref, inView] = useReveal(0.1)
  return (
    <section id="products" className="py-24 sm:py-32 px-5 sm:px-10 md:px-16 overflow-hidden">
      <div className="max-w-content mx-auto">
        <motion.div ref={ref} className="mb-12 sm:mb-14">
          <motion.p className="font-mono uppercase mb-4" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.55)' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            Products I ship
          </motion.p>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 className="font-heading font-bold text-white leading-none" style={{ fontSize: 'clamp(1.9rem,4.8vw,4.25rem)', letterSpacing: '-0.04em' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.95, ease }}>
              Software that solves real problems.
            </motion.h2>
          </div>
          <motion.p className="mt-4 font-sans max-w-[50ch]" style={{ fontSize: 'clamp(0.82rem,1.05vw,0.92rem)', color: 'rgba(255,255,255,0.38)', lineHeight: 1.75 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.35, duration: 0.7 }}>
            Eight categories of software products I've taken from concept to production. Not templates — working systems deployed for real clients.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {BUILD_ITEMS.map((item, i) => <BuildCard key={item.id} item={item} index={i} />)}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 2 — TIMELINE (How I deliver)
══════════════════════════════════════════════════════════ */
const TIMELINE = [
  { n:'01', step:'Understand the problem', body:'Before writing a line of code, I spend time understanding what actually needs to change — not just what was described in the brief.' },
  { n:'02', step:'Design the experience', body:'Architecture, data models and interface design happen before development. Getting this wrong costs more to fix later than it does to get right now.' },
  { n:'03', step:'Engineer the platform', body:'Clean, testable, documented code. Every module independent. Every integration explicit. No magic, no clever hacks that nobody can maintain.' },
  { n:'04', step:'Deploy with confidence', body:'Monitoring, error handling, rollback strategies. Production is not the end — it\'s where the system starts proving itself.' },
  { n:'05', step:'Scale for what comes next', body:'Systems designed to grow. Infrastructure that auto-scales. Costs that don\'t multiply with users. Architecture that stays maintainable at 10×.' },
]

function TimelineCard({ item, index }) {
  const [ref, inView] = useReveal(0.25)
  return (
    <motion.div ref={ref} style={{ display: 'flex', gap: 'clamp(1rem,3vw,2.5rem)', alignItems: 'flex-start' }}
      initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.75, delay: index * 0.05, ease }}>
      <div style={{ flexShrink: 0, paddingTop: 2 }}>
        <span className="font-heading font-bold" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', color: 'rgba(212,196,168,0.15)', letterSpacing: '-0.05em', lineHeight: 1 }}>{item.n}</span>
      </div>
      <div style={{ flex: 1, paddingTop: 6 }}>
        <p className="font-heading font-semibold text-white mb-2" style={{ fontSize: 'clamp(0.9rem,1.3vw,1.05rem)', letterSpacing: '-0.01em' }}>{item.step}</p>
        <p className="font-sans" style={{ fontSize: 'clamp(0.77rem,0.98vw,0.875rem)', color: 'rgba(255,255,255,0.38)', lineHeight: 1.85 }}>{item.body}</p>
      </div>
    </motion.div>
  )
}

function TimelineSection() {
  const [ref, inView] = useReveal(0.1)
  return (
    <section className="py-24 sm:py-32 px-5 sm:px-10 md:px-16 overflow-hidden">
      <div className="max-w-content mx-auto">
        <motion.div ref={ref} className="mb-12 sm:mb-16 max-w-xl">
          <motion.p className="font-mono uppercase mb-4" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.55)' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            How I deliver
          </motion.p>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 className="font-heading font-bold text-white leading-none" style={{ fontSize: 'clamp(1.9rem,4.8vw,4.25rem)', letterSpacing: '-0.04em' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.95, ease }}>
              From concept to production.
            </motion.h2>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(1.5rem,4vh,3rem)' }}>
            {TIMELINE.map((item, i) => <TimelineCard key={item.n} item={item} index={i} />)}
          </div>
          <div className="hidden lg:block relative">
            <div style={{ position: 'sticky', top: '30vh' }}>
              <div style={{ borderRadius: 14, border: '1px solid rgba(255,255,255,0.07)', padding: '24px', background: 'rgba(10,14,24,0.9)' }}>
                <p className="font-mono text-[9px] uppercase tracking-widest mb-5" style={{ color: 'rgba(212,196,168,0.5)' }}>Approach</p>
                <p className="font-heading font-bold text-white mb-4" style={{ fontSize: 'clamp(1.2rem,1.8vw,1.5rem)', letterSpacing: '-0.03em', lineHeight: 1.25 }}>
                  Software is an investment. It should compound, not decay.
                </p>
                <p className="font-sans leading-relaxed" style={{ fontSize: 'clamp(0.78rem,0.95vw,0.86rem)', color: 'rgba(255,255,255,0.40)', lineHeight: 1.85 }}>
                  Most systems fail not because they were built badly, but because they were built for the problem as it was described — not for the problem as it actually is. I spend as much time asking questions as writing code.
                </p>
                <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ display: 'flex', gap: 14 }}>
                    {[['20+','Projects delivered'],['8+','AI systems shipped'],['4','Industries served']].map(([v,l]) => (
                      <div key={l}>
                        <p className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.25rem,1.8vw,1.75rem)', letterSpacing: '-0.04em' }}>{v}</p>
                        <p className="font-mono text-[8px] uppercase tracking-widest mt-0.5" style={{ color: 'rgba(255,255,255,0.25)' }}>{l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 3 — TECHNOLOGY ECOSYSTEM (3D)
══════════════════════════════════════════════════════════ */
const TECH_LABELS = {
  react:'React', nextjs:'Next.js', ts:'TypeScript', python:'Python',
  fastapi:'FastAPI', pg:'PostgreSQL', docker:'Docker', aws:'AWS', azure:'Azure', tf:'TensorFlow',
}

function TechSection() {
  const [ref, inView] = useReveal(0.1)
  const [hovered, setHovered] = useState(null)
  const { mobile, reducedMotion, ready } = useDevice()
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const show3D = ready && !reducedMotion && !mobile

  return (
    <section id="tech" className="py-24 sm:py-32 px-5 sm:px-10 md:px-16 overflow-hidden"
      onMouseMove={show3D ? (e) => setMouse({ x: (e.clientX/window.innerWidth-0.5)*2, y: -(e.clientY/window.innerHeight-0.5)*2 }) : undefined}>
      <div className="max-w-content mx-auto">
        <motion.div ref={ref} className="mb-10 sm:mb-12">
          <motion.p className="font-mono uppercase mb-4" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.55)' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
            Technology
          </motion.p>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 className="font-heading font-bold text-white leading-none" style={{ fontSize: 'clamp(1.9rem,4.8vw,4.25rem)', letterSpacing: '-0.04em' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.95, ease }}>
              The engineering stack.
            </motion.h2>
          </div>
          <motion.p className="mt-4 font-sans max-w-[44ch]" style={{ fontSize: 'clamp(0.82rem,1.05vw,0.92rem)', color: 'rgba(255,255,255,0.38)', lineHeight: 1.75 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3, duration: 0.7 }}>
            {show3D ? 'Hover a node to see how technologies connect across the stack.' : 'A connected ecosystem chosen for production velocity and long-term maintainability.'}
          </motion.p>
        </motion.div>

        <div className={`grid ${show3D ? 'lg:grid-cols-12' : 'grid-cols-1'} gap-8 items-center`}>
          {show3D ? (
            <>
              <div className="lg:col-span-8 relative" style={{ height: 'clamp(320px,48vh,440px)' }}>
                <Suspense fallback={null}>
                  <TechEcosystem3D hoveredId={hovered} onHover={setHovered} mouse={mouse} />
                </Suspense>
              </div>
              <div className="lg:col-span-4 space-y-3">
                {hovered ? (
                  <motion.div key={hovered} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                    style={{ padding: '16px', borderRadius: 10, background: 'rgba(10,14,28,0.9)', border: '1px solid rgba(79,124,255,0.25)' }}>
                    <p className="font-heading font-bold text-white mb-1" style={{ fontSize: '1.1rem' }}>{TECH_LABELS[hovered]}</p>
                    <p className="font-mono text-[9px] uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.30)' }}>Hover connected nodes to explore</p>
                  </motion.div>
                ) : (
                  <div style={{ padding: '16px', borderRadius: 10, background: 'rgba(10,14,28,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <p className="font-mono text-[9px] uppercase tracking-widest mb-3" style={{ color: 'rgba(255,255,255,0.25)' }}>Stack overview</p>
                    {[['AI / ML','Python · TensorFlow · PyTorch','#8b5cf6'],['Backend','FastAPI · PostgreSQL','#38bdf8'],['Frontend','React · Next.js · TypeScript','#61dafb'],['Infra','Docker · AWS · Azure','#fb923c']].map(([cat,tech,col]) => (
                      <div key={cat} style={{ marginBottom: 10 }}>
                        <div style={{ display:'flex',alignItems:'center',gap:6,marginBottom:3 }}>
                          <span style={{ width:6,height:6,borderRadius:'50%',background:col,display:'block',flexShrink:0 }} />
                          <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: col }}>{cat}</span>
                        </div>
                        <p className="font-sans" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.38)', paddingLeft: 12 }}>{tech}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {Object.entries(TECH_LABELS).map(([id, label]) => (
                <motion.span key={id} className="font-mono text-sm" style={{ padding: '6px 14px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.07)' }}
                  initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                  {label}
                </motion.span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 4 — CONTACT (with 3D particles)
══════════════════════════════════════════════════════════ */
function ContactSection() {
  const [ref, inView] = useReveal(0.15)
  const { mobile, reducedMotion, ready } = useDevice()
  const show3D = ready && !reducedMotion && !mobile

  return (
    <section id="contact" ref={ref} className="relative min-h-[75vh] flex items-center overflow-hidden px-5 sm:px-10 md:px-16 py-28">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 65% 55% at 50% 55%,rgba(79,124,255,0.055) 0%,transparent 70%)' }} aria-hidden />

      {show3D && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <Suspense fallback={null}>
            <ContactParticles />
          </Suspense>
        </div>
      )}

      <div className="relative z-10 max-w-content mx-auto w-full">
        <motion.p className="font-mono uppercase mb-6" style={{ fontSize: '0.58rem', letterSpacing: '0.42em', color: 'rgba(212,196,168,0.55)' }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.7 }}>
          Let's build together
        </motion.p>

        {['Have a software', 'product that needs', 'to be built properly?'].map((line, i) => (
          <div key={i} style={{ overflow: 'hidden' }}>
            <motion.h2 className="font-heading font-bold leading-none" style={{ fontSize: 'clamp(2rem,6.5vw,6rem)', letterSpacing: '-0.05em', color: i < 2 ? '#faf9f6' : 'rgba(255,255,255,0.20)' }}
              initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 1.0, ease, delay: i * 0.07 }}>
              {line}
            </motion.h2>
          </div>
        ))}

        <motion.div className="flex flex-wrap gap-3 mt-10"
          initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5, ease }}>
          <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase bg-white text-[#050816] hover:bg-white/90 px-7 py-3.5 rounded-lg transition-opacity" style={{ minHeight: 48 }}>Get In Touch</a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-white/[0.12] hover:border-white/28 text-white/55 hover:text-white px-7 py-3.5 rounded-lg transition-all" style={{ minHeight: 48 }}>GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-white/[0.12] hover:border-white/28 text-white/55 hover:text-white px-7 py-3.5 rounded-lg transition-all" style={{ minHeight: 48 }}>LinkedIn</a>
          <a href={PROFILE.projectPilot} className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase border border-white/[0.12] hover:border-white/28 text-white/55 hover:text-white px-7 py-3.5 rounded-lg transition-all" style={{ minHeight: 48 }}>ProjectPilot ↗</a>
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="py-7 px-5 sm:px-10 md:px-16" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(5,8,22,0.96)' }}>
      <div className="max-w-content mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-[11px]" style={{ color: 'rgba(255,255,255,0.22)' }}>
          © 2026 Mairaj Shaik · Founder <a href={PROFILE.projectPilot} style={{ color: 'rgba(255,255,255,0.38)' }}>ProjectPilot</a>
        </p>
        <div className="flex gap-5">
          {[[PROFILE.github,'GitHub'],[PROFILE.linkedin,'LinkedIn'],['/',  'Agency']].map(([href, label]) => (
            <a key={label} href={href} target={href.startsWith('http')?'_blank':undefined} rel="noopener noreferrer"
              className="font-heading text-[10px] uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.22)' }}
              onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,0.55)'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.22)'}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

/* ══════════════════════════════════════════════════════════
   ROOT
══════════════════════════════════════════════════════════ */
export default function PremiumPortfolio() {
  return (
    <div className="font-sans antialiased portfolio-page" style={{ background: '#050816', color: '#fff', overflowX: 'hidden' }}>
      <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden>
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle,rgba(30,40,80,0.35) 0%,transparent 65%)' }} />
        <div className="absolute bottom-[-5%] left-[-8%] w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle,rgba(20,25,60,0.28) 0%,transparent 65%)' }} />
      </div>
      <FounderNav />
      <main>
        <CharacterHero />
        <WhatIBuildSection />
        <TimelineSection />
        <TechSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
