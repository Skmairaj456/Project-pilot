import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Eyebrow, Reveal } from '../fx/Text'
import { createFollower } from '../../lib/follow'

gsap.registerPlugin(ScrollTrigger)

/* Tiny live scenes set into the headline, one per promise. */
function SiteViz() {
  return (
    <svg viewBox="0 0 200 96" aria-hidden="true">
      <rect width="200" height="96" fill="#3b8beb" />
      <rect x="38" y="20" width="124" height="90" rx="9" fill="#faf9f6" />
      <rect x="52" y="35" width="58" height="9" rx="3" fill="#1a1a1a" /><rect x="52" y="50" width="40" height="5" rx="2.5" fill="#1a1a1a" fillOpacity=".2" />
      <rect className="mv-buy" x="52" y="64" width="44" height="17" rx="8.5" fill="#f2a12e" />
      <rect x="122" y="35" width="28" height="46" rx="5" fill="#d4c4a8" />
      <path className="mv-tap" d="M0 0V19L5.2 14.2 9 22.5 12.6 21 8.8 12.8 16 12.4Z" fill="#1a1a1a" stroke="#faf9f6" strokeWidth="2" />
    </svg>
  )
}

function SystemViz() {
  return (
    <svg viewBox="0 0 200 96" aria-hidden="true">
      <rect width="200" height="96" fill="#1a1a1a" />
      {[38, 58, 44, 68, 54, 76].map((h, i) => (
        <rect key={i} className="mv-bar" style={{ animationDelay: `${i * -0.45}s` }} x={36 + i * 22} y={96 - h} width="14" height={h} rx="4" fill={i === 5 ? '#f2a12e' : i % 2 ? '#d4c4a8' : '#6f675a'} />
      ))}
    </svg>
  )
}

function AutomationViz() {
  return (
    <svg viewBox="0 0 200 96" aria-hidden="true">
      <rect width="200" height="96" fill="#f2a12e" />
      <path d="M40 48H92M108 48C130 48 128 26 160 26M108 48C130 48 128 70 160 70" fill="none" stroke="#1a1a1a" strokeOpacity=".35" strokeWidth="3" />
      <path className="mv-flow" d="M40 48H100C130 48 128 26 160 26" fill="none" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 140" />
      <path className="mv-flow" style={{ animationDelay: '-.9s' }} d="M40 48H100C130 48 128 70 160 70" fill="none" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 140" />
      <circle cx="40" cy="48" r="9" fill="#faf9f6" /><circle cx="100" cy="48" r="15" fill="#1a1a1a" /><path d="M100 40 102 46 108 48 102 50 100 56 98 50 92 48 98 46Z" fill="#faf9f6" />
      <circle cx="160" cy="26" r="9" fill="#faf9f6" /><circle cx="160" cy="70" r="9" fill="#faf9f6" />
    </svg>
  )
}

const LINES = [
  { what: 'Websites', Viz: SiteViz, then: 'that sell.' },
  { what: 'Systems', Viz: SystemViz, then: 'that run.' },
  { what: 'Automation', Viz: AutomationViz, then: 'that never sleeps.' },
]

const STATS = [
  { value: 30, suffix: '+', label: 'Projects delivered', note: 'Not mockups. Live and doing real work.' },
  { value: 10, suffix: '+', label: 'Industries served', note: 'From factory floors to SaaS dashboards.' },
  { value: 95, suffix: '%', label: 'Client satisfaction', note: 'Across the projects we have delivered.' },
]

function Counter({ to, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduce) { ref.current.textContent = `${to}${suffix}`; return }
    const c = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}` },
    })
    return () => c.stop()
  }, [inView, to, suffix, reduce])
  return <span ref={ref}>0{suffix}</span>
}

export default function Manifesto() {
  const textRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const followers = []
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.mv-line').forEach((line) => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
          .fromTo(line, { opacity: 0.1 }, { opacity: 1 }, 0)
          .fromTo(line.querySelector('.mv-pill'), { scaleX: 0.35, rotation: -10 }, { scaleX: 1, rotation: 0, ease: 'power2.out' }, 0)
          .fromTo(line.querySelector('.mv-then'), { x: '0.7em' }, { x: 0, ease: 'power2.out' }, 0)
        const follower = createFollower((v) => tl.progress(v))
        followers.push(follower)
        ScrollTrigger.create({
          trigger: line, start: 'top 92%', end: 'top 52%',
          onUpdate: (st) => follower.set(st.progress),
          onRefresh: (st) => follower.snap(st.progress),
        })
      })
    }, textRef)
    return () => {
      followers.forEach((f) => f.stop())
      ctx.revert()
    }
  }, [])

  return (
    <section id="manifesto" className="relative bg-platinum py-28 sm:py-40 overflow-hidden" aria-label="About Project Pilot">
      <div className="fx-wrap">
        <Eyebrow n="01">Who we are</Eyebrow>
        <h2 ref={textRef} className="fx-display text-charcoal mt-8 sm:mt-12" style={{ fontSize: 'clamp(2.9rem, 7vw, 6.5rem)' }}>
          {LINES.map(({ what, Viz, then }) => (
            <span key={what} className="mv-line flex flex-wrap items-center gap-x-[0.2em] gap-y-1 py-[0.11em]">
              <span>{what}</span>
              <span className="mv-pill" aria-hidden="true"><Viz /></span>
              <span className="mv-then fx-serif">{then}</span>
            </span>
          ))}
        </h2>

        <div className="mt-16 sm:mt-24 pt-8 border-t border-charcoal/10 grid lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-7">
            <p className="fx-display text-charcoal max-w-[26ch] [text-wrap:balance]" style={{ fontSize: 'clamp(1.6rem, 2.7vw, 2.6rem)', lineHeight: 1.14, letterSpacing: '-0.03em' }}>
              Plenty of agencies hand over the files and wave goodbye. We stay in the cockpit.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-1">
            <p className="text-graphite/80 text-[17px] leading-relaxed max-w-[44ch]">
              One crew plans it, designs it, builds it and helps you fly it. Made for founders and growing businesses that have outgrown templates, messy spreadsheets and chasing five different vendors.
            </p>
          </Reveal>
        </div>

        <div className="mt-24 sm:mt-32 grid sm:grid-cols-3 gap-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="group relative h-full rounded-[28px] bg-white border border-charcoal/[0.07] p-7 sm:p-8 overflow-hidden transition-colors duration-500 hover:bg-charcoal">
                <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-brand-orange/0 blur-3xl transition-colors duration-700 group-hover:bg-brand-orange/30" aria-hidden="true" />
                <p className="fx-mono text-graphite/85 group-hover:text-cream/70 transition-colors">{s.label}</p>
                <p className="fx-display text-charcoal group-hover:text-cream transition-colors mt-14 tabular-nums" style={{ fontSize: 'clamp(4rem, 8vw, 7.5rem)', lineHeight: 0.85 }}>
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-6 text-[15px] text-graphite/80 group-hover:text-cream/70 transition-colors max-w-[28ch]">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
