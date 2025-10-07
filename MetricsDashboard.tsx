import { motion, useInView } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import { TrendingUp, Users, Clock, Award, Target, Zap } from 'lucide-react'

interface MetricItem {
  value: number | string
  unit: string
  label: string
  icon?: React.ReactNode
  color?: string
}

interface MetricsDashboardProps {
  metrics: Record<string, MetricItem>
  className?: string
}

const iconMap: Record<string, React.ReactNode> = {
  'Order Processing Speed': <Zap className="w-5 h-5" />,
  'System Uptime': <Target className="w-5 h-5" />,
  'Cost Reduction': <TrendingUp className="w-5 h-5" />,
  'Compliance Score': <Award className="w-5 h-5" />,
  'Student Engagement': <Users className="w-5 h-5" />,
  'Churn Reduction': <TrendingUp className="w-5 h-5" />,
  'User Satisfaction': <Award className="w-5 h-5" />,
  'Platform Reach': <Users className="w-5 h-5" />,
  'On-time Delivery': <Target className="w-5 h-5" />,
  'Incident Reduction': <TrendingUp className="w-5 h-5" />,
  'Fuel Savings': <Zap className="w-5 h-5" />,
  'Fleet Efficiency': <Target className="w-5 h-5" />,
  'Consultations': <Users className="w-5 h-5" />,
  'User Rating': <Award className="w-5 h-5" />,
  'Compliance': <Target className="w-5 h-5" />,
  'Platform Support': <Target className="w-5 h-5" />,
  'Conversion Rate': <TrendingUp className="w-5 h-5" />,
  'Page Load Speed': <Zap className="w-5 h-5" />,
  'Payment Success': <Target className="w-5 h-5" />,
  'Mobile Optimization': <Target className="w-5 h-5" />,
  'App Downloads': <Users className="w-5 h-5" />,
  'Security Breaches': <Target className="w-5 h-5" />,
  'App Store Rating': <Award className="w-5 h-5" />,
  'Security Compliance': <Target className="w-5 h-5" />
}

export default function MetricsDashboard({ metrics, className = '' }: MetricsDashboardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({})

  const formatValue = (value: number | string, unit: string): string => {
    if (typeof value === 'number' && value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M${unit}`
    }
    if (typeof value === 'number') {
      return `${value.toLocaleString()}${unit}`
    }
    return `${value}${unit}`
  }

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        const newAnimatedValues: Record<string, number> = {}
        Object.entries(metrics).forEach(([key, metric]) => {
          if (typeof metric.value === 'number') {
            newAnimatedValues[key] = metric.value
          }
        })
        setAnimatedValues(newAnimatedValues)
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [isInView, metrics])

  return (
    <div ref={ref} className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {Object.entries(metrics)
        .filter(([key, metric]) => metric && metric.value !== undefined)
        .map(([key, metric], index) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl mb-4 text-white group-hover:scale-110 transition-transform duration-300">
                {iconMap[key] || <TrendingUp className="w-5 h-5" />}
              </div>

              {/* Animated Value */}
              <motion.div
                className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
              >
                {typeof metric.value === 'number' && animatedValues[key] !== undefined ? (
                  <AnimatedCounter
                    value={animatedValues[key]}
                    formatValue={(val) => formatValue(val, metric.unit)}
                  />
                ) : (
                  formatValue(metric.value, metric.unit)
                )}
              </motion.div>

              {/* Label */}
              <div className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                {key}
              </div>

              {/* Description */}
              <div className="text-xs text-slate-500 dark:text-slate-500">
                {metric.label}
              </div>

              {/* Progress bar */}
              <div className="mt-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-1 rounded-full"
                ></motion.div>
              </div>
            </div>
          </motion.div>
        ))}
    </div>
  )
}

interface AnimatedCounterProps {
  value: number
  formatValue: (val: number) => string
}

function AnimatedCounter({ value, formatValue }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (!hasAnimated) {
      const duration = 2000 // 2 seconds
      const steps = 60
      const increment = value / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          current = value
          setHasAnimated(true)
          clearInterval(timer)
        }
        setDisplayValue(current)
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [value, hasAnimated])

  return <span>{formatValue(Math.floor(displayValue))}</span>
}
