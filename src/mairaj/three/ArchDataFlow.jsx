import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const LAYERS = [
  { label: 'Frontend',          color: '#61dafb', y:  2.4 },
  { label: 'API Layer',         color: '#d4c4a8', y:  1.0 },
  { label: 'Business Logic',    color: '#8b5cf6', y: -0.4 },
  { label: 'Database',          color: '#336791', y: -1.8 },
  { label: 'Cloud Infra',       color: '#ff9900', y: -3.2 },
]

const BOX_W = 3.0
const BOX_H = 0.55

function ArchLayer({ layer, index }) {
  const mesh = useRef()
  const col = useMemo(() => new THREE.Color(layer.color), [layer.color])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.elapsedTime
    mesh.current.material.emissiveIntensity = 0.12 + Math.sin(t * 0.8 + index) * 0.06
  })

  return (
    <group position={[0, layer.y, 0]}>
      <mesh ref={mesh}>
        <boxGeometry args={[BOX_W, BOX_H, 0.08]} />
        <meshStandardMaterial
          color={col}
          emissive={col}
          emissiveIntensity={0.12}
          metalness={0.5}
          roughness={0.6}
          transparent
          opacity={0.22}
        />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(BOX_W, BOX_H, 0.08)]} />
        <lineBasicMaterial color={layer.color} transparent opacity={0.45} />
      </lineSegments>
    </group>
  )
}

function ConnectorLines() {
  const pts = useMemo(() => {
    const arr = new Float32Array((LAYERS.length - 1) * 6)
    for (let i = 0; i < LAYERS.length - 1; i++) {
      arr[i * 6]     = 0; arr[i * 6 + 1] = LAYERS[i].y - BOX_H / 2; arr[i * 6 + 2] = 0
      arr[i * 6 + 3] = 0; arr[i * 6 + 4] = LAYERS[i + 1].y + BOX_H / 2; arr[i * 6 + 5] = 0
    }
    return arr
  }, [])

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={(LAYERS.length - 1) * 2} array={pts} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#c9b896" transparent opacity={0.25} />
    </lineSegments>
  )
}

function DataPackets() {
  const COUNT = 12
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const state = useMemo(() => {
    return Array.from({ length: COUNT }, (_, i) => ({
      progress: i / COUNT,
      lane: (Math.random() - 0.5) * 1.8,
      speed: 0.4 + Math.random() * 0.3,
    }))
  }, [])

  const TOP_Y = LAYERS[0].y
  const BOTTOM_Y = LAYERS[LAYERS.length - 1].y

  useFrame(() => {
    if (!mesh.current) return
    state.forEach((p, i) => {
      p.progress += p.speed * 0.004
      if (p.progress > 1) {
        p.progress = 0
        p.lane = (Math.random() - 0.5) * 1.8
      }
      const y = TOP_Y + (BOTTOM_Y - TOP_Y) * p.progress
      dummy.position.set(p.lane, y, 0.12)
      const s = 0.4 + Math.sin(p.progress * Math.PI) * 0.7
      dummy.scale.setScalar(s)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, COUNT]}>
      <sphereGeometry args={[0.035, 6, 6]} />
      <meshBasicMaterial color="#faf9f6" transparent opacity={0.85} />
    </instancedMesh>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[2, 2, 3]} intensity={0.5} color="#d4c4a8" />
      <pointLight position={[-2, -2, 2]} intensity={0.4} color="#8b5cf6" />
      {LAYERS.map((layer, i) => (
        <ArchLayer key={layer.label} layer={layer} index={i} />
      ))}
      <ConnectorLines />
      <DataPackets />
    </>
  )
}

export default function ArchDataFlow() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 48 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Scene />
    </Canvas>
  )
}

export { LAYERS as ARCH_LAYERS }
