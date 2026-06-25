/**
 * CinematicExperience — One world. Six scenes. No sections.
 *
 * Architecture:
 *   600vh scroll container (just creates scroll space)
 *   Everything else is position:fixed → the "world"
 *
 * The world has 5 depth layers all reacting to:
 *   (a) scroll  — GSAP ScrollTrigger drives scene state
 *   (b) mouse   — Framer Motion spring parallax per layer
 *   (c) drift   — requestAnimationFrame slow oscillation
 *
 * Character is always present — scenes change the CONTEXT, not the page.
 * Text cross-fades between scenes.
 * Holographic panels animate between 6 position sets.
 * Ambient glow colour shifts each scene.
 *
 * No sections. No nav. No traditional layout.
 */

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EMAIL    = 'skmairaj04@gmail.com'
const GITHUB   = 'https://github.com/Skmairaj456'
const LINKEDIN = 'https://www.linkedin.com/in/mairaj-shaik'
const PP_URL   = 'https://projectpilot.co.in'

/* ═══════════════════════════════════════════════════════════
   SCENE DEFINITIONS
   Each scene controls: text content, glow colours, character
   size/offset, holographic panel positions and mode.
═══════════════════════════════════════════════════════════ */
const SCENES = [
  {
    id: 0,
    label: 'ARRIVAL',
    range: [0.00, 0.17],
    glow1: '#4a1af5', glow2: '#1a3a8f',
    char: { scale: 1.0, x: 18, y: 0 },
    text: {
      eyebrow: 'AI Engineer · Founder',
      headline: ['MAIRAJ', 'SHAIK'],
      body: 'Designing intelligent systems,\nenterprise platforms and\nscalable digital products.',
      cta: null,
    },
    panelMode: 'orbit',
  },
  {
    id: 1,
    label: 'IDENTITY',
    range: [0.17, 0.33],
    glow1: '#6d28d9', glow2: '#1e40af',
    char: { scale: 0.9, x: 20, y: -2 },
    text: {
      eyebrow: 'Who I Am',
      headline: ['I build systems,', 'not just software.'],
      body: 'From AI-powered experiences to enterprise\nplatforms and automation pipelines.\nEvery system designed to last.',
      cta: null,
    },
    panelMode: 'scatter',
  },
  {
    id: 2,
    label: 'SYSTEMS',
    range: [0.33, 0.50],
    glow1: '#0e7490', glow2: '#1e3a5f',
    char: { scale: 0.85, x: 22, y: 2 },
    text: {
      eyebrow: 'Systems Created',
      headline: ['Production.', 'Scale. Impact.'],
      body: '+50% qualified leads · 94% accuracy\n4× faster operations · 99.9% uptime SLA\n20+ systems across 4 industries.',
      cta: 'View Work',
    },
    panelMode: 'focused',
  },
  {
    id: 3,
    label: 'PROCESS',
    range: [0.50, 0.66],
    glow1: '#065f46', glow2: '#1e3a5f',
    char: { scale: 0.80, x: 18, y: 0 },
    text: {
      eyebrow: 'How I Build',
      headline: ['Discovery →', 'Scale.'],
      body: 'Architecture before engineering.\nObservability before shipping.\nEvery dependency explicit,\nevery interface intentional.',
      cta: null,
    },
    panelMode: 'process',
  },
  {
    id: 4,
    label: 'TECHNOLOGY',
    range: [0.66, 0.83],
    glow1: '#1e40af', glow2: '#4f46e5',
    char: { scale: 0.82, x: 20, y: 0 },
    text: {
      eyebrow: 'Technology',
      headline: ['The connected', 'ecosystem.'],
      body: 'Python · FastAPI · React · Next.js\nPostgreSQL · Docker · AWS · Azure\nTensorFlow · PyTorch · TypeScript',
      cta: null,
    },
    panelMode: 'tech',
  },
  {
    id: 5,
    label: 'VISION',
    range: [0.83, 1.00],
    glow1: '#b45309', glow2: '#7c3aed',
    char: { scale: 0.92, x: 18, y: -2 },
    text: {
      eyebrow: 'Founder of ProjectPilot',
      headline: ["Let's Build", "Something Exceptional."],
      body: 'The future of software is intelligent,\nautomated and deeply integrated.',
      cta: 'Get In Touch',
    },
    panelMode: 'cta',
  },
]

