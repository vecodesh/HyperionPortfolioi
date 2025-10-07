import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { Points, PointMaterial } from '@react-three/drei'

interface PC3DHologramProps {
  reduceMotion?: boolean
}

// Particle system component (reused from Hero3D)
function ParticleField({ reduceMotion }: { reduceMotion: boolean }) {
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
        color="#00ffff"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  )
}

export function PCHologramModel({ reduceMotion }: { reduceMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const screenRef = useRef<THREE.Mesh>(null)
  const scanLineRef = useRef<THREE.Mesh>(null)
  const gradientRef = useRef<THREE.Mesh>(null)
  const leftSoundRefs = useRef<(THREE.Mesh | null)[]>([])
  const rightSoundRefs = useRef<(THREE.Mesh | null)[]>([])
  const networkRefs = useRef<(THREE.Mesh | null)[]>([])
  const laptopScreenRef = useRef<THREE.Group>(null)
  const keyboardRefs = useRef<(THREE.Mesh | null)[]>([])
  const towerFanRefs = useRef<(THREE.Group | null)[]>([])
  const gpuFanRefs = useRef<(THREE.Group | null)[]>([])
  const cpuFanRefs = useRef<(THREE.Group | null)[]>([])

  useFrame((state) => {
    if (reduceMotion) return
    const time = state.clock.elapsedTime

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.3
    }

    // Scan line animation for hologram effect
    if (scanLineRef.current) {
      scanLineRef.current.position.y = Math.sin(time * 2) * 1 + 1  // Move across screen height
    }

    // Screen glow pulse
    if (screenRef.current) {
      const material = screenRef.current.material as THREE.MeshStandardMaterial
      material.emissiveIntensity = 0.8 + Math.sin(time * 3) * 0.2
    }

    // Animated gradient overlay
    if (gradientRef.current) {
      const material = gradientRef.current.material as THREE.MeshBasicMaterial
      material.opacity = 0.2 + Math.sin(time * 0.5) * 0.1
    }

    // Laptop screen hinge animation
    if (laptopScreenRef.current) {
      laptopScreenRef.current.rotation.x = Math.sin(time * 0.5) * 0.1 - 0.2
    }

    // Animate keyboard backlighting
    keyboardRefs.current.forEach((mesh, i) => {
      if (mesh) {
        const material = mesh.material as THREE.MeshStandardMaterial
        material.emissiveIntensity = 0.3 + Math.sin(time * 2 + i * 0.1) * 0.2
      }
    })

    // Animate sound bars
    leftSoundRefs.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.scale.y = 1 + Math.sin(time * 2 + i) * 0.5
      }
    })
    rightSoundRefs.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.scale.y = 1 + Math.sin(time * 2.2 + i) * 0.5
      }
    })

    // Animate network indicators
    networkRefs.current.forEach((mesh, i) => {
      if (mesh) {
        const material = mesh.material as THREE.MeshStandardMaterial
        material.emissiveIntensity = 0.8 + Math.sin(time * 3 + i) * 0.3
      }
    })

    // Animate tower fans
    towerFanRefs.current.forEach((group) => {
      if (group) {
        group.rotation.z += 0.2
      }
    })

    // Animate GPU fans
    gpuFanRefs.current.forEach((group) => {
      if (group) {
        group.rotation.z += 0.15
      }
    })

    // Animate CPU fan
    cpuFanRefs.current.forEach((group) => {
      if (group) {
        group.rotation.z += 0.18
      }
    })
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.8}>
      {/* Desk Surface with edges */}
      <mesh position={[0, -1.8, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 4]} />
        <meshStandardMaterial
          color="#4a4a4a"
          emissive="#4a4a4a"
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
        />
      </mesh>
      {/* Desk edges */}
      <mesh position={[0, -1.8, -0.51]}>
        <boxGeometry args={[5, 0.05, 0.02]} />
        <meshStandardMaterial
          color="#333333"
          emissive="#333333"
          emissiveIntensity={0.2}
          transparent
          opacity={0.5}
        />
      </mesh>
      {/* Desk legs */}
      <mesh position={[-2, -2.3, -0.5]}>
        <boxGeometry args={[0.1, 0.5, 0.1]} />
        <meshStandardMaterial
          color="#333333"
          emissive="#333333"
          emissiveIntensity={0.2}
          transparent
          opacity={0.5}
        />
      </mesh>
      <mesh position={[2, -2.3, -0.5]}>
        <boxGeometry args={[0.1, 0.5, 0.1]} />
        <meshStandardMaterial
          color="#333333"
          emissive="#333333"
          emissiveIntensity={0.2}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Laptop Base */}
      <mesh position={[0, -1.6, 0]}>
        <boxGeometry args={[0.8, 0.05, 0.5]} />
        <meshStandardMaterial
          color="#2a2a2a"
          emissive="#2a2a2a"
          emissiveIntensity={0.05}
          transparent
          opacity={0.95}
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>
      {/* Laptop Base Screws */}
      {[...Array(4)].map((_, i) => (
        <mesh key={`screw-${i}`} position={[-0.3 + (i % 2) * 0.6, -1.575, -0.2 + Math.floor(i / 2) * 0.4]}>
          <cylinderGeometry args={[0.005, 0.005, 0.01, 6]} />
          <meshStandardMaterial
            color="#c0c0c0"
            emissive="#c0c0c0"
            emissiveIntensity={0.1}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      ))}

      {/* Laptop Keyboard Area */}
      <mesh position={[0, -1.55, 0.1]}>
        <boxGeometry args={[0.7, 0.02, 0.4]} />
        <meshStandardMaterial
          color="#333333"
          emissive="#333333"
          emissiveIntensity={0.02}
          transparent
          opacity={0.9}
          roughness={0.5}
          metalness={0.3}
        />
      </mesh>

      {/* Laptop Trackpad */}
      <mesh position={[0, -1.55, -0.15]}>
        <boxGeometry args={[0.15, 0.01, 0.08]} />
        <meshStandardMaterial
          color="#333333"
          emissive="#00ff88"
          emissiveIntensity={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Laptop Hinge */}
      <mesh position={[0, -1.5, 0.25]}>
        <cylinderGeometry args={[0.02, 0.02, 0.05, 8]} />
        <meshStandardMaterial
          color="#666666"
          emissive="#888888"
          emissiveIntensity={0.2}
          roughness={0.5}
          metalness={0.9}
        />
      </mesh>

      {/* Laptop Power Button */}
      <mesh position={[0, -1.55, 0.26]}>
        <cylinderGeometry args={[0.015, 0.015, 0.01, 8]} />
        <meshStandardMaterial
          color="#ff0000"
          emissive="#ff0000"
          emissiveIntensity={0.6}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Laptop Ports */}
      <mesh position={[-0.35, -1.58, 0]}>
        <boxGeometry args={[0.03, 0.02, 0.02]} />
        <meshStandardMaterial
          color="#444444"
          emissive="#666666"
          emissiveIntensity={0.2}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh position={[0.35, -1.58, 0]}>
        <boxGeometry args={[0.03, 0.02, 0.02]} />
        <meshStandardMaterial
          color="#444444"
          emissive="#666666"
          emissiveIntensity={0.2}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Laptop Screen Frame */}
      <group ref={laptopScreenRef}>
        <mesh position={[0, 0.3, 0.09]}>
          <boxGeometry args={[0.75, 0.5, 0.02]} />
          <meshStandardMaterial
            color="#333333"
            emissive="#00ff88"
            emissiveIntensity={0.2}
            transparent
            opacity={0.7}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>

        {/* Laptop Screen */}
        <mesh ref={screenRef} position={[0, 0.3, 0.1]}>
          <planeGeometry args={[0.7, 0.45]} />
          <meshStandardMaterial
            color="#0a0a0a"
            emissive="#00ff88"
            emissiveIntensity={0.4}
            transparent
            opacity={0.8}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Webcam on Laptop Screen */}
      <mesh position={[0, 0.45, 0.11]}>
        <cylinderGeometry args={[0.01, 0.01, 0.005, 8]} />
        <meshStandardMaterial
          color="#333333"
          emissive="#ff0000"
          emissiveIntensity={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Screen reflection */}
      <mesh position={[-0.5, 0.3, 0.105]}>
        <planeGeometry args={[1.2, 0.8]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.1}
          transparent
          opacity={0.1}
          roughness={0.1}
          metalness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Screen UI elements - More Realistic Desktop */}
      {/* Main Code Editor Window */}
      <mesh position={[-0.8, 0.5, 0.105]}>
        <planeGeometry args={[0.6, 0.4]} />
        <meshBasicMaterial
          color="#1e1e1e"
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Code Editor Title Bar */}
      <mesh position={[-0.8, 0.68, 0.106]}>
        <planeGeometry args={[0.6, 0.04]} />
        <meshBasicMaterial color="#2d2d30" transparent opacity={0.95} />
      </mesh>
      {/* Code Editor Content Lines */}
      {[...Array(8)].map((_, i) => (
        <mesh key={`code-line-${i}`} position={[-0.8, 0.45 - i * 0.04, 0.106]}>
          <planeGeometry args={[0.55, 0.015]} />
          <meshBasicMaterial
            color={i === 2 ? "#569cd6" : i === 4 ? "#dcdcaa" : i === 6 ? "#ce9178" : "#d4d4d4"}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

      {/* Terminal Window */}
      <mesh position={[-0.2, 0.5, 0.105]}>
        <planeGeometry args={[0.4, 0.3]} />
        <meshBasicMaterial
          color="#0c0c0c"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Terminal Content */}
      {[...Array(6)].map((_, i) => (
        <mesh key={`terminal-${i}`} position={[-0.2, 0.42 - i * 0.035, 0.106]}>
          <planeGeometry args={[0.35, 0.012]} />
          <meshBasicMaterial
            color={i === 0 ? "#00ff80" : i === 5 ? "#ffff00" : "#cccccc"}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      {/* System Monitor Window */}
      <mesh position={[-0.8, 0.1, 0.105]}>
        <planeGeometry args={[0.3, 0.25]} />
        <meshBasicMaterial
          color="#1a1a1a"
          transparent
          opacity={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* CPU/Memory Bars */}
      {[...Array(4)].map((_, i) => (
        <mesh key={`bar-${i}`} position={[-0.8, 0.15 - i * 0.04, 0.106]}>
          <planeGeometry args={[0.2, 0.015]} />
          <meshBasicMaterial
            color={i === 0 ? "#00ff80" : i === 1 ? "#ffaa00" : i === 2 ? "#ff6b35" : "#ff0080"}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}

      {/* Browser Window */}
      <mesh position={[0.1, 0.1, 0.105]}>
        <planeGeometry args={[0.5, 0.35]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Browser Address Bar */}
      <mesh position={[0.1, 0.32, 0.106]}>
        <planeGeometry args={[0.45, 0.03]} />
        <meshBasicMaterial color="#f0f0f0" transparent opacity={0.95} />
      </mesh>
      {/* Browser Content */}
      <mesh position={[0.1, 0.15, 0.106]}>
        <planeGeometry args={[0.45, 0.15]} />
        <meshBasicMaterial color="#e0e0e0" transparent opacity={0.8} />
      </mesh>

      {/* File Explorer */}
      <mesh position={[-0.3, -0.1, 0.105]}>
        <planeGeometry args={[0.4, 0.2]} />
        <meshBasicMaterial
          color="#2b2b2b"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* File Icons */}
      {[...Array(6)].map((_, i) => (
        <mesh key={`file-${i}`} position={[-0.35 + (i % 3) * 0.12, -0.05 - Math.floor(i / 3) * 0.06, 0.106]}>
          <planeGeometry args={[0.03, 0.04]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#0078d4" : i % 3 === 1 ? "#ffaa00" : "#00ff80"}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      {/* Mouse Cursor on Screen */}
      <mesh position={[-0.1, 0.0, 0.107]}>
        <planeGeometry args={[0.02, 0.03]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
      </mesh>

      {/* Taskbar at bottom of screen */}
      <mesh position={[-0.5, -0.5, 0.102]}>
        <planeGeometry args={[1.2, 0.08]} />
        <meshBasicMaterial color="#1a1a1a" transparent opacity={0.9} />
      </mesh>
      {/* Start menu button */}
      <mesh position={[-0.9, -0.5, 0.103]}>
        <planeGeometry args={[0.06, 0.06]} />
        <meshBasicMaterial color="#0078d4" transparent opacity={0.9} />
      </mesh>
      {/* Taskbar icons */}
      {[...Array(4)].map((_, i) => (
        <mesh key={`icon-${i}`} position={[-0.75 + i * 0.15, -0.5, 0.103]}>
          <planeGeometry args={[0.04, 0.04]} />
          <meshBasicMaterial color="#00ff80" transparent opacity={0.8} />
        </mesh>
      ))}
      {/* Clock/notification area */}
      <mesh position={[0.3, -0.5, 0.103]}>
        <planeGeometry args={[0.15, 0.06]} />
        <meshBasicMaterial color="#333333" transparent opacity={0.8} />
      </mesh>
      {/* Notification icons */}
      {[...Array(3)].map((_, i) => (
        <mesh key={`notif-${i}`} position={[0.35 + i * 0.03, -0.5, 0.104]}>
          <planeGeometry args={[0.02, 0.02]} />
          <meshBasicMaterial color="#ffaa00" transparent opacity={0.9} />
        </mesh>
      ))}

      {/* Screen gradient overlay for sunset effect (animated) */}
      <mesh ref={gradientRef} position={[-0.5, 0.3, 0.106]}>
        <planeGeometry args={[1.2, 0.8]} />
        <meshBasicMaterial
          color="#ff6b35"
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Scan Line on Screen */}
      <mesh ref={scanLineRef} position={[-0.5, 0.3, 0.11]}>
        <planeGeometry args={[1.2, 0.03]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>

      {/* Speakers with grilles and sound visualization (left and right, taller) */}
      <mesh position={[-1.5, -1.2, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.5, 20]} />
        <meshStandardMaterial
          color="#222222"
          emissive="#222222"
          emissiveIntensity={0.05}
          transparent
          opacity={0.7}
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>
      <mesh position={[-1.5, -1.2, 0.185]}>
        <cylinderGeometry args={[0.16, 0.16, 0.03, 20]} />
        <meshStandardMaterial
          color="#111111"
          emissive="#111111"
          emissiveIntensity={0.02}
          transparent
          opacity={0.8}
          roughness={0.7}
          metalness={0.2}
        />
      </mesh>
      {/* Left Speaker Dust Filter */}
      <mesh position={[-1.5, -1.2, 0.19]}>
        <circleGeometry args={[0.15, 16]} />
        <meshStandardMaterial
          color="#666666"
          transparent
          opacity={0.3}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      {/* Left Speaker Sound Bars */}
      {[...Array(5)].map((_, i) => (
        <mesh key={`left-sound-${i}`} ref={(el) => (leftSoundRefs.current[i] = el)} position={[-1.5, -0.8 + i * 0.08, 0.19]}>
          <boxGeometry args={[0.03, 0.04, 0.01]} />
          <meshStandardMaterial
            color="#00ff80"
            emissive="#00ff80"
            emissiveIntensity={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      <mesh position={[1.0, -1.2, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.5, 20]} />
        <meshStandardMaterial
          color="#222222"
          emissive="#222222"
          emissiveIntensity={0.05}
          transparent
          opacity={0.7}
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>
      <mesh position={[1.0, -1.2, 0.185]}>
        <cylinderGeometry args={[0.16, 0.16, 0.03, 20]} />
        <meshStandardMaterial
          color="#111111"
          emissive="#111111"
          emissiveIntensity={0.02}
          transparent
          opacity={0.8}
          roughness={0.7}
          metalness={0.2}
        />
      </mesh>
      {/* Right Speaker Dust Filter */}
      <mesh position={[1.0, -1.2, 0.19]}>
        <circleGeometry args={[0.15, 16]} />
        <meshStandardMaterial
          color="#666666"
          transparent
          opacity={0.3}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      {/* Right Speaker Sound Bars */}
      {[...Array(5)].map((_, i) => (
        <mesh key={`right-sound-${i}`} ref={(el) => (rightSoundRefs.current[i] = el)} position={[1.0, -0.8 + i * 0.08, 0.19]}>
          <boxGeometry args={[0.03, 0.04, 0.01]} />
          <meshStandardMaterial
            color="#00ff80"
            emissive="#00ff80"
            emissiveIntensity={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      {/* Keyboard with keys grid and cable */}
      <mesh position={[-0.6, -1.6, 0]}>
        <boxGeometry args={[0.9, 0.08, 0.28]} />
        <meshStandardMaterial
          color="#222222"
          emissive="#00ff88"
          emissiveIntensity={0.1}
          transparent
          opacity={0.7}
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>
      {/* Keyboard keys (more detailed, spacebar) */}
      {[...Array(4)].map((_, row) => (
        [...Array(7)].map((_, col) => {
          const isSpacebar = row === 3 && col > 2 && col < 6;
          const keyPos: [number, number, number] = [-0.6 + col * 0.11 - 0.33, -1.6, 0.14];
          return (
            <group key={`key-${row}-${col}`} position={keyPos}>
              <mesh>
                <boxGeometry args={isSpacebar ? [0.4, 0.06, 0.02] : [0.09, 0.06, 0.02]} />
                <meshStandardMaterial
                  color="#444444"
                  emissive="#00ff88"
                  emissiveIntensity={0.1}
                  transparent
                  opacity={0.8}
                  roughness={0.7}
                  metalness={0.2}
                />
              </mesh>
              {/* Key labels (minute details) */}
              {!isSpacebar && (
                <mesh position={[0, 0.03, 0.01]}>
                  <planeGeometry args={[0.04, 0.03]} />
                  <meshBasicMaterial
                    color="#ffffff"
                    transparent
                    opacity={0.9}
                  />
                </mesh>
              )}
            </group>
          );
        })
      ))}
      {/* Keyboard cable */}
      <mesh position={[-1.0, -1.6, 0.14]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.008, 0.008, 0.3, 8]} />
        <meshStandardMaterial
          color="#444444"
          emissive="#666666"
          emissiveIntensity={0.1}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Keyboard cable plug */}
      <group position={[-1.3, -1.6, 0.14]}>
        <mesh>
          <boxGeometry args={[0.03, 0.06, 0.015]} />
          <meshStandardMaterial
            color="#666666"
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <cylinderGeometry args={[0.015, 0.015, 0.02, 8]} />
          <meshStandardMaterial
            color="#444444"
            emissive="#00ff88"
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* Mouse pad */}
      <mesh position={[0.3, -1.7, 0.19]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.3, 0.25]} />
        <meshStandardMaterial
          color="#333333"
          emissive="#333333"
          emissiveIntensity={0.2}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Mouse with button and wheel */}
      <mesh position={[0.3, -1.6, 0.2]}>
        <boxGeometry args={[0.18, 0.08, 0.12]} />
        <meshStandardMaterial
          color="#222222"
          emissive="#00ff88"
          emissiveIntensity={0.1}
          transparent
          opacity={0.6}
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>
      {/* Mouse button */}
      <mesh position={[0.3, -1.6, 0.22]}>
        <boxGeometry args={[0.1, 0.04, 0.02]} />
        <meshStandardMaterial
          color="#6600cc"
          emissive="#6600cc"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Mouse wheel */}
      <mesh position={[0.3, -1.62, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 8]} />
        <meshStandardMaterial
          color="#6600cc"
          emissive="#6600cc"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Mouse cable */}
      <mesh position={[0.5, -1.65, 0.21]} rotation={[0, Math.PI / 6, 0]}>
        <cylinderGeometry args={[0.006, 0.006, 0.4, 8]} />
        <meshStandardMaterial
          color="#444444"
          emissive="#666666"
          emissiveIntensity={0.1}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Mouse cable plug */}
      <group position={[0.8, -1.65, 0.21]}>
        <mesh rotation={[0, -Math.PI / 6, 0]}>
          <boxGeometry args={[0.03, 0.06, 0.015]} />
          <meshStandardMaterial
            color="#666666"
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
        <mesh position={[0, 0, 0.02]} rotation={[0, -Math.PI / 6, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.02, 8]} />
          <meshStandardMaterial
            color="#444444"
            emissive="#00ff88"
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* Multiple Cables (bundled) */}
      <group position={[0, -1.8, 0.1]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 1.0, 8]} />
          <meshStandardMaterial
            color="#444444"
            emissive="#666666"
            emissiveIntensity={0.1}
            transparent
            opacity={0.5}
          />
        </mesh>
        {/* Cable branches */}
        <mesh position={[0.5, 0, 0]} rotation={[0, Math.PI / 4, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.5, 8]} />
          <meshStandardMaterial
            color="#444444"
            emissive="#666666"
            emissiveIntensity={0.1}
            transparent
            opacity={0.5}
          />
        </mesh>
        <mesh position={[-0.5, 0, 0]} rotation={[0, -Math.PI / 4, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.5, 8]} />
          <meshStandardMaterial
            color="#444444"
            emissive="#666666"
            emissiveIntensity={0.1}
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>

      {/* Cable plugs for bundled cables */}
      <group position={[0.5, -1.8, 0.1]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.03, 0.03, 0.02]} />
          <meshStandardMaterial
            color="#666666"
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
      </group>

      {/* Power cable from PSU to wall */}
      <mesh position={[1.8, -0.8, -0.15]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.008, 0.008, 0.8, 8]} />
        <meshStandardMaterial
          color="#000000"
          emissive="#333333"
          emissiveIntensity={0.1}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Power cable plug */}
      <group position={[2.5, -0.8, -0.15]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.04, 0.03, 0.02]} />
          <meshStandardMaterial
            color="#000000"
            roughness={0.4}
            metalness={0.7}
          />
        </mesh>
        <mesh position={[0, 0, 0.01]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.03, 8]} />
          <meshStandardMaterial
            color="#333333"
            emissive="#ff0000"
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* HDMI cable from GPU to monitor */}
      <mesh position={[1.5, 0.4, 0.05]} rotation={[0, Math.PI / 6, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 1.2, 8]} />
        <meshStandardMaterial
          color="#444444"
          emissive="#666666"
          emissiveIntensity={0.1}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* HDMI plugs */}
      <group position={[1.5, 0.4, 0.05]}>
        <mesh rotation={[0, -Math.PI / 6, 0]}>
          <boxGeometry args={[0.02, 0.015, 0.03]} />
          <meshStandardMaterial
            color="#666666"
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      </group>
      <group position={[-0.5, 0.3, 0.1]}>
        <mesh rotation={[0, Math.PI / 6, 0]}>
          <boxGeometry args={[0.02, 0.015, 0.03]} />
          <meshStandardMaterial
            color="#666666"
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      </group>

      {/* Headset on desk */}
      <mesh position={[-1.8, -1.4, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.02, 16]} />
        <meshStandardMaterial
          color="#222222"
          emissive="#ffaa00"
          emissiveIntensity={0.2}
          transparent
          opacity={0.7}
          roughness={0.5}
          metalness={0.4}
        />
      </mesh>
      {/* Headset band */}
      <mesh position={[-1.8, -1.3, 0]}>
        <torusGeometry args={[0.12, 0.02, 8, 16]} />
        <meshStandardMaterial
          color="#444444"
          emissive="#ffaa00"
          emissiveIntensity={0.1}
          transparent
          opacity={0.6}
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>

      {/* Headset ear cushions */}
      <mesh position={[-1.8, -1.5, 0.08]}>
        <torusGeometry args={[0.1, 0.03, 8, 16]} />
        <meshStandardMaterial
          color="#111111"
          emissive="#ffaa00"
          emissiveIntensity={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>
      <mesh position={[-1.8, -1.3, -0.08]}>
        <torusGeometry args={[0.1, 0.03, 8, 16]} />
        <meshStandardMaterial
          color="#111111"
          emissive="#ffaa00"
          emissiveIntensity={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* External USB drive */}
      <mesh position={[0.8, -1.5, 0.1]}>
        <boxGeometry args={[0.06, 0.03, 0.08]} />
        <meshStandardMaterial
          color="#1a1a1a"
          emissive="#00ff88"
          emissiveIntensity={0.3}
          transparent
          opacity={0.8}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* USB drive LED */}
      <mesh position={[0.85, -1.5, 0.11]}>
        <cylinderGeometry args={[0.005, 0.005, 0.01, 8]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00ff88"
          emissiveIntensity={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* PC Tower with Internal Components */}
      <group position={[1.5, -1.2, 0]}>
        {/* Tower Case */}
        <mesh>
          <boxGeometry args={[0.4, 0.8, 0.3]} />
          <meshStandardMaterial
            color="#1a1a1a"
            emissive="#00ff88"
            emissiveIntensity={0.1}
            transparent
            opacity={0.6}
            roughness={0.4}
            metalness={0.5}
          />
        </mesh>
        {/* Side Panel (Transparent for internals visibility) */}
        <mesh position={[-0.205, 0, 0]}>
          <planeGeometry args={[0.4, 0.8]} />
          <meshStandardMaterial
            color="#000000"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Front Panel with I/O */}
        <mesh position={[0, 0, 0.155]}>
          <planeGeometry args={[0.4, 0.8]} />
          <meshStandardMaterial
            color="#333333"
            emissive="#666666"
            emissiveIntensity={0.2}
            transparent
            opacity={0.8}
          />
        </mesh>
        {/* Power Button on Front */}
        <mesh position={[0, 0.1, 0.16]}>
          <cylinderGeometry args={[0.02, 0.02, 0.02, 8]} />
          <meshStandardMaterial
            color="#ff0000"
            emissive="#ff0000"
            emissiveIntensity={0.6}
            transparent
            opacity={0.9}
          />
        </mesh>
        {/* USB Ports on Front */}
        {[...Array(2)].map((_, i) => (
          <mesh key={`front-usb-${i}`} position={[-0.05 + i * 0.1, -0.2, 0.16]}>
            <boxGeometry args={[0.015, 0.02, 0.01]} />
            <meshStandardMaterial
              color="#444444"
              emissive="#00ff88"
              emissiveIntensity={0.3}
            />
          </mesh>
        ))}

        {/* Internal Motherboard */}
        <mesh position={[0, 0, 0.05]} rotation={[0, 0, Math.PI / 2]}>
          <planeGeometry args={[0.35, 0.6]} />
          <meshStandardMaterial
            color="#2d2d2d"
            emissive="#00aaff"
            emissiveIntensity={0.4}
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* CPU */}
        <mesh position={[0, 0.2, 0.06]}>
          <boxGeometry args={[0.08, 0.03, 0.08]} />
          <meshStandardMaterial
            color="#c0c0c0"
            emissive="#ffaa00"
            emissiveIntensity={0.5}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
        {/* CPU Heat Sink */}
        <mesh position={[0, 0.25, 0.06]}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial
            color="#666666"
            emissive="#ffaa00"
            emissiveIntensity={0.2}
            roughness={0.6}
            metalness={0.4}
          />
        </mesh>

        {/* CPU Fan */}
        <group ref={(el) => (cpuFanRefs.current[0] = el)}>
          <mesh position={[0, 0.25, 0.06]}>
            <cylinderGeometry args={[0.05, 0.05, 0.01, 12]} />
            <meshStandardMaterial
              color="#333333"
              emissive="#00ff88"
              emissiveIntensity={0.3}
            />
          </mesh>
          {/* Fan Blades */}
          {[...Array(4)].map((_, i) => (
            <mesh key={`cpu-blade-${i}`} position={[0, 0, 0.065]} rotation={[0, 0, i * (Math.PI / 2)]}>
              <boxGeometry args={[0.08, 0.002, 0.02]} />
              <meshStandardMaterial
                color="#444444"
                emissive="#00ff88"
                emissiveIntensity={0.2}
              />
            </mesh>
          ))}
        </group>

        {/* GPU */}
        <mesh position={[0, -0.1, 0.08]}>
          <boxGeometry args={[0.25, 0.06, 0.08]} />
          <meshStandardMaterial
            color="#4d4d4d"
            emissive="#ff0080"
            emissiveIntensity={0.4}
            roughness={0.4}
            metalness={0.7}
          />
        </mesh>
        {/* GPU Fans */}
        {[...Array(2)].map((_, i) => (
          <group key={`gpu-fan-${i}`} ref={(el) => (gpuFanRefs.current[i] = el)} position={[-0.05 + i * 0.1, -0.1, 0.085]}>
            <mesh>
              <cylinderGeometry args={[0.03, 0.03, 0.01, 12]} />
              <meshStandardMaterial
                color="#333333"
                emissive="#ff0080"
                emissiveIntensity={0.3}
              />
            </mesh>
            {/* Fan Blades */}
            {[...Array(4)].map((_, j) => (
              <mesh key={`gpu-blade-${i}-${j}`} position={[0, 0, 0.015]} rotation={[0, 0, j * (Math.PI / 2)]}>
                <boxGeometry args={[0.05, 0.002, 0.015]} />
                <meshStandardMaterial
                  color="#444444"
                  emissive="#ff0080"
                  emissiveIntensity={0.2}
                />
              </mesh>
            ))}
          </group>
        ))}

        {/* RAM Sticks */}
        {[...Array(2)].map((_, i) => (
          <mesh key={`ram-${i}`} position={[-0.1 + i * 0.2, 0.1, 0.06]}>
            <boxGeometry args={[0.06, 0.04, 0.08]} />
            <meshStandardMaterial
              color="#0080ff"
              emissive="#0080ff"
              emissiveIntensity={0.6}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}

        {/* Internal Cables */}
        {[...Array(3)].map((_, i) => (
          <mesh key={`internal-cable-${i}`} position={[0.1 * (i - 1), 0, 0.07]} rotation={[0, 0, Math.PI / 4]}>
            <cylinderGeometry args={[0.005, 0.005, 0.15, 8]} />
            <meshStandardMaterial
              color="#444444"
              emissive="#666666"
              emissiveIntensity={0.1}
              transparent
              opacity={0.5}
            />
          </mesh>
        ))}

        {/* Case Fans (Tower Fans) */}
        {[...Array(3)].map((_, i) => (
          <group key={`tower-fan-${i}`} ref={(el) => (towerFanRefs.current[i] = el)} position={[0, 0.3 - i * 0.3, 0.15]}>
            <mesh>
              <cylinderGeometry args={[0.06, 0.06, 0.01, 12]} />
              <meshStandardMaterial
                color="#333333"
                emissive="#00ff88"
                emissiveIntensity={0.3}
              />
            </mesh>
            {/* Fan Blades */}
            {[...Array(4)].map((_, j) => (
              <mesh key={`tower-blade-${i}-${j}`} position={[0, 0, 0.015]} rotation={[0, 0, j * (Math.PI / 2)]}>
                <boxGeometry args={[0.07, 0.002, 0.02]} />
                <meshStandardMaterial
                  color="#444444"
                  emissive="#00ff88"
                  emissiveIntensity={0.2}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Router/WiFi device with network activity */}
      <mesh position={[2.2, -1.4, 0]}>
        <boxGeometry args={[0.12, 0.08, 0.06]} />
        <meshStandardMaterial
          color="#222222"
          emissive="#222222"
          emissiveIntensity={0.05}
          transparent
          opacity={0.7}
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>
      {/* Router Dust Filters on sides */}
      <mesh position={[2.2, -1.4, 0.035]}>
        <planeGeometry args={[0.11, 0.07]} />
        <meshStandardMaterial
          color="#666666"
          transparent
          opacity={0.3}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[2.2, -1.4, -0.035]}>
        <planeGeometry args={[0.11, 0.07]} />
        <meshStandardMaterial
          color="#666666"
          transparent
          opacity={0.3}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      {/* Router antennas with signal waves */}
      {[...Array(2)].map((_, i) => (
        <mesh key={`antenna-${i}`} position={[2.2 + i * 0.04 - 0.02, -1.3, 0]}>
          <cylinderGeometry args={[0.005, 0.005, 0.15, 8]} />
          <meshStandardMaterial
            color="#444444"
            emissive="#ff0080"
            emissiveIntensity={0.4}
            transparent
            opacity={0.9}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Antenna bases */}
      {[...Array(2)].map((_, i) => (
        <mesh key={`antenna-base-${i}`} position={[2.2 + i * 0.04 - 0.02, -1.35, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.01, 8]} />
          <meshStandardMaterial
            color="#333333"
            emissive="#ff0080"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
      {/* Network activity indicators */}
      {[...Array(4)].map((_, i) => (
        <mesh key={`network-${i}`} ref={(el) => (networkRefs.current[i] = el)} position={[2.2 + (i % 2) * 0.04 - 0.02, -1.42, 0.03 + Math.floor(i / 2) * 0.02]}>
          <cylinderGeometry args={[0.008, 0.008, 0.005, 8]} />
          <meshStandardMaterial
            color={i === 0 ? "#00ff00" : i === 1 ? "#ffaa00" : i === 2 ? "#ff6b35" : "#ff0080"}
            emissive={i === 0 ? "#00ff00" : i === 1 ? "#ffaa00" : i === 2 ? "#ff6b35" : "#ff0080"}
            emissiveIntensity={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
      {/* WiFi signal waves */}
      {[...Array(3)].map((_, i) => (
        <mesh key={`wifi-wave-${i}`} position={[2.2, -1.3, 0.16 + i * 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.08 + i * 0.03, 0.005, 8, 16]} />
          <meshStandardMaterial
            color="#00aaff"
            emissive="#00aaff"
            emissiveIntensity={0.6 - i * 0.2}
            transparent
            opacity={0.4 - i * 0.1}
          />
        </mesh>
      ))}

      {/* Hologram Floating Particles on Components */}
      {['tower', 'monitor', 'keyboard', 'mouse'].map((type) => {
        const positions = new Float32Array(50 * 3);
        for (let i = 0; i < 50; i++) {
          let pos: [number, number, number];
          if (type === 'tower') {
            pos = [1.5 + (Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 0.2];
          } else if (type === 'monitor') {
            pos = [-0.5 + (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.5, 0.1 + Math.random() * 0.1];
          } else if (type === 'keyboard') {
            pos = [-0.6 + (Math.random() - 0.5) * 0.2, -1.6, 0.14 + Math.random() * 0.05];
          } else { // mouse
            pos = [0.3 + (Math.random() - 0.5) * 0.1, -1.6, 0.2 + Math.random() * 0.05];
          }
          positions.set(pos, i * 3);
        }
        return (
          <Points key={type} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
              transparent
              color="#00ff88"
              size={0.005}
              sizeAttenuation={true}
              depthWrite={false}
              opacity={0.6}
            />
          </Points>
        );
      })}

      {/* Data Flow Particles between Components */}
      {[
        // Tower to Monitor (HDMI)
        { from: [1.5, 0.4, 0.05], to: [-0.5, 0.3, 0.1], color: "#00ff88" },
        // Tower to Keyboard (USB)
        { from: [1.5, 0.2, 0.19], to: [-0.6, -1.6, 0.14], color: "#00ff88" },
        // Tower to Mouse (USB)
        { from: [1.5, 0.0, 0.19], to: [0.3, -1.6, 0.2], color: "#00ff88" },
        // Tower to Router (Ethernet)
        { from: [1.5, -0.2, 0.19], to: [2.2, -1.4, 0], color: "#ffaa00" },
        // Keyboard to Tower
        { from: [-0.6, -1.6, 0.14], to: [1.5, 0.2, 0.19], color: "#00ff88" },
        // Mouse to Tower
        { from: [0.3, -1.6, 0.2], to: [1.5, 0.0, 0.19], color: "#00ff88" },
        // Router to Tower
        { from: [2.2, -1.4, 0], to: [1.5, -0.2, 0.19], color: "#ffaa00" },
      ].map((flow, flowIndex) => {
        const positions = new Float32Array(20 * 3);
        for (let i = 0; i < 20; i++) {
          const t = i / 19;
          const x = flow.from[0] + (flow.to[0] - flow.from[0]) * t;
          const y = flow.from[1] + (flow.to[1] - flow.from[1]) * t;
          const z = flow.from[2] + (flow.to[2] - flow.from[2]) * t;
          positions.set([x, y, z], i * 3);
        }
        return (
          <Points key={`flow-${flowIndex}`} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
              transparent
              color={flow.color}
              size={0.008}
              sizeAttenuation={true}
              depthWrite={false}
              opacity={0.5}
            />
          </Points>
        );
      })}

      {/* Hologram Rings around PC */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[0, 0, 0]} rotation={[0, 0, (i * Math.PI) / 2.5]}>
          <torusGeometry args={[2.5 + i * 0.5, 0.05, 8, 32]} />
          <meshStandardMaterial
            color="#00ff88"
            emissive="#00ff88"
            emissiveIntensity={0.3}
            transparent
            opacity={0.1 + i * 0.05}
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

export default function PC3DHologram({ reduceMotion = false }: PC3DHologramProps) {
  return (
    <div className="w-full h-[80vh] relative">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        {/* Lighting setup */}
        <ambientLight intensity={0.5} color="#ffffff" />
        <directionalLight
          position={[10, 10, 5]}
          intensity={0.8}
          color="#00ff88"
          castShadow
        />
        <pointLight
          position={[-10, -10, -5]}
          intensity={0.4}
          color="#ffaa00"
        />
        <spotLight
          position={[0, 10, 0]}
          intensity={0.6}
          color="#00ff88"
          angle={0.6}
          penumbra={1}
        />

        {/* Scene Components */}
        <ParticleField reduceMotion={reduceMotion} />
        <PCHologramModel reduceMotion={reduceMotion} />
        <CameraController reduceMotion={reduceMotion} />
      </Canvas>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />
    </div>
  )
}
