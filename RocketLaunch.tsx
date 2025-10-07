import { useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'

export default function RocketLaunch() {
  const controls = useAnimation()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const triggerPoint = window.innerHeight / 1.5
      if (scrollY > triggerPoint) {
        setIsVisible(true)
        controls.start('launch')
      } else {
        setIsVisible(false)
        controls.start('idle')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [controls])

  const variants = {
    idle: { y: 0, opacity: 0 },
    launch: { y: -300, opacity: 1 }
  }

  return (
    <motion.div
      className="fixed bottom-10 right-10 w-16 h-16 cursor-pointer z-50"
      initial="idle"
      animate={controls}
      variants={variants}
      transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.1 }}
      aria-label="Rocket launch animation"
      role="img"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full text-indigo-600"
      >
        <path d="M32 2 L42 22 L32 18 L22 22 Z" fill="currentColor" />
        <path d="M32 18 L32 62" stroke="currentColor" />
        <path d="M22 22 L42 22" stroke="currentColor" />
        <path d="M22 22 L18 30 L46 30 L42 22" fill="currentColor" />
        <path d="M18 30 L14 38 L50 38 L46 30" fill="currentColor" />
        <path d="M14 38 L10 46 L54 46 L50 38" fill="currentColor" />
        <path d="M10 46 L6 54 L58 54 L54 46" fill="currentColor" />
        <path d="M6 54 L2 62 L62 62 L58 54" fill="currentColor" />
      </svg>
    </motion.div>
  )
}
