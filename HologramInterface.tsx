import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface HologramInterfaceProps {
  className?: string
  text?: string
}

export default function HologramInterface({ className = '', text = 'INITIALIZING...' }: HologramInterfaceProps) {
  const [scanLine, setScanLine] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLine(prev => (prev + 1) % 100)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`relative overflow-hidden rounded-lg bg-black/80 border border-neon-cyan/30 ${className}`}>
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* Holographic Text */}
      <motion.div
        className="relative p-6 text-center"
        animate={{
          textShadow: [
            '0 0 5px #00ffff, 0 0 10px #00ffff',
            '0 0 10px #ff0080, 0 0 20px #ff0080',
            '0 0 5px #00ffff, 0 0 10px #00ffff'
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <motion.h3
          className="text-2xl font-mono text-neon-cyan mb-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {text}
        </motion.h3>

        {/* Data Stream */}
        <div className="flex justify-center space-x-1 mb-4">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 h-8 bg-gradient-to-t from-neon-cyan to-transparent"
              animate={{
                opacity: [0, 1, 0],
                scaleY: [0, 1, 0]
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.1
              }}
            />
          ))}
        </div>

        {/* Status Indicators */}
        <div className="flex justify-center space-x-4">
          {['SYSTEM', 'AI', 'NETWORK', 'SECURITY'].map((label, i) => (
            <motion.div
              key={label}
              className="flex items-center space-x-2"
              animate={{
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3
              }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-neon-green"
                animate={{
                  boxShadow: [
                    '0 0 5px #00ff80',
                    '0 0 10px #00ff80, 0 0 20px #00ff80',
                    '0 0 5px #00ff80'
                  ]
                }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="text-xs font-mono text-neon-cyan">{label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scanning Line */}
      <motion.div
        className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
        style={{ top: `${scanLine}%` }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.1 }}
      />

      {/* Corner Accents */}
      <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-neon-cyan opacity-60" />
      <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-neon-cyan opacity-60" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-neon-cyan opacity-60" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-neon-cyan opacity-60" />

      {/* Energy Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-neon-pink rounded-full"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + i * 15}%`
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.5
          }}
        />
      ))}
    </div>
  )
}