/* ═══════════════════════════════════════════════════════════
   PANEL DEFINITIONS — 3 panels only (reduced from 6)
   Panels support the story, they don't dominate it.
═══════════════════════════════════════════════════════════ */
const PANELS = [
  { id: 'ai',   label: 'AI Systems',         stat: '94% accuracy',  color: '#8b5cf6' },
  { id: 'ent',  label: 'Enterprise Software', stat: '99.9% uptime',  color: '#38bdf8' },
  { id: 'auto', label: 'Automation Platforms',stat: '80% ops saved', color: '#4ade80' },
]

// 3 panels: [x vw from centre, y vh from centre, rotateY, scale, opacity]
// Positioned near the character (right half), not scattered across entire screen
const PANEL_POSITIONS = {
  orbit:   [[ 28,-22,-12,1,0.85],[ 34, 4,10,1,0.80],[ 22,26,-8,1,0.75]],
  scatter: [[ 30,-28,-14,1,0.85],[ 38, 2,12,1,0.80],[ 26,28,-9,1,0.75]],
  focused: [[ 26,-20,-10,1,0.88],[ 32, 4, 9,1,0.82],[ 22,24,-7,1,0.78]],
  process: [[ 24,-18, -9,1,0.82],[ 30, 2, 8,1,0.76],[ 20,22,-6,1,0.70]],
  tech:    [[ 28,-22,-12,1,0.85],[ 34, 4,11,1,0.80],[ 24,28,-8,1,0.75]],
  cta:     [[ 22,-18, -8,1,0.80],[ 28, 2, 7,0.9,0.72],[ 18,22,-6,0.8,0.60]],
}

/* ═══════════════════════════════════════════════════════════
   PARTICLES — seeded, deterministic (no Math.random in render)
═══════════════════════════════════════════════════════════ */
const BG_DOTS = Array.from({length:28},(_,i)=>({
  x:(i*41+7)%100, y:(i*67+13)%100,
  s:1+(i%3), dur:5+(i%4), delay:(i%6)*0.9,
  col:i%3===0?'#8b5cf6':i%3===1?'#38bdf8':'#d4c4a8',
  op:0.12+(i%5)*0.05,
}))
const FG_DOTS = Array.from({length:18},(_,i)=>({
  x:(i*53+23)%100, y:(i*79+17)%100,
  s:2+(i%2), dur:3+(i%3), delay:(i%5)*0.7,
  col:i%2===0?'#d4c4a8':'#8b5cf6',
  op:0.18+(i%4)*0.06,
}))

/* ═══════════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════════ */
function getScene(t) {
  for (const s of SCENES) if (t >= s.range[0] && t < s.range[1]) return s
  return SCENES[SCENES.length - 1]
}
const ease = [0.22, 1, 0.36, 1]

