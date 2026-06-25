import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { PROFILE } from '../data/content'

export default function ContactSection() {
  const ref = useScrollReveal({ y: 24, duration: 0.8 })

  return (
    <section id="contact" ref={ref} className="relative py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 bg-gradient-cta text-cream overflow-hidden">
      <div className="hero-grain" aria-hidden />
      <span
        className="absolute right-4 top-1/2 -translate-y-1/2 font-heading font-bold text-cream/[0.05] pointer-events-none select-none"
        style={{ fontSize: 'clamp(5rem, 14vw, 9rem)', lineHeight: 0.9 }}
        aria-hidden
      >
        09
      </span>
      <div className="relative z-10 max-w-content mx-auto text-center">
        <motion.h2
          className="font-heading text-display-sm font-bold mb-10 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Let&apos;s Build Something Exceptional
        </motion.h2>
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a href={`mailto:${PROFILE.email}`} className="btn-primary-invert w-full sm:w-auto">Contact Me</a>
          <a href={`mailto:${PROFILE.resumeMail}`} className="font-heading text-[13px] font-semibold text-cream/80 link-underline py-3 px-4 min-h-[48px] inline-flex items-center">Resume</a>
          <a href={PROFILE.projectPilot} className="font-heading text-[13px] font-semibold text-cream/80 link-underline py-3 px-4 min-h-[48px] inline-flex items-center">ProjectPilot</a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="font-heading text-[13px] font-semibold text-cream/80 link-underline py-3 px-4 min-h-[48px] inline-flex items-center">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="font-heading text-[13px] font-semibold text-cream/80 link-underline py-3 px-4 min-h-[48px] inline-flex items-center">LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
