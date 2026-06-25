/**
 * CinematicScene v2 — one continuous digital world.
 *
 * Visual language: every zone uses the same vocabulary — nodes, edges, data flow.
 * The same geometry evolves from neural network → distributed systems → system modules
 * → build pipeline → systems gallery → tech ecosystem → vision galaxy.
 *
 * Camera travels a CatmullRomCurve3 spline through 7 zones:
 *   z ≈ +9 … -2   Zone 0 — Neural Network     (who I am)
 *   z ≈ -7        Zone 1 — Distributed System  (what I believe)
 *   z ≈ -17       Zone 2 — System Categories   (what I build)
 *   z ≈ -27       Zone 3 — Build Pipeline      (how I build)
 *   z ≈ -36       Zone 4 — Systems Gallery     (systems created)
 *   z ≈ -46       Zone 5 — Tech Ecosystem      (tech stack)
 *   z ≈ -60       Zone 6 — Vision Galaxy       (where I'm going)
 */

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* ══════════════════════════════════════════════════════════════
   CONSTANTS
══════════════════════════════════════════════════════════════ */
const C_CHAMP   = new THREE.Color('#d4c4a8')
const C_GOLD    = new THREE.Color('#8a7a68')
const C_WHITE   = new THREE.Color('#faf9f6')
const _dummy    = new THREE.Object3D()

/* ══════════════════════════════════════════════════════════════
   CAMERA PATH — 21 control points across 7 zones (3 per zone)
══════════════════════════════════════════════════════════════ */
const CAMERA_POINTS = [
  // Zone 0 · Arrival — fly through neural network
  [ 0.0,  0.0,  9.5],
  [ 0.0,  0.4,  6.0],
  [-0.4,  0.2,  2.0],
  // Zone 1 · Distributed System
  [-2.5,  1.8, -4.5],
  [ 0.0,  0.5, -7.5],
  [ 2.5, -1.2,-10.5],
  // Zone 2 · System Categories
  [ 6.5,  1.5,-14.5],
  [ 0.0,  0.3,-18.0],
  [-6.5, -1.2,-14.5],
  // Zone 3 · Build Pipeline
  [ 0.0,  5.5,-24.5],
  [ 0.0,  0.5,-27.5],
  [ 0.0, -4.5,-24.5],
  // Zone 4 · Systems Gallery
  [ 5.5,  1.2,-32.5],
  [ 0.0,  0.2,-36.0],
  [-5.5, -1.0,-32.5],
  // Zone 5 · Tech Ecosystem
  [ 4.5,  0.5,-43.5],
  [ 0.0,  1.0,-47.0],
  [-4.5,  0.5,-43.5],
  // Zone 6 · Vision
  [ 0.0,  2.5,-53.0],
  [ 0.0,  8.0,-60.0],
  [ 0.0, 13.5,-68.0],
].map(([x, y, z]) => new THREE.Vector3(x, y, z))

/* ══════════════════════════════════════════════════════════════
   CAMERA CONTROLLER
══════════════════════════════════════════════════════════════ */
function CameraController({ scrollRef }) {
  const { camera } = useThree()
  const look  = useRef(new THREE.Vector3(0, 0, 0))
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(CAMERA_POINTS, false, 'catmullrom', 0.5),
    [],
  )

  useFrame(() => {
    const t     = Math.max(0, Math.min(0.999, scrollRef.current ?? 0))
    const pos   = curve.getPoint(t)
    const ahead = curve.getPoint(Math.min(t + 0.03, 1))

    camera.position.lerp(pos, 0.065)
    look.current.lerp(ahead, 0.065)
    camera.lookAt(look.current)
  })
  return null
}

/* ══════════════════════════════════════════════════════════════
   ZONE 0 — Neural Network (who I am)
   A 5-layer neural network. Camera enters and exits through it.
══════════════════════════════════════════════════════════════ */
const NN_LAYERS = [{ x:-3.2,n:4 },{ x:-1.4,n:6 },{ x:0.5,n:7 },{ x:2.4,n:5 },{ x:4.0,n:4 }]

