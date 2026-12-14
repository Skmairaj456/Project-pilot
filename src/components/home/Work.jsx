import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FEATURED_PROJECTS } from '../../mairaj/data/content'
import { Eyebrow, SplitHeading } from '../fx/Text'
import FxButton from '../fx/FxButton'
import WorkCover from './WorkCovers'

gsap.registerPlugin(ScrollTrigger)

export default function Work() {
  const section = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)
  const count = useRef(null)
  const total = FEATURED_PROJECTS.length

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth
      // cards lean into the direction of travel, harder the faster you scroll
      const proxy = { skew: 0 }
      const setSkew = gsap.quickSetter(track.current.querySelectorAll('.work-card'), 'skewX', 'deg')
      const setRot = gsap.quickSetter(track.current.querySelectorAll('.work-card'), 'rotateY', 'deg')
      const clamp = gsap.utils.clamp(-9, 9)
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            if (bar.current) bar.current.style.transform = `scaleX(${st.progress})`
            if (count.current) count.current.textContent = String(Math.min(total, Math.floor(st.progress * total) + 1)).padStart(2, '0')
            const skew = clamp(st.getVelocity() / -350)
            if (Math.abs(skew) > Math.abs(proxy.skew)) {
              proxy.skew = skew
              gsap.to(proxy, {
                skew: 0,
                duration: 0.9,
                ease: 'power3',
                overwrite: true,
                onUpdate: () => { setSkew(proxy.skew); setRot(proxy.skew * -1.4) },
              })
            }
          },
        },
      })
      return () => tween.scrollTrigger?.kill()
    })
    return () => mm.revert()
  }, [total])

  return (
    <section ref={section} id="work" data-theme="dark" className="relative bg-charcoal text-cream overflow-hidden" aria-labelledby="work-heading">
      <div className="lg:h-screen flex flex-col justify-center py-24 lg:py-0">
        <div
          ref={track}
          className="flex items-stretch gap-5 lg:gap-6 px-4 sm:px-8 xl:px-12 scroll-px-4 sm:scroll-px-8 xl:scroll-px-12 overflow-x-auto snap-x snap-mandatory w-full lg:motion-safe:overflow-visible lg:motion-safe:snap-none lg:motion-safe:w-max [scrollbar-width:none]"
          data-lenis-prevent-wheel=""
        >
          <div className="shrink-0 w-[82vw] sm:w-[60vw] lg:w-[34vw] flex flex-col justify-between lg:pr-10 snap-start">
            <div>
              <Eyebrow n="03" dark className="mb-6">Selected work</Eyebrow>
              <SplitHeading id="work-heading" dark parts={[{ t: 'Work that' }, { t: 'ships.', em: true }]} style={{ fontSize: 'clamp(3rem, 6.5vw, 7rem)' }} />
              <p className="mt-6 text-cream/60 text-[16px] leading-relaxed max-w-[36ch]">
                AI platforms, ERPs and online stores. Built for real customers on a busy Monday, not for a demo.
              </p>
            </div>
            <p className="lg:hidden fx-mono text-cream/60 flex items-center gap-3 pb-2" aria-hidden="true">
              Swipe through {total} projects <span className="h-px flex-1 bg-cream/20" /> <span className="text-brand-orange text-[18px]">→</span>
            </p>
            <div className="mt-10 hidden lg:block">
              <FxButton href="/portfolio" variant="light">Explore the Product Lab</FxButton>
              <div className="mt-10 flex items-center gap-4 fx-mono text-cream/50">
                <span ref={count}>01</span>
                <span className="relative h-px w-40 bg-cream/15 overflow-hidden"><span ref={bar} className="absolute inset-0 bg-brand-orange origin-left" style={{ transform: 'scaleX(0)' }} /></span>
                <span>{String(total).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          {FEATURED_PROJECTS.map((p, i) => (
            <a
              key={p.id}
              href="/portfolio"
              data-cursor="View"
              className="work-card group shrink-0 w-[82vw] sm:w-[60vw] lg:w-[40vw] xl:w-[36vw] h-[68vh] min-h-[480px] max-h-[720px] rounded-[28px] bg-graphite/40 border border-cream/[0.08] p-3 flex flex-col snap-start"
            >
              <div className="flex-1 min-h-0"><WorkCover id={p.id} /></div>
              <div className="px-3 pt-5 pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="fx-mono text-cream/40">{String(i + 1).padStart(2, '0')} · {p.tagline}</p>
                    <h3 className="fx-display text-[clamp(1.6rem,2.4vw,2.4rem)] mt-2 leading-none">{p.name}</h3>
                  </div>
                  <span className="shrink-0 grid place-items-center w-11 h-11 rounded-full border border-cream/15 transition-all duration-500 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-charcoal">
                    <span className="-rotate-45 transition-transform duration-500 group-hover:rotate-0">→</span>
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map((s) => (
                    <li key={s} className="rounded-full bg-cream/[0.06] px-2.5 py-1 text-[12px] text-cream/65">{s}</li>
                  ))}
                </ul>
              </div>
            </a>
          ))}
          <div className="shrink-0 w-4 lg:w-[6vw]" aria-hidden="true" />
        </div>
        <div className="lg:hidden fx-wrap mt-8">
          <FxButton href="/portfolio" variant="light">Explore the Product Lab</FxButton>
        </div>
      </div>
    </section>
  )
}
