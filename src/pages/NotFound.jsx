import PageShell from '../components/PageShell'
import RocketMark from '../components/fx/RocketMark'
import FxButton from '../components/fx/FxButton'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta({ title: 'Page not found — Project Pilot', noindex: true })
  return (
    <PageShell>
      <section data-theme="dark" className="relative min-h-[100svh] bg-charcoal text-cream grid place-items-center text-center overflow-hidden py-36">
        <p className="fx-display absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-cream/[0.045]" style={{ fontSize: '46vw', lineHeight: 0.8 }} aria-hidden="true">404</p>
        <div className="fx-wrap relative">
          <span className="inline-block fx-float" style={{ animationDuration: '7s' }}><RocketMark size={84} /></span>
          <h1 className="fx-display mt-8" style={{ fontSize: 'clamp(2.9rem, 8vw, 7.5rem)' }}>Wrong <span className="fx-serif text-champagne">airspace.</span></h1>
          <p className="mt-6 text-cream/75 text-[17px] max-w-[36ch] mx-auto">This page doesn&apos;t exist, or it moved. Let&apos;s get you back on course.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <FxButton href="/" variant="light">Back to home</FxButton>
            <FxButton href="/contact" variant="ghost-light">Contact us</FxButton>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
