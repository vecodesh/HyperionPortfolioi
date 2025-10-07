import React, { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'

// Simplified 3D Butterfly/Wing Component
function ButterflyWings() {
  const leftWingRef = useRef<THREE.Mesh>(null)
  const rightWingRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    if (leftWingRef.current && rightWingRef.current) {
      // Gentle floating animation
      leftWingRef.current.rotation.y = Math.sin(time * 0.5) * 0.2
      leftWingRef.current.rotation.z = Math.sin(time * 0.3) * 0.1
      leftWingRef.current.position.y = Math.sin(time * 0.4) * 0.1
      
      rightWingRef.current.rotation.y = -Math.sin(time * 0.5) * 0.2
      rightWingRef.current.rotation.z = -Math.sin(time * 0.3) * 0.1
      rightWingRef.current.position.y = Math.sin(time * 0.4 + Math.PI) * 0.1
    }
  })

  return (
    <group>
      {/* Left Wing */}
      <mesh ref={leftWingRef} position={[-1.2, 0, 0]} rotation={[0, 0, 0.3]}>
        <planeGeometry args={[2, 3]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          transparent
          opacity={0.7}
          distort={0.4}
          speed={2}
          roughness={0}
          metalness={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Right Wing */}
      <mesh ref={rightWingRef} position={[1.2, 0, 0]} rotation={[0, 0, -0.3]}>
        <planeGeometry args={[2, 3]} />
        <MeshDistortMaterial
          color="#06b6d4"
          transparent
          opacity={0.7}
          distort={0.4}
          speed={2}
          roughness={0}
          metalness={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Center Body */}
      <mesh position={[0, 0, 0.1]}>
        <cylinderGeometry args={[0.05, 0.05, 2]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={1}
          roughness={0}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  )
}

// Main 3D Scene
function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#8b5cf6" />
      <pointLight position={[-5, -5, -5]} intensity={0.8} color="#06b6d4" />
      <spotLight
        position={[0, 0, 10]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        color="#ffffff"
      />
      
      <ButterflyWings />
    </Canvas>
  )
}

// Design Section Component
export default function Design3D() {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-6xl md:text-7xl lg:text-8xl font-light text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Design
            </motion.h1>

            <motion.div
              className="space-y-4 text-lg md:text-xl text-gray-300 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p>Intelligent design is the essence of nature;</p>
              <p>that's our inspiration in crafting</p>
              <p>tomorrow's tech realm</p>
            </motion.div>

            <motion.a
              href="/services/design"
              className="inline-flex items-center gap-3 text-white hover:text-purple-400 font-medium text-lg transition-colors group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ x: 10 }}
            >
              Learn more
              <svg 
                className="w-6 h-6 transition-transform group-hover:translate-x-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Right 3D Element */}
          <motion.div
            className="relative h-[600px] w-full"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Scene3D />
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-transparent to-cyan-500/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
      <div className="absolute bottom-20 left-10 w-1 h-1 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/3 left-20 w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
    </section>
  )
}
