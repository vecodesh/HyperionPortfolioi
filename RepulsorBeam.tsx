import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface RepulsorBeamProps {
  position: [number, number, number]
  direction: [number, number, number]
  intensity?: number
}

export default function RepulsorBeam({ position, direction, intensity = 1 }: RepulsorBeamProps) {
  const beamRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Group>(null)
  const impactRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const isActive = Math.sin(time * 0.5) > 0.5

    if (beamRef.current) {
      beamRef.current.scale.setScalar(isActive ? 1 + Math.sin(time * 5) * 0.2 : 0.8 + Math.sin(time * 2) * 0.2)
      const material = beamRef.current.material as THREE.MeshStandardMaterial
      material.opacity = isActive ? 0.8 + Math.sin(time * 3) * 0.2 : 0.3 + Math.sin(time * 1) * 0.3
    }

    if (glowRef.current) {
      glowRef.current.scale.setScalar(isActive ? 1.5 + Math.sin(time * 6) * 0.5 : 1 + Math.sin(time * 1.5) * 0.2)
      const material = glowRef.current.material as THREE.MeshStandardMaterial
      material.opacity = isActive ? 0.4 + Math.sin(time * 4) * 0.2 : 0.1 + Math.sin(time * 0.8) * 0.2
    }

    if (particlesRef.current) {
      particlesRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh
        const offset = i * 0.2
        mesh.scale.setScalar(Math.sin(time * 2 + offset) * 0.5 + 0.5)
        const material = mesh.material as THREE.MeshStandardMaterial
        material.opacity = Math.sin(time * 2 + offset) * 0.4 + 0.4
      })
    }

    if (impactRef.current) {
      const scale = isActive ? Math.sin(time * 10) * 0.5 + 1 : Math.sin(time * 2) * 0.2 + 0.5
      impactRef.current.scale.setScalar(scale)
      const material = impactRef.current.material as THREE.MeshStandardMaterial
      material.opacity = isActive ? Math.sin(time * 8) * 0.3 + 0.4 : Math.sin(time * 1.5) * 0.1 + 0.1
    }
  })

  return (
    <group position={position}>
      {/* Beam Core */}
      <mesh ref={beamRef}>
        <cylinderGeometry args={[0.02, 0.02, 2, 8]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={intensity * 0.5}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Beam Glow */}
      <mesh ref={glowRef}>
        <cylinderGeometry args={[0.05, 0.05, 2, 8]} />
        <meshStandardMaterial
          color="#ff0080"
          emissive="#ff0080"
          emissiveIntensity={intensity * 0.3}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Energy Particles */}
      <group ref={particlesRef}>
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[0, (i - 2) * 0.4, 0]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial
              color="#8000ff"
              emissive="#8000ff"
              emissiveIntensity={intensity * 0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Impact Effect */}
      <mesh ref={impactRef} position={[0, 1, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color="#00ff80"
          emissive="#00ff80"
          emissiveIntensity={intensity}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  )
}