function buildNeuralNet() {
  const nodes = []
  NN_LAYERS.forEach(({ x, n }, li) => {
    const sp = n * 0.52
    for (let i = 0; i < n; i++) {
      nodes.push({
        layer: li,
        pos: new THREE.Vector3(
          x + (Math.random() - 0.5) * 0.1,
          (i / (n - 1)) * sp * 2 - sp,
          (Math.random() - 0.5) * 0.4,
        ),
        phase: Math.random() * Math.PI * 2,
      })
    }
  })
  const layers = NN_LAYERS.map((_, li) => nodes.filter((n) => n.layer === li))
  const edges = []
  for (let li = 0; li < layers.length - 1; li++) {
    layers[li].forEach((na) =>
      layers[li + 1].forEach((nb) => { if (Math.random() > 0.28) edges.push({ from: na, to: nb }) }),
    )
  }
  return { nodes, edges }
}

const NN = buildNeuralNet()
const NN_EDGE_POS = (() => {
  const a = new Float32Array(NN.edges.length * 6)
  NN.edges.forEach(({ from, to }, i) => {
    a[i*6]=from.pos.x; a[i*6+1]=from.pos.y; a[i*6+2]=from.pos.z
    a[i*6+3]=to.pos.x; a[i*6+4]=to.pos.y;   a[i*6+5]=to.pos.z
  })
  return a
})()
const NN_SIG = Array.from({ length: Math.min(NN.edges.length * 2, 90) }, (_, i) => ({
  edge: NN.edges[i % NN.edges.length], t: Math.random(), speed: 0.28 + Math.random() * 0.42,
}))
const NN_BG = (() => {
  const a = new Float32Array(700 * 3)
  for (let i = 0; i < 700; i++) { a[i*3]=(Math.random()-0.5)*16; a[i*3+1]=(Math.random()-0.5)*11; a[i*3+2]=(Math.random()-0.5)*7-1 }
  return a
})()

function NeuralNetwork() {
  const nodeRef = useRef()
  const sigRef  = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (nodeRef.current) {
      NN.nodes.forEach((n, i) => {
        const s = 0.78 + Math.sin(t * 1.7 + n.phase) * 0.22
        _dummy.position.copy(n.pos); _dummy.scale.setScalar(s); _dummy.updateMatrix()
        nodeRef.current.setMatrixAt(i, _dummy.matrix)
      })
      nodeRef.current.instanceMatrix.needsUpdate = true
    }
    if (sigRef.current) {
      NN_SIG.forEach((s, i) => {
        s.t += s.speed * 0.006
        if (s.t > 1) { s.t = 0; s.edge = NN.edges[Math.floor(Math.random() * NN.edges.length)] }
        const pos = new THREE.Vector3().lerpVectors(s.edge.from.pos, s.edge.to.pos, s.t)
        _dummy.position.copy(pos); _dummy.scale.setScalar(0.35 + Math.sin(s.t * Math.PI) * 0.75); _dummy.updateMatrix()
        sigRef.current.setMatrixAt(i, _dummy.matrix)
      })
      sigRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group position={[0, 0, 0]}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={700} array={NN_BG} itemSize={3} /></bufferGeometry>
        <pointsMaterial size={0.013} color={C_CHAMP} transparent opacity={0.25} sizeAttenuation depthWrite={false} />
      </points>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={NN.edges.length*2} array={NN_EDGE_POS} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={C_CHAMP} transparent opacity={0.13} />
      </lineSegments>
      <instancedMesh ref={nodeRef} args={[null, null, NN.nodes.length]}>
        <sphereGeometry args={[0.07, 14, 14]} />
        <meshStandardMaterial color={C_CHAMP} emissive={C_GOLD} emissiveIntensity={0.6} metalness={0.75} roughness={0.18} />
      </instancedMesh>
      <instancedMesh ref={sigRef} args={[null, null, NN_SIG.length]}>
        <sphereGeometry args={[0.026, 6, 6]} />
        <meshBasicMaterial color={C_WHITE} transparent opacity={0.95} />
      </instancedMesh>
      <pointLight position={[0, 2.5, 2]} intensity={0.5} color={C_CHAMP} />
      <pointLight position={[-3, -1, 1]} intensity={0.2} color="#4a6fa5" />
    </group>
  )
}

