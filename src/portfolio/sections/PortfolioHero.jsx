import { useState } from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { useMouseParallax } from '../hooks/useMouseParallax'
import { useDevice } from '../hooks/useDevice'
import SceneCanvas from '../components/SceneCanvas'
import ParticleField, { FloatingShapes, HeroLights } from '../three/HeroScene'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
}
const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}

export default function PortfolioHero() {
  const mouse = useMouseParallax(0.04)
  const { mobile, reducedMotion, ready } = useDevice()
  const [mouse3d, setMouse3d] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    setMouse3d({
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    })
  }

  return (
    <section
      id="portfolio"
      className="relative min-h-screen min-h-[100dvh] flex items-center justify-center overflow-hidden bg-portfolio-void"
      onMouseMove={handleMouseMove}
      aria-labelledby="portfolio-hero-heading"
    >
      <div className="portfolio-hero-glow absolute inset-0 pointer-events-none" aria-hidden />

      {ready && !mobile && !reducedMotion && (
        <SceneCanvas>
          <Canvas
            camera={{ position: [0, 0, 6], fov: 60 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
            style={{ background: 'transparent' }}
          >
            <HeroLights />
            <ParticleField count={reducedMotion ? 400 : 1000} mouse={mouse3d} />
            <FloatingShapes mouse={mouse3d} reduced={reducedMotion} />
          </Canvas>
        </SceneCanvas>
      )}

      {(mobile || reducedMotion) && (
        <div className="absolute inset-0 portfolio-mobile-bg" aria-hidden />
      )}

      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 py-32 sm:py-40 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ transform: `translate(${mouse.x}px, ${mouse.y}px)` }}
        >
          <motion.p variants={item} className="portfolio-eyebrow mb-6 sm:mb-8">
            Portfolio
          </motion.p>

          <motion.h2
            id="portfolio-hero-heading"
            variants={item}
            className="font-heading font-bold text-white tracking-tight max-w-4xl"
            style={{ fontSize: 'clamp(2rem, 5.5vw, 4.25rem)', lineHeight: 1.05, letterSpacing: '-0.03em' }}
          >
            WE DON&apos;T BUILD WEBSITES.
            <br />
            <span className="portfolio-gradient-text">WE BUILD DIGITAL BUSINESSES.</span>
          </motion.h2>

          <motion.div variants={item} className="mt-8 sm:mt-10 space-y-1">
            {['Software Systems.', 'AI Automation.', 'Enterprise Platforms.', 'Built To Scale.'].map((line) => (
              <p key={line} className="font-sans text-base sm:text-lg text-white/50 tracking-wide">
                {line}
              </p>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-10 sm:mt-12">
            <a href="#project-universe" className="portfolio-btn-primary">
              Explore Our Work
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">↓</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30" aria-hidden>
        <span className="text-[10px] uppercase tracking-[0.3em] font-heading">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </section>
  )
}
