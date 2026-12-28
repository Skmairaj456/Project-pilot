import { useRef } from 'react'
import { Eyebrow, SplitHeading, Reveal } from '../fx/Text'
import { Arrow } from '../fx/FxButton'

function SpotlightCard({ className = '', dark = false, children, href, cursor = 'Explore' }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    el.style.setProperty('--rx', `${((y / r.height) - 0.5) * -5}deg`)
    el.style.setProperty('--ry', `${((x / r.width) - 0.5) * 5}deg`)
  }
  const onLeave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }
  return (
    <a ref={ref} href={href} data-cursor={cursor} onMouseMove={onMove} onMouseLeave={onLeave} className={`spot-card group ${dark ? 'spot-dark' : ''} ${className}`}>
      {children}
    </a>
  )
}

function CardText({ n, title, body, tags, dark }) {
  return (
    <div className="relative z-10 p-7 sm:p-8 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className={`fx-mono ${dark ? 'text-cream/70' : 'text-graphite/85'}`}>{n}</span>
        <span className={`grid place-items-center w-10 h-10 rounded-full transition-all duration-500 group-hover:bg-brand-orange group-hover:text-charcoal ${dark ? 'bg-cream/10 text-cream' : 'bg-charcoal/[0.05] text-charcoal'}`}>
          <span className="-rotate-45 transition-transform duration-500 group-hover:rotate-0"><Arrow /></span>
        </span>
      </div>
      <h3 className="fx-display text-[clamp(1.75rem,2.6vw,2.4rem)] leading-none">{title}</h3>
      <p className={`text-[15px] leading-relaxed max-w-[42ch] ${dark ? 'text-cream/70' : 'text-graphite/85'}`}>{body}</p>
      <ul className="flex flex-wrap gap-2 pt-1">
        {tags.map((t) => (
          <li key={t} className={`rounded-full px-3 py-1 text-[12px] ${dark ? 'bg-cream/[0.06] text-cream/70' : 'bg-charcoal/[0.04] text-graphite/80'}`}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- live mini visuals ---------- */

export function AutomationViz() {
  const paths = [
    'M120 110 C 200 110, 210 110, 290 110',
    'M350 110 C 420 110, 420 40, 500 40',
    'M350 110 C 420 110, 430 110, 500 110',
    'M350 110 C 420 110, 420 180, 500 180',
  ]
  const outs = [{ y: 40, l: 'CRM' }, { y: 110, l: 'Email' }, { y: 180, l: 'Slack' }]
  return (
    <svg viewBox="0 0 620 220" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="aiGlow"><stop offset="0" stopColor="#f59b5c" stopOpacity=".55" /><stop offset="1" stopColor="#f59b5c" stopOpacity="0" /></radialGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="rgba(250,249,246,.12)" strokeWidth="1.5" fill="none" />
          <path d={d} stroke="#d4c4a8" strokeWidth="1.5" fill="none" className="fx-flow" />
          <circle r="3.5" fill="#f59b5c">
            <animateMotion dur={`${2 + i * 0.35}s`} repeatCount="indefinite" path={d} begin={`${i * 0.4}s`} />
          </circle>
        </g>
      ))}
      <g>
        <rect x="20" y="88" width="100" height="44" rx="12" fill="rgba(250,249,246,.06)" stroke="rgba(250,249,246,.18)" />
        <text x="70" y="115" textAnchor="middle" fill="#faf9f6" fontSize="13" fontFamily="Geist Mono">New lead</text>
      </g>
      <circle cx="320" cy="110" r="60" fill="url(#aiGlow)" className="fx-node" />
      <circle cx="320" cy="110" r="30" fill="#1a1a1a" stroke="#f59b5c" strokeWidth="1.5" />
      <circle cx="320" cy="110" r="44" fill="none" stroke="rgba(245,155,92,.35)" strokeDasharray="2 6" className="fx-orbit" />
      <text x="320" y="115" textAnchor="middle" fill="#f59b5c" fontSize="14" fontFamily="Geist Mono" fontWeight="600">AI</text>
      {outs.map((o) => (
        <g key={o.l}>
          <rect x="500" y={o.y - 20} width="100" height="40" rx="12" fill="rgba(250,249,246,.06)" stroke="rgba(250,249,246,.18)" />
          <circle cx="516" cy={o.y} r="4" fill="#d4c4a8" className="fx-node" />
          <text x="560" y={o.y + 5} textAnchor="middle" fill="#faf9f6" fontSize="13" fontFamily="Geist Mono">{o.l}</text>
        </g>
      ))}
    </svg>
  )
}

export function WebsiteViz() {
  const b = (d) => ({ animationDelay: `${d}s` })
  return (
    <div className="mx-7 sm:mx-8 rounded-2xl border border-charcoal/10 bg-platinum overflow-hidden shadow-[0_20px_40px_-25px_rgba(26,26,26,.35)]">
      <div className="flex items-center gap-1.5 px-3 py-2.5 border-b border-charcoal/[0.07] bg-white">
        <span className="w-2 h-2 rounded-full bg-charcoal/15" /><span className="w-2 h-2 rounded-full bg-charcoal/15" /><span className="w-2 h-2 rounded-full bg-charcoal/15" />
        <span className="ml-3 flex-1 h-5 rounded-full bg-charcoal/[0.05] fx-mono !text-[9px] text-graphite/50 grid place-items-center">yourbrand.com</span>
      </div>
      <div className="p-4 space-y-2.5">
        <div className="fx-b h-3 w-1/3 rounded-full bg-charcoal/80" style={b(0)} />
        <div className="fx-b h-6 w-4/5 rounded-md bg-charcoal" style={b(0.15)} />
        <div className="fx-b h-2 w-3/5 rounded-full bg-charcoal/20" style={b(0.3)} />
        <div className="flex gap-2 pt-1">
          <div className="fx-b h-6 w-20 rounded-full bg-brand-orange" style={b(0.45)} />
          <div className="fx-b h-6 w-16 rounded-full border border-charcoal/20" style={b(0.55)} />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2">
          {[0, 1, 2].map((k) => <div key={k} className="fx-b h-12 rounded-lg bg-champagne/50" style={b(0.7 + k * 0.1)} />)}
        </div>
      </div>
    </div>
  )
}

function UxViz() {
  return (
    <div className="relative mx-7 sm:mx-8 h-[170px] rounded-2xl border border-dashed border-charcoal/20 bg-platinum/60 overflow-hidden">
      <div className="absolute left-4 top-[18px] h-2.5 w-24 rounded-full bg-charcoal/20" />
      <div className="absolute left-[182px] top-[14px]">
        <div className="relative w-9 h-5 rounded-full" style={{ animation: 'fx-toggle-bg 4s infinite' }}>
          <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow" style={{ animation: 'fx-toggle 4s cubic-bezier(.22,1,.36,1) infinite' }} />
        </div>
      </div>
      <div className="absolute left-4 top-12 space-y-2 w-2/3">
        <div className="h-2 rounded-full bg-charcoal/10" /><div className="h-2 w-4/5 rounded-full bg-charcoal/10" />
      </div>
      <div className="absolute left-[130px] top-[84px] h-8 w-28 rounded-full bg-charcoal grid place-items-center">
        <div className="h-1.5 w-12 rounded-full bg-cream/70" />
      </div>
      <div className="absolute left-0 top-0" style={{ animation: 'fx-cursor-path 4s cubic-bezier(.65,0,.35,1) infinite' }}>
        <span className="absolute -left-3 -top-3 w-6 h-6 rounded-full border-2 border-brand-orange" style={{ animation: 'fx-click 4s infinite' }} />
        <svg width="18" height="18" viewBox="0 0 24 24" className="drop-shadow" aria-hidden="true"><path d="M4 2l16 9-7 2-3 7L4 2Z" fill="#1a1a1a" stroke="#fff" strokeWidth="1.5" /></svg>
      </div>
    </div>
  )
}

function ConversionViz() {
  const bars = [0.35, 0.5, 0.42, 0.62, 0.7, 0.86, 1]
  return (
    <div className="relative mx-7 sm:mx-8 h-[180px]">
      <div className="absolute inset-0 flex items-end gap-2 sm:gap-3">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-champagne/30 to-champagne origin-bottom" style={{ height: `${h * 100}%`, animation: `fx-bar 5s cubic-bezier(.22,1,.36,1) ${i * 0.08}s infinite` }} />
        ))}
      </div>
      <svg viewBox="0 0 400 180" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <path d="M0 150 C 60 140, 80 120, 130 118 S 220 100, 260 70 S 340 30, 400 12" fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeDasharray="420" style={{ animation: 'fx-draw 5s cubic-bezier(.65,0,.35,1) infinite' }} vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute right-0 -top-2 rounded-full bg-charcoal text-cream text-[12px] px-3 py-1 font-display">Sign-ups ↑</span>
    </div>
  )
}

