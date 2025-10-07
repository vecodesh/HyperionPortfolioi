import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Rocket, Users, Clock, Target } from 'lucide-react'

const stats = [
  { label: 'Projects Completed', value: 1000, suffix: '+', color: 'text-cyan-400', icon: <Rocket className="w-12 h-12" /> },
  { label: 'Happy Clients', value: 500, suffix: '+', color: 'text-magenta-400', icon: <Users className="w-12 h-12" /> },
  { label: 'Years Experience', value: 15, suffix: '+', color: 'text-green-400', icon: <Clock className="w-12 h-12" /> },
  { label: 'Success Rate', value: 99.9, suffix: '%', color: 'text-purple-400', icon: <Target className="w-12 h-12" /> },
]

export default function InteractiveStats() {
  const reduceMotion = useReducedMotion()
  const [counters, setCounters] = useState(stats.map(() => 0))
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true)
      const timers = stats.map((stat, index) => {
        const duration = 2500
        const steps = 80
        const increment = stat.value / steps
        let current = 0

        const timer = setInterval(() => {
          current += increment
          if (current >= stat.value) {
            current = stat.value
            clearInterval(timer)
          }

          setCounters(prev => {
            const newCounters = [...prev]
            newCounters[index] = stat.suffix === '%'
              ? parseFloat(current.toFixed(1))
              : Math.floor(current)
            return newCounters
          })
        }, duration / steps)

        return timer
      })

      return () => timers.forEach(timer => clearInterval(timer))
    }
  }, [isInView, hasAnimated])

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-black via-cyan-900/20 to-magenta-900/20 dark:from-black dark:via-cyan-900/20 dark:to-magenta-900/20 relative overflow-hidden">
      {/* Holographic background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-20 h-20 bg-cyan-400/30 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-magenta-400/30 rounded-full blur-xl animate-pulse" />
        <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-green-400 rounded-full blur-sm animate-ping" style={{animationDelay: '0s'}} />
        <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-purple-400 rounded-full blur-sm animate-ping" style={{animationDelay: '1s'}} />
      </div>

      <div className="container-px mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Our Impact in Numbers</h2>
          <p className="section-subtitle">
            Delivering exceptional results that speak for themselves
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="card-elevated text-center hover:scale-105 transition-all duration-500">
              <motion.div
                animate={!reduceMotion && isInView ? { rotate: [0, 10, -10, 0] } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-4xl mb-4"
              >
                {stat.icon}
              </motion.div>

              <motion.div
                className={`text-4xl sm:text-5xl font-bold mb-3 ${stat.color} group-hover:scale-110 transition-all duration-500 drop-shadow-lg group-hover:drop-shadow-2xl`}
                animate={!reduceMotion && isInView ? { scale: [0.8, 1.1, 1] } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                style={{
                  textShadow: '0 0 10px currentColor',
                  filter: 'drop-shadow(0 0 5px currentColor)'
                }}
              >
                {typeof counters[index] === 'number' && counters[index] % 1 !== 0
                  ? counters[index].toFixed(1)
                  : counters[index]
                }{stat.suffix}
              </motion.div>

                <div className="text-slate-600 dark:text-slate-400 font-medium group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors duration-300">
                  {stat.label}
                </div>

                {/* Neon progress bar */}
                <div className="mt-4">
                  <div className={`progress-bar h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden`}>
                    <motion.div
                      className={`progress-fill h-full ${stat.color.replace('text-', 'bg-')}`}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '100%' } : { width: 0 }}
                      transition={{ duration: 2, delay: index * 0.2, ease: 'easeOut' }}
                      style={{
                        boxShadow: `0 0 10px ${stat.color.replace('text-', '#')}`
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-cyan-400 dark:text-cyan-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping shadow-lg shadow-green-400/50" />
              <span>ISO 27001 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping shadow-lg shadow-cyan-400/50" />
              <span>GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping shadow-lg shadow-purple-400/50" />
              <span>SOC 2 Type II</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-magenta-400 rounded-full animate-ping shadow-lg shadow-magenta-400/50" />
              <span>24/7 Support</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
