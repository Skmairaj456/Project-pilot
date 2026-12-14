import { useState } from 'react'
import PageShell from '../components/PageShell'
import CopyEmail from '../components/CopyEmail'
import { Eyebrow, SplitHeading } from '../components/fx/Text'
import FxButton, { Arrow } from '../components/fx/FxButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { sendEnquiry, EMAIL } from '../lib/enquiry'

export default function Contact() {
  usePageMeta({
    title: 'Contact — Project Pilot',
    description: 'Send Project Pilot a message about your website, ERP, CRM or automation project, or book a strategy call.',
    path: '/contact',
  })
  const [status, setStatus] = useState('idle') // idle | sending | error | done

  const onSubmit = async (e) => {
    e.preventDefault()
    const fields = Object.fromEntries(new FormData(e.currentTarget))
    setStatus('sending')
    try {
      await sendEnquiry(fields)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <PageShell>
      <section className="bg-platinum pt-28 sm:pt-44 pb-24 sm:pb-36" aria-labelledby="contact-heading">
        <div className="fx-wrap grid lg:grid-cols-12 gap-x-10 gap-y-12 items-start">
          <div className="lg:col-span-6 min-w-0">
            <Eyebrow className="mb-6">Contact</Eyebrow>
            <SplitHeading id="contact-heading" as="h1" parts={[{ t: 'Say hello.' }, { t: 'A human replies.', em: true, br: true }]} style={{ fontSize: 'clamp(2.9rem, 6vw, 5.75rem)' }} />
            <p className="mt-6 text-graphite text-[17px] leading-relaxed max-w-[42ch] [text-wrap:pretty]">
              A question, a rough idea or a full brief. Send whatever you have and we&apos;ll get back to you within 1–2 business days.
            </p>
            <div className="mt-8"><CopyEmail /></div>
            <div className="mt-12 pt-8 border-t border-charcoal/10 max-w-[440px] hidden lg:block">
              <p className="font-display font-medium text-[19px] tracking-tight">Rather talk it through?</p>
              <p className="mt-2 mb-6 text-graphite text-[16px]">Book a 30-minute strategy call instead.</p>
              <FxButton href="/book" variant="dark">Book a call</FxButton>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 rounded-[28px] bg-white border border-charcoal/[0.07] p-6 sm:p-10 shadow-[0_40px_80px_-50px_rgba(26,26,26,.35)]">
            {status === 'done' ? (
              <div role="status" className="py-10">
                <h2 className="fx-display text-[clamp(2.2rem,4vw,3.5rem)]">Message <span className="fx-serif">landed.</span></h2>
                <p className="mt-5 text-graphite text-[17px] leading-relaxed max-w-[38ch]">Thanks for writing. We&apos;ll reply within 1–2 business days.</p>
                <a href="/#work" className="pp-submit mt-8">See our work meanwhile <Arrow /></a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                <label className="block"><span className="pp-label">Your name</span>
                  <input className="pp-input" name="name" autoComplete="name" required />
                </label>
                <label className="block"><span className="pp-label">Email</span>
                  <input className="pp-input" type="email" name="email" autoComplete="email" inputMode="email" required />
                </label>
                <label className="block"><span className="pp-label">Message</span>
                  <textarea className="pp-input resize-y" name="message" rows={6} required />
                </label>
                {status === 'error' && (
                  <p role="alert" className="rounded-xl bg-red-50 border border-red-200 text-red-800 text-[15px] p-4">
                    That didn&apos;t send. Please try again, or email <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                  </p>
                )}
                <button type="submit" disabled={status === 'sending'} className="pp-submit w-full">{status === 'sending' ? 'Sending…' : 'Send message'} <Arrow /></button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
