import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'

export default function GalaxyParticles({ count = 800 }) {
  const ref = useRef()
  const positions = useRef(
    (() => {
      const arr = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const r = 4 + Math.random() * 8
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        arr[i * 3 + 2] = r * Math.cos(phi)
      }
      return arr
    })()
  )

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions.current} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#8b9dc3" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  )
}
