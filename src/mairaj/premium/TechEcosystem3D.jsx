/**
 * TechEcosystem3D — self-contained R3F technology node graph.
 * Nodes represent real technologies. Connections show integrations.
 * Hover highlights a node and its edges.
 * Mouse rotates the group subtly.
 */

import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NODES = [
  { id:'react',   label:'React',       x:-1.0, y: 1.4, z:0,   color:'#61dafb', cat:'frontend' },
  { id:'nextjs',  label:'Next.js',     x: 0.6, y: 1.4, z:0,   color:'#e2e8f0', cat:'frontend' },
  { id:'ts',      label:'TypeScript',  x: 2.0, y: 0.6, z:0,   color:'#3178c6', cat:'frontend' },
  { id:'python',  label:'Python',      x:-2.8, y: 0.4, z:0,   color:'#3776ab', cat:'ai' },
  { id:'fastapi', label:'FastAPI',     x:-2.8, y:-0.9, z:0,   color:'#009688', cat:'backend' },
  { id:'pg',      label:'PostgreSQL',  x:-1.8, y:-2.0, z:0,   color:'#336791', cat:'data' },
  { id:'docker',  label:'Docker',      x: 0.6, y:-1.8, z:0,   color:'#2496ed', cat:'infra' },
  { id:'aws',     label:'AWS',         x: 2.2, y:-1.2, z:0,   color:'#ff9900', cat:'infra' },
  { id:'azure',   label:'Azure',       x: 2.2, y: 0.0, z:0,   color:'#0078d4', cat:'infra' },
  { id:'tf',      label:'TensorFlow',  x:-1.6, y: 0.6, z:0.4, color:'#ff6f00', cat:'ai' },
]

const EDGES = [
  ['react','nextjs'],['nextjs','ts'],['python','fastapi'],['fastapi','pg'],
  ['fastapi','react'],['docker','aws'],['docker','azure'],['docker','pg'],
  ['python','tf'],['nextjs','fastapi'],['tf','react'],['aws','nextjs'],
]

const _d = new THREE.Object3D()

function buildEdgePositions(nodes, edges) {
  const pairs = edges.map(([a,b]) => [nodes.find(n=>n.id===a), nodes.find(n=>n.id===b)]).filter(([a,b])=>a&&b)
  const arr = new Float32Array(pairs.length * 6)
  pairs.forEach(([na,nb],i) => { arr[i*6]=na.x;arr[i*6+1]=na.y;arr[i*6+2]=na.z;arr[i*6+3]=nb.x;arr[i*6+4]=nb.y;arr[i*6+5]=nb.z })
  return { arr, count: pairs.length, pairs }
}

const EDGE_DATA = buildEdgePositions(NODES, EDGES)

const SIGNALS = EDGES.slice(0, 8).map((e) => {
  const from = NODES.find(n=>n.id===e[0]); const to = NODES.find(n=>n.id===e[1])
  return from && to ? { from, to, t: Math.random(), speed: 0.3 + Math.random() * 0.35 } : null
}).filter(Boolean)

function Scene({ hoveredId, onHover, mouse }) {
  const groupRef    = useRef()
  const edgeRef     = useRef()
  const hlEdgeRef   = useRef()
  const sigRef      = useRef()

  const hlEdgePts = useMemo(() => {
    if (!hoveredId) return new Float32Array(0)
    const related = EDGE_DATA.pairs.filter(([a,b]) => a.id === hoveredId || b.id === hoveredId)
    const arr = new Float32Array(related.length * 6)
    related.forEach(([na,nb],i) => { arr[i*6]=na.x;arr[i*6+1]=na.y;arr[i*6+2]=na.z;arr[i*6+3]=nb.x;arr[i*6+4]=nb.y;arr[i*6+5]=nb.z })
    return arr
  }, [hoveredId])

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.1) * 0.2 + (mouse?.x ?? 0) * 0.12
      groupRef.current.rotation.x = (mouse?.y ?? 0) * 0.06
    }
    if (sigRef.current) {
      SIGNALS.forEach((s, i) => {
        s.t += s.speed * 0.007; if (s.t > 1) s.t = 0
        const pos = new THREE.Vector3(
          s.from.x + (s.to.x - s.from.x) * s.t,
          s.from.y + (s.to.y - s.from.y) * s.t,
          s.from.z + (s.to.z - s.from.z) * s.t,
        )
        _d.position.copy(pos); _d.scale.setScalar(0.4 + Math.sin(s.t * Math.PI) * 0.7); _d.updateMatrix()
        sigRef.current.setMatrixAt(i, _d.matrix)
      })
      sigRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.08} />
      <pointLight position={[3, 3, 4]} intensity={0.6} color="#d4c4a8" />
      <pointLight position={[-3, -2, 3]} intensity={0.35} color="#4F7CFF" />

      {/* Base edges */}
      <lineSegments ref={edgeRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={EDGE_DATA.count * 2} array={EDGE_DATA.arr} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#d4c4a8" transparent opacity={0.14} />
      </lineSegments>

      {/* Highlighted edges */}
      {hoveredId && hlEdgePts.length > 0 && (
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={hlEdgePts.length / 3} array={hlEdgePts} itemSize={3} />
          </bufferGeometry>
          <lineBasicMaterial color="#4F7CFF" transparent opacity={0.7} />
        </lineSegments>
      )}

      {/* Technology nodes */}
      {NODES.map((n) => {
        const isHov = hoveredId === n.id
        const col   = new THREE.Color(n.color)
        return (
          <group key={n.id} position={[n.x, n.y, n.z]}
            onPointerOver={(e) => { e.stopPropagation(); onHover(n.id); document.body.style.cursor = 'pointer' }}
            onPointerOut={() => { onHover(null); document.body.style.cursor = 'auto' }}>
            <mesh>
              <sphereGeometry args={[isHov ? 0.18 : 0.13, 16, 16]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={isHov ? 0.8 : 0.3} metalness={0.75} roughness={0.22} />
            </mesh>
            {isHov && (
              <mesh scale={2.6}>
                <sphereGeometry args={[0.13, 8, 8]} />
                <meshBasicMaterial color={col} transparent opacity={0.1} depthWrite={false} side={THREE.BackSide} />
              </mesh>
            )}
          </group>
        )
      })}

      {/* Signal particles */}
      <instancedMesh ref={sigRef} args={[null, null, SIGNALS.length]}>
        <sphereGeometry args={[0.035, 6, 6]} />
        <meshBasicMaterial color="#faf9f6" transparent opacity={0.88} />
      </instancedMesh>
    </group>
  )
}

export { NODES as TECH_NODES }

export default function TechEcosystem3D({ hoveredId, onHover, mouse }) {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 52 }} dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}>
      <Scene hoveredId={hoveredId} onHover={onHover} mouse={mouse} />
    </Canvas>
  )
}
