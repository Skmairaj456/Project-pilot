import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const pts = (() => {
  const a = new Float32Array(350 * 3)
  for (let i = 0; i < 350; i++) {
    a[i*3]=(Math.random()-0.5)*22; a[i*3+1]=(Math.random()-0.5)*14; a[i*3+2]=(Math.random()-0.5)*8-4
  }
  return a
})()

function Dots() {
  const ref = useRef()
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.005 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={350} array={pts} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.016} color="#4F7CFF" transparent opacity={0.3} sizeAttenuation depthWrite={false} />
    </points>
  )
}

export default function ContactParticles() {
  return (
    <Canvas camera={{ position:[0,0,8], fov:60 }} dpr={[1,1]}
      gl={{ antialias:false, alpha:true, powerPreference:'low-power' }}
      style={{ background:'transparent' }}>
      <ambientLight intensity={0.05} />
      <Dots />
    </Canvas>
  )
}
