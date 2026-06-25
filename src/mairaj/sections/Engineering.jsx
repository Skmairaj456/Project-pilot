import { Suspense, lazy, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EXPERTISE } from '../data/content'
import { SectionLabel } from '../components/FounderHeader'
import { useDevice } from '../../portfolio/hooks/useDevice'

const ArchDataFlow = lazy(() => import('../three/ArchDataFlow'))

export default function Engineering() {
  const [active, setActive] = useState(0)
  const item = EXPERTISE[active]
  const { mobile, reducedMotion, ready } = useDevice()
  const show3D = ready && !reducedMotion

  return (
    <section id="engineering" className="relative py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 bg-gradient-section border-y border-charcoal/[0.06] overflow-hidden">
      <span className="absolute right-4 sm:right-8 top-8 font-heading font-bold text-charcoal/[0.04] pointer-events-none select-none" style={{ fontSize: 'clamp(5rem, 14vw, 9rem)', lineHeight: 0.9 }} aria-hidden>04</span>

      <div className="max-w-content mx-auto">
        <SectionLabel>Engineering</SectionLabel>
        <h2 className="font-heading text-display-sm font-bold text-charcoal mb-4">What I Build</h2>
        <p className="text-graphite text-sm sm:text-base max-w-md mb-12">
          Select a domain to see the architecture.
        </p>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Expertise list */}
          <div className="lg:col-span-4 space-y-1">
            {EXPERTISE.map((exp, i) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => setActive(i)}
                className={`w-full text-left px-4 py-4 rounded-lg transition-all duration-200 border ${
                  active === i
                    ? 'bg-charcoal text-cream border-charcoal'
                    : 'text-graphite border-transparent hover:bg-white/50 hover:text-charcoal'
                }`}
              >
                <p className="font-heading text-sm font-semibold">{exp.title}</p>
                {active === i && (
                  <p className="text-cream/60 text-xs mt-1 leading-relaxed">{exp.description}</p>
                )}
              </button>
            ))}
          </div>

          {/* Architecture view */}
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              className="lg:col-span-8 card-soft overflow-hidden"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid sm:grid-cols-2 h-full">
                {/* Text side */}
                <div className="p-6 sm:p-8 flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-charcoal/[0.06]">
                  <div>
                    <p className="eyebrow mb-3">{item.title}</p>
                    <p className="text-graphite text-sm leading-relaxed mb-6">{item.description}</p>
                    <div className="space-y-2">
                      {item.nodes.map((node, ni) => (
                        <motion.div
                          key={node}
                          className="flex items-center gap-3"
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: ni * 0.06 }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-champagne shrink-0" />
                          <span className="font-mono text-xs text-graphite">{node}</span>
                          {ni < item.nodes.length - 1 && (
                            <span className="text-charcoal/20 text-xs ml-auto">→</span>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-[10px] font-mono text-graphite/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Live architecture · data flowing
                  </div>
                </div>

                {/* 3D Architecture visualization */}
                <div className="relative min-h-[280px]">
                  {show3D ? (
                    <Suspense fallback={<div className="absolute inset-0 bg-platinum/50" />}>
                      <div className="absolute inset-0">
                        <ArchDataFlow />
                      </div>
                    </Suspense>
                  ) : (
                    <div className="absolute inset-0 flex flex-col justify-center gap-2 p-6">
                      {item.nodes.map((node, ni) => (
                        <div key={node}>
                          <div className="text-[11px] font-mono text-graphite bg-charcoal/[0.06] border border-charcoal/[0.08] rounded px-3 py-2 text-center">
                            {node}
                          </div>
                          {ni < item.nodes.length - 1 && (
                            <div className="text-center text-charcoal/25 text-xs my-1">↓</div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
