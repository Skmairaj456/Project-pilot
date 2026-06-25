import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NODES = [
  { id: 'python',     label: 'Python',     x: -2.8, y:  1.2, z: 0,   color: '#3776ab', group: 'ai' },
  { id: 'fastapi',    label: 'FastAPI',    x: -2.8, y: -0.2, z: 0,   color: '#009688', group: 'backend' },
  { id: 'postgres',   label: 'PostgreSQL', x: -2.8, y: -1.6, z: 0,   color: '#336791', group: 'data' },
  { id: 'react',      label: 'React',      x:  0,   y:  1.2, z: 0,   color: '#61dafb', group: 'frontend' },
  { id: 'nextjs',     label: 'Next.js',    x:  0,   y: -0.2, z: 0,   color: '#e2e8f0', group: 'frontend' },
  { id: 'typescript', label: 'TypeScript', x:  0,   y: -1.6, z: 0,   color: '#3178c6', group: 'frontend' },
  { id: 'docker',     label: 'Docker',     x:  2.8, y:  1.0, z: 0,   color: '#2496ed', group: 'infra' },
  { id: 'aws',        label: 'AWS',        x:  2.8, y: -0.2, z: 0,   color: '#ff9900', group: 'infra' },
  { id: 'azure',      label: 'Azure',      x:  2.8, y: -1.4, z: 0,   color: '#0078d4', group: 'infra' },
  { id: 'tensorflow', label: 'TensorFlow', x: -1.4, y:  2.4, z: 0.3, color: '#ff6f00', group: 'ai' },
  { id: 'pytorch',    label: 'PyTorch',    x:  1.4, y:  2.4, z: 0.3, color: '#ee4c2c', group: 'ai' },
]

const EDGES = [
  ['python', 'fastapi'],
  ['fastapi', 'postgres'],
  ['react', 'nextjs'],
  ['nextjs', 'typescript'],
  ['fastapi', 'react'],
  ['docker', 'aws'],
  ['docker', 'azure'],
  ['python', 'tensorflow'],
  ['python', 'pytorch'],
  ['nextjs', 'fastapi'],
  ['docker', 'postgres'],
  ['tensorflow', 'react'],
]

function buildSignals(nodes, edges) {
  return edges.slice(0, 8).map((e, i) => ({
    from: nodes.find((n) => n.id === e[0]),
    to: nodes.find((n) => n.id === e[1]),
    t: Math.random(),
    speed: 0.3 + Math.random() * 0.35,
  })).filter((s) => s.from && s.to)
}

function TechEdges({ nodes, edges }) {
  const lines = useMemo(() => {
    const pairs = edges.map(([a, b]) => {
      const na = nodes.find((n) => n.id === a)
      const nb = nodes.find((n) => n.id === b)
      return na && nb ? [na, nb] : null
    }).filter(Boolean)
    const arr = new Float32Array(pairs.length * 6)
    pairs.forEach(([na, nb], i) => {
      arr[i * 6]     = na.x; arr[i * 6 + 1] = na.y; arr[i * 6 + 2] = na.z
      arr[i * 6 + 3] = nb.x; arr[i * 6 + 4] = nb.y; arr[i * 6 + 5] = nb.z
    })
    return { arr, count: pairs.length }
  }, [nodes, edges])

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={lines.count * 2} array={lines.arr} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#c9b896" transparent opacity={0.18} />
    </lineSegments>
  )
}

function TechNodes({ nodes, hovered, onHover }) {
  const dummy = useMemo(() => new THREE.Object3D(), [])

  return nodes.map((node) => {
    const isHov = hovered === node.id
    const col = new THREE.Color(node.color)
    return (
      <group
        key={node.id}
        position={[node.x, node.y, node.z]}
        onPointerOver={(e) => { e.stopPropagation(); onHover(node.id) }}
        onPointerOut={() => onHover(null)}
      >
        <mesh>
          <sphereGeometry args={[isHov ? 0.16 : 0.12, 16, 16]} />
          <meshStandardMaterial color={col} emissive={col} emissiveIntensity={isHov ? 0.8 : 0.3} metalness={0.7} roughness={0.3} />
        </mesh>
        {isHov && (
          <mesh scale={3}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshBasicMaterial color={col} transparent opacity={0.12} depthWrite={false} />
          </mesh>
        )}
      </group>
    )
  })
}

function DataSignals({ signals }) {
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const mesh = useRef()

  useFrame(() => {
    if (!mesh.current) return
    signals.forEach((s, i) => {
      s.t += s.speed * 0.007
      if (s.t > 1) s.t = 0
      const pos = new THREE.Vector3().lerpVectors(
        new THREE.Vector3(s.from.x, s.from.y, s.from.z),
        new THREE.Vector3(s.to.x, s.to.y, s.to.z),
        s.t,
      )
      dummy.position.copy(pos)
      dummy.scale.setScalar(0.5 + Math.sin(s.t * Math.PI) * 0.6)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, signals.length]}>
      <sphereGeometry args={[0.04, 6, 6]} />
      <meshBasicMaterial color="#faf9f6" transparent opacity={0.9} />
    </instancedMesh>
  )
}

function RotatingGroup({ children }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.15) * 0.18
    }
  })
  return <group ref={ref}>{children}</group>
}

function Scene({ hovered, onHover }) {
  const signals = useMemo(() => buildSignals(NODES, EDGES), [])

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 4, 3]} intensity={0.6} color="#d4c4a8" />
      <pointLight position={[-5, 0, 2]} intensity={0.4} color="#3776ab" />
      <pointLight position={[ 5, 0, 2]} intensity={0.4} color="#2496ed" />
      <RotatingGroup>
        <TechEdges nodes={NODES} edges={EDGES} />
        <TechNodes nodes={NODES} hovered={hovered} onHover={onHover} />
        <DataSignals signals={signals} />
      </RotatingGroup>
    </>
  )
}

export default function TechEcosystem({ onHover, hovered }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Scene hovered={hovered} onHover={onHover} />
    </Canvas>
  )
}

export { NODES as TECH_NODES }
