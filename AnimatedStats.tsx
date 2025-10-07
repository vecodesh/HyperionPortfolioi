import React, { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Section from './Section'

interface StatItem {
  value: number
  suffix: string
  label: string
  description: string
}

const stats: StatItem[] = [
  {
    value: 50,
    suffix: '+',
    label: 'Successful Projects',
    description: 'Delivered across healthcare, finance, education, and e-commerce'
  },
  {
    value: 25,
    suffix: '+',
    label: 'Satisfied Clients',
    description: 'Trusted by businesses for innovative software solutions'
  },
  {
    value: 10,
    suffix: '+',
    label: 'Expert Developers',
    description: 'Skilled professionals dedicated to quality and innovation'
  },
  {
    value: 5,
    suffix: '+',
    label: 'Years Experience',
    description: 'Building reliable software solutions since our inception'
  }
]

interface CounterProps {
  end: number
  duration?: number
  suffix: string
}

function Counter({ end, duration = 2, suffix }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [end, duration, isInView])

  return (
    <div ref={ref} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
      {count}{suffix}
    </div>
  )
}

export default function AnimatedStats() {
  return (
    <Section className="bg-gradient-to-b from-gray-900 to-black py-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="text-center group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
          >
            <motion.div
              className="mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Counter end={stat.value} suffix={stat.suffix} />
            </motion.div>
            
            <motion.h3 
              className="text-lg md:text-xl font-semibold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + 0.3, duration: 0.5 }}
            >
              {stat.label}
            </motion.h3>
            
            <motion.p 
              className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + 0.5, duration: 0.5 }}
            >
              {stat.description}
            </motion.p>

            {/* Decorative element */}
            <motion.div
              className="w-12 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + 0.7, duration: 0.5 }}
            />
          </motion.div>
        ))}
      </div>

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </Section>
  )
}
