import Magnetic from './Magnetic'

export const Arrow = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/**
 * Magnetic pill button with a circular fill sweep and rolling label.
 * variant: light | dark | ghost-light | ghost-dark
 */
export default function FxButton({ href, children, variant = 'dark', size = 'md', className = '', onClick, as, ...rest }) {
  const Tag = as || (href ? 'a' : 'button')
  return (
    <Magnetic strength={0.22}>
      <Tag
        href={href}
        onClick={onClick}
        className={`fx-btn fx-btn-${variant} ${size === 'sm' ? 'fx-btn-sm' : ''} ${className}`}
        {...(Tag === 'button' ? { type: 'button' } : {})}
        {...rest}
      >
        <span className="fx-btn-fill" aria-hidden="true" />
        <span className="fx-btn-label">
          <span className="fx-roll" data-text={children}>{children}</span>
        </span>
        <span className="fx-btn-icon"><Arrow /></span>
      </Tag>
    </Magnetic>
  )
}
