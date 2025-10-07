import { motion, useScroll, useTransform } from 'framer-motion'
import { Calendar, Clock, CheckCircle, ArrowRight, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'

interface TimelineItem {
  phase: string
  duration: string
  description: string
  icon?: React.ReactNode
}

interface InteractiveTimelineProps {
  timeline: TimelineItem[]
  className?: string
}

export default function InteractiveTimeline({ timeline, className = '' }: InteractiveTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Animated timeline line with path reveal */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 transform md:-translate-x-0.5">
        <motion.div
          className="w-full h-full bg-gradient-to-b from-blue-500 via-indigo-600 to-purple-600"
          style={{
            scaleY: pathLength,
            transformOrigin: 'top'
          }}
        />
        {/* Animated particles along the path */}
        <motion.div
          className="absolute top-0 left-0 w-2 h-2 bg-white rounded-full shadow-lg"
          animate={{
            y: [0, '100%'],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </div>

      <div className="space-y-12">
        {timeline.map((item, index) => {
          const isActive = activeIndex === index
          const progress = (index + 1) / timeline.length

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative flex items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col`}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Enhanced timeline dot with glow effect */}
              <motion.div
                className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full border-4 border-white dark:border-slate-900 shadow-lg transform md:-translate-x-3 z-10"
                animate={{
                  backgroundColor: isActive ? '#3b82f6' : '#2563eb',
                  scale: isActive ? 1.2 : 1,
                  boxShadow: isActive
                    ? '0 0 20px rgba(59, 130, 246, 0.5)'
                    : '0 0 10px rgba(37, 99, 235, 0.3)'
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{
                    scale: isActive ? [1, 1.5, 1] : 1,
                    opacity: isActive ? [0.5, 0, 0.5] : 0.8
                  }}
                  transition={{
                    duration: 2,
                    repeat: isActive ? Infinity : 0,
                    ease: 'easeInOut'
                  }}
                  style={{
                    background: 'radial-gradient(circle, rgba(59,130,246,0.6) 0%, transparent 70%)'
                  }}
                />
                {item.icon || <CheckCircle className="w-3 h-3 text-white absolute inset-0 m-auto" />}
              </motion.div>

              {/* Connecting line animation */}
              <motion.div
                className={`hidden md:block absolute top-6 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 ${
                  index % 2 === 0 ? 'left-1/2 ml-3' : 'right-1/2 mr-3'
                }`}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
                style={{ transformOrigin: index % 2 === 0 ? 'left' : 'right' }}
              />

              {/* Enhanced content card */}
              <div className={`ml-12 md:ml-0 w-full md:w-5/12 ${
                index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
              }`}>
                <motion.div
                  whileHover={{
                    scale: 1.03,
                    y: -5,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                  }}
                  animate={{
                    boxShadow: isActive
                      ? '0 10px 30px rgba(59, 130, 246, 0.15)'
                      : '0 4px 6px rgba(0,0,0,0.05)'
                  }}
                  className="card p-6 cursor-pointer group relative overflow-hidden"
                >
                  {/* Background glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <motion.div
                        animate={{ rotate: isActive ? 360 : 0 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Sparkles className="w-5 h-5 text-blue-600" />
                      </motion.div>
                      <h4 className="font-bold text-lg text-slate-800 dark:text-slate-200 group-hover:text-blue-600 transition-colors">
                        {item.phase}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 mb-4 text-sm text-slate-600 dark:text-slate-400">
                      <Clock className="w-4 h-4" />
                      <span>{item.duration}</span>
                      <ArrowRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <motion.p
                      className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4"
                      animate={{ height: isActive ? 'auto' : '3rem' }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.description}
                    </motion.p>

                    {/* Enhanced progress indicator */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${progress * 100}%` }}
                          transition={{ duration: 1.2, delay: index * 0.2, ease: 'easeOut' }}
                          viewport={{ once: true }}
                          className="bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 h-full rounded-full relative"
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'linear',
                              delay: index * 0.5
                            }}
                          />
                        </motion.div>
                      </div>
                      <motion.span
                        className="text-xs font-medium text-slate-500 dark:text-slate-400 min-w-[3rem] text-right"
                        animate={{ color: isActive ? '#3b82f6' : '#64748b' }}
                      >
                        {Math.round(progress * 100)}%
                      </motion.span>
                    </div>

                    {/* Milestone indicator */}
                    <motion.div
                      className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.3 + 0.5 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Milestone {index + 1} of {timeline.length}
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