/* ═══════════════════════════════════════════════════════════
   HOLOGRAPHIC PANEL
═══════════════════════════════════════════════════════════ */
function HoloPanel({ panel, pos, springX, springY }) {
  const [xPct, yPct, ry, scale, opacity] = pos
  const depth  = 0.3 + (PANELS.indexOf(panel) * 0.05)
  const pxOff  = useTransform(springX, v => v * 22 * depth)
  const pyOff  = useTransform(springY, v => v * 14 * depth)
  const floatDur = 3.8 + PANELS.indexOf(panel) * 0.4

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left:       `calc(50% + ${xPct}vw)`,
        top:        `calc(50% + ${yPct}vh)`,
        translateX: '-50%',
        translateY: '-50%',
        x:          pxOff,
        y:          pyOff,
        zIndex:     20,
      }}
      animate={{ opacity, scale }}
      transition={{ duration: 0.7, ease }}
    >
      <motion.div
        className="rounded-xl border backdrop-blur-sm"
        style={{
          padding:     '7px 13px',
          background:  'rgba(4,6,20,0.72)',
          borderColor: `${panel.color}48`,
          boxShadow:   `0 0 28px ${panel.color}18, 0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.055)`,
          transform:   `perspective(500px) rotateY(${ry}deg) rotateX(3deg)`,
          minWidth:    130,
        }}
        animate={{ y: [0, -(floatDur * 2.2), 0] }}
        transition={{ duration: floatDur + 1, repeat: Infinity, ease: 'easeInOut', delay: PANELS.indexOf(panel) * 0.4 }}
      >
        <div className="absolute top-0 left-4 right-4 h-px rounded-full"
          style={{ background: `linear-gradient(90deg,transparent,${panel.color}70,transparent)` }} />
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: panel.color, boxShadow: `0 0 6px ${panel.color}` }} />
          <span className="font-mono text-[7px] uppercase tracking-widest" style={{ color:`${panel.color}88` }}>
            active
          </span>
        </div>
        <p className="font-heading text-[11px] font-semibold leading-tight" style={{ color:'rgba(250,249,246,0.9)' }}>{panel.label}</p>
        <p className="font-mono text-[9px] mt-0.5" style={{ color:'rgba(255,255,255,0.32)' }}>{panel.stat}</p>
      </motion.div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SCENE TEXT
   Typography leads. The hierarchy is:
     1. Scene 0: MAIRAJ / SHAIK at maximum size
     2. All other scenes: large display heading
   Text anchors top-left, character is right supporting element.
