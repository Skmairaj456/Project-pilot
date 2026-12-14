import { useId } from 'react'

/*
  Project Pilot rocket mark, redrawn as a vector from the brand logo.
  Drawn upright in a 64×64 box, then tilted 45° so the nose points up-right.
  The blue → orange gradient runs left → right across the tilted shape, as in the logo.
*/
export const ROCKET_SHAPE = [
  'M32 3 C45 11 47.5 29 42.5 45 L21.5 45 C16.5 29 19 11 32 3 Z', // body
  'M23.5 31 L11 44.5 C9.2 46.8 10.6 50.4 13.8 49.8 L23 46.5 Z', // left fin
  'M40.5 31 L53 44.5 C54.8 46.8 53.4 50.4 50.2 49.8 L41 46.5 Z', // right fin
]
export const ROCKET_WINDOW = { cx: 32, cy: 20, r: 5.2 }
export const BRAND_GRADIENT = [
  { o: 0, c: '#3b8beb' },
  { o: 0.5, c: '#a3927f' },
  { o: 1, c: '#f2a12e' },
]

export default function RocketMark({ size = 32, className = '', title }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={`g${id}`} x1="4" y1="0" x2="60" y2="0" gradientUnits="userSpaceOnUse">
          {BRAND_GRADIENT.map((s) => <stop key={s.o} offset={s.o} stopColor={s.c} />)}
        </linearGradient>
        <mask id={`m${id}`}>
          <g transform="rotate(45 32 32)">
            {ROCKET_SHAPE.map((d) => <path key={d} d={d} fill="#fff" />)}
            <circle {...ROCKET_WINDOW} fill="#000" />
          </g>
        </mask>
      </defs>
      <rect width="64" height="64" fill={`url(#g${id})`} mask={`url(#m${id})`} />
    </svg>
  )
}

/** "Pilot" with the brand gradient, as in the logo wordmark. */
export function GradientText({ children, className = '' }) {
  return (
    <span
      className={`bg-clip-text text-transparent ${className}`}
      style={{ backgroundImage: 'linear-gradient(90deg, #3b8beb 0%, #6f9bd0 35%, #c49a6a 70%, #f2a12e 100%)' }}
    >
      {children}
    </span>
  )
}
