import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FxButton from './fx/FxButton'
import RocketMark, { GradientText } from './fx/RocketMark'
import { lockScroll } from '../lib/smooth'

const navLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#what-we-do' },
  { label: 'Process', href: '/#process' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
]

const EASE = [0.22, 1, 0.36, 1]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [overDark, setOverDark] = useState(false)

  useEffect(() => {
    let raf = 0
    const PROBE_Y = 44
    const check = () => {
      raf = 0
      setScrolled(window.scrollY > 40)
      // Is the strip under the header a dark section?
      const dark = Array.from(document.querySelectorAll('[data-theme="dark"]')).some((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= PROBE_Y && r.bottom >= PROBE_Y
      })
      setOverDark(dark)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('themechange', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('themechange', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [open])

  const light = overDark || open
  const tone = light ? 'text-cream' : 'text-charcoal'
  const pill = overDark
    ? 'bg-charcoal/85 backdrop-blur-[6px] border border-cream/10 shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)]'
    : 'bg-platinum/90 backdrop-blur-[6px] border border-charcoal/10 shadow-[0_20px_50px_-20px_rgba(26,26,26,.25)]'

  return (
    <header className="fixed inset-x-0 top-0 z-50" style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)' }}>
      <div className="fx-wrap">
        <div
          className={`mx-auto flex items-center justify-between gap-4 rounded-full transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${tone} ${
            scrolled && !open
              ? `max-w-[1040px] ${pill} pl-5 pr-2 py-2`
              : 'max-w-[1440px] border border-transparent px-0 py-2'
          }`}
        >
          <a href="/#top" className="group flex items-center gap-2 shrink-0" aria-label="Project Pilot home">
            <RocketMark size={34} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="font-display font-semibold text-[16px] tracking-tight">
              Project <GradientText>Pilot</GradientText>
            </span>
          </a>

          <nav className="hidden lg:flex items-center" aria-label="Primary" onMouseLeave={() => setHovered(null)}>
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onMouseEnter={() => setHovered(label)}
                className="relative px-4 py-2 text-[14px] font-display font-medium tracking-tight"
              >
                {hovered === label && (
                  <motion.span
                    layoutId="nav-pill"
                    className={`absolute inset-0 rounded-full ${light ? 'bg-cream/10' : 'bg-charcoal/[0.07]'}`}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex">
              <FxButton href="/book" size="sm" variant={overDark ? 'light' : 'dark'}>Let&apos;s talk</FxButton>
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`lg:hidden relative grid place-items-center w-11 h-11 rounded-full ${light ? 'bg-cream/10' : 'bg-charcoal text-cream'}`}
            >
              <span className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lg:hidden fixed inset-0 -z-10 bg-charcoal text-cream flex flex-col"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <nav className="fx-wrap flex-1 flex flex-col justify-center gap-1 pt-24" aria-label="Mobile">
              {[{ label: 'Home', href: '/#top' }, ...navLinks].map(({ label, href }, i) => (
                <span key={label} className="overflow-hidden">
                  <motion.a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-1"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    <span className="fx-mono text-cream/70 w-6">0{i + 1}</span>
                    <span className="fx-display text-[clamp(2.75rem,12vw,5rem)]">{label}</span>
                  </motion.a>
                </span>
              ))}
            </nav>
            <motion.div
              className="fx-wrap pb-10 flex flex-col gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <a href="/book" onClick={() => setOpen(false)} className="fx-btn fx-btn-light w-full justify-between">
                <span className="fx-btn-label">Book a strategy call</span>
                <span className="fx-btn-icon">→</span>
              </a>
              <a href="mailto:services@projectpilot.co.in" className="fx-mono text-cream/70">services@projectpilot.co.in</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