/* ══════════════════════════════════════════════════════════════
   ZONE 1 — Distributed Systems (what I believe)
   A real microservices architecture rendered in 3D.
   Same visual language as neural net: nodes + connections + flow.
══════════════════════════════════════════════════════════════ */
const SERVICES = [
  { id: 'gw',    label:'API Gateway',    pos:[ 0.0,  2.2, 0], color:'#d4c4a8', w:1.5, h:0.5, d:0.1 },
  { id: 'auth',  label:'Auth Service',   pos:[-2.8,  0.4, 0], color:'#38bdf8', w:1.1, h:0.45,d:0.1 },
  { id: 'ai',    label:'AI Engine',      pos:[ 0.0,  0.4, 0], color:'#8b5cf6', w:1.1, h:0.45,d:0.1 },
  { id: 'queue', label:'Message Queue',  pos:[ 2.8,  0.4, 0], color:'#4ade80', w:1.1, h:0.45,d:0.1 },
  { id: 'db',    label:'Database',       pos:[-2.8, -1.4, 0], color:'#336791', w:1.1, h:0.45,d:0.1 },
  { id: 'cache', label:'Cache Layer',    pos:[ 0.0, -1.4, 0], color:'#fb923c', w:1.1, h:0.45,d:0.1 },
  { id: 'fe',    label:'Frontend',       pos:[ 2.8, -1.4, 0], color:'#61dafb', w:1.1, h:0.45,d:0.1 },
]
const SVC_EDGES = [
  ['gw','auth'],['gw','ai'],['gw','queue'],
  ['auth','db'],['ai','cache'],['queue','fe'],
  ['db','cache'],['ai','db'],
]
const SVC_EDGE_POS = (() => {
  const pairs = SVC_EDGES.map(([a,b]) => [SERVICES.find(s=>s.id===a), SERVICES.find(s=>s.id===b)]).filter(([a,b])=>a&&b)
  const arr = new Float32Array(pairs.length * 6)
  pairs.forEach(([na,nb],i) => { arr[i*6]=na.pos[0];arr[i*6+1]=na.pos[1];arr[i*6+2]=na.pos[2];arr[i*6+3]=nb.pos[0];arr[i*6+4]=nb.pos[1];arr[i*6+5]=nb.pos[2] })
  return arr
})()
const SVC_SIGS = SVC_EDGES.map((e) => {
  const from = SERVICES.find(s=>s.id===e[0]); const to = SERVICES.find(s=>s.id===e[1])
  return { from: new THREE.Vector3(...from.pos), to: new THREE.Vector3(...to.pos), t: Math.random(), speed: 0.35+Math.random()*0.4 }
})

function DistributedSystem() {
  const groupRef = useRef()
  const sigRef   = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.1) * 0.12
    if (sigRef.current) {
      SVC_SIGS.forEach((s, i) => {
        s.t += s.speed * 0.007; if (s.t > 1) s.t = 0
        const p = s.from.clone().lerp(s.to, s.t)
        _dummy.position.copy(p); _dummy.scale.setScalar(0.4 + Math.sin(s.t * Math.PI) * 0.65); _dummy.updateMatrix()
        sigRef.current.setMatrixAt(i, _dummy.matrix)
      })
      sigRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, -7.5]}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={SVC_EDGES.length*2} array={SVC_EDGE_POS} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={C_CHAMP} transparent opacity={0.22} />
      </lineSegments>
      {SERVICES.map((svc) => {
        const col = new THREE.Color(svc.color)
        return (
          <group key={svc.id} position={svc.pos}>
            <mesh>
              <boxGeometry args={[svc.w, svc.h, svc.d]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.2} metalness={0.75} roughness={0.2} transparent opacity={0.7} />
            </mesh>
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(svc.w, svc.h, svc.d)]} />
              <lineBasicMaterial color={svc.color} transparent opacity={0.55} />
            </lineSegments>
          </group>
        )
      })}
      <instancedMesh ref={sigRef} args={[null, null, SVC_SIGS.length]}>
        <sphereGeometry args={[0.03, 6, 6]} />
        <meshBasicMaterial color={C_WHITE} transparent opacity={0.9} />
      </instancedMesh>
      <pointLight position={[0, 1, 3]} intensity={0.45} color="#38bdf8" />
    </group>
  )
}

