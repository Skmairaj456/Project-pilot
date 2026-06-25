import { Suspense } from 'react'

function CanvasFallback() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-portfolio-void via-portfolio-abyss to-portfolio-slate" aria-hidden />
  )
}

export default function SceneCanvas({ children, className = '' }) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Suspense fallback={<CanvasFallback />}>
        {children}
      </Suspense>
    </div>
  )
}
