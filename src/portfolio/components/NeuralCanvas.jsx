import { useRef, useEffect } from 'react'

export default function NeuralCanvas({ className = '' }) {
  const canvasRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio, 2)

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const nodes = Array.from({ length: 24 }, (_, i) => ({
      x: 0.1 + (i % 6) * 0.15 + Math.random() * 0.05,
      y: 0.15 + Math.floor(i / 6) * 0.22 + Math.random() * 0.05,
      pulse: Math.random() * Math.PI * 2,
    }))

    const edges = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.random() > 0.65) edges.push([i, j])
      }
    }

    const particles = Array.from({ length: 12 }, () => ({
      edge: Math.floor(Math.random() * edges.length),
      t: Math.random(),
      speed: 0.003 + Math.random() * 0.005,
    }))

    const draw = () => {
      const w = canvas.getBoundingClientRect().width
      const h = canvas.getBoundingClientRect().height
      ctx.clearRect(0, 0, w, h)
      const t = performance.now() * 0.001

      edges.forEach(([a, b]) => {
        const na = nodes[a]
        const nb = nodes[b]
        ctx.beginPath()
        ctx.moveTo(na.x * w, na.y * h)
        ctx.lineTo(nb.x * w, nb.y * h)
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.15)'
        ctx.lineWidth = 1
        ctx.stroke()
      })

      particles.forEach((p) => {
        p.t += p.speed
        if (p.t > 1) p.t = 0
        const [a, b] = edges[p.edge]
        const na = nodes[a]
        const nb = nodes[b]
        const x = (na.x + (nb.x - na.x) * p.t) * w
        const y = (na.y + (nb.y - na.y) * p.t) * h
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(139, 92, 246, 0.8)'
        ctx.fill()
      })

      nodes.forEach((n) => {
        const pulse = 0.5 + Math.sin(t * 2 + n.pulse) * 0.3
        ctx.beginPath()
        ctx.arc(n.x * w, n.y * h, 4 * pulse, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(59, 130, 246, ${0.4 + pulse * 0.4})`
        ctx.fill()
        ctx.beginPath()
        ctx.arc(n.x * w, n.y * h, 8 * pulse, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(59, 130, 246, ${0.1 * pulse})`
        ctx.fill()
      })

      frameRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} aria-hidden />
}
