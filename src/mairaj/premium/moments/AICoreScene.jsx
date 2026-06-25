/**
 * AICoreScene — Moment 1: The AI Core Hero
 *
 * Visual language:
 *   Central neural core (layered glowing spheres = AI "brain")
 *   16 neural pathways extending outward (data connections)
 *   3 orbital particle rings (data streams flowing around the core)
 *   Signal particles travelling along pathways
 *
 * Every element represents actual AI system architecture:
 *   Core     = inference engine
 *   Pathways = data pipelines / API connections
 *   Rings    = continuous data streams
 *   Signals  = live data packets
 */

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const _dummy = new THREE.Object3D()

/* ── Glowing core (inference engine) ──────────────── */
function NeuralCore() {
  const innerRef = useRef()
  const glassRef = useRef()
  const outerRef = useRef()
  const groupRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (innerRef.current) {
      const s = 1 + Math.sin(t * 2.4) * 0.1
      innerRef.current.scale.setScalar(s)
      innerRef.current.material.emissiveIntensity = 0.9 + Math.sin(t * 1.8) * 0.4
    }
    if (glassRef.current) glassRef.current.rotation.y = t * 0.08
    if (glassRef.current) glassRef.current.rotation.x = Math.sin(t * 0.12) * 0.15
    if (outerRef.current) outerRef.current.rotation.y = -t * 0.05
    if (outerRef.current) outerRef.current.rotation.z = Math.sin(t * 0.09) * 0.1
    if (groupRef.current) groupRef.current.rotation.y = t * 0.03
  })

  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.72, 2)), [])
  const outerEdge = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.15, 3)), [])

  return (
    <group ref={groupRef}>
      {/* Innermost bright core */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.28, 20, 20]} />
        <meshStandardMaterial color="#7c3aed" emissive="#6d28d9" emissiveIntensity={1.0} metalness={0.5} roughness={0.1} />
      </mesh>
      {/* Mid glass shell */}
      <group ref={glassRef}>
        <mesh>
          <icosahedronGeometry args={[0.72, 2]} />
          <meshStandardMaterial color="#0d0520" emissive="#4c1d95" emissiveIntensity={0.18} metalness={0.92} roughness={0.04} transparent opacity={0.45} />
        </mesh>
        <lineSegments geometry={edgeGeo}>
          <lineBasicMaterial color="#7c3aed" transparent opacity={0.45} />
        </lineSegments>
      </group>
      {/* Outer rotating lattice */}
      <group ref={outerRef}>
        <mesh>
          <icosahedronGeometry args={[1.15, 3]} />
          <meshStandardMaterial color="#0a0318" emissive="#3b1f7c" emissiveIntensity={0.06} metalness={0.95} roughness={0.02} transparent opacity={0.22} />
        </mesh>
        <lineSegments geometry={outerEdge}>
          <lineBasicMaterial color="#8b5cf6" transparent opacity={0.18} />
        </lineSegments>
      </group>
      {/* Glow halos — additive blending */}
      {[1.5, 2.0, 2.8].map((r, i) => (
        <mesh key={r}>
          <sphereGeometry args={[r, 12, 12]} />
          <meshBasicMaterial
            color="#6d28d9"
            transparent
            opacity={0.07 - i * 0.018}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>
      ))}
      <pointLight position={[0, 0, 0]} intensity={1.2} color="#7c3aed" distance={8} />
    </group>
  )
}

/* ── Neural pathways (data connections radiating out) ── */
const PATHWAY_COUNT = 16
const pathwayData = (() => {
  const dirs = []
  for (let i = 0; i < PATHWAY_COUNT; i++) {
    const phi   = Math.acos(-1 + (2 * i) / PATHWAY_COUNT)
    const theta = Math.sqrt(PATHWAY_COUNT * Math.PI) * phi
    const len   = 3.5 + Math.random() * 3.5
    dirs.push({
      dir: new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi),
      ).normalize(),
      len,
      phase: Math.random() * Math.PI * 2,
    })
  }
  return dirs
})()

const PATHWAY_POS = (() => {
  const arr = new Float32Array(PATHWAY_COUNT * 6)
  pathwayData.forEach(({ dir, len }, i) => {
    const start = dir.clone().multiplyScalar(1.2)
    const end   = dir.clone().multiplyScalar(1.2 + len)
    arr[i*6]=start.x; arr[i*6+1]=start.y; arr[i*6+2]=start.z
    arr[i*6+3]=end.x;   arr[i*6+4]=end.y;   arr[i*6+5]=end.z
  })
  return arr
})()

