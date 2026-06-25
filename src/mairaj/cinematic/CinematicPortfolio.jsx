/**
 * CinematicPortfolio v2 — narrative-driven immersive experience.
 *
 * Story arc (7 scenes, 700vh scroll):
 *   0  Who I Am          — arrival, name, identity
 *   1  What I Believe    — philosophy, mindset
 *   2  What I Build      — system categories, not project names
 *   3  How I Build       — discovery → architecture → engineering → scale
 *   4  Systems Created   — types of systems shipped, with outcome framing
 *   5  Currently Building — active work categories, motion never stops
 *   6  Future Vision     — where it's going + CTA
 *
 * Each scene fades smoothly into the next.
 * 3D camera travels the same world continuously.
 * Text overlays appear/disappear using Framer Motion AnimatePresence.
 */

import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDevice } from '../../portfolio/hooks/useDevice'
import { PROFILE, FOUNDER_STORY, BUILDING_NOW } from '../data/content'

const CinematicScene = lazy(() => import('./CinematicScene'))

/* ══════════════════════════════════════════════════════════════
   SCENE MAP  —  700vh scroll / 7 scenes × 100vh
══════════════════════════════════════════════════════════════ */
const SCENES = [
  { id:0, start:0,       end:0.143, label:'WHO I AM'         },
  { id:1, start:0.143,   end:0.286, label:'WHAT I BELIEVE'   },
  { id:2, start:0.286,   end:0.429, label:'WHAT I BUILD'     },
  { id:3, start:0.429,   end:0.571, label:'HOW I BUILD'      },
  { id:4, start:0.571,   end:0.714, label:'SYSTEMS CREATED'  },
  { id:5, start:0.714,   end:0.857, label:'CURRENTLY BUILDING'},
  { id:6, start:0.857,   end:1.000, label:'FUTURE VISION'    },
]
function getScene(t) { for (const s of SCENES) if (t >= s.start && t < s.end) return s.id; return 6 }

/* ══════════════════════════════════════════════════════════════
   MOTION VARIANTS
══════════════════════════════════════════════════════════════ */
const ease = [0.22, 1, 0.36, 1]

const LIFT = {
  hidden: { opacity:0, y:28, filter:'blur(8px)' },
  show:   { opacity:1, y:0,  filter:'blur(0px)', transition:{duration:0.85,ease} },
  exit:   { opacity:0, y:-20,filter:'blur(5px)', transition:{duration:0.45,ease} },
}
const SLIDE_L = {
  hidden: { opacity:0, x:-32, filter:'blur(6px)' },
  show:   { opacity:1, x:0,   filter:'blur(0px)', transition:{duration:0.8,ease} },
  exit:   { opacity:0, x: 20, filter:'blur(4px)', transition:{duration:0.4,ease} },
}
const SLIDE_R = {
  hidden: { opacity:0, x:32,  filter:'blur(6px)' },
  show:   { opacity:1, x:0,   filter:'blur(0px)', transition:{duration:0.8,ease} },
  exit:   { opacity:0, x:-20, filter:'blur(4px)', transition:{duration:0.4,ease} },
}
const STAGGER = { show:{ transition:{ staggerChildren:0.09 } } }

