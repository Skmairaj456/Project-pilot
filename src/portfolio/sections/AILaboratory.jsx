import { motion } from 'framer-motion'
import { AI_LAB_ITEMS } from '../data/projects'
import NeuralCanvas from '../components/NeuralCanvas'
import GlassPanel from '../components/GlassPanel'

export default function AILaboratory() {
  return (
    <section id="ai-lab" className="relative min-h-screen bg-portfolio-void overflow-hidden">
      <div className="absolute inset-0 opacity-40" aria-hidden>
        <NeuralCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-portfolio-void via-transparent to-portfolio-void pointer-events-none" aria-hidden />

      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-10 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 sm:mb-16"
        >
          <p className="portfolio-eyebrow mb-4">AI Laboratory</p>
          <h2 className="font-heading font-bold text-white text-display-sm tracking-tight max-w-xl">
            Where intelligence becomes product
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {AI_LAB_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassPanel glow="#8b5cf6" className="p-6 sm:p-8 h-full group hover:border-purple-500/20 transition-colors duration-500">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                  <span className="text-[10px] font-mono text-purple-400/80 border border-purple-500/20 px-2 py-1 rounded">
                    {item.metric}
                  </span>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">{item.description}</p>
                <div className="mt-6 h-1 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${60 + i * 10}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
