/**
 * PortfolioWorld — ONE persistent full-page Canvas.
 * The camera travels through 6 distinct "zones" as the user scrolls:
 *
 *  Zone 0 · y =   0  — Neural Network (hero)
 *  Zone 1 · y =  -8  — Project Universe
 *  Zone 2 · y = -16  — Technology Ecosystem
 *  Zone 3 · y = -24  — System Architecture
 *  Zone 4 · y = -32  — Founder Journey
 *  Zone 5 · y = -40  — Vision / Contact
 *
 * The camera lerps between zone waypoints driven by scrollRef.current.progress (0-1).
 * Every visual element represents AI, data, architecture, or software — never decorative.
 */

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* ─── shared constants ─────────────────────────────────────── */
const ZONE_Y   = [0, -8, -16, -24, -32, -40]
const CHAMPAGNE = '#d4c4a8'
const GOLD_DIM  = '#8a7a68'

const WAYPOINTS = [
  { px:  0.0, py:  0,   pz: 9.0 },
  { px:  2.5, py: -8,   pz: 8.5 },
  { px: -2.0, py: -16,  pz: 8.0 },
  { px:  0.0, py: -24,  pz: 7.5 },
  { px:  2.0, py: -32,  pz: 8.5 },
  { px:  0.0, py: -40,  pz: 9.0 },
]

/** smooth 0-1 bell that peaks at progress==targetZone */
function zoneAlpha(progress, targetZone) {
  const t = progress * 5         // 0-5 across 6 zones
  const dist = Math.abs(t - targetZone)
  return THREE.MathUtils.clamp(1 - dist * 1.1, 0, 1)
}

/* ─── Camera controller ────────────────────────────────────── */
function CameraController({ scrollRef, mouseRef }) {
  const { camera } = useThree()

  useFrame(() => {
    const progress = scrollRef.current?.progress ?? 0
    const mx       = mouseRef.current?.x ?? 0
    const my       = mouseRef.current?.y ?? 0

    const t   = THREE.MathUtils.clamp(progress * 5, 0, 4.999)
    const i   = Math.floor(t)
    const frac = t - i
    const from = WAYPOINTS[i]
    const to   = WAYPOINTS[Math.min(i + 1, 5)]

    const tx = from.px + (to.px - from.px) * frac + mx * 0.4
    const ty = from.py + (to.py - from.py) * frac + my * 0.2
    const tz = from.pz + (to.pz - from.pz) * frac

    camera.position.x += (tx - camera.position.x) * 0.055
    camera.position.y += (ty - camera.position.y) * 0.055
    camera.position.z += (tz - camera.position.z) * 0.055
    camera.lookAt(camera.position.x * 0.05, camera.position.y, 0)
  })
  return null
}

/* ─── Zone 0: Neural Network ───────────────────────────────── */
const NEURAL_LAYERS = [
  { x: -3.0, n: 5 },
  { x: -1.0, n: 7 },
  { x:  1.0, n: 6 },
  { x:  3.0, n: 4 },
]

function buildNeural() {
  const nodes = []
  NEURAL_LAYERS.forEach(({ x, n }, li) => {
    const spread = n * 0.55
    for (let i = 0; i < n; i++) {
      nodes.push({
        id: nodes.length, layer: li,
        pos: new THREE.Vector3(
          x + (Math.random() - 0.5) * 0.12,
          (i / (n - 1)) * spread * 2 - spread + (Math.random() - 0.5) * 0.08,
          (Math.random() - 0.5) * 0.3,
        ),
        phase: Math.random() * Math.PI * 2,
      })
    }
  })
  const edges = []
  const layers = NEURAL_LAYERS.map((_, li) => nodes.filter((n) => n.layer === li))
  for (let li = 0; li < layers.length - 1; li++) {
    layers[li].forEach((na) => {
      layers[li + 1].forEach((nb) => { if (Math.random() > 0.3) edges.push({ from: na, to: nb }) })
    })
  }
  return { nodes, edges }
}

const neuralData = buildNeural()
const _dummy = new THREE.Object3D()

