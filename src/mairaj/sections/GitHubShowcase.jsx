import { motion } from 'framer-motion'
import { PROFILE, FEATURED_REPOS } from '../data/content'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import { SectionLabel } from '../components/FounderHeader'

function matchRepo(repos, featured) {
  return repos.find((r) => featured.match.some((m) => r.name.toLowerCase().includes(m))) || null
}

export default function GitHubShowcase() {
  const { repos, loading } = useGitHubRepos(PROFILE.githubUser)

  return (
    <section id="github" className="relative py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 bg-platinum overflow-hidden">
      <div className="max-w-content mx-auto relative">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <SectionLabel num="07">Open Source</SectionLabel>
            <h2 className="font-heading text-display-sm font-bold text-charcoal">GitHub showcase</h2>
          </div>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-primary-outline text-[12px] self-start">
            @{PROFILE.githubUser} →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {FEATURED_REPOS.map((featured, i) => {
            const live = matchRepo(repos, featured)
            const repo = live || featured
            return (
              <motion.a
                key={featured.name}
                href={repo.url || featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-soft p-6 block group hover:-translate-y-0.5 transition-all duration-300"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-heading text-base font-bold text-charcoal group-hover:text-graphite transition-colors">{featured.name}</h3>
                  {live && <span className="text-[10px] font-mono text-champagne">updated</span>}
                </div>
                <p className="text-graphite text-sm leading-relaxed mb-4">{live?.description || featured.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {featured.stack.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-charcoal/[0.04] text-graphite">{t}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-graphite/70">
                  <span>{live?.language || featured.stack[0]}</span>
                  {live?.stars != null && <span>★ {live.stars}</span>}
                </div>
              </motion.a>
            )
          })}
        </div>
        {loading && <p className="text-center text-graphite/50 text-xs mt-8 font-mono">Syncing repositories…</p>}
      </div>
    </section>
  )
}
