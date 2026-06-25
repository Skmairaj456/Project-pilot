/**

 * LabEnvironment — one fixed world. Never resets.

 * Scroll-driven values use motion transforms only — no React state on scroll.

 */



import { motion, useTransform } from 'framer-motion'

import { useDevice } from '../../hooks/useDevice'



const BG_PARTICLES = Array.from({ length: 28 }, (_, i) => ({

  id: i,

  x: (i * 37 + 11) % 100,

  y: (i * 53 + 7) % 100,

  s: 1 + (i % 4),

  op: 0.08 + (i % 5) * 0.04,

  dur: 4 + (i % 6),

  delay: (i % 8) * 0.35,

}))



const FG_PARTICLES = Array.from({ length: 14 }, (_, i) => ({

  id: i,

  x: (i * 61 + 19) % 100,

  y: (i * 43 + 31) % 100,

  s: 1.5 + (i % 3),

  op: 0.12 + (i % 4) * 0.05,

  dur: 3.5 + (i % 5),

  delay: (i % 6) * 0.4,

}))



const WARM_GLOW = 'radial-gradient(ellipse 55% 45% at 50% 50%, rgba(212,196,168,0.32) 0%, transparent 68%)'

const COOL_GLOW = 'radial-gradient(ellipse 50% 40% at 50% 50%, rgba(201,184,150,0.22) 0%, transparent 70%)'



export default function LabEnvironment({ scrollProgress, mouseX, mouseY }) {

  const { mobile, reducedMotion } = useDevice()

  const showParticles = !mobile && !reducedMotion



  const glowPrimaryY = useTransform(scrollProgress, [0, 1], ['38%', '72%'])

  const glowSecondaryX = useTransform(scrollProgress, [0, 1], ['22%', '58%'])

  const glowSecondaryY = useTransform(scrollProgress, [0, 1], ['55%', '28%'])

  const corridorY = useTransform(scrollProgress, [0, 1], ['0%', '85%'])

  const studioSpotlightOpacity = useTransform(scrollProgress, [0, 0.1, 0.2], [1, 1, 0])

  const floorOpacity = useTransform(scrollProgress, [0, 1], [0.35, 0.5])

  const warmGlowX = useTransform(mouseX, (v) => v * 14)

  const warmGlowMouseY = useTransform(mouseY, (v) => v * 8)

  const bgParallaxX = useTransform(mouseX, (v) => v * 5)

  const bgParallaxY = useTransform(mouseY, (v) => v * 3)

  const fgParallaxX = useTransform(mouseX, (v) => v * 22)

  const fgParallaxY = useTransform(mouseY, (v) => v * 14)



  return (

    <div className="lab-environment" aria-hidden>

      <div className="lab-environment__base" />

      <motion.div className="lab-environment__floor" style={{ opacity: floorOpacity }} />



      <motion.div

        className="lab-environment__studio-spotlight"

        style={{ opacity: studioSpotlightOpacity }}

      />



      <motion.div

        className="lab-environment__glow lab-environment__glow--warm"

        style={{

          x: warmGlowX,

          y: glowPrimaryY,

          translateY: warmGlowMouseY,

          background: WARM_GLOW,

        }}

      />

      <motion.div

        className="lab-environment__glow lab-environment__glow--cool"

        style={{

          x: glowSecondaryX,

          y: glowSecondaryY,

          background: COOL_GLOW,

        }}

      />



      <motion.div className="lab-environment__corridor" style={{ top: corridorY }} />



      {showParticles && (

        <motion.div

          className="lab-environment__particles lab-environment__particles--bg"

          style={{ x: bgParallaxX, y: bgParallaxY }}

        >

          {BG_PARTICLES.map((d) => (

            <span

              key={d.id}

              className="lab-particle"

              style={{

                left: `${d.x}%`,

                top: `${d.y}%`,

                width: d.s,

                height: d.s,

                opacity: d.op,

                animationDuration: `${d.dur}s`,

                animationDelay: `${d.delay}s`,

              }}

            />

          ))}

        </motion.div>

      )}



      {showParticles && (

        <motion.div

          className="lab-environment__particles lab-environment__particles--fg"

          style={{ x: fgParallaxX, y: fgParallaxY }}

        >

          {FG_PARTICLES.map((d) => (

            <span

              key={d.id}

              className="lab-particle lab-particle--fg"

              style={{

                left: `${d.x}%`,

                top: `${d.y}%`,

                width: d.s,

                height: d.s,

                opacity: d.op,

                animationDuration: `${d.dur}s`,

                animationDelay: `${d.delay}s`,

              }}

            />

          ))}

        </motion.div>

      )}



      <div className="lab-environment__vignette" />

      <div className="lab-environment__grain" />

    </div>

  )

}

