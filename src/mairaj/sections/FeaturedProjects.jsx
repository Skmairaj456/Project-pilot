import { Suspense, lazy, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FEATURED_PROJECTS } from '../data/content'
import { SectionLabel } from '../components/FounderHeader'
import { useDevice } from '../../portfolio/hooks/useDevice'

const ProjectUniverse = lazy(() => import('../three/ProjectUniverse'))

const PROJECT_ID_MAP = {
  projectpilot:      0,
  'manna-ai':        1,
  'gpu-conservation':2,
  'erp-platform':    3,
  zarlss:            4,
  'ruby-auto':       5,
}

export default function FeaturedProjects() {
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const { mobile, reducedMotion, ready } = useDevice()
  const show3D = ready && !reducedMotion && !mobile

  const project = selectedId
    ? FEATURED_PROJECTS.find((p) => p.id === selectedId) || FEATURED_PROJECTS[0]
    : null

  const handleSelect = (orbId) => {
    const realId = Object.keys(PROJECT_ID_MAP).find((k) => PROJECT_ID_MAP[k] === parseInt(orbId.replace('projectpilot', '0'), 10)) || orbId
    const found = FEATURED_PROJECTS.find((p) => p.id === orbId || p.id === realId)
    setSelectedId(found ? found.id : FEATURED_PROJECTS[0].id)
  }

  return (
    <section id="projects" className="relative bg-charcoal text-cream overflow-hidden">
      <div className="hero-grain opacity-60" aria-hidden />

      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 pt-16 sm:pt-24 pb-8">
        <SectionLabel num="02"><span className="text-champagne">Featured Projects</span></SectionLabel>
        <h2 className="font-heading text-display-sm font-bold mb-2">Production systems shipped</h2>
        <p className="text-cream/50 text-sm max-w-md mb-6">
          {show3D ? 'Hover to explore · Click an orb to open project details' : 'Select a project below'}
        </p>
      </div>

      {/* 3D Universe */}
      {show3D ? (
        <div className="relative h-[52vh] min-h-[320px] max-h-[500px]">
          <Suspense fallback={<div className="h-full bg-transparent" />}>
            <ProjectUniverse
              hoveredId={hoveredId}
              selectedId={selectedId}
              onHover={setHoveredId}
              onSelect={handleSelect}
            />
          </Suspense>
          {/* Orbit labels */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-wrap justify-center gap-2 pointer-events-none">
            {FEATURED_PROJECTS.map((p) => (
              <span
                key={p.id}
                className={`text-[10px] font-heading tracking-wide px-2.5 py-1 rounded border transition-all duration-300 ${
                  selectedId === p.id ? 'border-champagne/50 text-champagne bg-champagne/10' : 'border-cream/10 text-cream/30'
                }`}
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10 pb-6">
          <div className="flex flex-wrap gap-2">
            {FEATURED_PROJECTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(selectedId === p.id ? null : p.id)}
                className={`px-4 py-2.5 rounded font-heading text-[12px] font-semibold transition-all ${
                  selectedId === p.id ? 'bg-cream/15 text-cream border border-cream/20' : 'text-cream/50 border border-cream/10 hover:text-cream'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Project Detail Panel */}
      <AnimatePresence mode="wait">
        {project && (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 pb-16 sm:pb-24"
          >
            <div className="rounded-xl border border-cream/10 bg-cream/[0.04] overflow-hidden">
              <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, #d4c4a8 0%, transparent 60%)' }} />
              <div className="grid lg:grid-cols-2">
                <div className="aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden relative">
                  <img src={project.image} alt="" className="w-full h-full object-cover opacity-70" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-charcoal/60" />
                </div>

                <div className="p-6 sm:p-8 lg:p-10 flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="eyebrow text-champagne mb-1">{project.tagline}</p>
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold">{project.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      className="text-cream/30 hover:text-cream/70 text-lg transition-colors shrink-0 w-8 h-8 flex items-center justify-center"
                      aria-label="Close"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4 flex-1 text-sm">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] font-heading text-champagne mb-1">Challenge</p>
                      <p className="text-cream/60 leading-relaxed">{project.challenge}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] font-heading text-champagne mb-1">Solution</p>
                      <p className="text-cream/60 leading-relaxed">{project.solution}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] font-heading text-champagne mb-2">Stack</p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((t) => (
                          <span key={t} className="text-[11px] font-mono px-2 py-1 rounded bg-cream/[0.06] text-cream/70 border border-cream/10">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="border-l-2 border-champagne pl-3 pt-1">
                      <p className="text-[10px] uppercase tracking-[0.18em] font-heading text-champagne mb-0.5">Outcome</p>
                      <p className="font-heading text-sm font-semibold text-cream">{project.outcome}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary-invert text-[12px] py-2.5">Live</a>}
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="font-heading text-[12px] font-semibold text-cream/70 border border-cream/15 hover:border-cream/35 hover:text-cream px-5 py-2.5 rounded transition-all">Source</a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!project && <div className="pb-16 sm:pb-24" />}
    </section>
  )
}
