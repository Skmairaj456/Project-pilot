import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { GLOBAL_LOCATIONS } from '../data/projects'
import { useDevice } from '../hooks/useDevice'
import SceneCanvas from '../components/SceneCanvas'
import GlobeScene from '../three/GlobeScene'
import GlassPanel from '../components/GlassPanel'

export default function GlobalImpact() {
  const { mobile, reducedMotion, ready } = useDevice()
  const [hoveredId, setHoveredId] = useState(null)
  const [mouse3d, setMouse3d] = useState({ x: 0, y: 0 })
  const active = GLOBAL_LOCATIONS.find((l) => l.id === hoveredId)

  return (
    <section
      id="global-impact"
      className="relative min-h-screen bg-portfolio-abyss overflow-hidden"
      onMouseMove={(e) => {
        setMouse3d({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        })
      }}
    >
      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 pb-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="portfolio-eyebrow mb-4">Global Impact</p>
          <h2 className="font-heading font-bold text-white text-display-sm tracking-tight">
            Software without borders
          </h2>
        </motion.div>
      </div>

      <div className="relative h-[50vh] sm:h-[55vh] min-h-[300px]">
        {ready && !mobile && !reducedMotion ? (
          <SceneCanvas>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
              <GlobeScene
                locations={GLOBAL_LOCATIONS}
                mouse={mouse3d}
                onHoverLocation={setHoveredId}
                hoveredId={hoveredId}
              />
            </Canvas>
          </SceneCanvas>
        ) : (
          <div className="absolute inset-0 flex flex-wrap justify-center gap-3 p-6 content-center">
            {GLOBAL_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => setHoveredId(loc.id === hoveredId ? null : loc.id)}
                className={`portfolio-glass px-5 py-3 rounded-xl text-left transition-all ${
                  hoveredId === loc.id ? 'ring-1 ring-blue-500/50' : ''
                }`}
              >
                <p className="font-heading text-sm font-semibold text-white">{loc.name}</p>
                <p className="text-[11px] text-white/40 mt-0.5">{loc.project}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 pb-16 sm:pb-24 min-h-[120px]">
        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.4 }}
            >
              <GlassPanel className="p-6 max-w-md mx-auto text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-heading mb-2">{active.name}</p>
                <p className="font-heading text-xl font-bold text-white">{active.project}</p>
                <p className="text-sm text-white/40 mt-1">{active.industry}</p>
                <p className="text-sm text-portfolio-accent mt-3 font-medium">{active.outcome}</p>
              </GlassPanel>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
