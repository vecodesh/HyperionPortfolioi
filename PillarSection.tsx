import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface PillarSectionProps {
  title: string
  description: string
  linkTo: string
  index: number
}

const PillarSection: React.FC<PillarSectionProps> = ({ title, description, linkTo, index }) => {
  const shouldReduceMotion = useReducedMotion()

  const variants = shouldReduceMotion
    ? {}
    : {
        hidden: { opacity: 0, y: 50 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            delay: i * 0.2,
            ease: [0.22, 1, 0.36, 1]
          }
        })
      }

  return (
    <motion.section
      className="relative w-full bg-black py-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      custom={index}
      variants={variants}
      style={{ zIndex: 10 - index }} // Stagger z-index for depth
    >
      <div className="container mx-auto px-4">
        <div className="text-center">
          <motion.h1
            className="text-8xl md:text-9xl lg:text-[10rem] font-bold text-white uppercase tracking-tight animate-glow"
            style={{ filter: 'drop-shadow(0 0 20px #8B5CF6)' }}
            animate={shouldReduceMotion ? {} : { textShadow: ['0 0 5px #8B5CF6', '0 0 20px #8B5CF6, 0 0 30px #8B5CF6', '0 0 5px #8B5CF6'] }}
            transition={shouldReduceMotion ? {} : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {title}
          </motion.h1>
          <motion.p
            className="mt-8 text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            {description}
          </motion.p>
          <motion.div
            className="mt-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <Link
              to={linkTo}
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300"
            >
              Learn more →
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Subtle background gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-transparent" />
    </motion.section>
  )
}

export default PillarSection
