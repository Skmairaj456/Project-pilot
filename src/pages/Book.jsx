import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import PageShell from '../components/PageShell'
import BoardingPass from '../components/BoardingPass'
import { Eyebrow, SplitHeading } from '../components/fx/Text'
import { Arrow } from '../components/fx/FxButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { sendEnquiry, CALENDAR_URL, EMAIL } from '../lib/enquiry'

const GOALS = [
  { value: 'new-website', label: 'A new website', code: 'WEB' },
  { value: 'redesign', label: 'A website redesign', code: 'NEW' },
  { value: 'erp-crm', label: 'An ERP, CRM or internal tool', code: 'ERP' },
  { value: 'automation', label: 'Automation or AI', code: 'BOT' },
  { value: 'conversion', label: 'More sales from my site', code: 'CRO' },
  { value: 'other', label: 'Something else', code: 'TBD' },
]
const TIMELINES = [
  { value: 'asap', label: 'As soon as possible', short: 'ASAP' },
  { value: '3months', label: 'Within 3 months', short: '3 months' },
  { value: '6months', label: '6 months or more', short: '6 months+' },
  { value: 'exploring', label: 'Just exploring', short: 'Open ticket' },
]
const STEPS = ['About you', 'Your project', 'Anything else']
const EMPTY = { name: '', email: '', company: '', goal: '', timeline: '', message: '' }

const Optional = () => <span className="text-graphite/80 font-normal">(optional)</span>

