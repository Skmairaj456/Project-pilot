import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const PROJECTS = [
  { id: 'projectpilot', name: 'ProjectPilot', color: '#d4c4a8', position: [0, 0, 0], radius: 0.55, orbitRadius: 0, orbitSpeed: 0 },
  { id: 'manna-ai', name: 'Manna AI', color: '#8b5cf6', position: [2.8, 0.6, 0], radius: 0.38, orbitRadius: 2.8, orbitSpeed: 0.22, orbitPhase: 0 },
  { id: 'gpu-conservation', name: 'GPU Conservation', color: '#38bdf8', position: [-2.5, 0.8, 0.5], radius: 0.35, orbitRadius: 2.6, orbitSpeed: 0.18, orbitPhase: 1.1 },
  { id: 'erp-platform', name: 'ERP Platform', color: '#4ade80', position: [0.5, 2.6, 0.3], radius: 0.36, orbitRadius: 2.6, orbitSpeed: 0.20, orbitPhase: 2.2 },
  { id: 'zarlss', name: 'Zarlss', color: '#fb923c', position: [-1.8, -2.2, -0.4], radius: 0.34, orbitRadius: 2.8, orbitSpeed: 0.15, orbitPhase: 3.5 },
  { id: 'ruby-auto', name: 'Ruby Auto Parts', color: '#f87171', position: [1.2, -2.4, 0.2], radius: 0.32, orbitRadius: 2.5, orbitSpeed: 0.25, orbitPhase: 4.8 },
]

function OrbitRing({ radius }) {
  const pts = useMemo(() => {
    const n = 80
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      arr[i * 3]     = Math.cos(a) * radius
      arr[i * 3 + 1] = 0
      arr[i * 3 + 2] = Math.sin(a) * radius * 0.35
    }
    return arr
  }, [radius])

  return (
    <lineLoop>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={80} array={pts} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#c9b896" transparent opacity={0.07} />
    </lineLoop>
  )
}

function ProjectOrb({ project, isSelected, isHovered, onHover, onSelect }) {
  const mesh = useRef()
  const glow = useRef()
  const ring = useRef()
  const orbitAngle = useRef(project.orbitPhase || 0)
  const color = useMemo(() => new THREE.Color(project.color), [project.color])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.elapsedTime

    if (project.orbitRadius > 0) {
      orbitAngle.current += project.orbitSpeed * 0.005
      const a = orbitAngle.current
      mesh.current.position.x = Math.cos(a) * project.orbitRadius
      mesh.current.position.y = Math.sin(a * 0.7) * 0.8
      mesh.current.position.z = Math.sin(a) * project.orbitRadius * 0.35
    }

    const targetScale = isSelected ? 1.5 : isHovered ? 1.25 : 1.0
    mesh.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    mesh.current.rotation.y = t * (0.2 + project.orbitRadius * 0.05)
    mesh.current.rotation.x = t * 0.15

    if (glow.current) {
      const glowTarget = isSelected ? 0.5 : isHovered ? 0.28 : 0.08
      glow.current.material.opacity += (glowTarget - glow.current.material.opacity) * 0.1
    }

    if (ring.current) {
      ring.current.rotation.z = t * 0.3
      ring.current.material.opacity = isSelected ? 0.6 : isHovered ? 0.3 : 0
    }
  })

  return (
    <group
      ref={mesh}
      position={project.position}
      onPointerOver={(e) => { e.stopPropagation(); onHover(project.id); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { onHover(null); document.body.style.cursor = 'auto' }}
      onClick={(e) => { e.stopPropagation(); onSelect(project.id) }}
    >
      <mesh>
        <icosahedronGeometry args={[project.radius, 2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isSelected ? 0.9 : isHovered ? 0.5 : 0.2}
          metalness={0.85}
          roughness={0.12}
          wireframe={false}
        />
      </mesh>
      <mesh ref={glow} scale={2.2}>
        <sphereGeometry args={[project.radius, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.08} depthWrite={false} side={THREE.BackSide} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[project.radius * 1.5, 0.008, 8, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}

function ConnectionLines({ projects }) {
  const pts = useMemo(() => {
    const arr = new Float32Array(projects.length * 6)
    projects.slice(1).forEach((p, i) => {
      arr[i * 6]     = projects[0].position[0]
      arr[i * 6 + 1] = projects[0].position[1]
      arr[i * 6 + 2] = projects[0].position[2]
      arr[i * 6 + 3] = p.position[0]
      arr[i * 6 + 4] = p.position[1]
      arr[i * 6 + 5] = p.position[2]
    })
    return arr
  }, [projects])

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={projects.length * 2} array={pts} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#d4c4a8" transparent opacity={0.06} />
    </lineSegments>
  )
}

function CameraRig({ selectedId, projects }) {
  const { camera } = useThree()

  useFrame(() => {
    if (selectedId) {
      const p = projects.find((x) => x.id === selectedId)
      if (p) {
        const target = new THREE.Vector3(...p.position).normalize().multiplyScalar(4.5)
        camera.position.lerp(new THREE.Vector3(target.x, target.y, target.z + 3), 0.04)
      }
    } else {
      camera.position.lerp(new THREE.Vector3(0, 0, 8), 0.04)
    }
    camera.lookAt(0, 0, 0)
  })
  return null
}

function Scene({ hoveredId, selectedId, onHover, onSelect }) {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[4, 3, 4]} intensity={0.8} color="#d4c4a8" />
      <pointLight position={[-4, -2, 2]} intensity={0.4} color="#8b5cf6" />
      <CameraRig selectedId={selectedId} projects={PROJECTS} />
      <ConnectionLines projects={PROJECTS} />
      {PROJECTS.filter((p) => p.orbitRadius > 0).map((p) => (
        <OrbitRing key={`ring-${p.id}`} radius={p.orbitRadius} />
      ))}
      {PROJECTS.map((p) => (
        <ProjectOrb
          key={p.id}
          project={p}
          isSelected={selectedId === p.id}
          isHovered={hoveredId === p.id}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </>
  )
}

export { PROJECTS as PROJECT_UNIVERSE_DATA }

export default function ProjectUniverse({ hoveredId, selectedId, onHover, onSelect }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Scene hoveredId={hoveredId} selectedId={selectedId} onHover={onHover} onSelect={onSelect} />
    </Canvas>
  )
}
