import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { Eyebrow, SplitHeading, Reveal } from '../fx/Text'
import { ROCKET_SHAPE, ROCKET_WINDOW } from '../fx/RocketMark'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

const STEPS = [
  { code: 'WPT-01', title: 'We talk', body: "Tell us what's slowing you down. You leave the call knowing exactly what to do next." },
  { code: 'WPT-02', title: 'We design', body: "You see what you're getting before it exists. Nothing gets built until you say yes." },
  { code: 'WPT-03', title: 'We build', body: "Working pieces land early, so you can click, test and change your mind while it's still easy." },
  { code: 'WPT-04', title: 'We launch', body: 'We go live together, watch it closely, and improve it as real people start using it.' },
]

const PATH = 'M 30 250 C 180 250, 200 90, 340 100 S 520 260, 640 210 S 820 40, 960 70 S 1120 170, 1170 120'
const STOPS = [0.0, 0.33, 0.64, 1.0]

export default function Process() {
  const section = useRef(null)
  const pathRef = useRef(null)
  const plane = useRef(null)
  const [active, setActive] = useState(-1)
  const [points, setPoints] = useState([])

  useEffect(() => {
    const p = pathRef.current
    let len = 0
    try { len = p.getTotalLength() } catch { len = 0 }
    if (!len) { setActive(3); return }
    setPoints(STOPS.map((t) => {
      const pt = p.getPointAtLength(len * t)
      return { x: pt.x, y: pt.y }
    }))

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: '+=160%',
          pin: true,
          scrub: true,
          onUpdate: (st) => {
            const idx = STOPS.reduce((acc, s, i) => (st.progress >= s - 0.001 ? i : acc), -1)
            setActive((prev) => (prev === idx ? prev : idx))
          },
        },
      })
      tl.to(p, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
        .to(plane.current, {
          ease: 'none',
          duration: 1,
          motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5], autoRotate: true },
        }, 0)
      return () => tl.scrollTrigger?.kill()
    })
    mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      gsap.set(p, { strokeDasharray: 'none', strokeDashoffset: 0 })
      setActive(3)
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} id="process" className="relative bg-warm/50 overflow-hidden" aria-labelledby="process-heading">
      <div className="lg:h-screen flex flex-col justify-center py-24 lg:py-16">
        <div className="fx-wrap w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <Eyebrow n="04" className="mb-6">Flight plan</Eyebrow>
              <SplitHeading id="process-heading" parts={[{ t: 'Four stops' }, { t: 'to\u00a0launch.', em: true }]} style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }} />
            </div>
            <Reveal className="max-w-[34ch] text-graphite/75 text-[16px] leading-relaxed">
              No jargon and no mystery. You always know where we are and what comes next.
            </Reveal>
          </div>

          {/* Flight path (desktop) */}
          <div className="relative mt-10 hidden lg:block" aria-hidden="true">
            <svg viewBox="0 0 1200 300" className="w-full h-auto overflow-visible">
              <path d={PATH} fill="none" stroke="rgba(26,26,26,.12)" strokeWidth="1.5" strokeDasharray="3 7" />
              <path ref={pathRef} d={PATH} fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
              {points.map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r={active >= i ? 16 : 10} fill={active >= i ? 'rgba(245,155,92,.18)' : 'transparent'} style={{ transition: 'all .5s' }} />
                  <circle cx={pt.x} cy={pt.y} r="6" fill={active >= i ? '#f59b5c' : '#f5f4f1'} stroke="#1a1a1a" strokeWidth="1.5" style={{ transition: 'fill .4s' }} />
                  <text x={pt.x} y={pt.y - 26} textAnchor="middle" fontSize="12" fontFamily="Geist Mono" fill={active >= i ? '#1a1a1a' : 'rgba(26,26,26,.35)'} style={{ transition: 'fill .4s' }}>{STEPS[i].code}</text>
                </g>
              ))}
              <g ref={plane} transform="translate(30 250)">
                <circle r="22" fill="#1a1a1a" />
                <defs>
                  <linearGradient id="procRocket" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#3b8beb" /><stop offset=".5" stopColor="#a3927f" /><stop offset="1" stopColor="#f2a12e" />
                  </linearGradient>
                </defs>
                {/* brand rocket, nose aligned with the direction of travel */}
                <g transform="rotate(90) scale(0.46) translate(-32 -28)">
                  {ROCKET_SHAPE.map((d) => <path key={d} d={d} fill="url(#procRocket)" />)}
                  <circle {...ROCKET_WINDOW} fill="#1a1a1a" />
                </g>
              </g>
            </svg>
          </div>


          <ol className="mt-12 lg:mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {STEPS.map((s, i) => {
              const on = active >= i
              return (
                <li
                  key={s.title}
                  className={`relative rounded-[24px] p-6 transition-all duration-700 ${on ? 'bg-white shadow-[0_30px_60px_-30px_rgba(26,26,26,.3)] opacity-100 translate-y-0' : 'bg-white/40 opacity-50 lg:translate-y-4'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="fx-serif text-[3.25rem] leading-none text-charcoal">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`fx-mono rounded-full px-2.5 py-1 transition-colors duration-500 ${on ? 'bg-brand-orange text-charcoal' : 'bg-charcoal/[0.06] text-graphite/60'}`}>
                      {on ? (active === i && i < 3 ? 'In flight' : 'Cleared') : 'Queued'}
                    </span>
                  </div>
                  <h3 className="fx-display text-[1.5rem] mt-6 leading-tight">{s.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-graphite/75 [text-wrap:pretty]">{s.body}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
