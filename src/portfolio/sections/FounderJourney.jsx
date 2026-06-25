import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FOUNDER_JOURNEY } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function FounderJourney() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const line = lineRef.current
    if (!section || !line) return undefined

    const items = section.querySelectorAll('[data-journey-item]')

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 1,
          },
        }
      )

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="founder-journey"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-32 bg-portfolio-slate overflow-hidden"
    >
      <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
        <p className="portfolio-eyebrow mb-4">Founder Journey</p>
        <h2 className="font-heading font-bold text-white text-display-sm tracking-tight mb-12 sm:mb-16">
          Built from the ground up
        </h2>

        <div className="relative max-w-xl">
          <div
            ref={lineRef}
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-portfolio-accent via-portfolio-accent/30 to-transparent origin-top"
            aria-hidden
          />

          <div className="space-y-10 sm:space-y-14">
            {FOUNDER_JOURNEY.map((step, i) => (
              <div key={step.stage} data-journey-item className="relative pl-10">
                <div
                  className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-portfolio-accent bg-portfolio-slate"
                  style={{ boxShadow: i === FOUNDER_JOURNEY.length - 1 ? '0 0 16px rgba(59,130,246,0.5)' : undefined }}
                />
                <p className="font-heading text-xl sm:text-2xl font-bold text-white">{step.stage}</p>
                <p className="text-sm sm:text-base text-white/45 mt-2 leading-relaxed">{step.description}</p>
                {i < FOUNDER_JOURNEY.length - 1 && (
                  <span className="block mt-6 text-white/15 text-lg" aria-hidden>↓</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
