import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroField from '../fx/HeroField'
import FxButton from '../fx/FxButton'
import { createFollower } from '../../lib/follow'

gsap.registerPlugin(ScrollTrigger)

const ParticleHero = lazy(() => import('../fx/ParticleHero'))

const EASE = [0.22, 1, 0.36, 1]
const WORDS = ['websites', 'ERP systems', 'CRMs', 'automations', 'AI agents', 'platforms']

const istFmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch { return false }
}

function RotatingWord({ active }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2800)
    return () => clearInterval(id)
  }, [active])
  const word = WORDS[i]
  return (
    <span aria-hidden="true" className="relative inline-flex overflow-hidden align-bottom leading-[1.12] pr-[0.1em] -my-[0.1em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={word} className="inline-flex fx-serif text-champagne">
          {word.split('').map((ch, k) => (
            <motion.span
              key={k}
              className="inline-block whitespace-pre"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1, transition: { duration: 0.7, ease: EASE, delay: 0.1 + k * 0.025 } }}
              exit={{ y: '-105%', opacity: 0, transition: { duration: 0.45, ease: EASE, delay: k * 0.015 } }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero({ ready }) {
  const track = useRef(null)
  const ref = useRef(null)
  const content = useRef(null)
  const hud = useRef(null)
  const caption = useRef(null)
  const coords = useRef(null)
  const clock = useRef(null)
  const reduce = useReducedMotion()
  const morph = useMotionValue(0)
  const [gl, setGl] = useState(false)

  useEffect(() => { setGl(hasWebGL()) }, [])

  // HUD readouts
  useEffect(() => {
    const onMove = (e) => {
      if (!coords.current) return
      coords.current.textContent = `X ${(e.clientX / window.innerWidth).toFixed(3)} · Y ${(e.clientY / window.innerHeight).toFixed(3)}`
    }
    const tick = () => { if (clock.current) clock.current.textContent = `${istFmt.format(new Date())} IST` }
    tick()
    const id = setInterval(tick, 1000)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { clearInterval(id); window.removeEventListener('pointermove', onMove) }
  }, [])

  // Scroll sequence while the section is stuck: copy clears → particles become a paper plane → caption
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ paused: true })
      tl.to(content.current, { yPercent: -18, opacity: 0, ease: 'power2.in', duration: 0.38 }, 0)
        .to(hud.current, { opacity: 0, duration: 0.15 }, 0)
        .fromTo(caption.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, ease: 'power3.out', duration: 0.25 }, 0.6)
        .to({}, { duration: 0.15 })
      const follower = createFollower((v) => {
        tl.progress(v)
        morph.set(Math.min(1, Math.max(0, (v - 0.12) / 0.6)))
      })
      const trigger = ScrollTrigger.create({
        trigger: track.current,
        start: 'top top',
        end: () => `+=${track.current.offsetHeight - ref.current.offsetHeight}`,
        onUpdate: (st) => follower.set(st.progress),
        onRefresh: (st) => follower.snap(st.progress),
      })
      return () => { follower.stop(); trigger.kill() }
    })
    return () => mm.revert()
  }, [morph])

  const rise = (d) => ({
    initial: reduce ? false : { y: '110%' },
    animate: ready ? { y: '0%' } : undefined,
    transition: { duration: 1.2, ease: EASE, delay: d },
  })
  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay: d },
  })

  // Phones hide their browser bar on scroll, so the section fills the tallest viewport (lvh) while
  // the copy is laid out in the shortest (svh). It sticks inside a taller track: the browser holds
  // sticky elements still by itself, while a JavaScript pin lags behind a finger and jerks.
  return (
    <div ref={track} className="relative bg-charcoal h-[calc(max(100lvh,640px)+120lvh)] motion-reduce:h-auto">
    <section
      ref={ref}
      id="top"
      data-theme="dark"
      className="sticky motion-reduce:relative top-0 h-[100lvh] min-h-[640px] bg-charcoal text-cream overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* soft dot terrain underneath, 3D particles on top */}
      <div className="absolute inset-0 opacity-40"><HeroField /></div>
      {gl && (
        <Suspense fallback={null}>
          <ParticleHero ready={ready} progress={morph} />
        </Suspense>
      )}

      {/* atmosphere */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_65%_at_18%_58%,rgba(26,26,26,.88)_15%,rgba(26,26,26,0)_70%)]" />
      <div className="absolute right-[5%] top-[15%] w-[45vw] h-[45vw] rounded-full pointer-events-none fx-float opacity-30 bg-[radial-gradient(circle,rgba(245,155,92,.3),rgba(245,155,92,.1)_35%,transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none bg-gradient-to-t from-charcoal to-transparent" />

      <div ref={content} className="relative z-10 h-[100svh] min-h-[640px] fx-wrap flex flex-col justify-center pt-20 pointer-events-none">
        <div className="pointer-events-auto">
          <motion.div {...fade(0.1)} className="mb-7 sm:mb-9">
            <span className="fx-glass inline-flex items-center gap-2.5 rounded-full pl-2 pr-4 py-1.5 text-[13px] text-cream/80">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-brand-orange animate-ping opacity-60" />
                <span className="relative w-2 h-2 rounded-full bg-brand-orange" />
              </span>
              Websites · ERPs · Business systems · AI
            </span>
          </motion.div>

          <h1 id="hero-heading" className="fx-display text-cream max-w-[14ch]" style={{ fontSize: 'clamp(3rem, 8.2vw, 8.4rem)', lineHeight: 0.92 }}>
            <span className="block overflow-hidden pb-[0.06em]"><motion.span className="block" {...rise(0.15)}>We build </motion.span></span>
            <span className="block overflow-hidden pb-[0.06em]"><motion.span className="block" {...rise(0.25)}><span className="sr-only">websites, business systems and AI </span><RotatingWord active={ready} /></motion.span></span>
            <span className="block overflow-hidden pb-[0.06em]"><motion.span className="block" {...rise(0.35)}>your rivals </motion.span></span>
            <span className="block overflow-hidden pb-[0.06em]"><motion.span className="block" {...rise(0.45)}>will envy<span className="text-brand-orange">.</span></motion.span></span>
          </h1>

          <div className="mt-9 sm:mt-11 flex flex-col md:flex-row md:items-end gap-8 md:gap-16">
            <motion.p {...fade(0.6)} className="text-cream/75 text-base sm:text-lg leading-relaxed max-w-[46ch] [text-wrap:pretty]">
              Sharp websites, custom ERP software, CRMs and AI automation that clear the busywork off your desk. Designed, built and launched by one team.
            </motion.p>
            <motion.div {...fade(0.7)} className="flex flex-wrap gap-3">
              <FxButton href="/book" variant="light">Plan my project</FxButton>
              <FxButton href="/#work" variant="ghost-light">See our work</FxButton>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute z-10 inset-x-0 top-0 h-[100svh] min-h-[640px] pointer-events-none">
      {/* appears once the particles have become a paper plane */}
      <div ref={caption} className="absolute z-10 inset-x-0 bottom-[12%] md:bottom-[16%] opacity-0 pointer-events-none">
        <div className="fx-wrap">
          <p className="fx-mono text-champagne mb-4">Flight PP-01 · Boarding now</p>
          <p className="fx-display text-cream" style={{ fontSize: 'clamp(2.75rem, 7vw, 7rem)', lineHeight: 0.95 }}>
            Ready for <span className="fx-serif text-champagne">takeoff?</span>
          </p>
        </div>
      </div>

      {/* HUD */}
      <div ref={hud} className="hidden md:block absolute z-10 inset-x-0 bottom-0 pointer-events-auto">
      <motion.div {...fade(0.9)}>
        <div className="fx-wrap pb-6 sm:pb-8 grid grid-cols-2 md:grid-cols-3 items-end gap-4 fx-mono text-cream/70">
          <a href="#manifesto" className="flex items-center gap-3 hover:text-cream transition-colors">
            <span className="relative block w-px h-10 bg-cream/15 overflow-hidden"><span className="absolute inset-0 bg-cream fx-scrollline" /></span>
            Scroll to take off
          </a>
          <span className="hidden md:block text-center" ref={coords}>X 0.000 · Y 0.000</span>
          <span className="text-right">
            <span className="hidden sm:inline">Status: cleared for takeoff · </span>
            <span ref={clock} />
          </span>
        </div>
      </motion.div>
      </div>
      </div>
    </section>
    </div>
  )
}