/* ══════════════════════════════════════════════════════════════
   ZONE 2 — System Categories (what I build)
   7 distinct geometry types representing different system kinds.
   Same vocabulary: glowing nodes orbiting a center.
══════════════════════════════════════════════════════════════ */
const SYS_CATEGORIES = [
  { label:'AI Systems',         color:'#8b5cf6', geo:'ico',    r:0.55, orbit:0,   phase:0,   speed:0 },
  { label:'Enterprise Software',color:'#38bdf8', geo:'box',    r:0.44, orbit:3.0, phase:0,   speed:0.20 },
  { label:'Automation',         color:'#4ade80', geo:'torus',  r:0.38, orbit:2.7, phase:1.05,speed:0.17 },
  { label:'ERP Platforms',      color:'#d4c4a8', geo:'oct',    r:0.42, orbit:2.9, phase:2.1, speed:0.19 },
  { label:'SaaS Products',      color:'#fb923c', geo:'sphere', r:0.40, orbit:3.1, phase:3.15,speed:0.16 },
  { label:'Cloud Infra',        color:'#f87171', geo:'cyl',    r:0.36, orbit:2.8, phase:4.2, speed:0.21 },
  { label:'Data Platforms',     color:'#34d399', geo:'ring',   r:0.32, orbit:2.6, phase:5.25,speed:0.23 },
]

const SYS_RING_PTS = SYS_CATEGORIES.filter(c=>c.orbit>0).map(c => {
  const n=72, arr = new Float32Array(n*3)
  for (let i=0;i<n;i++){ const a=(i/n)*Math.PI*2; arr[i*3]=Math.cos(a)*c.orbit; arr[i*3+1]=0; arr[i*3+2]=Math.sin(a)*c.orbit*0.4 }
  return arr
})

function SystemCategories() {
  const orbRefs = useRef([])
  const angles  = useRef(SYS_CATEGORIES.map(c=>c.phase))

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    SYS_CATEGORIES.forEach((c, i) => {
      if (!orbRefs.current[i]) return
      if (c.orbit > 0) {
        angles.current[i] += c.speed * 0.005
        const a = angles.current[i]
        orbRefs.current[i].position.x = Math.cos(a) * c.orbit
        orbRefs.current[i].position.y = Math.sin(a * 0.6) * 0.9
        orbRefs.current[i].position.z = Math.sin(a) * c.orbit * 0.4
      }
      orbRefs.current[i].rotation.y = t * 0.24
      orbRefs.current[i].rotation.x = t * 0.12
    })
  })

  return (
    <group position={[0, 0, -17]}>
      {SYS_RING_PTS.map((pts, i) => (
        <lineLoop key={i}>
          <bufferGeometry><bufferAttribute attach="attributes-position" count={72} array={pts} itemSize={3} /></bufferGeometry>
          <lineBasicMaterial color={C_CHAMP} transparent opacity={0.07} />
        </lineLoop>
      ))}
      {SYS_CATEGORIES.map((c, i) => {
        const col = new THREE.Color(c.color)
        const geo =
          c.geo === 'ico'    ? <icosahedronGeometry args={[c.r, 3]} /> :
          c.geo === 'box'    ? <boxGeometry args={[c.r*1.4,c.r*1.4,c.r*1.4]} /> :
          c.geo === 'torus'  ? <torusGeometry args={[c.r*0.9,c.r*0.28,12,48]} /> :
          c.geo === 'oct'    ? <octahedronGeometry args={[c.r,2]} /> :
          c.geo === 'cyl'    ? <cylinderGeometry args={[c.r,c.r,c.r*0.6,20]} /> :
          c.geo === 'ring'   ? <torusGeometry args={[c.r,c.r*0.18,8,32]} /> :
                               <sphereGeometry args={[c.r,24,24]} />
        return (
          <group key={c.label} ref={(el)=>(orbRefs.current[i]=el)}
            position={c.orbit===0?[0,0,0]:[c.orbit,0,0]}>
            <mesh>{geo}
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.38} metalness={0.88} roughness={0.08} />
            </mesh>
            <mesh scale={2.3}>
              <sphereGeometry args={[c.r,8,8]} />
              <meshBasicMaterial color={col} transparent opacity={0.1} depthWrite={false} side={THREE.BackSide} />
            </mesh>
          </group>
        )
      })}
      <pointLight position={[0,2,4]} intensity={0.5} color="#8b5cf6" />
    </group>
  )
}

