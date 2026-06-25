/**
 * SystemsSphereScene — Moment 2: The Systems Sphere
 *
 * A large rotating sphere with system-category nodes on its surface.
 * The sphere represents the full landscape of systems I build.
 * Each node is a system type — positioned using Fibonacci sphere distribution.
 * Hover a node → connections illuminate, details passed to parent.
 */

import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const _dummy = new THREE.Object3D()

const CATEGORIES = [
  { id:'ai',         label:'AI Systems',           color:'#8b5cf6', desc:'ML pipelines, inference APIs and intelligent automation.' },
  { id:'erp',        label:'ERP Platforms',         color:'#38bdf8', desc:'Unified manufacturing and operations management.' },
  { id:'automation', label:'Automation',            color:'#4ade80', desc:'Workflow engines and AI agent orchestration.' },
  { id:'enterprise', label:'Enterprise Software',   color:'#d4c4a8', desc:'Multi-tenant SaaS with RBAC at scale.' },
  { id:'ecommerce',  label:'E-Commerce',            color:'#fb923c', desc:'Headless commerce with intelligent search.' },
  { id:'cloud',      label:'Cloud Infrastructure',  color:'#f87171', desc:'Containerised auto-scaling deployments.' },
  { id:'saas',       label:'SaaS Products',         color:'#34d399', desc:'Cloud-native B2B products designed to scale.' },
  { id:'business',   label:'Business Platforms',    color:'#fbbf24', desc:'Dashboards and operational tools.' },
]

/* Fibonacci sphere distribution for even node placement */
function fibonacciSphere(count, radius) {
  const pts = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y     = 1 - (i / (count - 1)) * 2
    const r     = Math.sqrt(1 - y * y)
    const theta = golden * i
    pts.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius))
  }
  return pts
}

const NODE_POSITIONS = fibonacciSphere(8, 2.5)

/* Sphere wireframe grid (lat/lon lines) */
function SphereGrid() {
  const lineGeo = useMemo(() => {
    const pts = []
    const R = 2.5
    // Latitude rings
    for (let lat = -75; lat <= 75; lat += 30) {
      const y = Math.sin(lat * Math.PI / 180) * R
      const r = Math.cos(lat * Math.PI / 180) * R
      for (let i = 0; i < 64; i++) {
        const a1 = (i / 64) * Math.PI * 2
        const a2 = ((i + 1) / 64) * Math.PI * 2
        pts.push(Math.cos(a1)*r, y, Math.sin(a1)*r, Math.cos(a2)*r, y, Math.sin(a2)*r)
      }
    }
    // Longitude lines
    for (let lon = 0; lon < 360; lon += 45) {
      for (let i = 0; i < 64; i++) {
        const lat1 = (-90 + (i / 64) * 180) * Math.PI / 180
        const lat2 = (-90 + ((i + 1) / 64) * 180) * Math.PI / 180
        const angle = lon * Math.PI / 180
        pts.push(Math.cos(lat1)*Math.cos(angle)*R, Math.sin(lat1)*R, Math.cos(lat1)*Math.sin(angle)*R)
        pts.push(Math.cos(lat2)*Math.cos(angle)*R, Math.sin(lat2)*R, Math.cos(lat2)*Math.sin(angle)*R)
      }
    }
    const arr = new Float32Array(pts)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    return geo
  }, [])

  return (
    <lineSegments geometry={lineGeo}>
      <lineBasicMaterial color="#d4c4a8" transparent opacity={0.06} />
    </lineSegments>
  )
}

