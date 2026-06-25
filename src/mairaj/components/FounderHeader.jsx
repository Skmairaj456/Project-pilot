import { useEffect, useState, useRef } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Building', href: '#building' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Contact', href: '#contact' },
]

export default function FounderHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.title = 'Mairaj Shaik — AI Engineer & Founder'
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-platinum/98 backdrop-blur-md border-b border-charcoal/[0.06] py-3' : 'py-4 sm:py-5'
      }`}
    >
      <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 font-heading text-[15px] font-bold text-charcoal tracking-tight hover:opacity-70 transition-opacity">
          <img src="/favicon-48.png" alt="" className="w-8 h-8" width="48" height="48" />
          <span className="hidden xs:inline">Mairaj Shaik</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className="font-heading text-[12px] font-medium text-graphite hover:text-charcoal transition-colors link-underline tracking-wide">
              {label}
            </a>
          ))}
        </nav>
        <a href="https://projectpilot.co.in" className="btn-primary-outline text-[11px] py-2.5 px-4 min-h-0 hidden sm:inline-flex">
          ProjectPilot
        </a>
        <button type="button" className="md:hidden p-2" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span className="block w-5 h-0.5 bg-charcoal mb-1" />
          <span className="block w-5 h-0.5 bg-charcoal" />
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-charcoal/[0.06] bg-platinum/98 px-4 py-4 flex flex-col gap-3">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className="font-heading text-charcoal py-2" onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}

export function FounderFooter() {
  return (
    <footer className="py-8 px-4 border-t border-charcoal/[0.08] bg-platinum">
      <div className="max-w-content mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-graphite text-[12px]">© 2026 Mairaj Shaik · Founder of <a href="https://projectpilot.co.in" className="link-underline text-charcoal">ProjectPilot</a></p>
        <div className="flex gap-6">
          <a href="https://github.com/Skmairaj456" target="_blank" rel="noopener noreferrer" className="font-heading text-[12px] text-graphite hover:text-charcoal link-underline">GitHub</a>
          <a href="/" className="font-heading text-[12px] text-graphite hover:text-charcoal link-underline">Agency Site</a>
        </div>
      </div>
    </footer>
  )
}

export function SectionLabel({ children, num }) {
  return (
    <div className="mb-6 sm:mb-8">
      <p className="eyebrow">{children}</p>
      <span className="mt-3 block w-14 h-0.5 rounded-full bg-gradient-to-r from-champagne to-transparent" aria-hidden />
      {num && (
        <span
          className="absolute right-4 sm:right-8 top-8 font-heading font-bold text-charcoal/[0.04] pointer-events-none select-none"
          style={{ fontSize: 'clamp(5rem, 14vw, 9rem)', lineHeight: 0.9 }}
          aria-hidden
        >
          {num}
        </span>
      )}
    </div>
  )
}