export function ErpViz() {
  const modules = ['Dashboard', 'Inventory', 'Orders', 'Finance', 'HR', 'Reports']
  const b = (d) => ({ animationDelay: `${d}s` })
  return (
    <div className="rounded-2xl border border-charcoal/10 bg-white overflow-hidden shadow-[0_30px_60px_-30px_rgba(26,26,26,.35)]">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-charcoal/[0.07]">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-charcoal/15" /><span className="w-2 h-2 rounded-full bg-charcoal/15" /><span className="w-2 h-2 rounded-full bg-charcoal/15" />
        </span>
        <span className="fx-mono !text-[9px] text-graphite/50">ops.yourcompany.com</span>
        <span className="flex items-center gap-1.5 fx-mono !text-[9px] text-graphite/85"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Live</span>
      </div>
      <div className="grid grid-cols-[112px_1fr] min-h-[236px]">
        {/* sidebar with a highlight that walks through the modules */}
        <div className="relative border-r border-charcoal/[0.07] bg-platinum/60 py-3">
          <span className="absolute left-2 right-2 top-3 h-7 rounded-lg bg-white shadow-[0_6px_14px_-8px_rgba(26,26,26,.35)] border border-charcoal/[0.06]" style={{ animation: 'fx-erp-nav 9s cubic-bezier(.65,0,.35,1) infinite' }} />
          {modules.map((m, i) => (
            <span key={m} className="relative flex items-center gap-2 h-7 px-4 text-[11px] font-display text-graphite/85">
              <span className="w-1.5 h-1.5 rounded-sm" style={{ background: ['#3b8beb', '#a3927f', '#f2a12e', '#3b8beb', '#a3927f', '#f2a12e'][i] }} />
              <span>{m}</span>
            </span>
          ))}
        </div>
        <div className="p-3 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {[['Orders', 0.72], ['Stock', 0.48], ['Revenue', 0.86]].map(([label, v], i) => (
              <div key={label} className="fx-b rounded-lg border border-charcoal/[0.07] p-2" style={b(i * 0.12)}>
                <p className="fx-mono !text-[8px] text-graphite/50">{label}</p>
                <div className="mt-2 h-1.5 rounded-full bg-charcoal/[0.06] overflow-hidden">
                  <div className="h-full rounded-full origin-left" style={{ width: `${v * 100}%`, background: 'linear-gradient(90deg,#3b8beb,#a3927f,#f2a12e)', animation: `fx-bar-x 5s cubic-bezier(.22,1,.36,1) ${i * 0.15}s infinite` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-charcoal/[0.07] overflow-hidden">
            {[0, 1, 2, 3].map((r) => (
              <div key={r} className="fx-b flex items-center gap-2 px-2.5 h-7 border-b border-charcoal/[0.05] last:border-0" style={b(0.5 + r * 0.12)}>
                <span className="w-6 h-1.5 rounded-full bg-charcoal/20" />
                <span className="flex-1 h-1.5 rounded-full bg-charcoal/[0.08]" />
                <span className={`px-1.5 py-0.5 rounded-full fx-mono !text-[8px] ${r === 1 ? 'bg-brand-orange/20 text-charcoal' : 'bg-charcoal/[0.06] text-graphite/85'}`}>{r === 1 ? 'Pending' : 'Synced'}</span>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 300 50" className="w-full h-10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 42 C 30 38, 50 30, 80 32 S 140 18, 170 22 S 240 6, 300 8" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeDasharray="420" vectorEffect="non-scaling-stroke" style={{ animation: 'fx-draw 5s cubic-bezier(.65,0,.35,1) infinite' }} />
          </svg>
        </div>
      </div>
    </div>
  )
}

export function WhatsAppViz() {
  const chat = [
    { t: 'Hi, is the blue one in stock?', time: '23:41' },
    { t: 'Yes, 14 left. Want me to reserve one for you?', time: '23:41', us: true },
    { t: 'Yes please. Can I collect tomorrow?', time: '23:42' },
    { t: 'Done. Pick it up any time after 10. I will send a reminder.', time: '23:42', us: true },
  ]
  return (
    <div className="mx-5 sm:mx-8 rounded-2xl border border-charcoal/10 bg-platinum overflow-hidden shadow-[0_20px_40px_-25px_rgba(26,26,26,.35)]">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-charcoal/[0.07] bg-white">
        <span className="grid place-items-center w-9 h-9 rounded-full bg-charcoal text-cream font-display text-[14px]">Y</span>
        <span className="leading-tight">
          <span className="block font-display font-medium text-[15px]">Your business</span>
          <span className="flex items-center gap-1.5 text-[12px] text-graphite"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Replies instantly</span>
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2.5">
        {chat.map((m, i) => (
          <div key={m.t} className={`fx-b max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug ${m.us ? 'self-end rounded-br-md bg-emerald-100' : 'self-start rounded-bl-md bg-white'}`} style={{ animationDelay: `${i * 0.35}s` }}>
            {m.t}
            <span className="block mt-1 text-right text-[11px] text-graphite">{m.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CrmViz() {
  const cols = ['Lead', 'Qualified', 'Won']
  return (
    <div className="relative mx-7 sm:mx-8 h-[190px]">
      <div className="grid grid-cols-3 gap-2 h-full">
        {cols.map((c, i) => (
          <div key={c} className="rounded-xl bg-platinum/80 border border-charcoal/[0.06] p-2 flex flex-col gap-1.5">
            <p className="fx-mono !text-[9px] text-graphite/85 flex items-center justify-between">{c}<span className="text-graphite/35">{[3, 2, 1][i]}</span></p>
            {Array.from({ length: [3, 2, 1][i] }).map((_, k) => (
              <div key={k} className="h-8 rounded-lg bg-white border border-charcoal/[0.06] px-2 flex flex-col justify-center gap-1">
                <span className="h-1 w-3/4 rounded-full bg-charcoal/15" /><span className="h-1 w-1/2 rounded-full bg-charcoal/[0.08]" />
              </div>
            ))}
          </div>
        ))}
      </div>
      {/* a deal moving through the pipeline */}
      <div
        className="absolute top-[46px] h-8 w-[30%] rounded-lg bg-charcoal text-cream px-2 flex items-center justify-between shadow-[0_14px_28px_-12px_rgba(26,26,26,.6)]"
        style={{ animation: 'fx-crm-move 6s cubic-bezier(.65,0,.35,1) infinite' }}
      >
        <span className="h-1 w-1/2 rounded-full bg-cream/60" />
        <span className="w-2 h-2 rounded-full bg-brand-orange" />
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="what-we-do" data-scroll-gap="110" className="relative bg-platinum pb-28 sm:pb-40" aria-labelledby="services-heading">
      <div className="fx-wrap">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20">
          <div>
            <Eyebrow n="02" className="mb-6">Services</Eyebrow>
            <SplitHeading id="services-heading" parts={[{ t: 'Bring the mess.' }, { t: 'We build the fix.', em: true, br: true }]} style={{ fontSize: 'clamp(2.9rem, 7vw, 6.5rem)' }} />
          </div>
          <Reveal className="max-w-[36ch] text-graphite/85 text-[16px] leading-relaxed">
            Six things we're very good at. Pick the one that's costing you time or customers, and let's talk about it.
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <Reveal className="lg:col-span-2">
            <SpotlightCard href="/services/erp-development" className="h-full min-h-[460px]">
              <div className="grid md:grid-cols-[1fr_1.25fr] h-full">
                <CardText
                  n="01 — Systems"
                  title="ERP & Business Systems"
                  body="Custom ERP software that keeps stock, orders, money and people in one place. No more asking three people and two spreadsheets for one number."
                  tags={['Inventory', 'Orders & billing', 'Finance', 'HR & payroll', 'Dashboards']}
                />
                <div className="flex items-end px-4 sm:px-8 md:pl-0 pb-8 pt-2 md:pt-8"><div className="w-full"><ErpViz /></div></div>
              </div>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1}>
            <SpotlightCard href="/services/website-development" className="h-full min-h-[460px]">
              <CardText n="02 — Web" title="Business Websites" body="Fast, beautiful and built to turn a curious visitor into an enquiry." tags={['Marketing sites', 'Landing pages', 'SEO']} />
              <div className="mt-auto pb-8"><WebsiteViz /></div>
            </SpotlightCard>
          </Reveal>
          <Reveal>
            <SpotlightCard href="/services/crm-development" className="h-full min-h-[460px]">
              <CardText n="03 — Software" title="CRM & Internal Tools" body="Every lead, client and task gets a home, so nothing slips because someone forgot to update the sheet." tags={['CRM', 'Client portals', 'Custom SaaS']} />
              <div className="mt-auto pb-8"><CrmViz /></div>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-2">
            <SpotlightCard href="/services/ai-automation" dark className="h-full min-h-[460px]">
              <CardText dark n="04 — Automation & AI" title="Automation & AI" body="It answers the chat at 2am, sorts the leads and sends the follow-ups. Your team wakes up to the good part." tags={['AI agents', 'WhatsApp chatbots', 'Lead routing', 'Workflow automation']} />
              <div className="mt-auto px-4 sm:px-8 pb-6 h-[220px]"><AutomationViz /></div>
            </SpotlightCard>
          </Reveal>
          <Reveal>
            <SpotlightCard href="/services/website-development" className="h-full min-h-[460px]">
              <CardText n="05 — Design" title="UI/UX & Design" body="If people need a manual, we got it wrong. We design screens that make the next step obvious." tags={['User flows', 'Prototypes', 'Design systems']} />
              <div className="mt-auto pb-8"><UxViz /></div>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-2">
            <SpotlightCard href="/services/website-development" className="h-full min-h-[460px]">
              <div className="grid md:grid-cols-2 h-full">
                <CardText n="06 — Growth" title="Conversion Optimization" body="Already getting traffic? We find where people give up, fix it, and keep testing until more of them say yes." tags={['Audits', 'Funnels', 'A/B testing', 'Analytics']} />
                <div className="flex items-end pb-8 pt-4 md:pt-24"><div className="w-full"><ConversionViz /></div></div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
