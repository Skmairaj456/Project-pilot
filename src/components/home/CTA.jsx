import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Eyebrow, SplitHeading } from '../fx/Text'

const EMAIL = 'services@projectpilot.co.in'

/** Big circular button that drifts toward the pointer anywhere in the section. */
function OrbitButton() {
  const zone = useRef(null)
  const btn = useRef(null)
  useEffect(() => {
    const el = zone.current?.closest('section')
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const xTo = gsap.quickTo(btn.current, 'x', { duration: 1, ease: 'power3' })
    const yTo = gsap.quickTo(btn.current, 'y', { duration: 1, ease: 'power3' })
    const onMove = (e) => {
      const r = zone.current.getBoundingClientRect()
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2
      xTo(Math.max(-140, Math.min(140, (e.clientX - cx) * 0.18)))
      yTo(Math.max(-90, Math.min(90, (e.clientY - cy) * 0.18)))
    }
    const onLeave = () => { xTo(0); yTo(0) }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [])
  return (
    <div ref={zone} className="grid place-items-center">
      <a
        ref={btn}
        href="/book"
        className="group relative grid place-items-center w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-champagne text-charcoal overflow-hidden isolate"
      >
        <span className="absolute inset-0 -z-10 rounded-full bg-brand-orange scale-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100" />
        <svg className="absolute inset-0 w-full h-full fx-orbit" viewBox="0 0 200 200" aria-hidden="true" style={{ animationDuration: '18s' }}>
          <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
          <text fontFamily="Geist Mono" fontSize="11" letterSpacing="3.2" fill="#1a1a1a">
            <textPath href="#circ">START A PROJECT · BOOK A STRATEGY CALL · </textPath>
          </text>
        </svg>
        <span className="text-[2.2rem] transition-transform duration-500 -rotate-45 group-hover:rotate-0" aria-hidden="true">→</span>
        <span className="sr-only">Start a project — book a strategy call</span>
      </a>
    </div>
  )
}

export default function CTA() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" data-theme="dark" className="relative bg-charcoal text-cream overflow-hidden py-28 sm:py-40" aria-labelledby="cta-heading">
      <div className="absolute -left-[22%] top-[-10%] w-[75vw] h-[75vw] bg-[radial-gradient(circle,rgba(245,155,92,.26),rgba(245,155,92,.1)_35%,transparent_68%)] fx-float pointer-events-none" aria-hidden="true" />
      <div className="absolute -right-[22%] bottom-[-35%] w-[70vw] h-[70vw] bg-[radial-gradient(circle,rgba(212,196,168,.2),rgba(212,196,168,.08)_35%,transparent_68%)] fx-float pointer-events-none" style={{ animationDelay: '-7s' }} aria-hidden="true" />

      <div className="fx-wrap relative">
        <Eyebrow n="08" dark className="mb-8">Next destination</Eyebrow>
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-8">
            <SplitHeading
              id="cta-heading"
              dark
              parts={[{ t: 'Got an idea?' }, { t: "Let's fly it.", em: true, br: true }]}
              style={{ fontSize: 'clamp(3.25rem, 8vw, 8.5rem)', lineHeight: 0.92 }}
            />
            <p className="mt-8 text-cream/60 text-[17px] leading-relaxed max-w-[44ch] [text-wrap:pretty]">
              Tell us what you want to build, or what keeps breaking. We&apos;ll bring honest ideas, talk timeline and budget, and give you a clear next step.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copy}
                data-cursor={copied ? 'Copied' : 'Copy'}
                className="group fx-glass rounded-full pl-5 pr-2 py-2 flex items-center gap-4 hover:bg-cream/10 transition-colors"
              >
                <span className="font-display text-[15px] sm:text-[17px]">{EMAIL}</span>
                <span className={`grid place-items-center h-9 px-3 rounded-full fx-mono transition-colors duration-300 ${copied ? 'bg-brand-orange text-charcoal' : 'bg-cream/10 text-cream/70'}`} aria-live="polite">
                  {copied ? 'Copied ✓' : 'Copy'}
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <OrbitButton />
          </div>
        </div>
      </div>
    </section>
  )
}
