import { ROCKET_SHAPE, ROCKET_WINDOW } from '../fx/RocketMark'

/*
  One illustrated cover per project, drawn in a 400×400 box and cropped to fill the card.
  Phones crop the sides, so the subject stays within x 70–330.
  Hover motion is CSS only (see "Work covers" in flight.css).
*/
const BLUE = '#3b8beb', ORANGE = '#f2a12e', SAND = '#d4c4a8', CREAM = '#faf9f6', INK = '#1a1a1a'
const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

/** Studio: the rocket leaving orbit. */
function Launch() {
  return (
    <>
      <defs>
        <linearGradient id="cv-rocket" x1="4" y1="0" x2="60" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={BLUE} /><stop offset=".5" stopColor="#a3927f" /><stop offset="1" stopColor={ORANGE} />
        </linearGradient>
        <linearGradient id="cv-trail" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor={ORANGE} stopOpacity="0" /><stop offset="1" stopColor={ORANGE} /></linearGradient>
        <mask id="cv-rocket-mask"><g transform="rotate(45 32 32)">{ROCKET_SHAPE.map((d) => <path key={d} d={d} fill="#fff" />)}<circle {...ROCKET_WINDOW} fill="#000" /></g></mask>
      </defs>
      <g className="cv-spin" style={line} stroke={CREAM}>
        <circle cx="200" cy="200" r="168" strokeOpacity=".12" /><circle cx="200" cy="200" r="124" strokeOpacity=".22" strokeDasharray="2 9" /><circle cx="200" cy="200" r="80" strokeOpacity=".12" />
        <circle cx="324" cy="200" r="5" fill={SAND} stroke="none" /><circle cx="200" cy="120" r="3.5" fill={BLUE} stroke="none" />
      </g>
      <path d="M20 400 C70 340 110 300 160 244" stroke="url(#cv-trail)" strokeWidth="5" style={line} />
      <g className="cv-fly"><g transform="translate(124 108) scale(2.5)"><rect width="64" height="64" fill="url(#cv-rocket)" mask="url(#cv-rocket-mask)" /></g></g>
    </>
  )
}

