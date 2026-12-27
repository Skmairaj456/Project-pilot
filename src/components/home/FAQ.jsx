import { Eyebrow, SplitHeading, Reveal } from '../fx/Text'
import FaqList from '../FaqList'
import { FAQS } from '../../data/faqs'

export default function FAQ() {
  return (
    <section id="faq" className="relative bg-cream py-28 sm:py-40" aria-labelledby="faq-heading">
      <div className="fx-wrap grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <Eyebrow n="07" className="mb-6">FAQ</Eyebrow>
          <SplitHeading id="faq-heading" parts={[{ t: 'Fair' }, { t: 'questions.', em: true, br: true }]} style={{ fontSize: 'clamp(2.75rem, 5vw, 4.75rem)' }} />
          <Reveal className="mt-8 text-graphite/85 text-[15px]">
            Still curious?{' '}
            <a href="mailto:services@projectpilot.co.in" className="text-charcoal underline decoration-brand-orange decoration-2 underline-offset-4 hover:decoration-charcoal transition-colors">Ask us directly</a>
          </Reveal>
        </div>
        <FaqList items={FAQS} className="lg:col-span-8" />
      </div>
    </section>
  )
}
