import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

const icons = [
  { id: 1, svg: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg> },
  { id: 2, svg: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/></svg> },
  { id: 3, svg: <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 19 21 5 21"/></svg> },
]

export default function FloatingIcons() {
  const reduceMotion = useReducedMotion()

  function randomRange(min: number, max: number) {
    return Math.random() * (max - min) + min
  }
  const [positions, setPositions] = useState(
    icons.map(() => ({
      x: randomRange(0, window.innerWidth),
      y: randomRange(0, window.innerHeight),
      duration: randomRange(10, 20),
      delay: randomRange(0, 10),
      direction: Math.random() > 0.5 ? 1 : -1,
    }))
  )

  useEffect(() => {
    const handleResize = () => {
      setPositions(
        icons.map(() => ({
          x: randomRange(0, window.innerWidth),
          y: randomRange(0, window.innerHeight),
          duration: randomRange(10, 20),
          delay: randomRange(0, 10),
          direction: Math.random() > 0.5 ? 1 : -1,
        }))
      )
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      {icons.map((icon, index) => {
        const pos = positions[index]
        return (
          <motion.div
            key={icon.id}
            style={{
              position: 'fixed',
              top: pos.y,
              left: pos.x,
              pointerEvents: 'none',
              color: reduceMotion ? 'rgba(100, 116, 139, 0.3)' : 'rgba(0, 255, 255, 0.4)', // Neon cyan
              zIndex: 0,
            }}
            animate={reduceMotion ? {} : {
              y: [0, 15 * pos.direction, 0],
              x: [0, 10 * pos.direction, 0],
              rotate: [0, 15 * pos.direction, 0],
            }}
            transition={{
              duration: pos.duration,
              delay: pos.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {icon.svg}
          </motion.div>
        )
      })}
    </>
  )
}
