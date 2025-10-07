


import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { Points, PointMaterial } from '@react-three/drei'
import RepulsorBeam from './RepulsorBeam'

interface Hero3DProps {
  reduceMotion?: boolean
  slideIndex?: number
}

// Particle system component
function ParticleField({ reduceMotion, slideIndex }: { reduceMotion: boolean, slideIndex: number }) {
  const ref = useRef<THREE.Points>(null)

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(5000 * 3)

    for (let i = 0; i < 5000; i++) {
      positions.set([
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
      ], i * 3)
    }

    return positions
  }, [])

  const colors = ['#00ffff', '#ff0080', '#00ff80']
  const color = colors[slideIndex % colors.length]

  useFrame((state) => {
    if (reduceMotion) return
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
      ref.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <Points ref={ref} positions={particlesPosition} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  )
}


function IronmanElements({ reduceMotion }: { reduceMotion: boolean }) {
  const energyFieldRef = useRef<THREE.Mesh>(null)
  const hologramRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (reduceMotion) return
    const time = state.clock.elapsedTime

    if (energyFieldRef.current) {
      energyFieldRef.current.rotation.y = time * 0.2
      energyFieldRef.current.rotation.x = Math.sin(time * 0.5) * 0.1
      energyFieldRef.current.scale.setScalar(1 + Math.sin(time * 1.5) * 0.1)
    }

    if (hologramRef.current) {
      hologramRef.current.rotation.z = time * 0.3
      hologramRef.current.position.y = Math.sin(time * 2) * 0.2
      hologramRef.current.scale.setScalar(0.8 + Math.sin(time * 3) * 0.1)
    }
  })

  return (
    <group>
      {/* Repulsor Beams */}
      <RepulsorBeam position={[2, 1, 0]} direction={[0, 1, 0]} intensity={1.2} />
      <RepulsorBeam position={[-2, -1, 1]} direction={[0, -1, 0]} intensity={0.8} />
      <RepulsorBeam position={[0, 2, -1]} direction={[0, 0, 1]} intensity={1} />
      <RepulsorBeam position={[1.5, -1.5, 0.5]} direction={[1, 0, 0]} intensity={0.9} />

      {/* Energy Field Sphere */}
      <mesh ref={energyFieldRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={0.2}
          transparent
          opacity={0.1}
          wireframe
        />
      </mesh>

      {/* Holographic Projection */}
      <mesh ref={hologramRef} position={[-1, 0.5, 1]}>
        <planeGeometry args={[2, 2]} />
        <meshStandardMaterial
          color="#ff0080"
          emissive="#ff0080"
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Arc Reactor Core */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
        <meshStandardMaterial
          color="#00ff80"
          emissive="#00ff80"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Energy Rings */}
      {[...Array(3)].map((_, i) => (
        <mesh key={i} position={[0, 0, 0]} rotation={[0, 0, (i * Math.PI) / 3]}>
          <torusGeometry args={[1 + i * 0.5, 0.02, 8, 32]} />
          <meshStandardMaterial
            color="#8000ff"
            emissive="#8000ff"
            emissiveIntensity={0.4}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  )
}

function CameraController({ reduceMotion }: { reduceMotion: boolean }) {
  const { camera } = useThree()

  useEffect(() => {
    if (reduceMotion) return
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = -(event.clientY / window.innerHeight) * 2 + 1

      camera.position.x = x * 0.5
      camera.position.y = y * 0.5
      camera.lookAt(0, 0, 0)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [camera, reduceMotion])

  return null
}

export default function Hero3D({ reduceMotion = false, slideIndex = 0 }: Hero3DProps) {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        {/* Enhanced lighting setup */}
        <ambientLight intensity={0.4} color="#00ffff" />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          color="#ff0080"
          castShadow
        />
        <pointLight
          position={[-10, -10, -5]}
          intensity={0.5}
          color="#8000ff"
        />
        <spotLight
          position={[0, 10, 0]}
          intensity={0.8}
          color="#00ff80"
          angle={0.6}
          penumbra={1}
        />

        {/* 3D Scene Components */}
        <ParticleField reduceMotion={reduceMotion} slideIndex={slideIndex} />
        <IronmanElements reduceMotion={reduceMotion} />
        <CameraController reduceMotion={reduceMotion} />

        {/* Post-processing effects would go here with react-postprocessing */}
      </Canvas>

      {/* Overlay gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />
    </div>
  )
}