function Choices({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="pp-label">{legend}</legend>
      <div className="grid sm:grid-cols-2 gap-2.5 mt-3">
        {options.map((o) => (
          <label key={o.value} className="pp-choice">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={onChange} required />
            <span className="pp-radio" aria-hidden="true" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function Book() {
  usePageMeta({
    title: 'Book a strategy call — Project Pilot',
    description: 'Tell us what you want to build in three quick steps, then pick a time for a 30-minute strategy call with Project Pilot.',
    path: '/book',
  })
  const [data, setData] = useState(EMPTY)
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('idle') // idle | sending | error | done
  const card = useRef(null)
  const moved = useRef(false)
  const done = status === 'done'

  const onChange = (e) => {
    const { name, value } = e.target
    setData((d) => ({ ...d, [name]: value }))
  }
  const go = (n) => {
    moved.current = true
    setStep(n)
    setStatus('idle')
  }

  // Focus follows the step, so keyboard and screen-reader users are not left behind
  useEffect(() => {
    if (!moved.current) return
    card.current.querySelector('[data-step-title]')?.focus({ preventScroll: true })
    const top = card.current.getBoundingClientRect().top
    if (top < 0) window.scrollBy({ top: top - 110, behavior: 'smooth' })
  }, [step, done])

  const onSubmit = async (e) => {
    e.preventDefault()
    // Every step submits, so the browser checks its required fields before moving on
    if (step < 3) {
      go(step + 1)
      return
    }
    setStatus('sending')
    try {
      await sendEnquiry(data)
      moved.current = true
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  const goal = GOALS.find((g) => g.value === data.goal)
  const time = TIMELINES.find((t) => t.value === data.timeline)
  const pass = (
    <BoardingPass name={data.name} company={data.company} goal={goal?.label} code={goal?.code} departure={time?.short} step={step} cleared={done} />
  )

  return (
    <PageShell>
      <section data-theme="dark" className="relative bg-charcoal text-cream overflow-hidden min-h-[100svh] pt-28 sm:pt-36 pb-20 sm:pb-28" aria-labelledby="book-heading">
        <div className="absolute -left-[20%] -top-[20%] w-[80vw] h-[80vw] pointer-events-none bg-[radial-gradient(circle,rgba(59,139,235,.16),transparent_65%)]" aria-hidden="true" />
        <div className="absolute -right-[20%] -bottom-[30%] w-[80vw] h-[80vw] pointer-events-none bg-[radial-gradient(circle,rgba(242,161,46,.2),transparent_65%)]" aria-hidden="true" />
        <div className="fx-wrap relative grid lg:grid-cols-12 gap-x-10 gap-y-10 items-start">
          <div className="lg:col-span-6 min-w-0">
            <Eyebrow dark className="mb-6">Book a strategy call</Eyebrow>
            <SplitHeading id="book-heading" as="h1" dark parts={[{ t: 'Where do you' }, { t: 'want to go?', em: true, br: true }]} style={{ fontSize: 'clamp(2.9rem, 6vw, 5.75rem)' }} />
            <p className="mt-6 text-cream/75 text-[17px] leading-relaxed max-w-[42ch] [text-wrap:pretty]">
              Three quick steps, about a minute. Then pick a time and we&apos;ll spend 30 minutes on your project.
            </p>
            <div className="hidden lg:block mt-10 max-w-[440px]">{pass}</div>
          </div>

          <div ref={card} className="lg:col-span-6 min-w-0 rounded-[28px] bg-platinum text-charcoal p-6 sm:p-10">
            {done ? (
              <div className="py-4">
                <h2 data-step-title tabIndex={-1} className="fx-display text-[clamp(2.2rem,4vw,3.5rem)] outline-none">You&apos;re <span className="fx-serif">cleared.</span></h2>
                <p className="mt-5 text-graphite text-[17px] leading-relaxed max-w-[40ch]">
                  We&apos;ve got your details, {data.name.trim().split(' ')[0]}. Last thing: choose a time that suits you.
                </p>
                <a href={CALENDAR_URL} className="pp-submit mt-8">Pick a time <Arrow /></a>
                <div className="lg:hidden mt-10">{pass}</div>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="flex items-center justify-between gap-4">
                  <h2 data-step-title tabIndex={-1} className="font-display font-medium text-[19px] tracking-tight outline-none">{STEPS[step - 1]}</h2>
                  <p className="fx-mono text-graphite">Step {step} of 3</p>
                </div>
                <div className="flex gap-1.5 mt-4" aria-hidden="true">
                  {STEPS.map((s, i) => (
                    <span key={s} className="h-1 flex-1 rounded-full bg-charcoal/10 overflow-hidden">
                      <span className="block h-full bg-brand-orange origin-left transition-transform duration-700" style={{ transform: `scaleX(${step > i ? 1 : 0})` }} />
                    </span>
                  ))}
                </div>

                <motion.div
                  key={step}
                  initial={moved.current ? { opacity: 0, x: 24 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 space-y-6"
                >
                  {step === 1 && (
                    <>
                      <label className="block"><span className="pp-label">Your name</span>
                        <input className="pp-input" name="name" value={data.name} onChange={onChange} autoComplete="name" required />
                      </label>
                      <label className="block"><span className="pp-label">Email</span>
                        <input className="pp-input" type="email" name="email" value={data.email} onChange={onChange} autoComplete="email" inputMode="email" required />
                      </label>
                      <label className="block"><span className="pp-label">Company <Optional /></span>
                        <input className="pp-input" name="company" value={data.company} onChange={onChange} autoComplete="organization" />
                      </label>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <Choices legend="What do you need?" name="goal" options={GOALS} value={data.goal} onChange={onChange} />
                      <Choices legend="When do you want it live?" name="timeline" options={TIMELINES} value={data.timeline} onChange={onChange} />
                    </>
                  )}
                  {step === 3 && (
                    <label className="block"><span className="pp-label">What should we know before we talk? <Optional /></span>
                      <textarea className="pp-input resize-y" name="message" rows={6} value={data.message} onChange={onChange} placeholder="Budget, a link to your site, the thing that keeps breaking…" />
                    </label>
                  )}
                </motion.div>

                {status === 'error' && (
                  <p role="alert" className="mt-6 rounded-xl bg-red-50 border border-red-200 text-red-800 text-[15px] p-4">
                    That didn&apos;t send. Your answers are still here, so please try again, or email <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                  </p>
                )}

                <div className="mt-8 flex gap-3">
                  {step > 1 && <button type="button" onClick={() => go(step - 1)} disabled={status === 'sending'} className="pp-back">Back</button>}
                  <button type="submit" disabled={status === 'sending'} className="pp-submit flex-1">
                    {step < 3 ? 'Continue' : status === 'sending' ? 'Sending…' : 'Send and pick a time'} <Arrow />
                  </button>
                </div>
                <p className="mt-5 text-[14px] text-graphite">We only use your details to reply to you.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
