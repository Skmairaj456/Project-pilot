import { useEffect, useState } from 'react'
import { scrollTo } from '../../lib/smooth'
import Magnetic from '../fx/Magnetic'
import RocketMark from '../fx/RocketMark'
import { SERVICES, serviceUrl } from '../../data/services'

const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })

const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#what-we-do' },
  { label: 'Process', href: '/#process' },
  { label: 'FAQ', href: '/#faq' },
]
const MORE = [
  { label: 'Book a call', href: '/book' },
  { label: 'Contact', href: '/contact' },
  { label: 'Meet the founder', href: '/portfolio' },
]

export default function Footer() {
  const [time, setTime] = useState(() => fmt.format(new Date()))
  useEffect(() => {
    const id = setInterval(() => setTime(fmt.format(new Date())), 10000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer data-theme="dark" className="relative bg-charcoal text-cream border-t border-cream/[0.07] overflow-hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="fx-wrap pt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <RocketMark size={44} title="Project Pilot" />
          <p className="mt-4 text-cream/70 text-[15px] leading-relaxed max-w-[28ch]">Websites, ERPs, business systems &amp; AI automation that earn their keep. Based in Hyderabad, India, working worldwide.</p>
        </div>
        <nav aria-label="Services" className="col-span-2 md:col-span-1">
          <p className="fx-mono text-cream/70">Services</p>
          <ul className="mt-4 space-y-2">
            {SERVICES.map((s) => <li key={s.slug}><a href={serviceUrl(s)} className="font-display text-[15px] text-cream/80 hover:text-champagne transition-colors">{s.nav}</a></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <p className="fx-mono text-cream/70">Navigate</p>
          <ul className="mt-4 space-y-2">
            {NAV.map((l) => <li key={l.label}><a href={l.href} className="font-display text-[15px] text-cream/80 hover:text-champagne transition-colors">{l.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="fx-mono text-cream/70">More</p>
          <ul className="mt-4 space-y-2">
            {MORE.map((l) => <li key={l.label}><a href={l.href} className="font-display text-[15px] text-cream/80 hover:text-champagne transition-colors">{l.label}</a></li>)}
          </ul>
        </div>
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <p className="fx-mono text-cream/70">Local time</p>
          <p className="mt-4 font-display text-[15px] text-cream/80 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" /> {time} IST · Hyderabad
          </p>
          <a href="mailto:services@projectpilot.co.in" className="mt-2 block font-display text-[15px] text-cream/80 hover:text-champagne transition-colors">services@<wbr />projectpilot.co.in</a>
        </div>
      </div>

      <div className="mt-20 select-none" aria-hidden="true">
        <p className="fx-display text-center whitespace-nowrap leading-[0.78] tracking-[-0.06em] text-cream" style={{ fontSize: '18vw' }}>
          {'Project '.split('').map((ch, i) => (
            <span key={`a${i}`} className="fx-letter">{ch}</span>
          ))}
          {'Pilot'.split('').map((ch, i, arr) => (
            <span
              key={`b${i}`}
              className="fx-letter bg-clip-text text-transparent"
              style={{
                // one continuous brand gradient spread across the five letters
                backgroundImage: 'linear-gradient(90deg, #3b8beb 0%, #6f9bd0 35%, #c49a6a 70%, #f2a12e 100%)',
                backgroundSize: `${arr.length * 100}% 100%`,
                backgroundPosition: `${(i / (arr.length - 1)) * 100}% 0`,
              }}
            >
              {ch}
            </span>
          ))}
        </p>
      </div>

      <div className="fx-wrap border-t border-cream/[0.08] mt-4 py-6 flex items-center justify-between gap-4">
        <p className="fx-mono text-cream/70">© 2026 Project Pilot</p>
        <Magnetic strength={0.4}>
          <button type="button" onClick={() => scrollTo(0)} className="fx-mono text-cream/70 hover:text-cream transition-colors flex items-center gap-2 py-2">
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </Magnetic>
      </div>
    </footer>
  )
}