/* Individual system node */
function SystemNode({ position, category, isHovered, isActive, onHover }) {
  const meshRef  = useRef()
  const glowRef  = useRef()
  const ringRef  = useRef()
  const col      = useMemo(() => new THREE.Color(category.color), [category.color])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (!meshRef.current) return
    const targetS = isHovered ? 1.5 : isActive ? 1.25 : 1
    meshRef.current.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.12)
    const ei = isHovered ? 0.9 : isActive ? 0.55 : 0.3 + Math.sin(t * 1.2 + position.x) * 0.1
    if (meshRef.current.material) meshRef.current.material.emissiveIntensity = ei
    if (glowRef.current) glowRef.current.material.opacity = isHovered ? 0.18 : isActive ? 0.1 : 0.04
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.8
      ringRef.current.material.opacity = isHovered ? 0.55 : 0
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); onHover(category.id); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { onHover(null); document.body.style.cursor = 'auto' }}
      >
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.35} metalness={0.85} roughness={0.1} />
      </mesh>
      <mesh ref={glowRef} scale={2.8}>
        <sphereGeometry args={[0.16, 10, 10]} />
        <meshBasicMaterial color={col} transparent opacity={0.04} depthWrite={false} side={THREE.BackSide} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.012, 8, 32]} />
        <meshBasicMaterial color={col} transparent opacity={0} />
      </mesh>
    </group>
  )
}

/* Connection lines between related nodes */
const CONNECTIONS = [
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 0], [2, 3], [4, 5],
]

function ConnectionLines({ activeId, hoveredId }) {
  const refs = useRef([])

  useFrame(() => {
    CONNECTIONS.forEach(([a, b], i) => {
      const line = refs.current[i]
      if (!line) return
      const catA = CATEGORIES[a].id
      const catB = CATEGORIES[b].id
      const active = catA === hoveredId || catB === hoveredId || catA === activeId || catB === activeId
      const targetOp = active ? 0.55 : 0.06
      line.material.opacity += (targetOp - line.material.opacity) * 0.1
      const col = active ? new THREE.Color(CATEGORIES[a].color) : new THREE.Color('#d4c4a8')
      line.material.color.lerp(col, 0.1)
    })
  })

  return (
    <>
      {CONNECTIONS.map(([a, b], i) => {
        const pts = new Float32Array([
          ...NODE_POSITIONS[a].toArray(),
          ...NODE_POSITIONS[b].toArray(),
        ])
        return (
          <lineSegments key={i} ref={(el) => (refs.current[i] = el)}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" count={2} array={pts} itemSize={3} />
            </bufferGeometry>
            <lineBasicMaterial color="#d4c4a8" transparent opacity={0.06} />
          </lineSegments>
        )
      })}
    </>
  )
}

/* Main rotating group */
function SphereSystem({ onHover, hoveredId }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = clock.elapsedTime * 0.1
  })

  return (
    <group ref={groupRef}>
      <SphereGrid />
      <ConnectionLines hoveredId={hoveredId} activeId={null} />
      {CATEGORIES.map((cat, i) => (
        <SystemNode
          key={cat.id}
          position={NODE_POSITIONS[i]}
          category={cat}
          isHovered={hoveredId === cat.id}
          isActive={false}
          onHover={onHover}
        />
      ))}
    </group>
  )
}

function World({ onHover, hoveredId }) {
  return (
    <>
      <ambientLight intensity={0.06} />
      <pointLight position={[4, 4, 6]}   intensity={0.6} color="#d4c4a8" />
      <pointLight position={[-4, -2, 4]} intensity={0.35} color="#3b82f6" />
      <fog attach="fog" color="#050816" near={10} far={22} />
      <SphereSystem onHover={onHover} hoveredId={hoveredId} />
      <EffectComposer>
        <Bloom luminanceThreshold={0.3} luminanceSmoothing={0.9} intensity={0.45} />
      </EffectComposer>
    </>
  )
}

export { CATEGORIES }

export default function SystemsSphereScene({ onHover, hoveredId }) {
  return (
    <Canvas camera={{ position: [0, 0, 7.5], fov: 52 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} style={{ background: 'transparent' }}>
      <World onHover={onHover} hoveredId={hoveredId} />
    </Canvas>
  )
}
