import { Eyebrow, SplitHeading, Reveal } from '../fx/Text'
import FxButton from '../fx/FxButton'

const ITEMS = [
  { title: 'Everything earns its place', body: 'Every page, button and screen has a job: bring in sales, bring in sign-ups or save you time. Looking good is the minimum.' },
  { title: 'Your team stops doing robot work', body: 'Copying, pasting, reminding, sorting leads. We hand the boring parts to software so your people can do the thinking.' },
  { title: 'People get it in seconds', body: 'Visitors see what you do, why it matters and where to click, without hunting around for clues.' },
  { title: "We don't vanish after launch", body: 'Launch day is when the real learning starts. Support is part of the plan, and you can keep us on for as long as you need.' },
]

export default function WhyUs() {
  return (
    <section id="why-choose-us" className="relative bg-platinum py-28 sm:py-40" aria-labelledby="why-heading">
      <div className="fx-wrap grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow n="05" className="mb-6">Why us</Eyebrow>
            <SplitHeading id="why-heading" parts={[{ t: 'Four promises.' }, { t: 'Hold us to them.', em: true, br: true }]} style={{ fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)' }} />
            <Reveal className="mt-6 text-graphite/85 text-[16px] leading-relaxed max-w-[38ch]">
              This is what it's like to have us on your side, from the first call to long after the site goes live.
            </Reveal>
            <Reveal delay={0.1} className="mt-8"><FxButton href="/book" variant="dark">Start a project</FxButton></Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7 flex flex-col gap-3">
          {ITEMS.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.06} as="li">
              <div className="group relative overflow-hidden rounded-[24px] border border-charcoal/[0.08] bg-white/50 p-6 sm:p-8 transition-colors duration-500 hover:bg-charcoal">
                <span className="absolute left-0 top-0 h-full w-1 bg-brand-orange origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100" aria-hidden="true" />
                <div className="flex gap-6 sm:gap-10">
                  <span className="fx-serif text-[2.75rem] sm:text-[3.5rem] leading-none text-charcoal/25 group-hover:text-champagne transition-colors duration-500">{String(i + 1).padStart(2, '0')}</span>
                  <div className="pt-1">
                    <h3 className="fx-display text-[1.4rem] sm:text-[1.75rem] leading-tight text-charcoal group-hover:text-cream transition-colors duration-500">{it.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-graphite/85 group-hover:text-cream/75 transition-colors duration-500 max-w-[52ch]">{it.body}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