═══════════════════════════════════════════════════════════ */
function SceneText({ scene }) {
  const isHero = scene.id === 0

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={scene.id}
        /* Hero: vertically centred on left half.
           Other scenes: upper-left, generous top padding. */
        className="absolute z-30 pointer-events-none"
        style={{
          left:  'clamp(1.25rem, 8vw, 5rem)',
          top:   isHero ? '50%' : 'clamp(5rem, 14vh, 8rem)',
          transform: isHero ? 'translateY(-50%)' : 'none',
          maxWidth: 'min(48vw, 560px)',
        }}
        initial={{ opacity:0, y:28, filter:'blur(10px)' }}
        animate={{ opacity:1, y:0,  filter:'blur(0px)' }}
        exit={{   opacity:0, y:-18, filter:'blur(8px)' }}
        transition={{ duration:0.75, ease }}
      >
        {/* Eyebrow */}
        <motion.p
          className="font-mono uppercase mb-4 sm:mb-5"
          style={{ fontSize:'0.6rem', letterSpacing:'0.4em', color:'rgba(212,196,168,0.6)' }}
          initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.15, duration:0.6 }}
        >
          {scene.text.eyebrow}
        </motion.p>

        {/* Headline — LARGE for hero, still large for other scenes */}
        <div className="mb-5 sm:mb-6">
          {scene.text.headline.map((line, i) => (
            <div key={i} style={{ overflow:'hidden', lineHeight: 1.0 }}>
              <motion.h1
                className="font-heading font-bold text-white"
                style={{
                  fontSize: isHero
                    ? 'clamp(3.75rem, 9vw, 8rem)'
                    : 'clamp(2rem, 4.5vw, 4.25rem)',
                  letterSpacing: '-0.04em',
                  lineHeight: 0.98,
                }}
                initial={{ y:'110%' }}
                animate={{ y:0 }}
                transition={{ duration: isHero ? 1.05 : 0.9, ease, delay: i * 0.07 }}
              >
                {line}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Role tags — hero only, appear below name */}
        {isHero && (
          <motion.div
            className="flex flex-wrap gap-x-4 gap-y-1 mb-5"
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.65, duration:0.7 }}
          >
            {['AI Engineer', 'Software Architect', 'Founder'].map((role, i) => (
              <span
                key={role}
                className="font-heading font-semibold"
                style={{
                  fontSize: 'clamp(0.9rem, 1.8vw, 1.4rem)',
                  color: i === 0 ? 'rgba(250,249,246,0.85)' : 'rgba(250,249,246,0.30)',
                  letterSpacing: '-0.02em',
                }}
              >
                {role}
              </span>
            ))}
          </motion.div>
        )}

        {/* Body */}
        <motion.p
          className="font-sans whitespace-pre-line leading-relaxed"
          style={{ fontSize:'clamp(0.75rem,1.2vw,0.9rem)', color:'rgba(255,255,255,0.40)' }}
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5, duration:0.7 }}
        >
          {scene.text.body}
        </motion.p>

        {/* CTA */}
        {scene.text.cta && (
          <motion.div className="mt-7" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.65, duration:0.6 }}>
            {scene.id === 5 ? (
              <a href={`mailto:${EMAIL}`}
                className="inline-flex items-center font-heading font-semibold text-[11px] tracking-widest uppercase bg-white text-[#050816] hover:bg-white/90 px-6 py-3 rounded-lg transition-all pointer-events-auto"
                style={{ minHeight:44 }}>
                {scene.text.cta}
              </a>
            ) : (
              <a href={PP_URL}
                className="inline-flex items-center font-heading font-semibold text-[11px] tracking-widest uppercase text-white/60 border border-white/[0.12] hover:border-white/28 hover:text-white px-6 py-3 rounded-lg transition-all pointer-events-auto"
                style={{ minHeight:44 }}>
                {scene.text.cta}
              </a>
            )}
          </motion.div>
        )}

        {/* Hero-only: bottom credential chips */}
        {isHero && (
          <motion.div className="mt-8 flex flex-wrap gap-2" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.85, duration:0.7 }}>
            {['Founder of ProjectPilot','20+ Systems Shipped','AI & ML Engineer'].map(c => (
              <span key={c} className="font-mono text-[8px] px-3 py-1.5 rounded border border-white/[0.09] text-white/40 uppercase tracking-widest" style={{ letterSpacing:'0.12em' }}>
                {c}
              </span>
            ))}
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

