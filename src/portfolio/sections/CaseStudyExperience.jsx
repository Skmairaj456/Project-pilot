import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { usePortfolio } from '../context/PortfolioContext'
import AnimatedMetric from '../components/AnimatedMetric'
import GlassPanel from '../components/GlassPanel'

function ResultsMetrics({ metrics }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
      {metrics.map((metric, i) => (
        <AnimatedMetric
          key={metric.label}
          prefix={metric.prefix}
          value={metric.value}
          suffix={metric.suffix}
          label={metric.label}
          start={inView}
          delay={i * 0.1}
        />
      ))}
    </div>
  )
}

const STEPS = ['problem', 'research', 'architecture', 'development', 'results']

export default function CaseStudyExperience() {
  const { selectedProject, caseStudyOpen, closeCaseStudy } = usePortfolio()
  const [activeStep, setActiveStep] = useState(0)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!caseStudyOpen) {
      setActiveStep(0)
      return undefined
    }
    const onKey = (e) => {
      if (e.key === 'Escape') closeCaseStudy()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [caseStudyOpen, closeCaseStudy])

  useEffect(() => {
    const el = scrollRef.current
    if (!el || !caseStudyOpen) return undefined

    const sections = el.querySelectorAll('[data-step]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.step, 10)
            setActiveStep(idx)
          }
        })
      },
      { root: el, threshold: 0.5 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [caseStudyOpen, selectedProject])

  if (!selectedProject) return null

  const cs = selectedProject.caseStudy

  return (
    <AnimatePresence>
      {caseStudyOpen && (
        <motion.div
          className="fixed inset-0 z-[100] bg-portfolio-void"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${selectedProject.name}`}
        >
          <header className="fixed top-0 left-0 right-0 z-[110] flex items-center justify-between px-4 sm:px-6 md:px-10 py-4 bg-portfolio-void/80 backdrop-blur-xl border-b border-white/5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-heading">Case Study</p>
              <p className="font-heading font-bold text-white text-sm sm:text-base">{selectedProject.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <nav className="hidden sm:flex gap-3" aria-label="Case study steps">
                {STEPS.map((step, i) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => scrollRef.current?.querySelector(`[data-step="${i}"]`)?.scrollIntoView({ behavior: 'smooth' })}
                    className={`text-[10px] uppercase tracking-wider font-heading transition-colors ${
                      activeStep === i ? 'text-white' : 'text-white/30 hover:text-white/60'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </button>
                ))}
              </nav>
              <button
                type="button"
                onClick={closeCaseStudy}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors"
                aria-label="Close case study"
              >
                ✕
              </button>
            </div>
          </header>

          <div ref={scrollRef} className="h-full overflow-y-auto snap-y snap-mandatory pt-20">
            {/* 01 Problem */}
            <section data-step="0" className="min-h-screen snap-start flex items-center px-4 sm:px-6 md:px-10 py-16">
              <motion.div
                className="max-w-content mx-auto w-full"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="portfolio-eyebrow mb-6">01 — Problem</p>
                <h3 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 max-w-3xl">
                  {cs.problem.title}
                </h3>
                <p className="text-white/50 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">{cs.problem.description}</p>
                <div className="h-48 sm:h-64 rounded-2xl portfolio-glass flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-transparent" />
                  <div className="flex gap-4 sm:gap-8">
                    {[1, 2, 3].map((n) => (
                      <motion.div
                        key={n}
                        className="w-16 sm:w-24 h-20 sm:h-28 rounded-lg border border-red-500/20 bg-red-500/5"
                        animate={{ y: [0, -8, 0], opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 2 + n * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    ))}
                  </div>
                  <p className="absolute bottom-4 text-[11px] text-white/30 uppercase tracking-widest font-heading">Fragmented systems</p>
                </div>
              </motion.div>
            </section>

            {/* 02 Research */}
            <section data-step="1" className="min-h-screen snap-start flex items-center px-4 sm:px-6 md:px-10 py-16 bg-portfolio-abyss/50">
              <motion.div
                className="max-w-content mx-auto w-full"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="portfolio-eyebrow mb-6">02 — Research</p>
                <h3 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">{cs.research.title}</h3>
                <p className="text-white/50 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">{cs.research.description}</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {cs.research.points.map((point, i) => (
                    <motion.div
                      key={point}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15, duration: 0.6 }}
                    >
                      <GlassPanel className="p-5 h-full">
                        <span className="text-[10px] text-portfolio-accent font-heading">{String(i + 1).padStart(2, '0')}</span>
                        <p className="mt-3 text-sm text-white/70 leading-relaxed">{point}</p>
                      </GlassPanel>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* 03 Architecture */}
            <section data-step="2" className="min-h-screen snap-start flex items-center px-4 sm:px-6 md:px-10 py-16">
              <motion.div className="max-w-content mx-auto w-full" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <p className="portfolio-eyebrow mb-6">03 — Architecture</p>
                <h3 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">{cs.architecture.title}</h3>
                <p className="text-white/50 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">{cs.architecture.description}</p>
                <div className="space-y-3">
                  {cs.architecture.layers.map((layer, i) => (
                    <motion.div
                      key={layer}
                      className="portfolio-glass rounded-xl p-4 sm:p-5 flex items-center gap-4"
                      initial={{ opacity: 0, x: 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      style={{ marginLeft: `${i * 12}px` }}
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-heading font-bold text-portfolio-accent border border-portfolio-accent/30">
                        L{i + 1}
                      </div>
                      <p className="text-sm sm:text-base text-white/70 font-mono">{layer}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* 04 Development */}
            <section data-step="3" className="min-h-screen snap-start flex items-center px-4 sm:px-6 md:px-10 py-16 bg-portfolio-abyss/50">
              <motion.div className="max-w-content mx-auto w-full" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <p className="portfolio-eyebrow mb-6">04 — Development</p>
                <h3 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-10">{cs.development.title}</h3>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-portfolio-accent/50 via-portfolio-accent/20 to-transparent" />
                  {cs.development.milestones.map((m, i) => (
                    <motion.div
                      key={m.phase}
                      className="relative pl-12 pb-10 last:pb-0"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15, duration: 0.6 }}
                    >
                      <div className="absolute left-2.5 top-1 w-3 h-3 rounded-full bg-portfolio-accent shadow-[0_0_12px_rgba(59,130,246,0.6)]" />
                      <p className="text-[10px] uppercase tracking-[0.2em] text-portfolio-accent font-heading mb-1">{m.phase}</p>
                      <p className="font-heading text-lg sm:text-xl font-semibold text-white">{m.label}</p>
                      <p className="text-sm text-white/40 mt-1">{m.weeks}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* 05 Results */}
            <section data-step="4" className="min-h-screen snap-start flex items-center px-4 sm:px-6 md:px-10 py-16">
              <div className="max-w-content mx-auto w-full text-center">
                <p className="portfolio-eyebrow mb-6">05 — Results</p>
                <h3 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-12">
                  Measurable impact
                </h3>
                <ResultsMetrics metrics={cs.results.metrics} />
                <div className="mt-16">
                  <button type="button" onClick={closeCaseStudy} className="portfolio-btn-primary">
                    Back to Universe
                  </button>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