/* ══════════════════════════════════════════════════════════════
   ZONE 3 — Build Pipeline (how I build)
   6 process stages connected vertically. Data flows top→bottom.
══════════════════════════════════════════════════════════════ */
const PIPELINE_STAGES = [
  { label:'Discovery',   color:'#d4c4a8', y: 3.0 },
  { label:'Architecture',color:'#38bdf8', y: 1.5 },
  { label:'Engineering', color:'#8b5cf6', y: 0.0 },
  { label:'Automation',  color:'#4ade80', y:-1.5 },
  { label:'Deployment',  color:'#fb923c', y:-3.0 },
  { label:'Scale',       color:'#faf9f6', y:-4.5 },
]
const PIPE_CONN_PTS = (() => {
  const arr = new Float32Array((PIPELINE_STAGES.length-1)*6)
  PIPELINE_STAGES.forEach(({y},i) => {
    if (i<PIPELINE_STAGES.length-1) {
      arr[i*6]=0;arr[i*6+1]=y-0.25;arr[i*6+2]=0;arr[i*6+3]=0;arr[i*6+4]=PIPELINE_STAGES[i+1].y+0.25;arr[i*6+5]=0
    }
  })
  return arr
})()
const PIPE_PKTS = Array.from({length:16},()=>({
  prog: Math.random(), lane:(Math.random()-0.5)*0.5, speed:0.3+Math.random()*0.3
}))

function BuildPipeline() {
  const nodeRefs   = useRef([])
  const packetRef  = useRef()
  const TOP_Y = PIPELINE_STAGES[0].y, BOTTOM_Y = PIPELINE_STAGES[5].y

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    nodeRefs.current.forEach((r,i) => {
      if (r?.material) {
        const pulse = 0.3 + Math.sin(t*1.4+i*0.9)*0.15
        r.material.emissiveIntensity = pulse
        const s = 0.82+Math.sin(t*1.2+i)*0.18; r.scale.setScalar(s)
      }
    })
    if (packetRef.current) {
      PIPE_PKTS.forEach((p,i) => {
        p.prog += p.speed*0.005; if(p.prog>1){p.prog=0;p.lane=(Math.random()-0.5)*0.5}
        _dummy.position.set(p.lane, TOP_Y+(BOTTOM_Y-TOP_Y)*p.prog, 0.12)
        _dummy.scale.setScalar(0.35+Math.sin(p.prog*Math.PI)*0.8); _dummy.updateMatrix()
        packetRef.current.setMatrixAt(i,_dummy.matrix)
      })
      packetRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group position={[0, 0, -27]}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={(PIPELINE_STAGES.length-1)*2} array={PIPE_CONN_PTS} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={C_CHAMP} transparent opacity={0.3} />
      </lineSegments>
      {PIPELINE_STAGES.map(({color,y},i) => {
        const col = new THREE.Color(color)
        return (
          <mesh key={i} ref={el=>nodeRefs.current[i]=el} position={[0,y,0]}>
            <sphereGeometry args={[0.22,20,20]} />
            <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.35} metalness={0.8} roughness={0.15} />
          </mesh>
        )
      })}
      <instancedMesh ref={packetRef} args={[null,null,PIPE_PKTS.length]}>
        <sphereGeometry args={[0.032,6,6]} />
        <meshBasicMaterial color={C_WHITE} transparent opacity={0.88} />
      </instancedMesh>
      <pointLight position={[2,0,3]} intensity={0.4} color="#38bdf8" />
    </group>
  )
}

