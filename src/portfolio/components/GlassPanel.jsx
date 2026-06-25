export default function GlassPanel({ children, className = '', glow }) {
  return (
    <div
      className={`portfolio-glass rounded-2xl ${className}`}
      style={glow ? { boxShadow: `0 0 60px ${glow}22, 0 8px 32px rgba(0,0,0,0.5)` } : undefined}
    >
      {children}
    </div>
  )
}
