import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface HoverDistortionProps {
  children: React.ReactNode
  className?: string
  intensity?: number
  duration?: number
}

export default function HoverDistortion({
  children,
  className = '',
  intensity = 0.1,
  duration = 0.3
}: HoverDistortionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const deltaX = (x - centerX) / centerX
    const deltaY = (y - centerY) / centerY

    const scaleX = 1 + deltaX * intensity
    const scaleY = 1 + deltaY * intensity
    const rotateX = deltaY * intensity * 10
    const rotateY = -deltaX * intensity * 10

    ref.current.style.transform = `perspective(1000px) scale(${scaleX}, ${scaleY}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const handleMouseLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'perspective(1000px) scale(1, 1) rotateX(0deg) rotateY(0deg)'
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      className={`transition-transform duration-${duration * 1000} ease-out ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform'
      }}
    >
      {children}
    </motion.div>
  )
}