/* ══════════════════════════════════════════════════════════════
   ZONE 4 — Systems Gallery (systems created)
   6 floating architectural panels — not named, typed.
   Each is a mini architecture diagram: layered boxes + connections.
══════════════════════════════════════════════════════════════ */
const GALLERY_ITEMS = [
  { color:'#8b5cf6', pos:[-4.5, 1.2,-36], ry:-0.3 },
  { color:'#38bdf8', pos:[-1.5, 0.8,-36], ry:-0.08 },
  { color:'#4ade80', pos:[ 1.5, 1.0,-36], ry: 0.08 },
  { color:'#fb923c', pos:[ 4.5, 0.6,-36], ry: 0.3 },
  { color:'#d4c4a8', pos:[-3.0,-1.6,-36], ry:-0.18 },
  { color:'#f87171', pos:[ 3.0,-1.8,-36], ry: 0.18 },
]

function ArchPanel({ color, pos, ry }) {
  const ref = useRef()
  const col = useMemo(() => new THREE.Color(color), [color])
  const layers = 4
  const w = 1.6, h = 0.28

  const edgePts = useMemo(() => {
    const pairs = []; for (let i=0;i<layers-1;i++) pairs.push(i)
    const arr = new Float32Array(pairs.length * 6)
    pairs.forEach((i,idx)=>{
      const y1 = -(layers/2)*h + i*(h+0.1) + h
      const y2 = y1 + 0.1
      arr[idx*6]=0;arr[idx*6+1]=y1;arr[idx*6+2]=0.02;arr[idx*6+3]=0;arr[idx*6+4]=y2;arr[idx*6+5]=0.02
    })
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.elapsedTime
      ref.current.rotation.y = ry + Math.sin(t * 0.4 + pos[0]) * 0.08
      ref.current.children.forEach((c, i) => {
        if (c.material?.emissiveIntensity !== undefined) {
          c.material.emissiveIntensity = 0.12 + Math.sin(t*0.8+i*0.6)*0.06
        }
      })
    }
  })

  return (
    <group ref={ref} position={pos} rotation={[0, ry, 0]}>
      {Array.from({length:layers},(_,i) => {
        const y = -(layers/2)*h + i*(h+0.1)
        const opacity = 0.15 + (i/layers)*0.1
        return (
          <group key={i} position={[0, y, 0]}>
            <mesh>
              <boxGeometry args={[w - i*0.1, h, 0.04]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.12} metalness={0.6} roughness={0.5} transparent opacity={opacity} />
            </mesh>
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(w-i*0.1,h,0.04)]} />
              <lineBasicMaterial color={color} transparent opacity={0.45} />
            </lineSegments>
          </group>
        )
      })}
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={(layers-1)*2} array={edgePts} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={C_CHAMP} transparent opacity={0.2} />
      </lineSegments>
    </group>
  )
}

function SystemsGallery() {
  return (
    <group>
      {GALLERY_ITEMS.map((item, i) => (
        <ArchPanel key={i} {...item} />
      ))}
      <pointLight position={[0, 2, -33]} intensity={0.4} color={C_CHAMP} />
    </group>
  )
}

