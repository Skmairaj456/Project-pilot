import { useEffect, useState } from 'react'

export function useDevice() {
  const [device, setDevice] = useState({ mobile: false, reducedMotion: false, ready: false })

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 768px)')
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      setDevice({
        mobile: mqMobile.matches,
        reducedMotion: mqMotion.matches,
        ready: true,
      })
    }

    update()
    mqMobile.addEventListener('change', update)
    mqMotion.addEventListener('change', update)
    return () => {
      mqMobile.removeEventListener('change', update)
      mqMotion.removeEventListener('change', update)
    }
  }, [])

  return device
}