function NeuralZone({ scrollRef }) {
  const meshRef  = useRef()
  const glowRef  = useRef()
  const sigRef   = useRef()
  const { nodes, edges } = neuralData

  const edgePts = useMemo(() => {
    const arr = new Float32Array(edges.length * 6)
    edges.forEach(({ from, to }, i) => {
      arr[i*6]=from.pos.x; arr[i*6+1]=from.pos.y; arr[i*6+2]=from.pos.z
      arr[i*6+3]=to.pos.x; arr[i*6+4]=to.pos.y;   arr[i*6+5]=to.pos.z
    })
    return arr
  }, [edges])

  const signals = useMemo(() =>
    Array.from({ length: Math.min(edges.length * 2, 80) }, (_, i) => ({
      edge: edges[i % edges.length],
      t: Math.random(),
      speed: 0.25 + Math.random() * 0.35,
    })), [edges])

  const particlePts = useMemo(() => {
    const arr = new Float32Array(500 * 3)
    for (let i = 0; i < 500; i++) {
      arr[i*3]   = (Math.random()-0.5)*16; arr[i*3+1] = (Math.random()-0.5)*10; arr[i*3+2] = (Math.random()-0.5)*5-3
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    const alpha = zoneAlpha(scrollRef.current?.progress ?? 0, 0)
    if (!alpha) return
    const t = clock.elapsedTime

    /* node pulse */
    if (meshRef.current) {
      nodes.forEach((n, i) => {
        const s = 0.82 + Math.sin(t * 1.8 + n.phase) * 0.18
        _dummy.position.copy(n.pos).add(new THREE.Vector3(0, ZONE_Y[0], 0))
        _dummy.scale.setScalar(s)
        _dummy.updateMatrix()
        meshRef.current.setMatrixAt(i, _dummy.matrix)
        meshRef.current.instanceMatrix.needsUpdate = true
      })
      meshRef.current.material.opacity = alpha
    }

    /* signal particles */
    if (sigRef.current) {
      signals.forEach((s, i) => {
        s.t += s.speed * 0.006; if (s.t > 1) { s.t = 0; s.edge = edges[Math.floor(Math.random()*edges.length)] }
        const pos = new THREE.Vector3().lerpVectors(s.edge.from.pos, s.edge.to.pos, s.t)
        pos.y += ZONE_Y[0]
        _dummy.position.copy(pos); _dummy.scale.setScalar(0.5 + Math.sin(s.t*Math.PI)*0.6); _dummy.updateMatrix()
        sigRef.current.setMatrixAt(i, _dummy.matrix)
      })
      sigRef.current.instanceMatrix.needsUpdate = true
      sigRef.current.material.opacity = alpha
    }
  })

  return (
    <group position={[0, ZONE_Y[0], 0]}>
      {/* background particles */}
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={500} array={particlePts} itemSize={3} /></bufferGeometry>
        <pointsMaterial size={0.015} color={CHAMPAGNE} transparent opacity={0.3} sizeAttenuation depthWrite={false} />
      </points>
      {/* edge lines */}
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={edges.length*2} array={edgePts} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={CHAMPAGNE} transparent opacity={0.14} />
      </lineSegments>
      {/* nodes */}
      <instancedMesh ref={meshRef} args={[null, null, nodes.length]}>
        <sphereGeometry args={[0.065, 10, 10]} />
        <meshStandardMaterial color={CHAMPAGNE} emissive={GOLD_DIM} emissiveIntensity={0.5} metalness={0.7} roughness={0.3} transparent opacity={1} />
      </instancedMesh>
      {/* signals */}
      <instancedMesh ref={sigRef} args={[null, null, signals.length]}>
        <sphereGeometry args={[0.028, 6, 6]} />
        <meshBasicMaterial color="#faf9f6" transparent opacity={0.9} />
      </instancedMesh>
      <pointLight position={[0, 2, 3]} intensity={0.4} color={CHAMPAGNE} />
    </group>
  )
}

/* ─── Zone 1: Project Universe ─────────────────────────────── */
const PROJECT_ORBS = [
  { name: 'ProjectPilot', color: '#d4c4a8', r: 0.52, orbit: 0,   speed: 0,    phase: 0 },
  { name: 'Manna AI',     color: '#8b5cf6', r: 0.38, orbit: 2.8, speed: 0.22, phase: 0.0 },
  { name: 'GPU System',   color: '#38bdf8', r: 0.35, orbit: 2.5, speed: 0.17, phase: 1.1 },
  { name: 'ERP Platform', color: '#4ade80', r: 0.36, orbit: 2.7, speed: 0.20, phase: 2.2 },
  { name: 'Zarlss',       color: '#fb923c', r: 0.33, orbit: 2.6, speed: 0.15, phase: 3.5 },
  { name: 'Ruby Auto',    color: '#f87171', r: 0.31, orbit: 2.4, speed: 0.25, phase: 4.8 },
]

function ProjectZone({ scrollRef }) {
  const groupRef = useRef()
  const orbRefs  = useRef([])
  const glowRefs = useRef([])
  const angles   = useRef(PROJECT_ORBS.map((p) => p.phase))

  useFrame(({ clock }) => {
    const alpha = zoneAlpha(scrollRef.current?.progress ?? 0, 1)
    if (!groupRef.current) return
    groupRef.current.visible = alpha > 0.01

    const t = clock.elapsedTime
    PROJECT_ORBS.forEach((orb, i) => {
      if (!orbRefs.current[i]) return
      if (orb.orbit > 0) {
        angles.current[i] += orb.speed * 0.005
        const a = angles.current[i]
        orbRefs.current[i].position.x = Math.cos(a) * orb.orbit
        orbRefs.current[i].position.y = Math.sin(a * 0.65) * 0.85
        orbRefs.current[i].position.z = Math.sin(a) * orb.orbit * 0.38
      }
      orbRefs.current[i].rotation.y = t * 0.25
      orbRefs.current[i].rotation.x = t * 0.12
      const mat = orbRefs.current[i].children[0]?.material
      if (mat) mat.opacity = alpha
      if (glowRefs.current[i]) glowRefs.current[i].material.opacity = alpha * 0.15
    })
  })

  const orbitRingPts = useMemo(() => {
    return PROJECT_ORBS.filter(o => o.orbit > 0).map(o => {
      const n = 72
      const arr = new Float32Array(n * 3)
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2
        arr[i*3] = Math.cos(a)*o.orbit; arr[i*3+1] = 0; arr[i*3+2] = Math.sin(a)*o.orbit*0.38
      }
      return arr
    })
  }, [])

  return (
    <group ref={groupRef} position={[0, ZONE_Y[1], 0]}>
      {orbitRingPts.map((pts, i) => (
        <lineLoop key={i}>
          <bufferGeometry><bufferAttribute attach="attributes-position" count={72} array={pts} itemSize={3} /></bufferGeometry>
          <lineBasicMaterial color={CHAMPAGNE} transparent opacity={0.06} />
        </lineLoop>
      ))}
      {PROJECT_ORBS.map((orb, i) => (
        <group key={orb.name} ref={(el) => (orbRefs.current[i] = el)} position={orb.orbit === 0 ? [0,0,0] : [orb.orbit,0,0]}>
          <mesh>
            <icosahedronGeometry args={[orb.r, 2]} />
            <meshStandardMaterial color={orb.color} emissive={orb.color} emissiveIntensity={0.35} metalness={0.88} roughness={0.1} transparent opacity={1} />
          </mesh>
          <mesh ref={(el) => (glowRefs.current[i] = el)} scale={2.4}>
            <sphereGeometry args={[orb.r, 8, 8]} />
            <meshBasicMaterial color={orb.color} transparent opacity={0.15} depthWrite={false} side={THREE.BackSide} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2, 3]} intensity={0.5} color="#8b5cf6" />
    </group>
  )
}

/* ─── Zone 2: Technology Ecosystem ─────────────────────────── */
const TECH_NODES = [
  { id: 'python',  label: 'Python',     x:-2.8, y: 1.2, z:0, color:'#3776ab', cat:'ai' },
  { id: 'fastapi', label: 'FastAPI',    x:-2.8, y:-0.2, z:0, color:'#009688', cat:'backend' },
  { id: 'pg',      label: 'PostgreSQL', x:-2.8, y:-1.6, z:0, color:'#336791', cat:'data' },
  { id: 'react',   label: 'React',      x: 0.0, y: 1.2, z:0, color:'#61dafb', cat:'frontend' },
  { id: 'nextjs',  label: 'Next.js',    x: 0.0, y:-0.2, z:0, color:'#e2e8f0', cat:'frontend' },
  { id: 'ts',      label: 'TypeScript', x: 0.0, y:-1.6, z:0, color:'#3178c6', cat:'frontend' },
  { id: 'docker',  label: 'Docker',     x: 2.8, y: 1.0, z:0, color:'#2496ed', cat:'infra' },
  { id: 'aws',     label: 'AWS',        x: 2.8, y:-0.2, z:0, color:'#ff9900', cat:'infra' },
  { id: 'azure',   label: 'Azure',      x: 2.8, y:-1.4, z:0, color:'#0078d4', cat:'infra' },
  { id: 'tf',      label: 'TensorFlow', x:-1.4, y: 2.4, z:0.3, color:'#ff6f00', cat:'ai' },
  { id: 'pytorch', label: 'PyTorch',    x: 1.4, y: 2.4, z:0.3, color:'#ee4c2c', cat:'ai' },
]
const TECH_EDGES = [
  ['python','fastapi'],['fastapi','pg'],['react','nextjs'],['nextjs','ts'],
  ['fastapi','react'],['docker','aws'],['docker','azure'],['python','tf'],
  ['python','pytorch'],['nextjs','fastapi'],['docker','pg'],['tf','react'],
]

function TechZone({ scrollRef }) {
  const groupRef = useRef()
  const meshRefs = useRef({})
  const sigRef   = useRef()

  const edgePts = useMemo(() => {
    const pairs = TECH_EDGES.map(([a,b]) => [TECH_NODES.find(n=>n.id===a), TECH_NODES.find(n=>n.id===b)]).filter(([a,b])=>a&&b)
    const arr = new Float32Array(pairs.length * 6)
    pairs.forEach(([na,nb],i) => { arr[i*6]=na.x;arr[i*6+1]=na.y;arr[i*6+2]=na.z;arr[i*6+3]=nb.x;arr[i*6+4]=nb.y;arr[i*6+5]=nb.z })
    return { arr, count: pairs.length }
  }, [])

  const sigs = useMemo(() =>
    TECH_EDGES.slice(0,10).map((e) => {
      const from = TECH_NODES.find(n=>n.id===e[0]); const to = TECH_NODES.find(n=>n.id===e[1])
      return from && to ? { from, to, t: Math.random(), speed: 0.3 + Math.random()*0.35 } : null
    }).filter(Boolean), [])

  useFrame(({ clock }) => {
    const alpha = zoneAlpha(scrollRef.current?.progress ?? 0, 2)
    if (!groupRef.current) return
    groupRef.current.visible = alpha > 0.01
    const t = clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t*0.12) * 0.18

    TECH_NODES.forEach((n) => {
      const m = meshRefs.current[n.id]
      if (m && m.material) m.material.opacity = alpha
    })

    if (sigRef.current) {
      sigs.forEach((s,i) => {
        s.t += s.speed * 0.006; if (s.t > 1) s.t = 0
        const pos = new THREE.Vector3(
          s.from.x+(s.to.x-s.from.x)*s.t, s.from.y+(s.to.y-s.from.y)*s.t, s.from.z+(s.to.z-s.from.z)*s.t)
        _dummy.position.copy(pos); _dummy.scale.setScalar(0.5+Math.sin(s.t*Math.PI)*0.7); _dummy.updateMatrix()
        sigRef.current.setMatrixAt(i, _dummy.matrix)
      })
      sigRef.current.instanceMatrix.needsUpdate = true
      sigRef.current.material.opacity = alpha
    }
  })

  return (
    <group ref={groupRef} position={[0, ZONE_Y[2], 0]}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={edgePts.count*2} array={edgePts.arr} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={CHAMPAGNE} transparent opacity={0.18} />
      </lineSegments>
      {TECH_NODES.map((n) => (
        <mesh key={n.id} ref={(el) => (meshRefs.current[n.id] = el)} position={[n.x,n.y,n.z]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={0.35} metalness={0.7} roughness={0.3} transparent opacity={1} />
        </mesh>
      ))}
      <instancedMesh ref={sigRef} args={[null,null,sigs.length]}>
        <sphereGeometry args={[0.035,6,6]} />
        <meshBasicMaterial color="#faf9f6" transparent opacity={0.9} />
      </instancedMesh>
    </group>
  )
}

/* ─── Zone 3: System Architecture ──────────────────────────── */
const ARCH_LAYERS = [
  { label:'Frontend',       color:'#61dafb', y: 2.4 },
  { label:'API Layer',      color:'#d4c4a8', y: 1.0 },
  { label:'Business Logic', color:'#8b5cf6', y:-0.4 },
  { label:'Database',       color:'#336791', y:-1.8 },
  { label:'Cloud Infra',    color:'#ff9900', y:-3.2 },
]

function ArchZone({ scrollRef }) {
  const groupRef   = useRef()
  const layerRefs  = useRef([])
  const packetRef  = useRef()
  const packets = useMemo(() => Array.from({length:14},(_, i) => ({
    progress: i/14, lane: (Math.random()-0.5)*2.2, speed: 0.35+Math.random()*0.3
  })), [])

  const TOP_Y = ARCH_LAYERS[0].y, BOTTOM_Y = ARCH_LAYERS[4].y

  const connPts = useMemo(() => {
    const arr = new Float32Array((ARCH_LAYERS.length-1)*6)
    ARCH_LAYERS.slice(0,-1).forEach(({y},i) => {
      arr[i*6]=0;arr[i*6+1]=y-0.28;arr[i*6+2]=0;arr[i*6+3]=0;arr[i*6+4]=ARCH_LAYERS[i+1].y+0.28;arr[i*6+5]=0
    })
    return arr
  }, [])

  useFrame(({ clock }) => {
    const alpha = zoneAlpha(scrollRef.current?.progress ?? 0, 3)
    if (!groupRef.current) return
    groupRef.current.visible = alpha > 0.01
    const t = clock.elapsedTime

    ARCH_LAYERS.forEach(({y},i) => {
      const m = layerRefs.current[i]?.material; if (!m) return
      m.opacity = (0.16 + Math.sin(t*0.7+i)*0.06) * alpha
      layerRefs.current[i].children?.[0]?.material && (layerRefs.current[i].children[0].material.opacity = alpha * 0.45)
    })

    if (packetRef.current) {
      packets.forEach((p,i) => {
        p.progress += p.speed * 0.004; if (p.progress>1) { p.progress=0; p.lane=(Math.random()-0.5)*2.2 }
        const y = TOP_Y + (BOTTOM_Y-TOP_Y)*p.progress
        _dummy.position.set(p.lane, y, 0.12); _dummy.scale.setScalar(0.4+Math.sin(p.progress*Math.PI)*0.7); _dummy.updateMatrix()
        packetRef.current.setMatrixAt(i, _dummy.matrix)
      })
      packetRef.current.instanceMatrix.needsUpdate = true
      packetRef.current.material.opacity = alpha
    }
  })

  return (
    <group ref={groupRef} position={[0, ZONE_Y[3], 0]}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={(ARCH_LAYERS.length-1)*2} array={connPts} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={CHAMPAGNE} transparent opacity={0.25} />
      </lineSegments>
      {ARCH_LAYERS.map(({color,y},i) => {
        const col = new THREE.Color(color)
        return (
          <group key={i} ref={(el)=>(layerRefs.current[i]=el)} position={[0,y,0]}>
            <mesh>
              <boxGeometry args={[3.2,0.52,0.08]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.14} metalness={0.5} roughness={0.6} transparent opacity={0.2} />
            </mesh>
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(3.2,0.52,0.08)]} />
              <lineBasicMaterial color={color} transparent opacity={0.45} />
            </lineSegments>
          </group>
        )
      })}
      <instancedMesh ref={packetRef} args={[null,null,packets.length]}>
        <sphereGeometry args={[0.03,6,6]} />
        <meshBasicMaterial color="#faf9f6" transparent opacity={0.85} />
      </instancedMesh>
    </group>
  )
}

