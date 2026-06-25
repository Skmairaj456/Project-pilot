import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { JOURNEY } from '../data/content'
import { SectionLabel } from '../components/FounderHeader'

gsap.registerPlugin(ScrollTrigger)

export default function WhoAmI() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const items = section.querySelectorAll('[data-step]')
    const ctx = gsap.context(() => {
      /* Animate the connecting line growing as you scroll */
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 60%', end: 'bottom 20%', scrub: 1.2 },
        }
      )

      /* Heading reveal */
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 88%', toggleActions: 'play none none reverse' } }
      )

      /* Each stage slides in and sticks while scrolling */
      items.forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, x: -36 },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 87%', toggleActions: 'play none none reverse' },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 bg-gradient-section border-y border-charcoal/[0.06] overflow-hidden">
      <span className="absolute right-4 sm:right-8 top-8 font-heading font-bold text-charcoal/[0.04] pointer-events-none select-none" style={{ fontSize: 'clamp(5rem, 14vw, 9rem)', lineHeight: 0.9 }} aria-hidden>01</span>

      <div className="max-w-content mx-auto">
        <SectionLabel>Who I Am</SectionLabel>
        <h2 ref={headingRef} className="font-heading text-display-sm font-bold text-charcoal mb-14 sm:mb-16 max-w-xl opacity-0">
          A trajectory built on <span className="font-serif italic font-normal text-champagne">shipping.</span>
        </h2>

        <div className="relative max-w-2xl">
          <div
            ref={lineRef}
            className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-champagne via-champagne/30 to-transparent origin-top"
            aria-hidden
          />
          <div className="space-y-12 sm:space-y-14">
            {JOURNEY.map((step, i) => (
              <div key={step.stage} data-step className="relative pl-12 sm:pl-14 opacity-0">
                <div
                  className="absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-champagne bg-platinum flex items-center justify-center"
                  style={i === JOURNEY.length - 1 ? { boxShadow: '0 0 16px rgba(212,196,168,0.4)' } : undefined}
                >
                  <div className={`w-2 h-2 rounded-full ${i === JOURNEY.length - 1 ? 'bg-charcoal animate-pulse' : 'bg-champagne'}`} />
                </div>
                <span className="text-[10px] font-heading uppercase tracking-[0.22em] text-champagne">{step.year}</span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal mt-0.5">{step.stage}</h3>
                <p className="text-graphite text-sm sm:text-base mt-2 leading-relaxed max-w-lg">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