/** Prediction: history, then a forecast with its confidence cone. */
function Forecast() {
  const past = [[40, 268], [72, 246], [104, 258], [136, 214], [168, 226], [200, 178]]
  return (
    <>
      <g stroke={CREAM} strokeOpacity=".08">{[100, 150, 200, 250, 300].map((y) => <path key={y} d={`M0 ${y}H400`} />)}</g>
      <path className="cv-cone" d="M200 178 C260 140 320 92 400 30 V214 C330 196 262 190 200 178Z" fill={BLUE} fillOpacity=".26" />
      <path d={`M0 290 L${past.map((p) => p.join(' ')).join(' L')}`} stroke={CREAM} strokeWidth="3.5" style={line} />
      <path className="cv-dash" d="M200 178 C262 154 324 132 400 108" stroke={ORANGE} strokeWidth="3.5" strokeDasharray="3 10" style={line} />
      <path d="M200 60V320" stroke={CREAM} strokeOpacity=".3" strokeDasharray="2 6" />
      {past.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.5" fill={INK} stroke={CREAM} strokeWidth="2.5" />)}
      <circle className="cv-pulse" cx="200" cy="178" r="20" fill={ORANGE} fillOpacity=".25" /><circle cx="200" cy="178" r="8" fill={ORANGE} />
    </>
  )
}

/** Compute: a cluster where work is packed onto a few hot nodes and the rest sleep. */
function Cluster() {
  const heat = [0, 0, 1, 2, 1, 0, 0, 1, 3, 4, 2, 0, 1, 3, 4, 4, 3, 1, 0, 2, 4, 3, 2, 0, 0, 1, 2, 1, 0, 0, 0, 0, 1, 0, 0, 0]
  const fill = [CREAM, SAND, '#e0a860', '#ee9c3a', ORANGE], op = [0.07, 0.3, 0.6, 0.85, 1]
  return (
    <g transform="translate(74 62)">
      {heat.map((h, i) => (
        <rect key={i} className={h > 2 ? 'cv-cell' : undefined} style={{ animationDelay: `${(i % 7) * -0.3}s` }} x={(i % 6) * 43} y={Math.floor(i / 6) * 43} width="37" height="37" rx="8" fill={fill[h]} fillOpacity={op[h]} />
      ))}
    </g>
  )
}

/** ERP: separate modules settling into one stack. */
function Stack() {
  const plate = 'M200 0 L324 62 L200 124 L76 62Z'
  const side = 'M76 62 L200 124 L324 62 V78 L200 140 L76 78Z'
  const layers = [
    { y: 196, top: '#2f5f9c', edge: '#23487a' },
    { y: 136, top: '#b9a78a', edge: '#8d7f68' },
    { y: 76, top: ORANGE, edge: '#b9751a' },
  ]
  return (
    <>
      <g stroke={CREAM} strokeOpacity=".35" strokeDasharray="2 6"><path d="M76 138V270M324 138V270M200 200V330" /></g>
      {layers.map((l, i) => (
        <g key={l.y} transform={`translate(0 ${l.y})`}>
          <g className={`cv-layer cv-layer-${i}`}>
            <path d={side} fill={l.edge} /><path d={plate} fill={l.top} />
            <g stroke={INK} strokeOpacity=".28" strokeWidth="3" style={line}>
              {i === 2 && <path d="M150 62 L175 74 M165 50 L215 75 M185 41 L245 71" />}
              {i === 1 && <path d="M138 62 L200 93 L262 62 L200 31Z" />}
            </g>
          </g>
        </g>
      ))}
    </>
  )
}

/** SaaS: two people in the same document at once. */
function Multiplayer() {
  const pointer = 'M0 0 L0 22 L6 16.5 L10.5 26 L14.5 24 L10 15 L18 14.5Z'
  return (
    <>
      <rect x="112" y="72" width="250" height="180" rx="14" fill={CREAM} fillOpacity=".08" stroke={CREAM} strokeOpacity=".16" />
      <rect x="62" y="112" width="262" height="196" rx="14" fill={CREAM} />
      <g fill={INK} fillOpacity=".16"><circle cx="80" cy="130" r="4" /><circle cx="94" cy="130" r="4" /><circle cx="108" cy="130" r="4" /></g>
      <path d="M62 146H324" stroke={INK} strokeOpacity=".1" />
      <rect x="84" y="166" width="128" height="14" rx="4" fill={INK} />
      <rect x="84" y="192" width="206" height="8" rx="4" fill={INK} fillOpacity=".14" /><rect x="84" y="208" width="176" height="8" rx="4" fill={INK} fillOpacity=".14" />
      <rect x="84" y="234" width="96" height="52" rx="8" fill={BLUE} fillOpacity=".16" stroke={BLUE} strokeWidth="2" />
      <rect x="194" y="234" width="96" height="52" rx="8" fill={ORANGE} fillOpacity=".2" stroke={ORANGE} strokeWidth="2" />
      <g transform="translate(168 270)"><path className="cv-cur-a" d={pointer} fill={BLUE} stroke={CREAM} strokeWidth="2" /></g>
      <g transform="translate(278 218)"><path className="cv-cur-b" d={pointer} fill={ORANGE} stroke={CREAM} strokeWidth="2" /></g>
    </>
  )
}

/** Auto parts: a vented brake disc and its caliper. */
function Disc() {
  const at = (r, deg) => [200 + r * Math.cos((deg * Math.PI) / 180), 196 + r * Math.sin((deg * Math.PI) / 180)]
  return (
    <>
      <g className="cv-spin" style={{ transformOrigin: '200px 196px' }}>
        <circle cx="200" cy="196" r="132" fill="#c9c2b6" /><circle cx="200" cy="196" r="132" fill="none" stroke={CREAM} strokeOpacity=".6" strokeWidth="2" />
        <circle cx="200" cy="196" r="122" fill="none" stroke={INK} strokeOpacity=".14" />
        {Array.from({ length: 36 }, (_, i) => { const [x, y] = at(82 + (i % 3) * 17, i * 10); return <circle key={i} cx={x} cy={y} r="4.6" fill={INK} /> })}
        <circle cx="200" cy="196" r="64" fill="#2d2d2d" /><circle cx="200" cy="196" r="64" fill="none" stroke={INK} strokeWidth="3" />
        {[0, 72, 144, 216, 288].map((d) => { const [x, y] = at(42, d); return <circle key={d} cx={x} cy={y} r="7" fill={SAND} /> })}
        <circle cx="200" cy="196" r="20" fill={INK} stroke={SAND} strokeOpacity=".5" strokeWidth="2" />
      </g>
      <path d="M271 73 A142 142 0 0 1 340 218 L286 209 A88 88 0 0 0 244 120Z" fill={ORANGE} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M287 112 A118 118 0 0 1 314 190" stroke={INK} strokeOpacity=".35" strokeWidth="5" style={line} />
    </>
  )
}

const COVERS = {
  projectpilot: { Art: Launch, bg: 'radial-gradient(circle at 20% 90%, #5a3a1c, transparent 55%), #201f1e' },
  'manna-ai': { Art: Forecast, bg: 'linear-gradient(160deg, #14263d, #1b1c20 70%)' },
  'gpu-conservation': { Art: Cluster, bg: 'radial-gradient(circle at 60% 45%, #4a3116, transparent 62%), #1e1d1c' },
  'erp-platform': { Art: Stack, bg: 'linear-gradient(180deg, #34312c, #1f1e1d)' },
  zarlss: { Art: Multiplayer, bg: 'linear-gradient(135deg, #23406a, #6b4a24)' },
  'ruby-auto-parts': { Art: Disc, bg: 'radial-gradient(circle at 50% 45%, #51473a, #211f1d 72%)' },
}

export default function WorkCover({ id, tag = 'Case study' }) {
  const { Art, bg } = COVERS[id] || COVERS.projectpilot
  return (
    <div className="relative h-full overflow-hidden rounded-[22px]" style={{ background: bg }}>
      <svg className="cover-inner absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Art /></svg>
      {tag && <span className="absolute right-4 top-4 fx-mono text-cream/85 fx-glass rounded-full px-3 py-1.5">{tag}</span>}
    </div>
  )
}
