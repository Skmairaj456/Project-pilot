/**
 * LabEnvironment — one fixed world. Never resets.
 */

import { useEffect, useMemo, useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { useDevice } from '../../portfolio/hooks/useDevice'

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

export default function LabEnvironment({ scrollProgress, mouseX, mouseY }) {
  const { mobile, reducedMotion } = useDevice()
  const showParticles = !mobile && !reducedMotion

  const [p, setP] = useState(0)

  useEffect(() => {
    if (!scrollProgress) return
    setP(scrollProgress.get())
    return scrollProgress.on('change', setP)
  }, [scrollProgress])

  const glowPrimaryY = useTransform(scrollProgress, [0, 1], ['38%', '72%'])
  const glowSecondaryX = useTransform(scrollProgress, [0, 1], ['22%', '58%'])
  const glowSecondaryY = useTransform(scrollProgress, [0, 1], ['55%', '28%'])
  const corridorY = useTransform(scrollProgress, [0, 1], ['0%', '85%'])
  const warmGlowX = useTransform(mouseX, (v) => v * 18)
  const warmGlowMouseY = useTransform(mouseY, (v) => v * 10)
  const bgParallaxX = useTransform(mouseX, (v) => v * 6)
  const bgParallaxY = useTransform(mouseY, (v) => v * 4)
  const fgParallaxX = useTransform(mouseX, (v) => v * 28)
  const fgParallaxY = useTransform(mouseY, (v) => v * 18)

  const glowHue = useMemo(() => {
    if (p < 0.2) return { a: 'rgba(212,196,168,0.07)', b: 'rgba(79,124,255,0.08)' }
    if (p < 0.45) return { a: 'rgba(79,124,255,0.09)', b: 'rgba(139,92,246,0.06)' }
    if (p < 0.7) return { a: 'rgba(139,92,246,0.07)', b: 'rgba(56,189,248,0.07)' }
    if (p < 0.88) return { a: 'rgba(56,189,248,0.06)', b: 'rgba(74,222,128,0.06)' }
    return { a: 'rgba(79,124,255,0.05)', b: 'rgba(212,196,168,0.04)' }
  }, [p])

  return (
    <div className="lab-environment" aria-hidden>
      <div className="lab-environment__base" />
      <div className="lab-environment__floor" style={{ opacity: 0.35 + p * 0.15 }} />

      <motion.div
        className="lab-environment__glow lab-environment__glow--warm"
        style={{
          x: warmGlowX,
          y: glowPrimaryY,
          translateY: warmGlowMouseY,
          background: `radial-gradient(ellipse 55% 45% at 50% 50%, ${glowHue.a} 0%, transparent 68%)`,
        }}
      />
      <motion.div
        className="lab-environment__glow lab-environment__glow--cool"
        style={{
          x: glowSecondaryX,
          y: glowSecondaryY,
          background: `radial-gradient(ellipse 50% 40% at 50% 50%, ${glowHue.b} 0%, transparent 70%)`,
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
