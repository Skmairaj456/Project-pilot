import PageShell from '../components/PageShell'
import WorkCover from '../components/home/WorkCovers'
import { Eyebrow, SplitHeading, Reveal } from '../components/fx/Text'
import FxButton, { Arrow } from '../components/fx/FxButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { PROJECTS, projectUrl } from '../lib/projects'
import NotFound from './NotFound'

/** "+50% qualified leads" becomes a big figure and its label; plain phrases stay whole. */
function parseResult(text) {
  const m = text.trim().match(/^([+\d][\d.,]*[%×+]?)\s+(.+)$/)
  return m ? { figure: m[1], label: m[2] } : { label: text.trim() }
}

function Study({ project, index }) {
  usePageMeta({
    title: `${project.name}: case study — Project Pilot`,
    description: project.solution,
    path: projectUrl(project),
  })
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const results = project.outcome.split('·').map(parseResult)
  const flow = project.architecture.split('→').map((s) => s.trim())

  return (
    <PageShell>
      <article>
        <header data-theme="dark" className="bg-charcoal text-cream pt-28 sm:pt-36 pb-16 sm:pb-24">
          <div className="fx-wrap grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 min-w-0">
              <a href="/#work" className="fx-mono text-cream/75 hover:text-cream transition-colors inline-flex items-center gap-2 py-2"><span aria-hidden="true">←</span> All work</a>
              <SplitHeading as="h1" dark parts={[{ t: project.name }]} className="mt-5" style={{ fontSize: 'clamp(2.9rem, 6.2vw, 6rem)' }} />
              {project.tagline !== project.name && (
                <p className="mt-6 fx-serif text-champagne text-[clamp(1.5rem,2.4vw,2.2rem)] leading-tight">{project.tagline}</p>
              )}
              <ul className="mt-9 flex flex-wrap gap-2" aria-label="Built with">
                {project.stack.map((s) => <li key={s} className="rounded-full bg-cream/[0.08] px-3.5 py-1.5 text-[14px] text-cream/80">{s}</li>)}
              </ul>
            </div>
            <div className="work-card lg:col-span-6 aspect-square sm:aspect-[4/3] lg:aspect-square lg:max-h-[68vh] w-full"><WorkCover id={project.id} tag={null} /></div>
          </div>
        </header>

        <section className="bg-platinum py-24 sm:py-36">
          <div className="fx-wrap grid lg:grid-cols-12 gap-x-10 gap-y-5">
            <div className="lg:col-span-4"><Eyebrow>The problem</Eyebrow></div>
            <Reveal className="lg:col-span-8">
              <p className="fx-display [text-wrap:pretty]" style={{ fontSize: 'clamp(1.7rem, 3.4vw, 3.3rem)', lineHeight: 1.1, letterSpacing: '-0.035em' }}>{project.challenge}</p>
            </Reveal>
          </div>
          <div className="fx-wrap grid lg:grid-cols-12 gap-x-10 gap-y-5 mt-20 sm:mt-28">
            <div className="lg:col-span-4"><Eyebrow>What we built</Eyebrow></div>
            <div className="lg:col-span-8">
              <Reveal><p className="text-[18px] sm:text-[21px] leading-relaxed text-graphite max-w-[56ch] [text-wrap:pretty]">{project.solution}</p></Reveal>
              <ol className="mt-10 flex flex-wrap items-center gap-y-3" aria-label="How it fits together">
                {flow.map((f, i) => (
                  <li key={f} className="flex items-center">
                    {i > 0 && <span className="w-4 sm:w-8 h-px bg-charcoal/30" aria-hidden="true" />}
                    <span className="rounded-full bg-white border border-charcoal/10 px-4 py-2.5 text-[15px]">{f}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-brand-orange text-charcoal py-20 sm:py-28" aria-labelledby="results">
          <div className="fx-wrap">
            <h2 id="results" className="font-display font-medium text-[19px]">What changed</h2>
            <ul className="mt-10 grid md:grid-cols-3 gap-10">
              {results.map((r) => (
                <Reveal as="li" key={r.label} className="border-t-2 border-charcoal pt-5">
                  {r.figure ? (
                    <>
                      <span className="fx-display block" style={{ fontSize: 'clamp(3.75rem, 7.4vw, 7rem)' }}>{r.figure}</span>
                      <span className="block mt-3 text-[18px]">{r.label}</span>
                    </>
                  ) : (
                    <span className="fx-display block first-letter:uppercase" style={{ fontSize: 'clamp(2rem, 3.4vw, 3.25rem)' }}>{r.label}</span>
                  )}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <div data-theme="dark" className="bg-charcoal text-cream">
          <a href={projectUrl(next)} data-cursor="Next" className="group block py-24 sm:py-36">
            <span className="fx-wrap flex items-end justify-between gap-8">
              <span className="min-w-0">
                <span className="fx-mono text-cream/75 block mb-6">Next project</span>
                <span className="fx-display block transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-4" style={{ fontSize: 'clamp(2.6rem, 8vw, 8rem)' }}>{next.name}</span>
              </span>
              <span className="shrink-0 grid place-items-center w-14 h-14 sm:w-20 sm:h-20 rounded-full border border-cream/25 transition-colors duration-500 group-hover:bg-brand-orange group-hover:text-charcoal group-hover:border-brand-orange"><Arrow size={24} /></span>
            </span>
          </a>
          <div className="fx-wrap pb-20">
            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-cream/10 pt-10">
              <p className="text-[19px] text-cream/80">Have a problem like this one?</p>
              <FxButton href="/book" variant="light">Plan my project</FxButton>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  )
}

export default function CaseStudy({ slug }) {
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  return <Study project={PROJECTS[index]} index={index} />
}
