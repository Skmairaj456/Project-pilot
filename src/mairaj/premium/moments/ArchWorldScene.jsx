/**
 * ArchWorldScene — Moment 3: Architecture World
 *
 * A real software architecture diagram rendered in 3D.
 * Five glass-panel layers represent actual architectural tiers.
 * Data packets flow top → bottom simulating real request/response cycles.
 * Camera responds to mouse with subtle parallax.
 *
 * Every visual element is a real engineering concept:
 *   Layer panels = architectural tiers
 *   Connecting pipes = service-to-service calls
 *   Data packets = live requests / data flow
 */

import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const _dummy = new THREE.Object3D()

const LAYERS = [
  { label:'Frontend',       color:'#61dafb', y: 2.8,  accent:'#61dafb' },
  { label:'API Layer',      color:'#d4c4a8', y: 1.25, accent:'#d4c4a8' },
  { label:'Services',       color:'#8b5cf6', y:-0.3,  accent:'#8b5cf6' },
  { label:'Database',       color:'#336791', y:-1.85, accent:'#4a90d9' },
  { label:'Cloud Infra',    color:'#ff9900', y:-3.4,  accent:'#ff9900' },
]

const PACKETS = Array.from({ length: 18 }, (_, i) => ({
  progress: i / 18,
  lane:     (Math.random() - 0.5) * 2.6,
  depth:    (Math.random() - 0.5) * 0.8,
  speed:    0.28 + Math.random() * 0.28,
  color:    ['#faf9f6','#d4c4a8','#8b5cf6','#38bdf8'][Math.floor(Math.random()*4)],
}))

const TOP_Y    = LAYERS[0].y
const BOTTOM_Y = LAYERS[4].y

function ArchLayer({ layer, index }) {
  const mainRef = useRef()
  const glowRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (mainRef.current) {
      mainRef.current.material.emissiveIntensity = 0.14 + Math.sin(t * 0.65 + index) * 0.06
    }
  })

  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(4.2, 0.55, 0.09)), [])
  const col = new THREE.Color(layer.color)

  return (
    <group position={[0, layer.y, 0]}>
      {/* Glass panel body */}
      <mesh ref={mainRef}>
        <boxGeometry args={[4.2, 0.55, 0.09]} />
        <meshStandardMaterial
          color={col}
          emissive={col}
          emissiveIntensity={0.14}
          metalness={0.65}
          roughness={0.2}
          transparent
          opacity={0.22}
        />
      </mesh>
      {/* Bright edge outline */}
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial color={layer.color} transparent opacity={0.65} />
      </lineSegments>
      {/* Inner highlight bar (top of panel) */}
      <mesh position={[0, 0.245, 0]}>
        <boxGeometry args={[4.2, 0.012, 0.1]} />
        <meshBasicMaterial color={layer.color} transparent opacity={0.5} />
      </mesh>
      {/* Glow aura */}
      <mesh scale={[1.05, 2.5, 0.05]}>
        <boxGeometry args={[4.2, 0.55, 0.09]} />
        <meshBasicMaterial color={col} transparent opacity={0.05} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  )
}

/* Connector pipes between layers */
function ConnectorPipes() {
  const pipePts = useMemo(() => {
    const arr = new Float32Array((LAYERS.length - 1) * 12)
    LAYERS.slice(0, -1).forEach(({ y }, i) => {
      // left pipe
      arr[i*12]   = -1.4; arr[i*12+1]  = y - 0.28; arr[i*12+2]  = 0
      arr[i*12+3] = -1.4; arr[i*12+4]  = LAYERS[i+1].y + 0.28; arr[i*12+5]  = 0
      // right pipe
      arr[i*12+6] =  1.4; arr[i*12+7]  = y - 0.28; arr[i*12+8]  = 0
      arr[i*12+9] =  1.4; arr[i*12+10] = LAYERS[i+1].y + 0.28; arr[i*12+11] = 0
    })
    return arr
  }, [])

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={(LAYERS.length - 1) * 4} array={pipePts} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#d4c4a8" transparent opacity={0.2} />
    </lineSegments>
  )
}

/* Data packets flowing through the architecture */
function DataPackets() {
  const refs = useRef(PACKETS.map(() => useRef(null)))

  // One shared instanced mesh per packet would be complex, use individual meshes
  // But for performance, use a single instanced mesh with index-based color via vertex colors
  const meshRef = useRef()

  useFrame(() => {
    if (!meshRef.current) return
    PACKETS.forEach((p, i) => {
      p.progress += p.speed * 0.004
      if (p.progress > 1) {
        p.progress = 0
        p.lane  = (Math.random() - 0.5) * 2.6
        p.depth = (Math.random() - 0.5) * 0.8
      }
      const y = TOP_Y + (BOTTOM_Y - TOP_Y) * p.progress
      _dummy.position.set(p.lane, y, p.depth)
      const s = 0.35 + Math.sin(p.progress * Math.PI) * 0.8
      _dummy.scale.setScalar(s)
      _dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, _dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, PACKETS.length]}>
      <sphereGeometry args={[0.038, 8, 8]} />
      <meshBasicMaterial color="#faf9f6" transparent opacity={0.9} />
    </instancedMesh>
  )
}

/* Camera parallax */
function CameraRig({ mouseRef }) {
  const { camera } = useThree()
  useFrame(() => {
    const mx = mouseRef.current?.x ?? 0
    const my = mouseRef.current?.y ?? 0
    camera.position.x += (mx * 0.35 - camera.position.x) * 0.04
    camera.position.y += (my * 0.2 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

function World({ mouseRef }) {
  return (
    <>
      <ambientLight intensity={0.06} />
      <pointLight position={[3, 4, 5]}   intensity={0.6} color="#d4c4a8" />
      <pointLight position={[-3, -3, 4]} intensity={0.4} color="#3b82f6" />
      <pointLight position={[0, 0, 3]}   intensity={0.2} color="#8b5cf6" />
      <fog attach="fog" color="#050816" near={12} far={22} />
      <CameraRig mouseRef={mouseRef} />
      {LAYERS.map((layer, i) => <ArchLayer key={layer.label} layer={layer} index={i} />)}
      <ConnectorPipes />
      <DataPackets />
      <EffectComposer>
        <Bloom luminanceThreshold={0.28} luminanceSmoothing={0.85} intensity={0.5} />
      </EffectComposer>
    </>
  )
}

export default function ArchWorldScene({ mouseRef }) {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 48 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} style={{ background: 'transparent' }}>
      <World mouseRef={mouseRef} />
    </Canvas>
  )
}
