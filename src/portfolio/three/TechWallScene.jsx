import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'
import * as THREE from 'three'

function TechNode({ tech, position, mouse }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.y = t * 0.3
    meshRef.current.position.x = position[0] + (mouse?.x ?? 0) * 0.3
    meshRef.current.position.y = position[1] + (mouse?.y ?? 0) * 0.2 + Math.sin(t + position[0]) * 0.1
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={position}>
        <mesh ref={meshRef}>
          <boxGeometry args={[0.8, 0.4, 0.05]} />
          <meshStandardMaterial
            color={tech.color}
            emissive={tech.color}
            emissiveIntensity={0.15}
            metalness={0.7}
            roughness={0.3}
            transparent
            opacity={0.9}
          />
        </mesh>
        <Text
          position={[0, 0, 0.03]}
          fontSize={0.1}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={0.7}
        >
          {tech.name}
        </Text>
      </group>
    </Float>
  )
}

export default function TechWallScene({ technologies, mouse }) {
  const groupRef = useRef()

  const positions = useMemo(() => {
    const golden = (1 + Math.sqrt(5)) / 2
    return technologies.map((_, i) => {
      const theta = (2 * Math.PI * i) / golden
      const phi = Math.acos(1 - (2 * (i + 0.5)) / technologies.length)
      const r = 2.8
      return [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta) * 0.6,
        r * Math.cos(phi),
      ]
    })
  }, [technologies])

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.08 + (mouse?.x ?? 0) * 0.15
  })

  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[4, 4, 4]} intensity={0.8} color="#3b82f6" />
      <pointLight position={[-4, -2, 2]} intensity={0.5} color="#8b5cf6" />
      <group ref={groupRef}>
        {technologies.map((tech, i) => (
          <TechNode key={tech.name} tech={tech} position={positions[i]} mouse={mouse} />
        ))}
      </group>
    </>
  )
}
