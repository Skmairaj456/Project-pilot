import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { PROJECTS } from '../data/projects'
import { usePortfolio } from '../context/PortfolioContext'
import { useDevice } from '../hooks/useDevice'
import { useMouseParallax } from '../hooks/useMouseParallax'
import SceneCanvas from '../components/SceneCanvas'
import GlassPanel from '../components/GlassPanel'
import UniverseScene from '../three/UniverseScene'

export default function ProjectUniverse() {
  const { selectedProject, selectProject, openCaseStudy } = usePortfolio()
  const { mobile, reducedMotion, ready } = useDevice()
  const mouse = useMouseParallax(0.02)
  const [mouse3d, setMouse3d] = useState({ x: 0, y: 0 })

  const handleSelect = (project) => {
    selectProject(project)
  }

  const handleOpenCaseStudy = () => {
    if (selectedProject) openCaseStudy(selectedProject)
  }

  return (
    <section
      id="project-universe"
      className="relative min-h-screen bg-portfolio-abyss overflow-hidden"
      onMouseMove={(e) => {
        setMouse3d({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        })
      }}
    >
      <span id="case-studies" className="absolute top-0 scroll-mt-0" aria-hidden />
      <div className="absolute inset-0 portfolio-radial-glow pointer-events-none" aria-hidden />

      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 pb-8">
        <p className="portfolio-eyebrow mb-4">Project Universe</p>
        <h2 className="font-heading font-bold text-white text-display-sm tracking-tight mb-2">
          Select a system
        </h2>
        <p className="text-white/40 text-sm sm:text-base max-w-md">
          {mobile ? 'Tap a project to explore' : 'Hover to illuminate · Click to focus · Open case study to dive deeper'}
        </p>
      </div>

      <div className="relative h-[50vh] sm:h-[60vh] min-h-[320px]">
        {ready && !mobile && !reducedMotion ? (
          <SceneCanvas>
            <Canvas camera={{ position: [0, 1.5, 7], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
              <UniverseScene
                projects={PROJECTS}
                selectedId={selectedProject?.id}
                onSelect={handleSelect}
                mouse={mouse3d}
              />
            </Canvas>
          </SceneCanvas>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 w-full max-w-3xl">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelect(project)}
                  className={`portfolio-glass rounded-xl p-4 text-left transition-all duration-300 ${
                    selectedProject?.id === project.id ? 'ring-1 ring-white/30 scale-[1.02]' : 'hover:ring-1 hover:ring-white/10'
                  }`}
                  style={{ borderColor: selectedProject?.id === project.id ? project.color : undefined }}
                >
                  <div className="w-2 h-2 rounded-full mb-3" style={{ background: project.color }} />
                  <p className="font-heading text-sm font-semibold text-white">{project.name}</p>
                  <p className="text-[11px] text-white/40 mt-1">{project.industry}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {selectedProject && (
          <motion.div
            key={selectedProject.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 max-w-content mx-auto px-4 sm:px-6 md:px-10 pb-16 sm:pb-24"
            style={{ transform: `translate(${mouse.x * 0.5}px, ${mouse.y * 0.5}px)` }}
          >
            <GlassPanel glow={selectedProject.color} className="p-6 sm:p-8 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full" style={{ background: selectedProject.color, boxShadow: `0 0 20px ${selectedProject.color}` }} />
                    <span className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-heading">{selectedProject.industry}</span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-6">{selectedProject.name}</h3>
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2 font-heading">Challenge</p>
                      <p className="text-sm text-white/60 leading-relaxed">{selectedProject.challenge}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2 font-heading">Solution</p>
                      <p className="text-sm text-white/60 leading-relaxed">{selectedProject.solution}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2 font-heading">Impact</p>
                      <p className="text-sm text-white/80 leading-relaxed font-medium">{selectedProject.impact}</p>
                    </div>
                  </div>
                </div>
                <button type="button" onClick={handleOpenCaseStudy} className="portfolio-btn-primary shrink-0 self-start">
                  Open Case Study
                </button>
              </div>
            </GlassPanel>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
