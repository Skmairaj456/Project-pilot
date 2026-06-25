import { motion } from 'framer-motion'
import { FOUNDER_STORY, PROFILE } from '../data/content'
import { SectionLabel } from '../components/FounderHeader'

const blocks = [
  { label: 'The problem', content: FOUNDER_STORY.problem },
  { label: 'Why I created ProjectPilot', content: FOUNDER_STORY.why },
  { label: 'Vision', content: FOUNDER_STORY.vision },
  { label: 'Mission', content: FOUNDER_STORY.mission },
  { label: 'Future', content: FOUNDER_STORY.future },
]

export default function FounderStory() {
  return (
    <section className="relative py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 bg-gradient-section border-y border-charcoal/[0.06] overflow-hidden">
      <div className="max-w-content mx-auto relative">
        <SectionLabel num="08">Founder Story</SectionLabel>
        <h2 className="font-heading text-display-sm font-bold text-charcoal mb-2">ProjectPilot</h2>
        <p className="text-graphite text-sm sm:text-base max-w-xl mb-12">
          The company I built to turn engineering craft into real business outcomes.
        </p>

        <div className="max-w-2xl space-y-8">
          {blocks.map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.55 }}
              className="border-l-2 border-champagne pl-6 sm:pl-8"
            >
              <p className="eyebrow mb-2">{block.label}</p>
              <p className="text-graphite text-sm sm:text-base leading-relaxed">{block.content}</p>
            </motion.div>
          ))}
        </div>

        <motion.div className="mt-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <a href={PROFILE.projectPilot} className="btn-primary">Visit ProjectPilot →</a>
        </motion.div>
      </div>
    </section>
  )
}