/* ══════════════════════════════════════════════════════════════
   HUD
══════════════════════════════════════════════════════════════ */
function HUD({ scene, progress }) {
  const s = SCENES[scene]
  return (
    <div className="fixed top-0 left-0 right-0 z-40 pointer-events-none select-none" aria-hidden>
      <div className="flex items-center justify-between px-5 sm:px-8 py-4"
        style={{background:'linear-gradient(to bottom,rgba(5,8,22,0.65) 0%,transparent 100%)'}}>
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="font-mono text-[9px] text-white/30 tracking-[0.4em] uppercase hidden sm:block">
            SYSTEM.NARRATIVE.exe
          </span>
        </div>
        <div className="flex items-center gap-4">
          <AnimatePresence mode="wait">
            <motion.span
              key={s?.label}
              className="font-mono text-[9px] text-white/40 tracking-[0.3em] uppercase"
              initial={{ opacity:0, y:-6 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:6 }}
              transition={{ duration:0.3 }}
            >
              {s?.label}
            </motion.span>
          </AnimatePresence>
          <div className="flex gap-1.5">
            {SCENES.map((sc) => (
              <div key={sc.id}
                className="rounded-full transition-all duration-500"
                style={{
                  width: sc.id===scene ? '1.5rem' : '0.4rem',
                  height: '0.2rem',
                  background: sc.id===scene ? 'rgba(212,196,168,0.85)' : 'rgba(255,255,255,0.12)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProgressBar({ progress }) {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 pointer-events-none" aria-hidden>
      <div className="w-px h-40 rounded-full overflow-hidden" style={{background:'rgba(255,255,255,0.06)'}}>
        <div className="w-full rounded-full" style={{height:`${progress*100}%`,background:'linear-gradient(to bottom,#d4c4a8,rgba(212,196,168,0.25))',transition:'none'}} />
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════
   SCENE 0 — WHO I AM
══════════════════════════════════════════════════════════════ */
function Scene0() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-16 pt-20 pb-12 pointer-events-none"
      variants={STAGGER} initial="hidden" animate="show" exit="exit"
    >
      <div className="max-w-2xl">
        <motion.p variants={LIFT} className="font-mono text-[9px] text-white/30 tracking-[0.45em] uppercase mb-9">
          MAIRAJ.SHAIK — PORTFOLIO
        </motion.p>

        {/* Name mask-reveal */}
        {['MAIRAJ', 'SHAIK'].map((word) => (
          <div key={word} style={{overflow:'hidden'}}>
            <motion.div
              className="font-heading font-bold text-white leading-none"
              style={{fontSize:'clamp(3.5rem,10vw,8rem)',letterSpacing:'-0.05em'}}
              initial={{ y:'110%' }}
              animate={{ y:0 }}
              transition={{ duration:1.05, ease, delay:word==='SHAIK'?0.08:0 }}
            >
              {word}
            </motion.div>
          </div>
        ))}

        <motion.div variants={LIFT} className="mt-6 space-y-1">
          {['AI Engineer', 'Software Architect', 'Founder'].map((r,i) => (
            <p key={r} className="font-heading text-lg sm:text-xl"
              style={{color:i===0?'rgba(250,249,246,0.9)':'rgba(250,249,246,0.35)'}}>
              {r}
            </p>
          ))}
        </motion.div>

        <motion.p variants={LIFT} className="mt-7 text-sm sm:text-base text-white/40 max-w-md leading-relaxed">
          I don&apos;t just build applications. I design systems.
        </motion.p>

        <motion.p variants={LIFT} className="mt-3 text-sm text-white/28 max-w-sm leading-relaxed">
          From AI-powered experiences to enterprise software and automation platforms,
          my focus has always been creating technology that solves real business problems.
        </motion.p>

        <motion.div variants={LIFT} className="mt-8 flex flex-wrap gap-2">
          {PROFILE.credentials.map((c) => (
            <span key={c} className="font-mono text-[9px] px-3 py-1.5 rounded border border-white/[0.09] text-white/45 tracking-widest">
              {c}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 flex items-center gap-3 text-white/20"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.5,duration:0.8}}
        >
          <span className="font-mono text-[9px] tracking-[0.45em] uppercase">Scroll to continue</span>
          <motion.span className="block w-7 h-px bg-white/20" animate={{scaleX:[0.3,1,0.3]}} transition={{duration:2.5,repeat:Infinity}} />
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   SCENE 1 — WHAT I BELIEVE
══════════════════════════════════════════════════════════════ */
function Scene1() {
  const beliefs = [
    {
      heading: 'Technology is most valuable when it simplifies complexity.',
      body: 'The best software is not the software people notice. It is the software that quietly powers businesses, automates operations, and enables growth.',
    },
    {
      heading: 'Systems should outlast the teams that build them.',
      body: 'Every architectural decision is a long-term commitment. I engineer for maintainability, observability, and scale from the first line of code.',
    },
    {
      heading: 'The gap between AI research and production is an engineering problem.',
      body: 'My focus is bridging that gap — turning ML research into systems that run reliably at scale, delivering measurable business value.',
    },
  ]

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-16 pt-20 pointer-events-none"
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.7}}
    >
      <div className="max-w-lg">
        <motion.p
          className="font-mono text-[9px] text-white/30 tracking-[0.4em] uppercase mb-7"
          initial={SLIDE_L.hidden} animate={SLIDE_L.show}
        >
          WHAT I BELIEVE
        </motion.p>
        <div className="space-y-8">
          {beliefs.map((b, i) => (
            <motion.div
              key={i}
              initial={{opacity:0, x:-24}}
              animate={{opacity:1, x:0}}
              transition={{delay:i*0.18+0.1, duration:0.75, ease}}
              className="border-l-2 border-white/[0.12] pl-5"
              style={{borderColor:`rgba(212,196,168,${0.35-i*0.08})`}}
            >
              <p className="font-heading text-sm sm:text-base font-semibold text-white/85 leading-snug mb-2">
                {b.heading}
              </p>
              <p className="text-xs sm:text-sm text-white/40 leading-relaxed">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   SCENE 2 — WHAT I BUILD
══════════════════════════════════════════════════════════════ */
const BUILD_CATEGORIES = [
  { label:'AI Systems',              desc:'Predictive intelligence, ML inference, natural language interfaces',    color:'#8b5cf6' },
  { label:'Enterprise Software',     desc:'Multi-tenant SaaS, RBAC, real-time collaboration at scale',            color:'#38bdf8' },
  { label:'ERP Platforms',           desc:'Unified inventory, orders, production and operational reporting',       color:'#d4c4a8' },
  { label:'Automation Solutions',    desc:'Workflow engines, AI agents, process orchestration systems',            color:'#4ade80' },
  { label:'Cloud Infrastructure',    desc:'Containerized, auto-scaling deployments on AWS and Azure',             color:'#fb923c' },
  { label:'E-Commerce Platforms',    desc:'Conversion-optimized headless commerce with intelligent search',       color:'#f87171' },
  { label:'SaaS Products',           desc:'Cloud-native B2B and B2C applications built for hundreds of clients',  color:'#34d399' },
]

function Scene2() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center items-end px-6 sm:px-10 md:px-14 pt-20 pointer-events-none"
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.7}}
    >
      <div className="max-w-xs sm:max-w-sm text-right">
        <motion.p
          className="font-mono text-[9px] text-white/30 tracking-[0.4em] uppercase mb-6"
          initial={SLIDE_R.hidden} animate={SLIDE_R.show}
        >
          WHAT I BUILD
        </motion.p>
        <div className="space-y-3.5">
          {BUILD_CATEGORIES.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{opacity:0, x:28}}
              animate={{opacity:1, x:0}}
              transition={{delay:i*0.09+0.1, duration:0.65, ease}}
            >
              <div className="flex items-center gap-2 justify-end mb-0.5">
                <span className="font-heading text-xs sm:text-sm font-semibold text-white/80">{c.label}</span>
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{background:c.color}} />
              </div>
              <p className="text-[10px] text-white/35 leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   SCENE 3 — HOW I BUILD
══════════════════════════════════════════════════════════════ */
const PROCESS_STAGES = [
  { stage:'Discovery',    detail:'Understand the business, map the systems, define what success looks like.' },
  { stage:'Architecture', detail:'Design the data model, service boundaries, and infrastructure before writing a line of code.' },
  { stage:'Engineering',  detail:'Build in clean, testable layers. Every module independent, every dependency explicit.' },
  { stage:'Automation',   detail:'Automate testing, deployment, monitoring and the operational work that slows teams down.' },
  { stage:'Deployment',   detail:'Ship to production with confidence — observability, rollback strategies, zero-downtime deploys.' },
  { stage:'Scale',        detail:'Systems that grow with the business. Infrastructure that auto-scales. Code that stays maintainable.' },
]

function Scene3({ subProgress }) {
  const activeIdx = Math.min(Math.floor(subProgress * PROCESS_STAGES.length), PROCESS_STAGES.length - 1)

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-16 pt-20 pointer-events-none"
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.7}}
    >
      <div className="max-w-md">
        <motion.p
          className="font-mono text-[9px] text-white/30 tracking-[0.4em] uppercase mb-6"
          initial={SLIDE_L.hidden} animate={SLIDE_L.show}
        >
          HOW I BUILD
        </motion.p>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-8 tracking-tight">
          The engineering process
        </h2>
        <div className="space-y-4">
          {PROCESS_STAGES.map((s, i) => {
            const isPast   = i < activeIdx
            const isActive = i === activeIdx
            return (
              <motion.div key={s.stage} className="flex items-start gap-4"
                animate={{opacity: isPast?0.3 : isActive?1 : 0.18}}
                transition={{duration:0.45}}>
                <div className="shrink-0 mt-1.5">
                  <div className="w-1.5 h-1.5 rounded-full transition-all duration-500"
                    style={{background:isActive?'#d4c4a8':isPast?'rgba(212,196,168,0.4)':'rgba(255,255,255,0.1)'}} />
                </div>
                <div>
                  <p className="font-heading text-xs sm:text-sm font-semibold text-white/80">{s.stage}</p>
                  {isActive && (
                    <motion.p
                      className="text-white/40 text-xs mt-1.5 leading-relaxed"
                      initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} transition={{duration:0.4}}
                    >
                      {s.detail}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
        <motion.div className="mt-8 flex items-center gap-2 text-[9px] font-mono text-white/20"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}}>
          <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
          DATA FLOWING THROUGH PIPELINE
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   SCENE 4 — SYSTEMS CREATED
══════════════════════════════════════════════════════════════ */
const SYSTEMS_CREATED = [
  { type:'AI Platform',                outcome:'+50% qualified leads · 94% model accuracy · 3× faster insights',  color:'#8b5cf6' },
  { type:'Manufacturing ERP',          outcome:'5 tools replaced · 20,000+ records processed · 4× faster ops',    color:'#38bdf8' },
  { type:'GPU Optimization Engine',    outcome:'40% compute cost reduction · 85% utilization achieved',           color:'#4ade80' },
  { type:'Enterprise SaaS Platform',   outcome:'+42% conversion · 10× concurrent users · 99.9% uptime',           color:'#fb923c' },
  { type:'E-Commerce System',          outcome:'+35% mobile conversion · 3× order volume',                        color:'#f87171' },
  { type:'Digital Studio Platform',    outcome:'20+ clients globally · AI-powered workflows',                      color:'#d4c4a8' },
]

function Scene4({ subProgress }) {
  const activeIdx = Math.min(Math.floor(subProgress * SYSTEMS_CREATED.length), SYSTEMS_CREATED.length - 1)
  const system    = SYSTEMS_CREATED[activeIdx]

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center items-end px-6 sm:px-10 md:px-14 pt-20 pointer-events-none"
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.7}}
    >
      <div className="max-w-xs sm:max-w-sm text-right">
        <motion.p className="font-mono text-[9px] text-white/30 tracking-[0.4em] uppercase mb-6"
          initial={SLIDE_R.hidden} animate={SLIDE_R.show}>
          SYSTEMS CREATED
        </motion.p>

        {/* Active system detail */}
        <AnimatePresence mode="wait">
          <motion.div key={system.type}
            initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}
            transition={{duration:0.45,ease}}
            className="mb-8"
          >
            <div className="flex items-center gap-2.5 justify-end mb-3">
              <span className="font-heading text-lg sm:text-xl font-bold text-white tracking-tight">{system.type}</span>
              <span className="w-2 h-2 rounded-full shrink-0" style={{background:system.color}} />
            </div>
            <p className="font-mono text-[10px] text-white/45 leading-relaxed">{system.outcome}</p>
          </motion.div>
        </AnimatePresence>

        {/* All systems list */}
        <div className="space-y-2">
          {SYSTEMS_CREATED.map((s, i) => (
            <div key={s.type} className="flex items-center gap-2 justify-end"
              style={{opacity: i===activeIdx?1 : i<activeIdx?0.3:0.2}}>
              <span className="font-heading text-[10px] text-white/60">{s.type}</span>
              <span className="w-1 h-1 rounded-full" style={{background:s.color}} />
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-end gap-1.5">
          <p className="font-mono text-[9px] text-white/20 tracking-widest">{SYSTEMS_CREATED.length} SYSTEMS DEPLOYED</p>
          <p className="font-mono text-[9px] text-white/20 tracking-widest">ACROSS 4 INDUSTRIES</p>
        </div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   SCENE 5 — CURRENTLY BUILDING
══════════════════════════════════════════════════════════════ */
const ACTIVE_WORK = [
  { category:'Advanced AI Automation',      focus:'Agent orchestration for enterprise operations and sales workflows',     progress:60, color:'#8b5cf6' },
  { category:'Enterprise Platform Scaling', focus:'Expanding multi-tenant architecture and client delivery systems',        progress:88, color:'#38bdf8' },
  { category:'Next-Generation SaaS',        focus:'Cloud-native product rebuild with real-time collaboration at core',     progress:72, color:'#4ade80' },
  { category:'Production AI Systems',       focus:'Deploying ML models into high-traffic production environments',         progress:78, color:'#d4c4a8' },
]

function Scene5() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-16 pt-20 pointer-events-none"
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.7}}
    >
      <div className="max-w-md">
        <motion.p className="font-mono text-[9px] text-white/30 tracking-[0.4em] uppercase mb-3"
          initial={SLIDE_L.hidden} animate={SLIDE_L.show}>
          CURRENTLY BUILDING
        </motion.p>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
          Development never stops
        </h2>
        <p className="text-xs sm:text-sm text-white/35 mb-8 leading-relaxed">
          Active work in motion — not archived projects.
        </p>
        <div className="space-y-5">
          {ACTIVE_WORK.map((item, i) => (
            <motion.div key={item.category}
              initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}}
              transition={{delay:i*0.12,duration:0.65,ease}}>
              <div className="flex items-center justify-between mb-2">
                <p className="font-heading text-xs sm:text-sm font-semibold text-white/85">{item.category}</p>
                <span className="font-mono text-[10px] text-white/35">{item.progress}%</span>
              </div>
              <p className="text-[10px] text-white/35 leading-relaxed mb-2">{item.focus}</p>
              <div className="h-px rounded-full overflow-hidden" style={{background:'rgba(255,255,255,0.07)'}}>
                <motion.div className="h-full rounded-full"
                  style={{background:`linear-gradient(90deg,${item.color},${item.color}55)`}}
                  initial={{width:0}} animate={{width:`${item.progress}%`}}
                  transition={{duration:1.2,delay:0.3+i*0.1,ease}} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   SCENE 6 — FUTURE VISION + CTA
══════════════════════════════════════════════════════════════ */
function Scene6() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center items-center px-6 sm:px-12 pt-20 pb-12"
      style={{pointerEvents:'none'}}
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.9}}
    >
      <div className="max-w-2xl text-center w-full">
        <motion.p className="font-mono text-[9px] text-white/30 tracking-[0.4em] uppercase mb-8"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}}>
          WHERE I&apos;M GOING
        </motion.p>

        <motion.h2
          className="font-heading font-bold text-white tracking-tight mb-6"
          style={{fontSize:'clamp(1.75rem,4.5vw,3.25rem)',lineHeight:1.08,letterSpacing:'-0.03em'}}
          initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:0.3,duration:0.9,ease}}
        >
          The future of software is intelligent,{' '}
          <span style={{background:'linear-gradient(135deg,#faf9f6,#d4c4a8)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
            automated
          </span>
          {' '}and deeply integrated.
        </motion.h2>

        <motion.p className="text-sm sm:text-base text-white/40 max-w-lg mx-auto mb-3"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}>
          My goal is to build systems that help businesses operate more efficiently and scale more effectively.
        </motion.p>

        <motion.p className="text-sm text-white/28 max-w-md mx-auto mb-10"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}}>
          {FOUNDER_STORY.future}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row flex-wrap justify-center gap-3"
          style={{pointerEvents:'auto'}}
          initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.8}}
        >
          <a href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase bg-white text-[#050816] hover:bg-white/90 px-8 py-4 rounded transition-all"
            style={{minHeight:48}}>
            Let&apos;s Build Together
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase text-white/65 border border-white/14 hover:border-white/35 hover:text-white px-8 py-4 rounded transition-all"
            style={{minHeight:48}}>
            GitHub
          </a>
          <a href={PROFILE.projectPilot}
            className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase text-white/65 border border-white/14 hover:border-white/35 hover:text-white px-8 py-4 rounded transition-all"
            style={{minHeight:48}}>
            ProjectPilot ↗
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-heading font-semibold text-[11px] tracking-widest uppercase text-white/65 border border-white/14 hover:border-white/35 hover:text-white px-8 py-4 rounded transition-all"
            style={{minHeight:48}}>
            LinkedIn
          </a>
        </motion.div>

        <motion.div
          className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg mx-auto"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.0}}
          style={{pointerEvents:'none'}}
        >
          {[{v:20,s:'+',l:'Systems'},{v:8,s:'+',l:'AI Platforms'},{v:15,s:'+',l:'Deployments'},{v:20,s:'+',l:'Clients'}].map((m) => (
            <div key={m.l} className="text-center">
              <p className="font-heading font-bold text-white text-2xl">{m.v}{m.s}</p>
              <p className="font-mono text-[9px] text-white/25 mt-1 tracking-widest uppercase">{m.l}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   MOBILE FALLBACK
══════════════════════════════════════════════════════════════ */
function MobileFallback() {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden" style={{background:'#050816',color:'#fff'}}>
      <div className="px-6 pt-24 pb-20 max-w-content mx-auto">
        <p className="font-mono text-[10px] text-white/30 tracking-[0.4em] uppercase mb-6">MAIRAJ SHAIK</p>
        <h1 className="font-heading font-bold text-white mb-4 tracking-tight"
          style={{fontSize:'clamp(2.75rem,8vw,5rem)',lineHeight:0.96,letterSpacing:'-0.04em'}}>
          AI Engineer.<br />Founder.
        </h1>
        <p className="text-sm text-white/40 leading-relaxed mb-10 max-w-md">
          I design and engineer complex software systems, AI solutions, enterprise platforms and scalable digital products.
        </p>
        <div className="space-y-4">
          {[
            { label:'AI Systems',           desc:'Predictive intelligence, ML inference, NL interfaces' },
            { label:'Enterprise Software',  desc:'Multi-tenant SaaS, RBAC platforms' },
            { label:'ERP Platforms',        desc:'Unified operations and reporting' },
            { label:'Automation Solutions', desc:'Workflow engines and AI agents' },
            { label:'Cloud Infrastructure', desc:'Containerized, auto-scaling deployments' },
          ].map((c) => (
            <div key={c.label} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-4">
              <p className="font-heading font-bold text-white mb-1">{c.label}</p>
              <p className="text-xs text-white/40">{c.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3" style={{pointerEvents:'auto'}}>
          <a href={`mailto:${PROFILE.email}`} className="btn-primary-invert text-center w-full">
            Let&apos;s Build Together
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer"
            className="text-center border border-white/10 text-white/55 py-3 rounded text-sm">
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════
   ROOT
══════════════════════════════════════════════════════════════ */
export default function CinematicPortfolio() {
  const { mobile, reducedMotion, ready } = useDevice()
  const scrollRef = useRef(0)
  const [scene, setScene]       = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!ready) return
    const update = () => {
      const max = document.body.scrollHeight - window.innerHeight
      const p   = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0
      scrollRef.current = p
      setProgress(p)
      setScene(getScene(p))
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [ready])

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'auto'
    return () => { document.documentElement.style.scrollBehavior = '' }
  }, [])

  if (!ready) return <div style={{background:'#050816',minHeight:'100vh'}} />
  if (mobile || reducedMotion) return <MobileFallback />

  const s           = SCENES[scene] ?? SCENES[0]
  const subProgress = s ? Math.max(0, Math.min(1, (progress - s.start) / (s.end - s.start))) : 0

  return (
    <div style={{ background:'#050816', height:'700vh', position:'relative' }}>
      {/* Fixed canvas */}
      <div className="fixed inset-0 z-0" aria-hidden>
        <Suspense fallback={<div style={{background:'#050816',position:'absolute',inset:0}} />}>
          <CinematicScene scrollRef={scrollRef} />
        </Suspense>
      </div>

      {/* Vignette edges */}
      <div className="fixed inset-0 z-[5] pointer-events-none" aria-hidden
        style={{boxShadow:'inset 0 0 90px 50px rgba(5,8,22,0.9)'}} />

      {/* HUD */}
      <HUD scene={scene} progress={progress} />
      <ProgressBar progress={progress} />

      {/* Scene overlays */}
      <div className="fixed inset-0 z-30 pointer-events-none">
        <AnimatePresence mode="wait">
          {scene===0 && <Scene0 key="s0" />}
          {scene===1 && <Scene1 key="s1" />}
          {scene===2 && <Scene2 key="s2" />}
          {scene===3 && <Scene3 key="s3" subProgress={subProgress} />}
          {scene===4 && <Scene4 key="s4" subProgress={subProgress} />}
          {scene===5 && <Scene5 key="s5" />}
          {scene===6 && <Scene6 key="s6" />}
        </AnimatePresence>
      </div>
    </div>
  )
}
