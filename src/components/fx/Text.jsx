import { Fragment } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export function Eyebrow({ n, children, dark = false, className = '' }) {
  return (
    <p className={`fx-eyebrow ${dark ? 'text-cream/70' : 'text-graphite/85'} ${className}`}>
      <span className="fx-eyebrow-dot" aria-hidden="true" />
      {n && <span>({n})</span>}
      <span>{children}</span>
    </p>
  )
}

/**
 * Heading whose words rise in from a mask when scrolled into view.
 * parts: [{ t: 'What we', em: false }, { t: 'build.', em: true }]
 */
const WORD = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease: EASE } },
}

export function SplitHeading({ parts, as = 'h2', dark = false, className = '', style, id, delay = 0 }) {
  // The trigger lives on the heading itself: each word starts clipped by its mask,
  // so an observer on the word would never see it intersect.
  const M = motion[as] || motion.h2
  return (
    <M
      id={id}
      className={`fx-display ${dark ? 'text-cream' : 'text-charcoal'} ${className}`}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: delay } } }}
    >
      {parts.map((p, pi) => (
        <span key={pi}>
          {p.br && <br />}
          {p.t.split(' ').map((w, wi) => (
            <Fragment key={wi}>
            <span className="inline-block overflow-hidden align-top pb-[0.08em] -mb-[0.08em]">
              <motion.span className={`inline-block ${p.em ? `fx-serif ${dark ? 'text-champagne' : 'text-charcoal'}` : ''}`} variants={WORD}>
                {w}
              </motion.span>
            </span>
            {' ' /* a real space, so search engines and screen readers get separate words */}
            </Fragment>
          ))}
        </span>
      ))}
    </M>
  )
}

/** Fade + lift on first view. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </M>
  )
}
