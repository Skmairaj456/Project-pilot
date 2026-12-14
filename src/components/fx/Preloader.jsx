import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { lockScroll } from '../../lib/smooth'
import RocketMark from './RocketMark'

const STEPS = ['Initializing systems', 'Calibrating interface', 'Cleared for takeoff']

export function shouldSkipPreloader() {
  if (typeof window === 'undefined') return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  try { return sessionStorage.getItem('pp-preloaded') === '1' } catch { return false }
}

/** Pre-flight counter. Calls onReveal as the curtain starts lifting, onDone when gone. */
export default function Preloader({ onReveal, onDone }) {
  const root = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    lockScroll(true)
    const counter = { v: 0 }
    let step = null
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        // Stepped manually below: page-load jank must never make the countdown skip ahead.
        paused: true,
        onComplete: () => {
          try { sessionStorage.setItem('pp-preloaded', '1') } catch { /* private mode */ }
          lockScroll(false)
          onDone()
        },
      })
      gsap.set('.pl-trail', { yPercent: -50, rotation: -45, scaleX: 0, transformOrigin: 'left center' })
      // engine rumble while the counter climbs
      gsap.to('.pl-rocket-body', { x: 'random(-1.6, 1.6)', y: 'random(-1.6, 1.6)', duration: 0.05, repeat: -1, repeatRefresh: true, ease: 'none' })
      gsap.to('.pl-flame', { scale: 'random(0.8, 1.25)', opacity: 'random(0.6, 1)', duration: 0.08, repeat: -1, repeatRefresh: true, ease: 'none' })
      tl.from('.pl-line', { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.06 })
        .from('.pl-rocket', { scale: 0.3, opacity: 0, duration: 0.9, ease: 'back.out(2)' }, 0)
        .to(counter, { v: 100, duration: 1.7, ease: 'power3.inOut', onUpdate: () => setN(Math.round(counter.v)) }, 0.1)
        .to('.pl-bar', { scaleX: 1, duration: 1.7, ease: 'power3.inOut' }, 0.1)
        // liftoff
        .to('.pl-rocket', { x: '70vw', y: '-80vh', scale: 0.6, duration: 0.9, ease: 'power3.in' }, '+=0.05')
        .to('.pl-trail', { scaleX: 1, opacity: 1, duration: 0.5, ease: 'power2.in' }, '<')
        .to('.pl-trail', { opacity: 0, duration: 0.4 }, '>-0.1')
        .to('.pl-inner', { yPercent: -40, opacity: 0, duration: 0.6, ease: 'power3.in' }, '<-0.2')
        .call(onReveal, null, '-=0.15')
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '-=0.3')

      const begin = performance.now()
      let last = begin
      step = () => {
        const now = performance.now()
        // smooth over page-load jank, but let slow devices catch up once past the normal runtime
        const cap = now - begin > 3500 ? 1 / 5 : 1 / 30
        const dt = Math.min((now - last) / 1000, cap)
        last = now
        if (tl.progress() < 1) tl.time(tl.time() + dt)
      }
      gsap.ticker.add(step)
    }, root)
    return () => { if (step) gsap.ticker.remove(step); ctx.revert(); lockScroll(false) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] bg-charcoal text-cream"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      role="status"
      aria-label="Loading"
    >
      {/* rocket on the pad */}
      <div className="absolute inset-0 grid place-items-center pointer-events-none">
        <div className="relative">
          <div
            className="pl-trail absolute left-1/2 top-1/2 h-[3px] w-[160vmax] origin-left opacity-0"
            style={{ background: 'linear-gradient(90deg, rgba(242,161,46,.9), rgba(59,139,235,.35) 40%, transparent 80%)', filter: 'blur(1px)' }}
          />
          <div className="pl-rocket relative">
            <span
              className="pl-flame absolute left-[4%] bottom-[4%] w-14 h-14 rounded-full blur-md"
              style={{ background: 'radial-gradient(circle, rgba(242,161,46,.95), rgba(245,155,92,.4) 50%, transparent 70%)' }}
            />
            <span className="pl-rocket-body block relative">
              <RocketMark size={148} />
            </span>
          </div>
        </div>
      </div>

      <div className="pl-inner relative fx-wrap h-full flex flex-col justify-between py-8 sm:py-10">
        <div className="flex justify-between">
          <span className="overflow-hidden"><span className="pl-line block fx-mono text-cream/70">Project Pilot — Flight deck</span></span>
          <span className="overflow-hidden"><span className="pl-line block fx-mono text-cream/70">v.2026</span></span>
        </div>
        <div>
          <div className="flex items-end justify-between gap-6">
            <span className="overflow-hidden">
              <span className="pl-line block fx-mono text-champagne">{STEPS[Math.min(2, Math.floor(n / 34))]}…</span>
            </span>
            <span className="overflow-hidden">
              <span className="pl-line block fx-display font-light tabular-nums leading-[0.8]" style={{ fontSize: 'clamp(6rem, 22vw, 20rem)' }}>
                {String(n).padStart(3, '0')}
              </span>
            </span>
          </div>
          <div className="mt-6 h-px bg-cream/10">
            <div className="pl-bar h-full origin-left scale-x-0" style={{ background: 'linear-gradient(90deg, #3b8beb, #a3927f, #f2a12e)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
