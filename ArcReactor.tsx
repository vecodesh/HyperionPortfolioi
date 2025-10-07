import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface ArcReactorProps {
  size?: number
  className?: string
}

export default function ArcReactor({ size = 200, className = '' }: ArcReactorProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Outer Ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-neon-cyan"
        animate={{
          boxShadow: isHovered
            ? '0 0 30px #00ffff, 0 0 60px #00ffff, 0 0 90px #00ffff'
            : '0 0 10px #00ffff, 0 0 20px #00ffff'
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Inner Rings */}
        <div className="absolute inset-2 rounded-full border border-neon-pink opacity-60" />
        <div className="absolute inset-4 rounded-full border border-neon-purple opacity-40" />

        {/* Core Energy Sphere */}
        <motion.div
          className="absolute inset-6 rounded-full bg-gradient-radial from-neon-cyan via-neon-pink to-transparent"
          animate={{
            scale: isHovered ? [1, 1.2, 1] : [1, 1.1, 1],
            opacity: isHovered ? [0.8, 1, 0.8] : [0.6, 0.8, 0.6]
          }}
          transition={{
            duration: isHovered ? 1 : 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Energy Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-neon-cyan rounded-full"
            style={{
              top: '50%',
              left: '50%',
              transformOrigin: '0 0'
            }}
            animate={{
              rotate: 360,
              x: [0, Math.cos(i * 45 * Math.PI / 180) * 60],
              y: [0, Math.sin(i * 45 * Math.PI / 180) * 60],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "linear"
            }}
          />
        ))}

        {/* Pulsing Energy Waves */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-neon-cyan"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.8, 0, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute inset-0 rounded-full border border-neon-pink"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 0, 0.6]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
      </motion.div>

      {/* Holographic Interface Lines */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-2 bg-neon-cyan opacity-60"
            style={{
              top: '10%',
              left: '50%',
              transformOrigin: '0 80px'
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scaleY: [0.5, 1.5, 0.5]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1
            }}
          />
        ))}
      </motion.div>
    </div>
  )
}
