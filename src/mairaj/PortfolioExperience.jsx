/**
 * PortfolioExperience — the complete immersive portfolio.
 *
 * Structure:
 *   - Fixed full-page R3F canvas (PortfolioWorld) renders the living 3D world
 *   - scrollRef syncs scroll progress to the camera
 *   - 6 HTML sections scroll normally; each is min-h-screen
 *   - GSAP ScrollTrigger drives text reveal animations
 *   - Dark reading-gradient ensures text stays readable over 3D
 */

import { useRef, useEffect, lazy, Suspense } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROFILE, FEATURED_PROJECTS, BUILDING_NOW, EXPERTISE, TECH_STACK, ACHIEVEMENTS, JOURNEY, FOUNDER_STORY } from './data/content'
import { useDevice } from '../portfolio/hooks/useDevice'
import { useGitHubRepos } from './hooks/useGitHubRepos'
import { useCountUp } from '../portfolio/hooks/useCountUp'

const PortfolioWorld = lazy(() => import('./world/PortfolioWorld'))

gsap.registerPlugin(ScrollTrigger)

/* ── Helpers ─────────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1]
const ITEM = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }
const STAGGER = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }

function ReadingVeil({ className = '' }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ background: 'linear-gradient(105deg, rgba(5,8,22,0.96) 0%, rgba(5,8,22,0.92) 38%, rgba(5,8,22,0.65) 62%, rgba(5,8,22,0.15) 85%, transparent 100%)' }}
      aria-hidden
    />
  )
}

function MetricCard({ value, suffix, label, start, delay = 0 }) {
  const count = useCountUp(value, { duration: 2000, start })
  return (
    <motion.div className="border border-white/[0.08] bg-white/[0.03] rounded-lg px-5 py-5 sm:px-6 sm:py-6" variants={ITEM}>
      <p className="font-heading font-bold text-3xl sm:text-4xl text-white tabular-nums tracking-tight">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="text-[13px] text-white/50 mt-2 font-sans">{label}</p>
    </motion.div>
  )
}

/* ── Section 0: Hero ──────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-screen min-h-[100dvh] flex flex-col justify-center px-4 sm:px-6 md:px-10" aria-labelledby="ms-name">
      <ReadingVeil />
      <div className="relative z-10 max-w-content mx-auto w-full pt-24 pb-16">
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.p variants={ITEM} className="eyebrow text-champagne mb-7">
            Founder · AI Engineer · Software Architect
          </motion.p>

          <motion.h1
            id="ms-name"
            variants={ITEM}
            className="font-heading font-bold text-white tracking-tight"
            style={{ fontSize: 'clamp(2.75rem, 7.5vw, 5.25rem)', lineHeight: 0.95, letterSpacing: '-0.04em' }}
          >
            {PROFILE.name.toUpperCase()}
          </motion.h1>

          <motion.div variants={ITEM} className="mt-6 space-y-1">
            {PROFILE.titles.map((t, i) => (
              <p key={t} className="font-heading text-xl sm:text-2xl"
                style={{ color: i === 0 ? 'rgba(250,249,246,0.95)' : 'rgba(250,249,246,0.5)' }}>
                {t}
              </p>
            ))}
          </motion.div>

          <motion.div variants={ITEM} className="mt-5">
            {PROFILE.description.map((l) => (
              <p key={l} className="text-white/45 text-sm sm:text-base leading-relaxed">{l}</p>
            ))}
          </motion.div>

          <motion.div variants={ITEM} className="mt-8 flex flex-wrap gap-2">
            {PROFILE.credentials.map((c) => (
              <span key={c} className="px-3 py-1.5 rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-heading text-white/70 tracking-wide">
                {c}
              </span>
            ))}
          </motion.div>

          <motion.div variants={ITEM} className="mt-10 flex flex-wrap gap-3 items-center">
            <a href="#projects" className="btn-primary-invert">Explore Projects</a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="font-heading text-[13px] font-semibold text-white/60 hover:text-white link-underline py-3 px-2 min-h-[48px] inline-flex items-center transition-colors">
              GitHub ↗
            </a>
            <a href={`mailto:${PROFILE.email}`} className="font-heading text-[13px] font-semibold text-white/60 hover:text-white link-underline py-3 px-2 min-h-[48px] inline-flex items-center transition-colors">
              Contact
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-4 sm:left-6 md:left-10 flex flex-col items-center gap-2 text-white/25"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          aria-hidden
        >
          <span className="text-[9px] font-heading uppercase tracking-[0.3em]">Scroll</span>
          <motion.span className="block w-px h-10 bg-current origin-top" animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 1.5 }} />
        </motion.div>
      </div>
    </section>
  )
}

/* ── Section 1: Projects ─────────────────────────────────── */
function ProjectsSection() {
  const sectionRef = useRef(null)
  const [activeIdx, setActiveIdx] = [useRef(0), (v) => { activeIdx.current = v }]
  const project = FEATURED_PROJECTS[0] // used as default

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('[data-reveal]')
    if (!els) return
    const ctx = gsap.context(() => {
      els.forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 32 }, {
          opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
      })
    }, sectionRef.current)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-10 py-20">
      <ReadingVeil />
      <div className="relative z-10 max-w-content mx-auto w-full">
        <div data-reveal>
          <p className="eyebrow text-champagne mb-3">02 · Featured Projects</p>
          <h2 className="font-heading text-display-sm font-bold text-white mb-10 tracking-tight">
            Production systems shipped
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          {FEATURED_PROJECTS.slice(0,4).map((p, i) => (
            <motion.a
              key={p.id}
              href={p.live || p.github}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              className="block rounded-xl border border-white/[0.08] bg-white/[0.03] p-6 hover:border-white/[0.18] hover:bg-white/[0.06] transition-all duration-300 group"
              style={{ opacity: 0 }}
              whileHover={{ y: -3 }}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white group-hover:text-cream transition-colors">{p.name}</h3>
                <span className="text-[10px] font-heading uppercase tracking-widest text-champagne/70 shrink-0">{p.tagline.split('·')[0].trim()}</span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-5">{p.challenge}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {p.stack.slice(0,4).map((t) => (
                  <span key={t} className="text-[10px] font-mono px-2 py-1 rounded bg-white/[0.05] border border-white/[0.07] text-white/55">{t}</span>
                ))}
              </div>
              <p className="font-heading text-[12px] font-semibold text-champagne">{p.outcome}</p>
            </motion.a>
          ))}
        </div>

        {FEATURED_PROJECTS.slice(4).length > 0 && (
          <div data-reveal className="mt-6 flex gap-3" style={{ opacity: 0 }}>
            {FEATURED_PROJECTS.slice(4).map((p) => (
              <a key={p.id} href={p.github} target="_blank" rel="noopener noreferrer"
                className="text-[13px] font-heading text-white/50 hover:text-white link-underline py-2">
                {p.name} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ── Section 2: Technology ───────────────────────────────── */
function TechSection() {
  const sectionRef = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 24 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 87%', toggleActions: 'play none none reverse' },
        })
      })
    }, sectionRef.current)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-10 py-20">
      <ReadingVeil />
      <div className="relative z-10 max-w-content mx-auto w-full">
        <div data-reveal style={{ opacity: 0 }}>
          <p className="eyebrow text-champagne mb-3">03 · Technology</p>
          <h2 className="font-heading text-display-sm font-bold text-white mb-4 tracking-tight">
            Connected ecosystem
          </h2>
          <p className="text-white/45 text-sm sm:text-base max-w-md mb-10">
            Relationships between technologies, not a flat list. Each connection represents production-grade integration.
          </p>
        </div>

        <div data-reveal className="grid sm:grid-cols-3 gap-4" style={{ opacity: 0 }}>
          {[
            { label: 'AI / ML', items: ['Python', 'TensorFlow', 'PyTorch'], color: '#8b5cf6' },
            { label: 'Backend', items: ['FastAPI', 'PostgreSQL', 'Docker'], color: '#38bdf8' },
            { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript'], color: '#61dafb' },
            { label: 'Infra', items: ['AWS', 'Azure', 'Kubernetes'], color: '#ff9900' },
          ].map((group) => (
            <div key={group.label} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-2 h-2 rounded-full" style={{ background: group.color }} />
                <p className="font-heading text-[11px] uppercase tracking-widest text-white/50">{group.label}</p>
              </div>
              {group.items.map((t) => (
                <div key={t} className="flex items-center gap-2.5 py-2 border-b border-white/[0.04] last:border-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                  <span className="font-mono text-sm text-white/75">{t}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Section 3: Architecture ─────────────────────────────── */
function ArchSection() {
  const sectionRef = useRef(null)
  const [active, setActive] = [useRef(0), (v) => { /* handled below */ }]

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, x: -24 }, {
          opacity: 1, x: 0, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 87%', toggleActions: 'play none none reverse' },
        })
      })
    }, sectionRef.current)
    return () => ctx.revert()
  }, [])

  return (
    <section id="engineering" ref={sectionRef} className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-10 py-20">
      <ReadingVeil />
      <div className="relative z-10 max-w-content mx-auto w-full">
        <div data-reveal style={{ opacity: 0 }}>
          <p className="eyebrow text-champagne mb-3">04 · System Architecture</p>
          <h2 className="font-heading text-display-sm font-bold text-white mb-4 tracking-tight">
            What I Build
          </h2>
          <p className="text-white/45 text-sm max-w-md mb-10">
            Every system follows the same pattern: data in, intelligence out, scale by design.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXPERTISE.slice(0,6).map((exp, i) => (
            <div key={exp.id} data-reveal className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-5" style={{ opacity: 0 }}>
              <p className="font-heading text-base font-bold text-white mb-2">{exp.title}</p>
              <p className="text-sm text-white/45 leading-relaxed mb-4">{exp.description}</p>
              <div className="space-y-1.5">
                {exp.nodes.map((node, ni) => (
                  <div key={node} className="flex items-center gap-2 text-[11px] font-mono text-white/40">
                    <span className="w-1 h-1 rounded-full bg-champagne/60 shrink-0" />
                    {node}
                    {ni < exp.nodes.length-1 && <span className="ml-auto text-white/15">→</span>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Section 4: Journey + Currently Building ─────────────── */
function JourneySection() {
  const sectionRef = useRef(null)
  const lineRef    = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const ctx = gsap.context(() => {
      gsap.fromTo(lineRef.current, { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 60%', end: 'bottom 30%', scrub: 1 },
      })
      section.querySelectorAll('[data-step]').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, x: -32 }, {
          opacity: 1, x: 0, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-10 py-20">
      <ReadingVeil />
      <div className="relative z-10 max-w-content mx-auto w-full">
        <p className="eyebrow text-champagne mb-3">05 · Founder Journey</p>
        <h2 className="font-heading text-display-sm font-bold text-white mb-14 tracking-tight max-w-xl">
          A trajectory built on<br /><span className="text-white/35">shipping.</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Timeline */}
          <div className="relative max-w-md">
            <div ref={lineRef} className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-champagne via-champagne/25 to-transparent origin-top" aria-hidden />
            <div className="space-y-10">
              {JOURNEY.map((step, i) => (
                <div key={step.stage} data-step className="relative pl-10 opacity-0">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-champagne bg-[#050816] flex items-center justify-center"
                    style={i === JOURNEY.length-1 ? { boxShadow: '0 0 14px rgba(212,196,168,0.5)' } : undefined}>
                    <div className={`w-2 h-2 rounded-full ${i === JOURNEY.length-1 ? 'bg-white animate-pulse' : 'bg-champagne'}`} />
                  </div>
                  <span className="text-[10px] font-heading uppercase tracking-[0.22em] text-champagne/80">{step.year}</span>
                  <p className="font-heading text-base font-bold text-white mt-0.5">{step.stage}</p>
                  <p className="text-white/40 text-sm mt-1.5 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Currently Building */}
          <div>
            <p className="eyebrow text-champagne mb-6">Currently Building</p>
            <div className="space-y-4">
              {BUILDING_NOW.map((item, i) => (
                <div key={item.name} data-step className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-5 opacity-0">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-heading text-base font-bold text-white">{item.name}</p>
                    <span className="text-[9px] uppercase tracking-widest font-heading border border-champagne/25 text-champagne/70 px-2 py-0.5 rounded">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-white/45 mb-4 leading-relaxed">{item.focus}</p>
                  <div className="flex justify-between text-[11px] font-mono text-white/30 mb-1.5">
                    <span>Progress</span><span>{item.progress}%</span>
                  </div>
                  <div className="h-0.5 rounded-full bg-white/[0.07] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-champagne to-champagne/50"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.1, ease }}
                    />
                  </div>
                  {(item.status === 'Active' || item.status === 'Production') && (
                    <div className="mt-3 flex items-center gap-1.5 text-[10px] font-mono text-champagne/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      Live in production
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Section 5: Vision + Contact ─────────────────────────── */
function VisionSection() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="contact" ref={ref} className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-10 py-20">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(5,8,22,0.85) 0%, rgba(5,8,22,0.95) 100%)' }} aria-hidden />

      <div className="relative z-10 max-w-content mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
        >
          <p className="eyebrow text-champagne mb-4">06 · ProjectPilot & Vision</p>
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="font-heading text-display-sm font-bold text-white mb-6 tracking-tight">
                ProjectPilot
              </h2>
              <div className="space-y-5">
                {[
                  { label: 'The Problem', content: FOUNDER_STORY.problem },
                  { label: 'Why I Started It', content: FOUNDER_STORY.why },
                  { label: 'Mission', content: FOUNDER_STORY.mission },
                  { label: 'Future', content: FOUNDER_STORY.future },
                ].map((block) => (
                  <div key={block.label} className="border-l-2 border-champagne/25 pl-5">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-heading text-champagne mb-1.5">{block.label}</p>
                    <p className="text-sm text-white/50 leading-relaxed">{block.content}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="font-heading text-xl font-bold text-white mb-6">Proof of execution</h3>
              <div className="grid grid-cols-2 gap-3">
                {ACHIEVEMENTS.map((a, i) => (
                  <MetricCard key={a.label} value={a.value} suffix={a.suffix} label={a.label} start={inView} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="border-t border-white/[0.08] pt-12 text-center">
            <h2
              className="font-heading font-bold text-white tracking-tight mb-8 max-w-2xl mx-auto"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', lineHeight: 1.08, letterSpacing: '-0.03em' }}
            >
              Let&apos;s Build Something{' '}
              <span style={{ background: 'linear-gradient(135deg,#faf9f6,#d4c4a8,#c9b896)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Exceptional.
              </span>
            </h2>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${PROFILE.email}`} className="btn-primary-invert w-full sm:w-auto text-center">Contact Me</a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="font-heading text-[13px] font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/25 px-6 py-3.5 rounded transition-all min-h-[48px] flex items-center">GitHub</a>
              <a href={PROFILE.projectPilot} className="font-heading text-[13px] font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/25 px-6 py-3.5 rounded transition-all min-h-[48px] flex items-center">ProjectPilot</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="font-heading text-[13px] font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/25 px-6 py-3.5 rounded transition-all min-h-[48px] flex items-center">LinkedIn</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ── Navigation ──────────────────────────────────────────── */
function CommandNav() {
  const navLinks = [
    { label: 'Hero',          href: '#' },
    { label: 'Projects',      href: '#projects' },
    { label: 'Engineering',   href: '#engineering' },
    { label: 'Journey',       href: '#about' },
    { label: 'Contact',       href: '#contact' },
  ]
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-10 py-4 border-b border-white/[0.05]" style={{ background: 'rgba(5,8,22,0.7)', backdropFilter: 'blur(16px)' }}>
      <div className="max-w-content mx-auto flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 font-heading text-[15px] font-bold text-white tracking-tight hover:opacity-70 transition-opacity">
          <img src="/favicon-48.png" alt="" className="w-7 h-7" width="48" height="48" />
          Mairaj Shaik
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(({ label, href }) => (
            <a key={href + label} href={href} className="font-heading text-[11px] font-medium text-white/40 hover:text-white/90 transition-colors tracking-widest uppercase">
              {label}
            </a>
          ))}
        </nav>
        <a href={PROFILE.projectPilot} className="font-heading text-[11px] font-semibold text-white/55 hover:text-white border border-white/[0.1] hover:border-white/25 px-3.5 py-2 rounded hidden sm:inline-flex transition-all">
          ProjectPilot ↗
        </a>
      </div>
    </header>
  )
}

/* ── Root ────────────────────────────────────────────────── */
export default function PortfolioExperience() {
  const scrollRef = useRef({ progress: 0 })
  const mouseRef  = useRef({ x: 0, y: 0 })
  const { mobile, reducedMotion, ready } = useDevice()
  const show3D = ready && !reducedMotion

  /* Track scroll progress 0-1 */
  useEffect(() => {
    const update = () => {
      const max = document.body.scrollHeight - window.innerHeight
      scrollRef.current.progress = max > 0 ? window.scrollY / max : 0
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  /* Track mouse for camera parallax */
  useEffect(() => {
    const update = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', update, { passive: true })
    return () => window.removeEventListener('mousemove', update)
  }, [])

  return (
    <div className="font-sans antialiased min-h-screen" style={{ background: '#050816', color: '#fff' }}>
      {/* Fixed full-page R3F canvas — the living world */}
      {show3D && (
        <div className="fixed inset-0 z-0" aria-hidden>
          <Suspense fallback={null}>
            <PortfolioWorld scrollRef={scrollRef} mouseRef={mouseRef} />
          </Suspense>
        </div>
      )}

      {/* Dark fallback for no-WebGL */}
      {!show3D && <div className="fixed inset-0 z-0" style={{ background: 'radial-gradient(ellipse at 40% 30%, #0a1428 0%, #050816 60%)' }} aria-hidden />}

      {/* Fixed nav */}
      <CommandNav />

      {/* Scrollable HTML content */}
      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <TechSection />
        <ArchSection />
        <JourneySection />
        <VisionSection />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-white/[0.06]" style={{ background: 'rgba(5,8,22,0.95)' }}>
        <div className="max-w-content mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-[12px] font-sans">© 2026 Mairaj Shaik · Founder of <a href={PROFILE.projectPilot} className="text-champagne/80 hover:text-champagne transition-colors">ProjectPilot</a></p>
          <div className="flex gap-5">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-white/35 hover:text-white/70 text-[12px] font-heading transition-colors">GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/35 hover:text-white/70 text-[12px] font-heading transition-colors">LinkedIn</a>
            <a href="/" className="text-white/35 hover:text-white/70 text-[12px] font-heading transition-colors">Agency</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
