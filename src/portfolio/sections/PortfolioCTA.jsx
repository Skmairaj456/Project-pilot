import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { useDevice } from '../hooks/useDevice'
import SceneCanvas from '../components/SceneCanvas'
import GalaxyParticles from '../three/GalaxyParticles'
import { HeroLights } from '../three/HeroScene'

export default function PortfolioCTA() {
  const { mobile, reducedMotion, ready } = useDevice()

  return (
    <section
      id="portfolio-cta"
      className="relative min-h-screen min-h-[100dvh] flex items-center justify-center overflow-hidden bg-portfolio-void"
    >
      {ready && !mobile && !reducedMotion && (
        <SceneCanvas>
          <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
            <HeroLights />
            <GalaxyParticles count={600} />
          </Canvas>
        </SceneCanvas>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-portfolio-void via-portfolio-void/60 to-transparent pointer-events-none" aria-hidden />

      <motion.div
        className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 text-center py-20"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2
          className="font-heading font-bold text-white tracking-tight max-w-3xl mx-auto"
          style={{ fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)', lineHeight: 1.08, letterSpacing: '-0.03em' }}
        >
          READY TO BUILD SOMETHING{' '}
          <span className="portfolio-gradient-text">EXTRAORDINARY?</span>
        </h2>

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/book" className="portfolio-btn-primary w-full sm:w-auto text-center">
            Book A Strategy Call
          </a>
          <a href="projects.html" className="portfolio-btn-outline w-full sm:w-auto text-center">
            View More Projects
          </a>
        </div>
      </motion.div>
    </section>
  )
}
