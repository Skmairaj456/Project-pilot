import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* ─────────────────────────────────────────────
   Neural Network – layer-based node graph
   Layer 0 (input)  → Layer 1 (hidden) → Layer 2 (output)
   Signal particles travel along edges.
───────────────────────────────────────────── */

const LAYER_POSITIONS = [
  { x: -3.2, nodes: 5 },
  { x: -1.0, nodes: 6 },
  { x:  1.2, nodes: 5 },
  { x:  3.2, nodes: 4 },
]
const CHAMPAGNE = new THREE.Color('#d4c4a8')
const CHAMPAGNE_DIM = new THREE.Color('#8a7a68')

function buildNetwork() {
  const nodes = []
  LAYER_POSITIONS.forEach(({ x, nodes: n }, li) => {
    const spread = n * 0.55
    for (let i = 0; i < n; i++) {
      nodes.push({
        id: nodes.length,
        layer: li,
        pos: new THREE.Vector3(
          x + (Math.random() - 0.5) * 0.15,
          (i / (n - 1)) * spread * 2 - spread + (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.4,
        ),
        pulse: Math.random() * Math.PI * 2,
      })
    }
  })

  const edges = []
  const layers = LAYER_POSITIONS.map((_, li) => nodes.filter((n) => n.layer === li))
  for (let li = 0; li < layers.length - 1; li++) {
    const a = layers[li]
    const b = layers[li + 1]
    a.forEach((na) => {
      b.forEach((nb) => {
        if (Math.random() > 0.35) {
          edges.push({ from: na, to: nb, speed: 0.35 + Math.random() * 0.45 })
        }
      })
    })
  }
  return { nodes, edges }
}

function Nodes({ nodes, time }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const positions = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.06, 8, 8)
    const mat = new THREE.MeshStandardMaterial({ color: CHAMPAGNE, emissive: CHAMPAGNE_DIM, emissiveIntensity: 0.4, metalness: 0.6, roughness: 0.4 })
    return { geo, mat }
  }, [])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.elapsedTime
    nodes.forEach((n, i) => {
      const pulse = 0.85 + Math.sin(t * 1.8 + n.pulse) * 0.15
      dummy.position.copy(n.pos)
      dummy.scale.setScalar(pulse)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[positions.geo, positions.mat, nodes.length]}>
      <sphereGeometry args={[0.06, 8, 8]} />
      <meshStandardMaterial color={CHAMPAGNE} emissive={CHAMPAGNE_DIM} emissiveIntensity={0.4} metalness={0.6} roughness={0.4} />
    </instancedMesh>
  )
}

function Edges({ edges }) {
  const points = useMemo(() => {
    const pts = []
    edges.forEach(({ from, to }) => {
      pts.push(from.pos.x, from.pos.y, from.pos.z)
      pts.push(to.pos.x, to.pos.y, to.pos.z)
    })
    return new Float32Array(pts)
  }, [edges])

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={edges.length * 2} array={points} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#c9b896" transparent opacity={0.12} />
    </lineSegments>
  )
}

function SignalParticles({ edges }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const COUNT = Math.min(edges.length * 2, 60)

  const particles = useMemo(() => {
    return Array.from({ length: COUNT }, (_, i) => ({
      edge: edges[i % edges.length],
      t: Math.random(),
      speed: 0.25 + Math.random() * 0.3,
    }))
  }, [edges, COUNT])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    particles.forEach((p, i) => {
      p.t += p.speed * 0.008
      if (p.t > 1) { p.t = 0; p.edge = edges[Math.floor(Math.random() * edges.length)] }
      const pos = new THREE.Vector3().lerpVectors(p.edge.from.pos, p.edge.to.pos, p.t)
      dummy.position.copy(pos)
      dummy.scale.setScalar(0.7 + Math.sin(p.t * Math.PI) * 0.5)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, COUNT]}>
      <sphereGeometry args={[0.03, 6, 6]} />
      <meshBasicMaterial color="#faf9f6" transparent opacity={0.8} />
    </instancedMesh>
  )
}

function ParticleField() {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(600 * 3)
    for (let i = 0; i < 600; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 3
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.008
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={600} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#c9b896" transparent opacity={0.3} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function CameraRig({ mouse }) {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3(0, 0, 7))

  useFrame(() => {
    target.current.x += (mouse.x * 0.6 - target.current.x) * 0.04
    target.current.y += (mouse.y * 0.3 - target.current.y) * 0.04
    camera.position.x += (target.current.x - camera.position.x) * 0.06
    camera.position.y += (target.current.y - camera.position.y) * 0.06
    camera.lookAt(0, 0, 0)
  })
  return null
}

function Scene({ mouse }) {
  const { nodes, edges } = useMemo(() => buildNetwork(), [])

  return (
    <>
      <ambientLight intensity={0.08} />
      <pointLight position={[0, 4, 3]} intensity={0.6} color="#d4c4a8" />
      <pointLight position={[-4, -2, 2]} intensity={0.3} color="#8a7a68" />
      <CameraRig mouse={mouse} />
      <ParticleField />
      <Edges edges={edges} />
      <Nodes nodes={nodes} />
      <SignalParticles edges={edges} />
    </>
  )
}

export default function HeroScene({ reduced }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  if (reduced) return null

  return (
    <div
      className="absolute inset-0 w-full h-full"
      onMouseMove={(e) => {
        setMouse({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: -(e.clientY / window.innerHeight - 0.5) * 2,
        })
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 52 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Scene mouse={mouse} />
      </Canvas>
    </div>
  )
}
