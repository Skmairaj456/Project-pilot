import { useState } from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { TECHNOLOGIES } from '../data/projects'
import { useDevice } from '../hooks/useDevice'
import { useMouseParallax } from '../hooks/useMouseParallax'
import SceneCanvas from '../components/SceneCanvas'
import TechWallScene from '../three/TechWallScene'

export default function TechWall() {
  const { mobile, reducedMotion, ready } = useDevice()
  const mouse = useMouseParallax(0.03)
  const [mouse3d, setMouse3d] = useState({ x: 0, y: 0 })

  return (
    <section
      id="tech-wall"
      className="relative min-h-screen bg-portfolio-slate overflow-hidden"
      onMouseMove={(e) => {
        setMouse3d({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        })
      }}
    >
      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="portfolio-eyebrow mb-4">Technology</p>
          <h2 className="font-heading font-bold text-white text-display-sm tracking-tight">
            Built with precision
          </h2>
        </motion.div>
      </div>

      <div className="relative h-[55vh] sm:h-[65vh] min-h-[360px]">
        {ready && !mobile && !reducedMotion ? (
          <SceneCanvas>
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
              <TechWallScene technologies={TECHNOLOGIES} mouse={mouse3d} />
            </Canvas>
          </SceneCanvas>
        ) : (
          <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-3 p-6 content-center">
            {TECHNOLOGIES.map((tech, i) => (
              <motion.span
                key={tech.name}
                className="portfolio-glass px-4 py-2 rounded-full text-sm font-heading text-white/70"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                style={{ borderColor: `${tech.color}33` }}
              >
                {tech.name}
              </motion.span>
            ))}
          </div>
        )}
      </div>

      <div
        className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 pb-16 sm:pb-24"
        style={{ transform: `translate(${mouse.x}px, ${mouse.y}px)` }}
      >
        <p className="text-center text-white/30 text-sm max-w-md mx-auto">
          Production-grade stack chosen for scale, security, and velocity.
        </p>
      </div>
    </section>
  )
}
