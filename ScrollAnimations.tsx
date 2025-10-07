import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion, useAnimation } from 'framer-motion'
import SplitTextReveal from './SplitTextReveal'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  distance?: number
  once?: boolean
  className?: string
}

export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.6,
  direction = 'up',
  distance = 50,
  once = true,
  className = ''
}: ScrollRevealProps) {
  const controls = useAnimation()
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: once,
  })

  const getInitialPosition = () => {
    switch (direction) {
      case 'up': return { y: distance }
      case 'down': return { y: -distance }
      case 'left': return { x: distance }
      case 'right': return { x: -distance }
      default: return { y: distance }
    }
  }

  const getAnimatePosition = () => {
    switch (direction) {
      case 'up':
      case 'down': return { y: 0 }
      case 'left':
      case 'right': return { x: 0 }
      default: return { y: 0 }
    }
  }

  useEffect(() => {
    if (inView) {
      controls.start({
        ...getAnimatePosition(),
        opacity: 1,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      })
    }
  }, [controls, inView, delay, duration])

  return (
    <motion.div
      ref={ref}
      initial={{
        ...getInitialPosition(),
        opacity: 0
      }}
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface ParallaxProps {
  children: React.ReactNode
  speed?: number
  className?: string
}

export function Parallax({ children, speed = 0.5, className = '' }: ParallaxProps) {
  const [offsetY, setOffsetY] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect()
        const scrollProgress = -rect.top / (window.innerHeight + rect.height)
        setOffsetY(scrollProgress * speed * 100)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return (
    <div ref={ref} className={className} style={{ transform: `translateY(${offsetY}px)` }}>
      {children}
    </div>
  )
}

interface StaggerContainerProps {
  children: React.ReactNode
  staggerDelay?: number
  className?: string
}

export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  className = ''
}: StaggerContainerProps) {
  const controls = useAnimation()
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    if (inView) {
      controls.start((i) => ({
        opacity: 1,
        y: 0,
        transition: {
          delay: i * staggerDelay,
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      }))
    }
  }, [controls, inView, staggerDelay])

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div
              key={index}
              custom={index}
              initial={{ opacity: 0, y: 20 }}
              animate={controls}
            >
              {child}
            </motion.div>
          ))
        : children
      }
    </div>
  )
}

interface FadeInOnScrollProps {
  children: React.ReactNode
  threshold?: number
  className?: string
}

export function FadeInOnScroll({
  children,
  threshold = 0.1,
  className = ''
}: FadeInOnScrollProps) {
  const [ref, inView] = useInView({
    threshold,
    triggerOnce: true,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// New 3D tilt/rotation on hover for cards or images
interface TiltProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
  perspective?: number
}

export function Tilt({ children, className = '', maxTilt = 15, perspective = 1000 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)' })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * maxTilt * -1
    const rotateY = ((x - centerX) / centerX) * maxTilt
    setStyle({
      transform: `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`
    })
  }

  const handleMouseLeave = () => {
    setStyle({ transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg)` })
  }

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseOut={handleMouseLeave}
      onBlur={handleMouseLeave}
      tabIndex={0}
    >
      {children}
    </div>
  )
}
