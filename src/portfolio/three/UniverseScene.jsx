import { useRef, useMemo, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function ProjectNode({ project, position, onSelect, isSelected, isHovered, onHover }) {
  const meshRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.y = t * 0.4
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2
    const scale = isSelected ? 1.4 : isHovered ? 1.2 : 1
    meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.08)
    if (glowRef.current) {
      glowRef.current.material.opacity = isSelected ? 0.35 : isHovered ? 0.2 : 0.08
    }
  })

  const geometry = useMemo(() => {
    switch (project.shape) {
      case 'sphere': return <sphereGeometry args={[0.35, 32, 32]} />
      case 'octahedron': return <octahedronGeometry args={[0.4, 0]} />
      case 'torus': return <torusGeometry args={[0.3, 0.12, 16, 32]} />
      default: return <boxGeometry args={[0.5, 0.5, 0.5]} />
    }
  }, [project.shape])

  return (
    <group position={position}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh
          ref={meshRef}
          onClick={(e) => { e.stopPropagation(); onSelect(project) }}
          onPointerOver={(e) => { e.stopPropagation(); onHover(project.id); document.body.style.cursor = 'pointer' }}
          onPointerOut={() => { onHover(null); document.body.style.cursor = 'auto' }}
        >
          {geometry}
          <meshStandardMaterial
            color={project.color}
            emissive={project.color}
            emissiveIntensity={isSelected ? 0.8 : isHovered ? 0.5 : 0.25}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
        <mesh ref={glowRef} scale={2}>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshBasicMaterial color={project.color} transparent opacity={0.08} depthWrite={false} />
        </mesh>
      </Float>
      {(isHovered || isSelected) && (
        <mesh position={[0, 0.75, 0]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      )}
    </group>
  )
}

export default function UniverseScene({ projects, selectedId, onSelect, mouse }) {
  const groupRef = useRef()
  const [hoveredId, setHoveredId] = useState(null)
  const { camera } = useThree()

  const positions = useMemo(() => {
    return projects.map((p) => {
      const { radius, angle } = p.orbit
      return [Math.cos(angle) * radius, Math.sin(angle * 0.7) * 0.8, Math.sin(angle) * radius]
    })
  }, [projects])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = t * 0.05 + (mouse?.x ?? 0) * 0.2

    const selectedIdx = projects.findIndex((p) => p.id === selectedId)
    if (selectedIdx >= 0) {
      const target = new THREE.Vector3(...positions[selectedIdx])
      target.applyQuaternion(groupRef.current.quaternion)
      camera.position.lerp(new THREE.Vector3(target.x * 0.3, target.y * 0.3 + 1.5, target.z * 0.3 + 5), 0.03)
      camera.lookAt(target)
    } else {
      camera.position.lerp(new THREE.Vector3(0, 1.5, 7), 0.03)
      camera.lookAt(0, 0, 0)
    }
  })

  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#3b82f6" />
      <pointLight position={[-5, -3, 3]} intensity={0.6} color="#8b5cf6" />
      <group ref={groupRef}>
        {projects.map((project, i) => (
          <ProjectNode
            key={project.id}
            project={project}
            position={positions[i]}
            onSelect={onSelect}
            isSelected={selectedId === project.id}
            isHovered={hoveredId === project.id}
            onHover={setHoveredId}
          />
        ))}
      </group>
      <ParticleRing count={200} />
    </>
  )
}

function ParticleRing({ count }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const r = 3.5 + Math.random() * 0.5
      arr[i * 3] = Math.cos(angle) * r
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.5
      arr[i * 3 + 2] = Math.sin(angle) * r
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#4a5568" transparent opacity={0.4} sizeAttenuation depthWrite={false} />
    </points>
  )
}
