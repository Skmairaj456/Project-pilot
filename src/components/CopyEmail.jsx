import { useState } from 'react'
import { EMAIL } from '../lib/enquiry'

export default function CopyEmail({ dark = false }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }
  const badge = copied ? 'bg-brand-orange text-charcoal' : dark ? 'bg-cream/10 text-cream/80' : 'bg-charcoal/[0.06] text-graphite'
  return (
    <button
      type="button"
      onClick={copy}
      data-cursor={copied ? 'Copied' : 'Copy'}
      className={`rounded-full pl-5 pr-2 py-2 inline-flex items-center gap-4 transition-colors ${dark ? 'fx-glass hover:bg-cream/10' : 'bg-white border border-charcoal/10 hover:border-charcoal/30'}`}
    >
      <span className="font-display text-[15px] sm:text-[17px]">{EMAIL}</span>
      <span aria-live="polite" className={`grid place-items-center h-9 px-3 rounded-full fx-mono transition-colors duration-300 ${badge}`}>
        {copied ? 'Copied ✓' : 'Copy'}
      </span>
    </button>
  )
}