/* ─── Zone 4: Founder Journey ───────────────────────────────── */
const JOURNEY_NODES = ['Foundation','Execution','Impact','Intelligence','Architecture','Founder','Now']

function JourneyZone({ scrollRef }) {
  const groupRef = useRef()
  const nodeRefs = useRef([])

  const pathPts = useMemo(() => {
    const arr = new Float32Array(JOURNEY_NODES.length * 3)
    JOURNEY_NODES.forEach((_, i) => {
      arr[i*3] = (i%2===0 ? -0.8 : 0.8); arr[i*3+1] = i*-1.0+3; arr[i*3+2] = 0
    })
    return arr
  }, [])

  useFrame(({ clock }) => {
    const alpha = zoneAlpha(scrollRef.current?.progress ?? 0, 4)
    if (!groupRef.current) return
    groupRef.current.visible = alpha > 0.01
    const t = clock.elapsedTime
    JOURNEY_NODES.forEach((_, i) => {
      const m = nodeRefs.current[i]; if (!m) return
      const pulse = 0.85 + Math.sin(t*1.5+i*0.7)*0.15
      m.scale.setScalar(pulse)
      if (m.material) m.material.opacity = alpha * (i === JOURNEY_NODES.length-1 ? 1 : 0.75)
    })
  })

  return (
    <group ref={groupRef} position={[0, ZONE_Y[4], 0]}>
      <line>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={JOURNEY_NODES.length} array={pathPts} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color={CHAMPAGNE} transparent opacity={0.3} />
      </line>
      {JOURNEY_NODES.map((stage, i) => {
        const x = i%2===0 ? -0.8 : 0.8
        const y = i*-1.0+3
        const isNow = i === JOURNEY_NODES.length-1
        return (
          <mesh key={stage} ref={(el)=>(nodeRefs.current[i]=el)} position={[x,y,0]}>
            <sphereGeometry args={[isNow ? 0.22 : 0.14, 12, 12]} />
            <meshStandardMaterial
              color={isNow ? '#faf9f6' : CHAMPAGNE}
              emissive={isNow ? '#faf9f6' : GOLD_DIM}
              emissiveIntensity={isNow ? 0.8 : 0.3}
              metalness={0.7} roughness={0.2}
              transparent opacity={1}
            />
          </mesh>
        )
      })}
      {JOURNEY_NODES.length > 0 && (
        <pointLight position={[0, 0, 2]} intensity={0.5} color="#faf9f6" />
      )}
    </group>
  )
}