/* ══════════════════════════════════════════════════════════════
   ZONE 5 — Technology Ecosystem (tech stack)
   Connected graph — same nodes+edges language, tech-colored.
══════════════════════════════════════════════════════════════ */
const TECH_NODES = [
  {id:'python',  x:-3.0, y: 1.4, z:0, color:'#3776ab', cat:'AI'},
  {id:'fastapi', x:-3.0, y:-0.2, z:0, color:'#009688', cat:'Backend'},
  {id:'pg',      x:-3.0, y:-1.8, z:0, color:'#336791', cat:'Data'},
  {id:'react',   x: 0.0, y: 1.4, z:0, color:'#61dafb', cat:'Frontend'},
  {id:'nextjs',  x: 0.0, y:-0.2, z:0, color:'#e2e8f0', cat:'Frontend'},
  {id:'ts',      x: 0.0, y:-1.8, z:0, color:'#3178c6', cat:'Frontend'},
  {id:'docker',  x: 3.0, y: 1.2, z:0, color:'#2496ed', cat:'Infra'},
  {id:'aws',     x: 3.0, y:-0.2, z:0, color:'#ff9900', cat:'Infra'},
  {id:'azure',   x: 3.0, y:-1.5, z:0, color:'#0078d4', cat:'Infra'},
  {id:'tf',      x:-1.5, y: 2.8, z:0.3, color:'#ff6f00', cat:'AI'},
  {id:'pytorch', x: 1.5, y: 2.8, z:0.3, color:'#ee4c2c', cat:'AI'},
]
const TECH_EDGE_IDS = [
  ['python','fastapi'],['fastapi','pg'],['react','nextjs'],['nextjs','ts'],
  ['fastapi','react'],['docker','aws'],['docker','azure'],
  ['python','tf'],['python','pytorch'],['nextjs','fastapi'],['docker','pg'],
]
const TECH_EDGE_PTS = (() => {
  const pairs = TECH_EDGE_IDS.map(([a,b])=>[TECH_NODES.find(n=>n.id===a),TECH_NODES.find(n=>n.id===b)]).filter(([a,b])=>a&&b)
  const arr = new Float32Array(pairs.length*6)
  pairs.forEach(([na,nb],i)=>{arr[i*6]=na.x;arr[i*6+1]=na.y;arr[i*6+2]=na.z;arr[i*6+3]=nb.x;arr[i*6+4]=nb.y;arr[i*6+5]=nb.z})
  return {arr,count:pairs.length}
})()
const TECH_SIGS = TECH_EDGE_IDS.slice(0,9).map(([a,b])=>{
  const from=TECH_NODES.find(n=>n.id===a); const to=TECH_NODES.find(n=>n.id===b)
  return from&&to?{from,to,t:Math.random(),speed:0.28+Math.random()*0.4}:null
}).filter(Boolean)

function TechEcosystem() {
  const groupRef = useRef()
  const sigRef   = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.11) * 0.22
    if (sigRef.current) {
      TECH_SIGS.forEach((s,i) => {
        s.t+=s.speed*0.007; if(s.t>1)s.t=0
        const x=s.from.x+(s.to.x-s.from.x)*s.t, y=s.from.y+(s.to.y-s.from.y)*s.t, z=s.from.z+(s.to.z-s.from.z)*s.t
        _dummy.position.set(x,y,z); _dummy.scale.setScalar(0.45+Math.sin(s.t*Math.PI)*0.65); _dummy.updateMatrix()
        sigRef.current.setMatrixAt(i,_dummy.matrix)
      })
      sigRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, -47]}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={TECH_EDGE_PTS.count*2} array={TECH_EDGE_PTS.arr} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={C_CHAMP} transparent opacity={0.2} />
      </lineSegments>
      {TECH_NODES.map((n) => {
        const col = new THREE.Color(n.color)
        return (
          <mesh key={n.id} position={[n.x, n.y, n.z]}>
            <sphereGeometry args={[0.15, 20, 20]} />
            <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.38} metalness={0.75} roughness={0.2} />
          </mesh>
        )
      })}
      <instancedMesh ref={sigRef} args={[null,null,TECH_SIGS.length]}>
        <sphereGeometry args={[0.032,6,6]} />
        <meshBasicMaterial color={C_WHITE} transparent opacity={0.9} />
      </instancedMesh>
    </group>
  )
}