const SIGNALS_PER_PATH = 2
const SIGNAL_COUNT     = PATHWAY_COUNT * SIGNALS_PER_PATH
const signalState = Array.from({ length: SIGNAL_COUNT }, (_, i) => ({
  pathIdx: Math.floor(i / SIGNALS_PER_PATH),
  t:       (i / SIGNALS_PER_PATH % 1) * 0.5 + Math.random() * 0.5,
  speed:   0.22 + Math.random() * 0.25,
}))

function NeuralPathways() {
  const sigRef = useRef()

  useFrame(() => {
    if (!sigRef.current) return
    signalState.forEach((s, i) => {
      s.t += s.speed * 0.007
      if (s.t > 1) s.t = 0
      const p    = pathwayData[s.pathIdx]
      const dist = 1.2 + p.len * s.t
      const pos  = p.dir.clone().multiplyScalar(dist)
      _dummy.position.copy(pos)
      _dummy.scale.setScalar(0.4 + Math.sin(s.t * Math.PI) * 0.65)
      _dummy.updateMatrix()
      sigRef.current.setMatrixAt(i, _dummy.matrix)
    })
    sigRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={PATHWAY_COUNT * 2} array={PATHWAY_POS} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#d4c4a8" transparent opacity={0.12} />
      </lineSegments>
      <instancedMesh ref={sigRef} args={[null, null, SIGNAL_COUNT]}>
        <sphereGeometry args={[0.026, 6, 6]} />
        <meshBasicMaterial color="#faf9f6" transparent opacity={0.9} />
      </instancedMesh>
    </>
  )
}

/* ── Orbital particle rings (continuous data streams) ── */
function buildRing(count, radius, inclination) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const a   = (i / count) * Math.PI * 2
    const x   = Math.cos(a) * radius
    const y   = Math.sin(a) * radius * 0.3
    const z   = Math.sin(a) * radius
    const rot = new THREE.Euler(inclination, 0, 0)
    const v   = new THREE.Vector3(x, y, z).applyEuler(rot)
    arr[i*3]=v.x; arr[i*3+1]=v.y; arr[i*3+2]=v.z
  }
  return arr
}

const RINGS = [
  { pts: buildRing(80, 2.8, 0.0),  color:'#d4c4a8', size:0.024, opacity:0.55, speed: 0.18 },
  { pts: buildRing(60, 3.4, 1.05), color:'#7c3aed', size:0.018, opacity:0.45, speed:-0.13 },
  { pts: buildRing(50, 2.2, 1.75), color:'#38bdf8', size:0.015, opacity:0.35, speed: 0.22 },
]

function OrbitalRings() {
  const refs = useRef([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    RINGS.forEach((ring, i) => {
      if (refs.current[i]) refs.current[i].rotation.y = t * ring.speed
    })
  })
  return (
    <>
      {RINGS.map((ring, i) => (
        <points key={i} ref={(el) => (refs.current[i] = el)}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={ring.pts.length / 3} array={ring.pts} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial size={ring.size} color={ring.color} transparent opacity={ring.opacity} sizeAttenuation depthWrite={false} />
        </points>
      ))}
    </>
  )
}

/* ── Background particles ──────────────────────────── */
const BG_PTS = (() => {
  const arr = new Float32Array(600 * 3)
  for (let i = 0; i < 600; i++) {
    arr[i*3]=(Math.random()-0.5)*22; arr[i*3+1]=(Math.random()-0.5)*16; arr[i*3+2]=(Math.random()-0.5)*10-3
  }
  return arr
})()

/* ── Camera parallax ───────────────────────────────── */
function CameraRig({ mouseRef }) {
  const { camera } = useThree()
  useFrame(() => {
    const mx = mouseRef.current?.x ?? 0
    const my = mouseRef.current?.y ?? 0
    camera.position.x += (2.2 + mx * 0.4 - camera.position.x) * 0.04
    camera.position.y += (my * 0.3 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

/* ── World ─────────────────────────────────────────── */
function World({ mouseRef }) {
  return (
    <>
      <ambientLight intensity={0.04} />
      <pointLight position={[4, 4, 5]}   intensity={0.5} color="#d4c4a8" />
      <pointLight position={[-4, -2, 3]} intensity={0.35} color="#3b82f6" />
      <fog attach="fog" color="#050816" near={14} far={28} />
      <CameraRig mouseRef={mouseRef} />
      <NeuralCore />
      <NeuralPathways />
      <OrbitalRings />
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={600} array={BG_PTS} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.01} color="#4a4a5a" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
      </points>
      <EffectComposer>
        <Bloom luminanceThreshold={0.35} luminanceSmoothing={0.85} intensity={0.55} />
      </EffectComposer>
    </>
  )
}

export default function AICoreScene({ mouseRef }) {
  return (
    <Canvas camera={{ position: [2.2, 0, 8.5], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} style={{ background: 'transparent' }}>
      <World mouseRef={mouseRef} />
    </Canvas>
  )
}