/* ═══════════════════════════════════════════════════════════
   HUD — top bar, scene dots, bottom CTA row
═══════════════════════════════════════════════════════════ */
function HUD({ scene, progress }) {
  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 py-4 flex items-center justify-between pointer-events-none select-none"
        style={{ background:'linear-gradient(to bottom,rgba(4,6,20,0.7) 0%,transparent 100%)' }}>
        <span className="font-heading text-sm font-bold text-white flex items-center gap-2.5">
          <img src="/favicon-48.png" alt="" className="w-6 h-6" width="48" height="48" />
          <span className="hidden sm:inline">Mairaj Shaik</span>
        </span>
        <div className="flex items-center gap-3">
          <AnimatePresence mode="wait">
            <motion.span key={scene.label}
              className="font-mono text-[9px] tracking-[0.35em] uppercase"
              style={{ color:'rgba(255,255,255,0.3)' }}
              initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}} exit={{opacity:0,y:4}}
              transition={{duration:0.3}}>
              {scene.label}
            </motion.span>
          </AnimatePresence>
          <div className="flex gap-1">
            {SCENES.map(s => (
              <div key={s.id} className="rounded-full transition-all duration-500"
                style={{
                  width:  s.id===scene.id ? '1.4rem' : '0.35rem',
                  height: '0.2rem',
                  background: s.id===scene.id ? 'rgba(212,196,168,0.8)' : 'rgba(255,255,255,0.12)',
                }} />
            ))}
          </div>
        </div>
        <a href={PP_URL} className="hidden sm:inline font-heading text-[10px] font-semibold text-white/45 hover:text-white/80 border border-white/[0.09] hover:border-white/22 px-3 py-1.5 rounded-lg transition-all pointer-events-auto text-right" style={{ letterSpacing:'0.05em' }}>
          ProjectPilot ↗
        </a>
      </div>

      {/* Right progress bar */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 pointer-events-none">
        <div className="w-px h-36 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.05)' }}>
          <motion.div className="w-full rounded-full" style={{ background:'linear-gradient(to bottom,#d4c4a8,rgba(212,196,168,0.2))', height:`${progress*100}%`, transition:'none' }} />
        </div>
      </div>

      {/* Bottom-right: contact row (scene 5 only) */}
      {scene.id === 5 && (
        <motion.div
          className="fixed bottom-8 right-5 sm:right-10 z-50 flex flex-col items-end gap-2 pointer-events-auto"
          initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:0.5,duration:0.7,ease}}
        >
          {[[GITHUB,'GitHub'],[LINKEDIN,'LinkedIn']].map(([href,label]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="font-heading text-[10px] text-white/40 hover:text-white/75 tracking-widest uppercase transition-colors">
              {label}
            </a>
          ))}
        </motion.div>
      )}

      {/* Scroll indicator — scene 0 only */}
      {scene.id === 0 && (
        <motion.div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 text-white/20 pointer-events-none"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.8,duration:0.8}}>
          <span className="font-mono text-[8px] tracking-[0.5em] uppercase">Scroll</span>
          <motion.div className="w-px h-7 bg-current origin-top" animate={{scaleY:[0.3,1,0.3]}} transition={{duration:2.5,repeat:Infinity}} />
        </motion.div>
      )}
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   ROOT — CinematicExperience
═══════════════════════════════════════════════════════════ */
export default function CinematicExperience() {
  const scrollRef = useRef(null)
  const [scene, setScene]       = useState(SCENES[0])
  const [progress, setProgress] = useState(0)

  /* ── Spring mouse parallax ─── */
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const sx   = useSpring(rawX, { stiffness:38, damping:16 })
  const sy   = useSpring(rawY, { stiffness:38, damping:16 })

  /* ── Layer transforms from mouse ─── */
  const bgX   = useTransform(sx, v => v * 5)
  const bgY   = useTransform(sy, v => v * 3.5)
  const glowX = useTransform(sx, v => v * 22)
  const glowY = useTransform(sy, v => v * 14)
  const charX = useTransform(sx, v => v * 12)
  const charY = useTransform(sy, v => v * 8)
  const charRY = useTransform(sx, [-1,1], [-7,7])
  const charRX = useTransform(sy, [-1,1], [5,-5])
  const fgX   = useTransform(sx, v => v * 30)
  const fgY   = useTransform(sy, v => v * 20)

  /* ── Mouse handler ─── */
  const onMouseMove = useCallback((e) => {
    rawX.set((e.clientX / window.innerWidth  - 0.5) * 2)
    rawY.set(-(e.clientY / window.innerHeight - 0.5) * 2)
  }, [rawX, rawY])

  /* ── GSAP scroll → scene ─── */
  useEffect(() => {
    if (!scrollRef.current) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: scrollRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress
          setProgress(p)
          setScene(getScene(p))
        },
      })
    })
    return () => ctx.revert()
  }, [])

  const panelPositions = PANEL_POSITIONS[scene.panelMode] ?? PANEL_POSITIONS.orbit

  return (
    /* 600vh scroll container */
    <div ref={scrollRef} style={{ height:'600vh', background:'#050816' }}>

      {/* ── FIXED WORLD ── */}
      <div
        className="fixed inset-0 overflow-hidden"
        style={{ background:'#050816' }}
        onMouseMove={onMouseMove}
      >

        {/* ─── Layer 1: Background particles ─── */}
        <motion.div className="absolute inset-0 pointer-events-none" style={{x:bgX,y:bgY}} aria-hidden>
          {BG_DOTS.map((d,i) => (
            <motion.div key={i} className="absolute rounded-full"
              style={{left:`${d.x}%`,top:`${d.y}%`,width:d.s,height:d.s,background:d.col,opacity:d.op,filter:'blur(0.6px)'}}
              animate={{y:[0,-10,0]}}
              transition={{duration:d.dur,repeat:Infinity,delay:d.delay,ease:'easeInOut'}} />
          ))}
        </motion.div>

        {/* ─── Layer 2: Ambient glow — contained to right half ─── */}
        <AnimatePresence mode="wait">
          <motion.div key={scene.id}
            className="absolute pointer-events-none rounded-full"
            style={{
              width:'52vw', height:'70vh',
              right:'0%', top:'50%',
              translateY:'-50%',
              x:glowX, y:glowY,
              filter:'blur(90px)',
            }}
            animate={{
              background: `radial-gradient(ellipse 50% 60% at 60% 50%,${scene.glow1}18 0%,${scene.glow2}10 50%,transparent 70%)`,
            }}
            initial={{ opacity:0 }} exit={{ opacity:0 }}
            transition={{ duration:1.5, ease:'easeInOut' }}
            aria-hidden />
        </AnimatePresence>

        {/* ─── Layer 3: Character ─────────────────────────────────
             Positioned right — supports the typography, doesn't compete.
             Size reduced 30% vs original. Shadows are subtle, natural.
        ─────────────────────────────────────────────────────────── */}
        <motion.div
          className="absolute right-0 top-0 h-full flex items-end justify-center pointer-events-none"
          style={{ width:'50%', x:charX, y:charY }}
        >
          <motion.div
            style={{
              rotateY: charRY,
              rotateX: charRX,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }}
            animate={{
              scale: scene.char.scale * 0.70,  /* ← 30% smaller across all scenes */
              x: `${scene.char.x * -0.5}vw`,
            }}
            transition={{ duration: 1.1, ease }}
          >
            {/* Subtle breathing + gentle float */}
            <motion.div
              animate={{ y:[0,-8,0], scaleX:[1,1.005,1], scaleY:[1,0.997,1] }}
              transition={{ duration:5.5, repeat:Infinity, ease:'easeInOut' }}
            >
              <img
                src="/founder.png"
                alt="Mairaj Shaik — AI Engineer and Founder"
                className="select-none"
                draggable={false}
                style={{
                  height:  'min(82vh, 620px)',
                  width:   'auto',
                  objectFit: 'contain',
                  /* Soft ambient glow — not a spotlight, just presence */
                  filter:  'drop-shadow(0 24px 60px rgba(139,92,246,0.28)) drop-shadow(0 0 30px rgba(59,130,246,0.14))',
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ─── Layer 4: Holographic panels ─── */}
        <div className="absolute inset-0 pointer-events-none">
          {PANELS.map((panel, i) => (
            <HoloPanel
              key={panel.id}
              panel={panel}
              pos={panelPositions[i]}
              springX={sx}
              springY={sy}
            />
          ))}
        </div>

        {/* ─── Layer 5: Foreground particles ─── */}
        <motion.div className="absolute inset-0 pointer-events-none z-[15]" style={{x:fgX,y:fgY}} aria-hidden>
          {FG_DOTS.map((d,i) => (
            <motion.div key={i} className="absolute rounded-full"
              style={{left:`${d.x}%`,top:`${d.y}%`,width:d.s+1,height:d.s+1,background:d.col,opacity:d.op,filter:'blur(0.3px)'}}
              animate={{y:[0,-8,0],x:[0,3,0]}}
              transition={{duration:d.dur,repeat:Infinity,delay:d.delay,ease:'easeInOut'}} />
          ))}
        </motion.div>

        {/* ─── Scene text overlay ─── */}
        <div className="absolute inset-0 z-30 pointer-events-none">
          <SceneText scene={scene} />
        </div>

        {/* ─── HUD ─── */}
        <HUD scene={scene} progress={progress} />

      </div>
    </div>
  )
}
