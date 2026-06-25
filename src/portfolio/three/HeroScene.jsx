import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

export default function ParticleField({ count = 1200, mouse }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24
      arr[i * 3 + 1] = (Math.random() - 0.5) * 16
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.015 + (mouse?.x ?? 0) * 0.1
    ref.current.rotation.x = (mouse?.y ?? 0) * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#8b9dc3" transparent opacity={0.6} sizeAttenuation depthWrite={false} />
    </points>
  )
}

export function FloatingShapes({ mouse, reduced }) {
  const group = useRef()
  const shapes = useMemo(
    () =>
      Array.from({ length: reduced ? 2 : 4 }, (_, i) => ({
        position: [(Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4 - 2],
        scale: 0.3 + Math.random() * 0.4,
        speed: 0.2 + Math.random() * 0.3,
        type: i % 3,
      })),
    [reduced]
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = t * 0.08 + (mouse?.x ?? 0) * 0.15
    group.current.children.forEach((child, i) => {
      child.position.y = shapes[i].position[1] + Math.sin(t * shapes[i].speed) * 0.3
      child.rotation.x = t * shapes[i].speed
      child.rotation.z = t * shapes[i].speed * 0.5
    })
  })

  return (
    <group ref={group}>
      {shapes.map((s, i) => (
        <mesh key={i} position={s.position} scale={s.scale}>
          {s.type === 0 && <icosahedronGeometry args={[1, 0]} />}
          {s.type === 1 && <octahedronGeometry args={[1, 0]} />}
          {s.type === 2 && <torusGeometry args={[0.6, 0.2, 8, 16]} />}
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#1e3a5f"
            emissiveIntensity={0.4}
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  )
}

export function HeroLights() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[8, 6, 4]} intensity={1.2} color="#3b82f6" />
      <pointLight position={[-6, -4, 2]} intensity={0.8} color="#8b5cf6" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} color="#06b6d4" />
    </>
  )
}