/* ─── Zone 5: Vision / Contact Galaxy ──────────────────────── */
function VisionZone({ scrollRef }) {
  const ref1 = useRef()
  const ref2 = useRef()

  const inner = useMemo(() => {
    const arr = new Float32Array(400*3)
    for (let i=0;i<400;i++) {
      const r=1.5+Math.random()*3, a=(i/400)*Math.PI*2*8
      arr[i*3]=Math.cos(a)*r*(0.4+Math.random()*0.6); arr[i*3+1]=Math.sin(a)*r*0.25+(Math.random()-0.5)*1.2; arr[i*3+2]=(Math.random()-0.5)*1.5
    }
    return arr
  }, [])

  const outer = useMemo(() => {
    const arr = new Float32Array(600*3)
    for (let i=0;i<600;i++) {
      arr[i*3]=(Math.random()-0.5)*18; arr[i*3+1]=(Math.random()-0.5)*10; arr[i*3+2]=(Math.random()-0.5)*8-4
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    const alpha = zoneAlpha(scrollRef.current?.progress ?? 0, 5)
    if (ref1.current) { ref1.current.rotation.y=clock.elapsedTime*0.04; ref1.current.material.opacity=alpha*0.7 }
    if (ref2.current) { ref2.current.rotation.y=-clock.elapsedTime*0.015; ref2.current.material.opacity=alpha*0.25 }
  })

  return (
    <group position={[0, ZONE_Y[5], 0]}>
      <points ref={ref1}>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={400} array={inner} itemSize={3} /></bufferGeometry>
        <pointsMaterial size={0.025} color={CHAMPAGNE} transparent opacity={0.7} sizeAttenuation depthWrite={false} />
      </points>
      <points ref={ref2}>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={600} array={outer} itemSize={3} /></bufferGeometry>
        <pointsMaterial size={0.015} color="#8a7a68" transparent opacity={0.25} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  )
}

/* ─── Persistent DataStream background (always visible) ────── */
function DataStream() {
  const ref = useRef()
  const streamPts = useMemo(() => {
    const arr = new Float32Array(800*3)
    for (let i=0;i<800;i++) {
      arr[i*3]=(Math.random()-0.5)*24; arr[i*3+1]=(Math.random()-0.5)*120; arr[i*3+2]=(Math.random()-0.5)*8-5
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.004
  })

  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={800} array={streamPts} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.012} color="#4a4a3a" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* ─── Root World ────────────────────────────────────────────── */
function WorldScene({ scrollRef, mouseRef }) {
  return (
    <>
      <ambientLight intensity={0.06} />
      <pointLight position={[0, 4, 6]}   intensity={0.3} color={CHAMPAGNE} />
      <pointLight position={[-5, -20, 4]} intensity={0.2} color="#3b82f6" />
      <CameraController scrollRef={scrollRef} mouseRef={mouseRef} />
      <DataStream />
      <NeuralZone    scrollRef={scrollRef} />
      <ProjectZone   scrollRef={scrollRef} />
      <TechZone      scrollRef={scrollRef} />
      <ArchZone      scrollRef={scrollRef} />
      <JourneyZone   scrollRef={scrollRef} />
      <VisionZone    scrollRef={scrollRef} />
    </>
  )
}

export default function PortfolioWorld({ scrollRef, mouseRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 48 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <WorldScene scrollRef={scrollRef} mouseRef={mouseRef} />
    </Canvas>
  )
}
