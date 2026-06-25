/**
 * CommandCenterScene — Moment 4: Founder Command Center
 *
 * A digital command center with 4 floating glass panels at different depths.
 * Camera responds to mouse movement, creating real parallax depth.
 * Panels represent the founder's active focus areas.
 *
 * No random shapes. Everything represents a monitoring panel in a software command center.
 * Inspired by real engineering dashboards and Minority Report-style interfaces.
 */

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const PANELS = [
  { pos: [ 0.0,  0.2, 0.0], size:[3.8, 2.2], ry: 0,     color:'#d4c4a8', depth: 1.0 },
  { pos: [-3.0,  0.8,-1.2], size:[1.6, 1.0], ry: 0.22,  color:'#8b5cf6', depth: 0.7 },
  { pos: [ 3.2,  0.5,-1.5], size:[1.5, 0.9], ry:-0.25,  color:'#38bdf8', depth: 0.65 },
  { pos: [-1.2, -1.5,-0.8], size:[2.0, 0.7], ry: 0.1,   color:'#4ade80', depth: 0.8 },
]

/* scan-line pattern for glass panels */
function buildScanLines(w, h, count) {
  const pts = []
  for (let i = 0; i < count; i++) {
    const y = -h / 2 + (i / count) * h
    pts.push(-w/2, y, 0.01, w/2, y, 0.01)
  }
  const arr = new Float32Array(pts)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3))
  return geo
}

function FloatingPanel({ panel }) {
  const groupRef = useRef()
  const scanRef  = useRef()
  const edgeRef  = useRef()
  const col      = useMemo(() => new THREE.Color(panel.color), [panel.color])
  const [w, h]   = panel.size
  const edgeGeo  = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h)), [w, h])
  const scanGeo  = useMemo(() => buildScanLines(w, h, 12), [w, h])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.position.y = panel.pos[1] + Math.sin(t * 0.4 + panel.pos[0]) * 0.08
    }
    if (scanRef.current) {
      scanRef.current.material.opacity = 0.05 + Math.sin(t * 0.7 + panel.pos[2]) * 0.02
    }
    if (edgeRef.current) {
      edgeRef.current.material.opacity = 0.4 + Math.sin(t * 1.1 + panel.pos[0]) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={panel.pos} rotation={[0, panel.ry, 0]}>
      {/* Glass panel body */}
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          color="#020510"
          emissive={col}
          emissiveIntensity={0.04}
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Edge glow */}
      <lineSegments ref={edgeRef} geometry={edgeGeo}>
        <lineBasicMaterial color={panel.color} transparent opacity={0.4} />
      </lineSegments>
      {/* Scan lines */}
      <lineSegments ref={scanRef} geometry={scanGeo}>
        <lineBasicMaterial color={panel.color} transparent opacity={0.05} />
      </lineSegments>
      {/* Top accent bar */}
      <mesh position={[0, h/2 - 0.04, 0.005]}>
        <planeGeometry args={[w, 0.04]} />
        <meshBasicMaterial color={panel.color} transparent opacity={0.7} />
      </mesh>
      {/* Corner indicator dots */}
      {[[-w/2+0.1, h/2-0.1], [w/2-0.1, h/2-0.1]].map(([cx, cy], i) => (
        <mesh key={i} position={[cx, cy, 0.01]}>
          <circleGeometry args={[0.04, 8]} />
          <meshBasicMaterial color={panel.color} transparent opacity={0.8} />
        </mesh>
      ))}
      {/* Subtle panel glow */}
      <mesh scale={[1.04, 1.08, 1]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial color={col} transparent opacity={0.025} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

/* Ambient particle field */
const AMBIENT_PTS = (() => {
  const arr = new Float32Array(400 * 3)
  for (let i = 0; i < 400; i++) {
    arr[i*3]=(Math.random()-0.5)*18; arr[i*3+1]=(Math.random()-0.5)*12; arr[i*3+2]=(Math.random()-0.5)*10-3
  }
  return arr
})()

/* Camera parallax — depth-based movement */
function CameraRig({ mouseRef }) {
  const { camera } = useThree()
  useFrame(() => {
    const mx = mouseRef.current?.x ?? 0
    const my = mouseRef.current?.y ?? 0
    camera.position.x += (mx * 0.55 - camera.position.x) * 0.035
    camera.position.y += (my * 0.3 - camera.position.y) * 0.035
    camera.position.z += (8 - camera.position.z) * 0.02
    camera.lookAt(0, 0, 0)
  })
  return null
}

function World({ mouseRef }) {
  return (
    <>
      <ambientLight intensity={0.05} />
      <pointLight position={[0, 3, 5]}   intensity={0.5} color="#d4c4a8" />
      <pointLight position={[-4, -2, 4]} intensity={0.3} color="#3b82f6" />
      <pointLight position={[ 4, -1, 3]} intensity={0.25} color="#8b5cf6" />
      <fog attach="fog" color="#050816" near={10} far={20} />
      <CameraRig mouseRef={mouseRef} />
      {PANELS.map((panel, i) => <FloatingPanel key={i} panel={panel} />)}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={400} array={AMBIENT_PTS} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.01} color="#4a4a6a" transparent opacity={0.4} sizeAttenuation depthWrite={false} />
      </points>
      <EffectComposer>
        <Bloom luminanceThreshold={0.3} luminanceSmoothing={0.9} intensity={0.4} />
      </EffectComposer>
    </>
  )
}

export default function CommandCenterScene({ mouseRef }) {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} style={{ background: 'transparent' }}>
      <World mouseRef={mouseRef} />
    </Canvas>
  )
}
