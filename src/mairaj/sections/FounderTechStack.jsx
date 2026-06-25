import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'
import { TECH_STACK } from '../data/content'
import { SectionLabel } from '../components/FounderHeader'
import { useDevice } from '../../portfolio/hooks/useDevice'

const TechEcosystem = lazy(() => import('../three/TechEcosystem'))

const TECH_DESCRIPTIONS = {
  python: 'Primary language for AI, ML pipelines, and backend systems.',
  fastapi: 'High-performance async API framework powering production services.',
  postgres: 'Relational database for structured enterprise data.',
  react: 'Frontend library for interactive product UIs.',
  nextjs: 'Full-stack React framework for production web apps.',
  typescript: 'Type-safe JavaScript for reliable codebases at scale.',
  docker: 'Container runtime for reproducible deployments.',
  aws: 'Primary cloud for compute, storage, and managed services.',
  azure: 'Enterprise cloud with GPU resources for AI workloads.',
  tensorflow: 'ML framework for training and deploying neural networks.',
  pytorch: 'Deep learning research and production model development.',
}

const TECH_RELATIONS = [
  { from: 'Python', to: 'FastAPI', label: 'powers' },
  { from: 'FastAPI', to: 'PostgreSQL', label: 'persists via' },
  { from: 'React', to: 'Next.js', label: 'extends' },
  { from: 'Docker', to: 'AWS', label: 'deploys to' },
  { from: 'Python', to: 'TensorFlow', label: 'trains with' },
]

export default function FounderTechStack() {
  const { mobile, reducedMotion, ready } = useDevice()
  const show3D = ready && !reducedMotion
  const [hovered, setHovered] = useState(null)

  const hoveredTech = hovered ? TECH_STACK.find((t) => t.toLowerCase() === hovered.toLowerCase()) : null
  const key = hovered?.toLowerCase().replace(/[^a-z]/g, '')
  const desc = key ? TECH_DESCRIPTIONS[key] : null

  return (
    <section className="relative py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 bg-platinum overflow-hidden">
      <div className="max-w-content mx-auto">
        <SectionLabel num="05">Technology</SectionLabel>
        <h2 className="font-heading text-display-sm font-bold text-charcoal mb-2">Connected ecosystem</h2>
        <p className="text-graphite text-sm sm:text-base max-w-md mb-10">
          Tools chosen for production velocity. {show3D ? 'Hover nodes to explore relationships.' : ''}
        </p>

        {/* Relationship tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {TECH_RELATIONS.map((r) => (
            <span key={r.from + r.to} className="text-[11px] font-mono px-3 py-1.5 rounded border border-charcoal/[0.08] text-graphite/60 bg-white/60">
              {r.from} → {r.label} → {r.to}
            </span>
          ))}
        </div>

        {/* 3D or flat fallback */}
        {show3D ? (
          <div className="relative h-[50vh] min-h-[300px] max-h-[440px] rounded-xl overflow-hidden border border-charcoal/[0.06] card-soft">
            <Suspense fallback={<div className="absolute inset-0" />}>
              <div className="absolute inset-0">
                <TechEcosystem hovered={hovered} onHover={setHovered} />
              </div>
            </Suspense>
            {/* Hover tooltip */}
            <motion.div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none"
              animate={{ opacity: desc ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {desc && (
                <div className="bg-charcoal/90 text-cream text-xs font-sans px-4 py-2.5 rounded-lg max-w-xs text-center backdrop-blur-sm border border-cream/10">
                  <span className="font-heading font-semibold text-champagne mr-2">{hovered}</span>
                  {desc}
                </div>
              )}
            </motion.div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            {TECH_STACK.map((t, i) => (
              <motion.span
                key={t}
                className="card-soft px-4 py-2.5 rounded font-heading text-sm text-charcoal"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                {t}
              </motion.span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
