import PageShell from '../components/PageShell'
import { Eyebrow, SplitHeading, Reveal } from '../components/fx/Text'
import FxButton, { Arrow } from '../components/fx/FxButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { PROJECTS, projectUrl } from '../lib/projects'
import { PROFILE, ACHIEVEMENTS } from '../data/content'

const SKILLS = [
  { name: 'AI systems', text: 'Models that tell you what to do next, not one more dashboard to check.' },
  { name: 'ERP platforms', text: 'Orders, stock and production in one flow that people actually use.' },
  { name: 'Automation', text: 'Work that sorts, routes and finishes itself while nobody watches the inbox.' },
  { name: 'Cloud architecture', text: 'Services that stay secure and steady when real traffic turns up.' },
  { name: 'SaaS products', text: 'Products that new teams understand quickly and keep using.' },
]

export default function Founder() {
  usePageMeta({
    title: 'Mairaj Shaik — AI Engineer & Founder of Project Pilot',
    description: 'Mairaj Shaik builds AI platforms, automation, ERPs and SaaS products, and founded Project Pilot.',
    path: '/portfolio',
  })
  const stats = ACHIEVEMENTS.slice(0, 3)

  return (
    <PageShell>
      <section data-theme="dark" className="bg-charcoal text-cream pt-28 sm:pt-32 pb-16 sm:pb-20 lg:min-h-[100svh] flex items-center" aria-labelledby="founder-heading">
        <div className="fx-wrap w-full grid lg:grid-cols-12 gap-x-10 gap-y-12 items-center">
          <div className="lg:col-span-7 min-w-0">
            <Eyebrow dark className="mb-6">{PROFILE.titles.join(' · ')}</Eyebrow>
            <SplitHeading id="founder-heading" as="h1" dark parts={[{ t: 'Mairaj' }, { t: 'Shaik.', em: true, br: true }]} style={{ fontSize: 'clamp(4.25rem, 12.5vw, 12.5rem)' }} />
            <p className="mt-8 text-cream/75 text-[17px] sm:text-[19px] leading-relaxed max-w-[44ch] [text-wrap:pretty]">
              I build the software behind growing businesses: AI platforms, automation, ERPs and the backends that keep them running. I also founded Project Pilot.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <FxButton href="#projects" variant="light">See what I&apos;ve built</FxButton>
              <FxButton href={`mailto:${PROFILE.email}`} variant="ghost-light">Email me</FxButton>
            </div>
          </div>
          <div className="lg:col-span-5 relative aspect-square w-full max-w-[560px] mx-auto rounded-[28px] overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#f9b988_0%,#f59b5c_45%,#c9682a_100%)]">
            <picture>
              <source srcSet="/founder-v2.webp" type="image/webp" />
              <img src="/founder-v2.png" alt="Illustration of Mairaj Shaik at a laptop" width={1536} height={1024} draggable={false} className="absolute inset-0 w-full h-full object-cover object-center select-none" />
            </picture>
          </div>
        </div>
      </section>

      <section className="bg-platinum py-24 sm:py-36" aria-labelledby="skills-heading">
        <div className="fx-wrap">
          <Eyebrow className="mb-6">What I do</Eyebrow>
          <SplitHeading id="skills-heading" parts={[{ t: 'One engineer.' }, { t: 'The whole stack.', em: true, br: true }]} style={{ fontSize: 'clamp(2.75rem, 7vw, 7rem)' }} />
          <ul className="mt-14 sm:mt-20 border-b border-charcoal/15">
            {SKILLS.map((s) => (
              <Reveal as="li" key={s.name} className="border-t border-charcoal/15 py-7 sm:py-9 grid md:grid-cols-12 gap-x-10 gap-y-2 items-baseline">
                <h3 className="md:col-span-6 font-display font-medium tracking-tight" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.75rem)', lineHeight: 1.05 }}>{s.name}</h3>
                <p className="md:col-span-6 text-[17px] text-graphite leading-relaxed max-w-[46ch]">{s.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-orange text-charcoal py-16 sm:py-24" aria-label="In numbers">
        <ul className="fx-wrap grid sm:grid-cols-3 gap-10">
          {stats.map((s) => (
            <Reveal as="li" key={s.label} className="border-t-2 border-charcoal pt-5">
              <span className="fx-display block" style={{ fontSize: 'clamp(3.75rem, 8vw, 7.5rem)' }}>{s.value}{s.suffix}</span>
              <span className="block mt-3 text-[18px]">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="projects" data-theme="dark" className="bg-charcoal text-cream py-24 sm:py-36" aria-labelledby="projects-heading">
        <div className="fx-wrap">
          <Eyebrow dark className="mb-6">Selected work</Eyebrow>
          <SplitHeading id="projects-heading" dark parts={[{ t: 'Things' }, { t: "I've built.", em: true }]} style={{ fontSize: 'clamp(2.75rem, 7vw, 7rem)' }} />
          <ul className="mt-14 sm:mt-20 border-b border-cream/15">
            {PROJECTS.map((p) => (
              <li key={p.id} className="border-t border-cream/15">
                <a href={projectUrl(p)} data-cursor="Open" className="group flex items-center justify-between gap-6 py-7 sm:py-9">
                  <span className="min-w-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-3">
                    <span className="block font-display font-medium tracking-tight" style={{ fontSize: 'clamp(1.6rem, 3.6vw, 3.25rem)', lineHeight: 1.05 }}>{p.name}</span>
                    {p.tagline !== p.name && <span className="block mt-2 text-[16px] text-cream/75">{p.tagline}</span>}
                  </span>
                  <span className="shrink-0 grid place-items-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-cream/25 transition-colors duration-300 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-charcoal"><Arrow size={18} /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-platinum py-28 sm:py-44 text-center" aria-labelledby="talk-heading">
        <div className="fx-wrap">
          <SplitHeading id="talk-heading" parts={[{ t: 'Got something' }, { t: 'worth building?', em: true, br: true }]} style={{ fontSize: 'clamp(2.75rem, 8.5vw, 8.5rem)' }} />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <FxButton href={`mailto:${PROFILE.email}`} variant="dark">Email me</FxButton>
            <FxButton href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" variant="ghost-dark">LinkedIn</FxButton>
            <FxButton href={PROFILE.github} target="_blank" rel="noopener noreferrer" variant="ghost-dark">GitHub</FxButton>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