/* ══════════════════════════════════════════════════════════════
   ZONE 6 — Vision Galaxy (where I'm going)
   Spiral particle galaxy + grid ring = future expanding outward.
══════════════════════════════════════════════════════════════ */
const GALAXY_SPIRAL = (() => {
  const arr = new Float32Array(600*3)
  for (let i=0;i<600;i++) {
    const r=1.2+Math.random()*4, a=(i/600)*Math.PI*2*10+Math.random()*0.5
    arr[i*3]=Math.cos(a)*r*(0.3+Math.random()*0.7); arr[i*3+1]=Math.sin(a)*r*0.2+(Math.random()-0.5)*1.5; arr[i*3+2]=(Math.random()-0.5)*1.8
  }
  return arr
})()
const GALAXY_FIELD = (() => {
  const arr = new Float32Array(800*3)
  for (let i=0;i<800;i++) { arr[i*3]=(Math.random()-0.5)*26;arr[i*3+1]=(Math.random()-0.5)*14;arr[i*3+2]=(Math.random()-0.5)*12 }
  return arr
})()
const GRID_RING_PTS = (() => {
  const n=128, arr = new Float32Array(n*3)
  for (let i=0;i<n;i++) { const a=(i/n)*Math.PI*2; arr[i*3]=Math.cos(a)*5; arr[i*3+1]=0; arr[i*3+2]=Math.sin(a)*5 }
  return arr
})()

function VisionGalaxy() {
  const spiralRef = useRef()
  const fieldRef  = useRef()

  useFrame(({ clock }) => {
    if (spiralRef.current) spiralRef.current.rotation.y = clock.elapsedTime * 0.05
    if (fieldRef.current)  fieldRef.current.rotation.y  = -clock.elapsedTime * 0.012
  })

  return (
    <group position={[0, 0, -60]}>
      <points ref={spiralRef}>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={600} array={GALAXY_SPIRAL} itemSize={3} /></bufferGeometry>
        <pointsMaterial size={0.03} color={C_CHAMP} transparent opacity={0.8} sizeAttenuation depthWrite={false} />
      </points>
      <points ref={fieldRef}>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={800} array={GALAXY_FIELD} itemSize={3} /></bufferGeometry>
        <pointsMaterial size={0.014} color={C_GOLD} transparent opacity={0.3} sizeAttenuation depthWrite={false} />
      </points>
      <lineLoop>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={128} array={GRID_RING_PTS} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color={C_CHAMP} transparent opacity={0.12} />
      </lineLoop>
      <pointLight position={[0, 1, 2]} intensity={0.4} color={C_CHAMP} />
    </group>
  )
}

/* ══════════════════════════════════════════════════════════════
   AMBIENT PARTICLES — always-on visual continuity layer
══════════════════════════════════════════════════════════════ */
const AMBIENT_PTS = (() => {
  const arr = new Float32Array(1000*3)
  for (let i=0;i<1000;i++) { arr[i*3]=(Math.random()-0.5)*28;arr[i*3+1]=(Math.random()-0.5)*150;arr[i*3+2]=(Math.random()-0.5)*14-5 }
  return arr
})()

function AmbientParticles() {
  const ref = useRef()
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.0025 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={1000} array={AMBIENT_PTS} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.009} color="#4a4a3a" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* ══════════════════════════════════════════════════════════════
   WORLD ASSEMBLY
══════════════════════════════════════════════════════════════ */
function World({ scrollRef }) {
  return (
    <>
      <fog attach="fog" color="#050816" near={20} far={58} />
      <ambientLight intensity={0.05} />
      <pointLight position={[0, 6, 6]}   intensity={0.35} color={C_CHAMP} />
      <pointLight position={[-5,-18,-6]} intensity={0.18} color="#3b82f6" />
      <CameraController scrollRef={scrollRef} />
      <AmbientParticles />
      <NeuralNetwork />
      <DistributedSystem />
      <SystemCategories />
      <BuildPipeline />
      <SystemsGallery />
      <TechEcosystem />
      <VisionGalaxy />
    </>
  )
}

/* ══════════════════════════════════════════════════════════════
   CANVAS
══════════════════════════════════════════════════════════════ */
export default function CinematicScene({ scrollRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <World scrollRef={scrollRef} />
    </Canvas>
  )
}
