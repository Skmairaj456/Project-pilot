import PageShell from '../components/PageShell'
import FaqList from '../components/FaqList'
import { Eyebrow, SplitHeading, Reveal } from '../components/fx/Text'
import FxButton, { Arrow } from '../components/fx/FxButton'
import { AutomationViz, CrmViz, ErpViz, WebsiteViz, WhatsAppViz } from '../components/home/Services'
import { SERVICES, serviceUrl } from '../data/services'
import { PROJECTS, projectUrl } from '../lib/projects'

const VISUALS = {
  website: <div className="py-8"><WebsiteViz /></div>,
  erp: <div className="p-4 sm:p-8"><ErpViz /></div>,
  crm: <div className="py-8"><CrmViz /></div>,
  whatsapp: <div className="py-6 sm:py-8"><WhatsAppViz /></div>,
  automation: <div className="px-4 py-8 sm:p-8"><AutomationViz /></div>,
}
const H2 = { fontSize: 'clamp(2.6rem, 6vw, 5.75rem)' }

export default function Service({ slug }) {
  const service = SERVICES.find((s) => s.slug === slug)
  // not every service has a case study yet
  const project = PROJECTS.find((p) => p.slug === service.project)
  const others = SERVICES.filter((s) => s !== service)

  return (
    <PageShell>
      <section data-theme="dark" className="bg-charcoal text-cream pt-28 sm:pt-40 pb-20 sm:pb-28 overflow-hidden" aria-labelledby="service-heading">
        <div className="fx-wrap grid lg:grid-cols-12 gap-x-10 gap-y-14 items-center">
          <div className="lg:col-span-7 min-w-0">
            <a href="/#what-we-do" className="fx-mono text-cream/75 hover:text-cream transition-colors inline-flex items-center gap-2 py-2"><span aria-hidden="true">←</span> All services</a>
            <SplitHeading id="service-heading" as="h1" dark parts={service.heading} className="mt-5" style={{ fontSize: 'clamp(2.6rem, 5.6vw, 5.5rem)' }} />
            <p className="mt-7 text-cream/75 text-[17px] sm:text-[19px] leading-relaxed max-w-[50ch] [text-wrap:pretty]">{service.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <FxButton href="/book" variant="light">Plan my project</FxButton>
              {project
                ? <FxButton href={projectUrl(project)} variant="ghost-light">See an example</FxButton>
                : <FxButton href="/contact" variant="ghost-light">Ask a question</FxButton>}
            </div>
          </div>
          <div className={`lg:col-span-5 min-w-0 rounded-[28px] ${service.viz === 'automation' ? 'border border-cream/10 bg-cream/[0.03]' : 'bg-cream text-charcoal'}`} aria-hidden="true">
            {VISUALS[service.viz]}
          </div>
        </div>
      </section>

      <section className="bg-platinum py-24 sm:py-36" aria-labelledby="need-heading">
        <div className="fx-wrap grid lg:grid-cols-12 gap-x-10 gap-y-12">
          <div className="lg:col-span-6">
            <Eyebrow className="mb-6">Sound familiar?</Eyebrow>
            <SplitHeading id="need-heading" parts={service.needTitle} style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.75rem)' }} />
          </div>
          <ul className="lg:col-span-6 border-b border-charcoal/15">
            {service.needs.map((n) => (
              <Reveal as="li" key={n} className="border-t border-charcoal/15 py-6 text-[19px] sm:text-[22px] leading-snug font-display tracking-tight [text-wrap:pretty]">{n}</Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-24 sm:py-36" aria-labelledby="features-heading">
        <div className="fx-wrap">
          <Eyebrow className="mb-6">What you get</Eyebrow>
          <SplitHeading id="features-heading" parts={service.featuresTitle} style={H2} />
          <ul className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {service.features.map((f) => (
              <Reveal as="li" key={f.title} className="border-t-2 border-charcoal pt-5">
                <h3 className="font-display font-medium text-[23px] sm:text-[26px] leading-tight tracking-tight">{f.title}</h3>
                <p className="mt-3 text-[16px] text-graphite leading-relaxed max-w-[40ch]">{f.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-orange text-charcoal py-20 sm:py-32" aria-labelledby="compare-heading">
        <div className="fx-wrap grid lg:grid-cols-12 gap-x-10 gap-y-8">
          <h2 id="compare-heading" className="lg:col-span-5 fx-display [text-wrap:balance]" style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.75rem)' }}>{service.compareTitle}</h2>
          <div className="lg:col-span-7 space-y-6 text-[18px] sm:text-[20px] leading-relaxed">
            {service.compare.map((c) => <Reveal as="p" key={c} className="max-w-[58ch]">{c}</Reveal>)}
          </div>
        </div>
      </section>

      {project && <section data-theme="dark" className="bg-charcoal text-cream" aria-label="Related case study">
        <a href={projectUrl(project)} data-cursor="Open" className="group block py-20 sm:py-32">
          <span className="fx-wrap flex items-end justify-between gap-8">
            <span className="min-w-0">
              <span className="fx-mono text-cream/75 block mb-6">Related case study</span>
              <span className="fx-display block transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-4" style={{ fontSize: 'clamp(2.4rem, 6.5vw, 6.5rem)' }}>{project.name}</span>
              <span className="block mt-5 text-[17px] sm:text-[19px] text-cream/75 max-w-[52ch]">{project.solution}</span>
            </span>
            <span className="shrink-0 grid place-items-center w-14 h-14 sm:w-20 sm:h-20 rounded-full border border-cream/25 transition-colors duration-500 group-hover:bg-brand-orange group-hover:text-charcoal group-hover:border-brand-orange"><Arrow size={24} /></span>
          </span>
        </a>
      </section>}

      <section className="bg-cream py-24 sm:py-36" aria-labelledby="faq-heading">
        <div className="fx-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-6">Questions</Eyebrow>
            <SplitHeading id="faq-heading" parts={[{ t: 'Asked' }, { t: 'often.', em: true, br: true }]} style={{ fontSize: 'clamp(2.75rem, 5vw, 4.75rem)' }} />
          </div>
          <FaqList items={service.faqs} className="lg:col-span-8" />
        </div>
      </section>

      <section className="bg-platinum py-24 sm:py-36" aria-labelledby="others-heading">
        <div className="fx-wrap">
          <SplitHeading id="others-heading" parts={[{ t: 'We also' }, { t: 'build these.', em: true }]} style={H2} />
          <ul className="mt-12 sm:mt-16 border-b border-charcoal/15">
            {others.map((s) => (
              <li key={s.slug} className="border-t border-charcoal/15">
                <a href={serviceUrl(s)} data-cursor="Open" className="group flex items-center justify-between gap-6 py-7">
                  <span className="font-display font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-3" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.75rem)', lineHeight: 1.05 }}>{s.nav}</span>
                  <span className="shrink-0 grid place-items-center w-12 h-12 rounded-full border border-charcoal/25 transition-colors duration-300 group-hover:bg-brand-orange group-hover:border-brand-orange"><Arrow size={18} /></span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <p className="text-[19px] text-graphite">Not sure which one you need? Tell us the problem.</p>
            <FxButton href="/book" variant="dark">Book a strategy call</FxButton>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
