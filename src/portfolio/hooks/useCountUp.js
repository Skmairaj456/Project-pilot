import { useEffect, useRef, useState } from 'react'

export function useCountUp(target, { duration = 2000, start = false, decimals = 0 } = {}) {
  const [value, setValue] = useState(0)
  const frameRef = useRef(null)

  useEffect(() => {
    if (!start) {
      setValue(0)
      return undefined
    }

    const startTime = performance.now()
    const from = 0
    const to = typeof target === 'number' ? target : parseFloat(target)

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      const current = from + (to - from) * eased
      setValue(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.round(current))
      if (progress < 1) frameRef.current = requestAnimationFrame(tick)
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [target, duration, start, decimals])

  return value
}
