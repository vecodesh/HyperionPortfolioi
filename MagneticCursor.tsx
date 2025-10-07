import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function MagneticCursor() {
  const reduceMotion = useReducedMotion()
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const springX = useSpring(mouseX, { stiffness: 500, damping: 40 })
  const springY = useSpring(mouseY, { stiffness: 500, damping: 40 })
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (reduceMotion) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16)
      mouseY.set(e.clientY - 16)
    }

    const handleMouseEnter = () => setIsActive(true)
    const handleMouseLeave = () => setIsActive(false)

    const clickableElements = document.querySelectorAll('a, button, [role="button"], input, textarea, select')

    clickableElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clickableElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [mouseX, mouseY, reduceMotion])

  if (reduceMotion) return null

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50"
      style={{
        x: springX,
        y: springY,
      }}
    >
      <motion.div
        className={`w-8 h-8 rounded-full border-2 ${isActive ? 'border-cyan-400' : 'border-magenta-400'} shadow-lg`}
        style={{
          boxShadow: isActive
            ? '0 0 20px rgba(0, 255, 255, 0.6), 0 0 40px rgba(0, 255, 255, 0.3)'
            : '0 0 15px rgba(255, 0, 128, 0.4), 0 0 30px rgba(255, 0, 128, 0.2)',
        }}
        animate={{
          scale: isActive ? 1.5 : 1,
          borderWidth: isActive ? 3 : 2,
        }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  )
}
