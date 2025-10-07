import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface IridescentElementProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'butterfly' | 'orb' | 'crystal' | 'wave'
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center'
}

export default function IridescentElements({ 
  className = '', 
  size = 'md',
  variant = 'butterfly',
  position = 'center'
}: IridescentElementProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  // Check for reduced motion preference
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const sizeClasses = {
    sm: 'w-12 h-12 sm:w-16 sm:h-16',
    md: 'w-20 h-20 sm:w-32 sm:h-32',
    lg: 'w-32 h-32 sm:w-48 sm:h-48'
  }

  const positionClasses = {
    'top-left': 'top-4 left-4 sm:top-10 sm:left-10',
    'top-right': 'top-4 right-4 sm:top-10 sm:right-10',
    'bottom-left': 'bottom-4 left-4 sm:bottom-10 sm:left-10',
    'bottom-right': 'bottom-4 right-4 sm:bottom-10 sm:right-10',
    'center': 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'
  }

  const getVariantElement = () => {
    switch (variant) {
      case 'butterfly':
        return (
          <div className="relative w-full h-full">
            {/* Main butterfly body */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-8 bg-gradient-to-b from-slate-800 to-slate-900 rounded-full"></div>
            
            {/* Left wing */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-16 -ml-6 -mt-8">
              <div className="w-full h-full bg-gradient-to-br from-pink-500/20 via-purple-500/30 to-blue-500/20 rounded-full transform -rotate-12 origin-bottom-right animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400/40 via-purple-400/50 to-blue-400/40 rounded-full transform -rotate-12 origin-bottom-right animate-ping"></div>
            </div>
            
            {/* Right wing */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-16 ml-6 -mt-8">
              <div className="w-full h-full bg-gradient-to-bl from-orange-500/20 via-pink-500/30 to-purple-500/20 rounded-full transform rotate-12 origin-bottom-left animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-bl from-orange-400/40 via-pink-400/50 to-purple-400/40 rounded-full transform rotate-12 origin-bottom-left animate-ping"></div>
            </div>
            
            {/* Iridescent overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-shimmer"></div>
          </div>
        )
      
      case 'orb':
        return (
          <div className="relative w-full h-full">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500/30 via-purple-500/40 to-pink-500/30 animate-pulse"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/50 via-blue-400/60 to-purple-400/50 animate-ping"></div>
            <div className="absolute inset-2 rounded-full bg-gradient-to-bl from-pink-400/30 via-orange-400/40 to-yellow-400/30 animate-bounce"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-shimmer"></div>
          </div>
        )
      
      case 'crystal':
        return (
          <div className="relative w-full h-full">
            <div className="w-full h-full transform rotate-45 bg-gradient-to-br from-emerald-500/20 via-cyan-500/30 to-blue-500/20 animate-pulse"></div>
            <div className="absolute inset-0 transform rotate-45 bg-gradient-to-tr from-green-400/40 via-teal-400/50 to-cyan-400/40 animate-ping"></div>
            <div className="absolute inset-2 transform rotate-45 bg-gradient-to-bl from-blue-400/30 via-indigo-400/40 to-purple-400/30 animate-bounce"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent transform -skew-x-12 animate-shimmer"></div>
          </div>
        )
      
      case 'wave':
        return (
          <div className="relative w-full h-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/30 to-pink-500/20 transform -skew-y-12 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-l from-cyan-400/40 via-blue-400/50 to-purple-400/40 transform skew-y-12 animate-ping"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-shimmer"></div>
          </div>
        )
      
      default:
        return null
    }
  }

  // Don't render if reduced motion is preferred
  if (reduceMotion) return null

  return (
    <motion.div
      ref={containerRef}
      className={`absolute ${positionClasses[position]} ${sizeClasses[size]} ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {getVariantElement()}
      </motion.div>
      
      {/* Floating particles around the main element */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/60 rounded-full"
            style={{
              left: `${20 + (i * 15)}%`,
              top: `${30 + (i * 10)}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              x: [-5, 5, -5],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

// Multiple elements component for background decoration
export function IridescentBackground() {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  if (reduceMotion) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <IridescentElements 
        variant="butterfly" 
        size="lg" 
        position="top-right"
        className="opacity-30"
      />
      <IridescentElements 
        variant="orb" 
        size="md" 
        position="bottom-left"
        className="opacity-40"
      />
      <IridescentElements 
        variant="crystal" 
        size="sm" 
        position="top-left"
        className="opacity-50"
      />
      <IridescentElements 
        variant="wave" 
        size="md" 
        position="bottom-right"
        className="opacity-35"
      />
    </div>
  )
}
