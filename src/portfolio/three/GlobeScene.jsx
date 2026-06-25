import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  )
}

function LocationPin({ location, radius, onHover, isHovered }) {
  const pos = useMemo(() => latLngToVector3(location.lat, location.lng, radius), [location, radius])
  const pulseRef = useRef()
  const ringRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (pulseRef.current) {
      pulseRef.current.scale.setScalar(1 + Math.sin(t * 3) * 0.3)
      pulseRef.current.material.opacity = isHovered ? 0.9 : 0.5 + Math.sin(t * 3) * 0.2
    }
    if (ringRef.current) {
      ringRef.current.scale.setScalar(1 + ((t * 0.5) % 1) * 0.8)
      ringRef.current.material.opacity = 0.4 - ((t * 0.5) % 1) * 0.4
    }
  })

  return (
    <group position={pos}>
      <mesh
        ref={pulseRef}
        onPointerOver={() => onHover(location.id)}
        onPointerOut={() => onHover(null)}
      >
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.7} />
      </mesh>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.06, 0.08, 32]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export default function GlobeScene({ locations, mouse, onHoverLocation, hoveredId }) {
  const globeRef = useRef()

  useFrame((state) => {
    if (!globeRef.current) return
    globeRef.current.rotation.y = state.clock.elapsedTime * 0.08 + (mouse?.x ?? 0) * 0.3
  })

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 3, 5]} intensity={1} color="#3b82f6" />
      <group ref={globeRef}>
        <mesh>
          <sphereGeometry args={[1.8, 64, 64]} />
          <meshStandardMaterial
            color="#0a1628"
            emissive="#1e3a5f"
            emissiveIntensity={0.15}
            metalness={0.6}
            roughness={0.7}
            wireframe={false}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.82, 32, 32]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.06} wireframe />
        </mesh>
        {locations.map((loc) => (
          <LocationPin
            key={loc.id}
            location={loc}
            radius={1.85}
            onHover={onHoverLocation}
            isHovered={hoveredId === loc.id}
          />
        ))}
      </group>
    </>
  )
}
