import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Cpu,
  Smartphone,
  Globe2,
  Network,
  Puzzle,
  ArrowRight,
  Zap,
  Star,
  CheckCircle,
  Code,
  Users
} from 'lucide-react'
import { services as servicesData } from '../lib/content'

const serviceIcons: Record<string, any> = {
  'AI (Artificial Intelligence)': Cpu,
  'Software Development': Code,
  'Mobile Application Development': Smartphone,
  'Web Application Development': Globe2,
  'Digital Business Transformation': Network,
  'Website Development': Globe2,
  'API Integration/Testing': Network,
  'CRM Development/Integration': Users,
  'ERP Solution Provider': Puzzle,
}

const serviceColors: Record<string, string> = {
  'AI (Artificial Intelligence)': 'from-purple-500 to-pink-500',
  'Software Development': 'from-blue-500 to-cyan-500',
  'Mobile Application Development': 'from-green-500 to-emerald-500',
  'Web Application Development': 'from-orange-500 to-red-500',
  'Digital Business Transformation': 'from-indigo-500 to-purple-500',
  'Website Development': 'from-teal-500 to-blue-500',
  'API Integration/Testing': 'from-gray-500 to-slate-500',
  'CRM Development/Integration': 'from-rose-500 to-pink-500',
  'ERP Solution Provider': 'from-amber-500 to-orange-500',
}

const serviceCapabilities: Record<string, { name: string; level: number }[]> = {
  'AI (Artificial Intelligence)': [
    { name: 'Machine Learning', level: 95 },
    { name: 'Natural Language Processing', level: 90 },
    { name: 'Computer Vision', level: 85 },
    { name: 'Predictive Analytics', level: 88 }
  ],
  'Software Development': [
    { name: 'Full-Stack Development', level: 98 },
    { name: 'Cloud Architecture', level: 92 },
    { name: 'DevOps & CI/CD', level: 90 },
    { name: 'Testing & QA', level: 95 }
  ],
  'Mobile Application Development': [
    { name: 'iOS Development', level: 93 },
    { name: 'Android Development', level: 91 },
    { name: 'Cross-Platform', level: 88 },
    { name: 'App Store Optimization', level: 85 }
  ],
  'Web Application Development': [
    { name: 'Frontend Development', level: 96 },
    { name: 'Backend Development', level: 94 },
    { name: 'UI/UX Design', level: 89 },
    { name: 'Performance Optimization', level: 92 }
  ],
  'Digital Business Transformation': [
    { name: 'Process Automation', level: 90 },
    { name: 'Change Management', level: 87 },
    { name: 'Data Migration', level: 85 },
    { name: 'System Integration', level: 93 }
  ],
  'Website Development': [
    { name: 'Responsive Design', level: 97 },
    { name: 'SEO Optimization', level: 89 },
    { name: 'Content Management', level: 91 },
    { name: 'E-commerce Integration', level: 86 }
  ],
  'API Integration/Testing': [
    { name: 'RESTful APIs', level: 95 },
    { name: 'GraphQL', level: 88 },
    { name: 'API Testing', level: 92 },
    { name: 'Microservices', level: 87 }
  ],
  'CRM Development/Integration': [
    { name: 'Salesforce', level: 90 },
    { name: 'HubSpot', level: 88 },
    { name: 'Custom CRM', level: 85 },
    { name: 'Data Integration', level: 92 }
  ],
  'ERP Solution Provider': [
    { name: 'SAP Integration', level: 87 },
    { name: 'Oracle ERP', level: 85 },
    { name: 'Custom ERP', level: 90 },
    { name: 'Business Intelligence', level: 88 }
  ]
}

function slugify(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

interface ServiceCardProps {
  service: typeof servicesData[0]
  index: number
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [15, -15])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-15, 15])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    x.set(0)
    y.set(0)
  }

  const IconComponent = serviceIcons[service.title] || Cpu
  const gradientClass = serviceColors[service.title] || 'from-blue-500 to-indigo-500'
  const capabilities = serviceCapabilities[service.title] || []

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative h-full"
    >
      <div className="relative h-full bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform-gpu">
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

        {/* Content */}
        <div className="relative p-8 h-full flex flex-col">
          {/* Icon */}
          <motion.div
            className="mb-6"
            animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradientClass} flex items-center justify-center text-white shadow-lg`}>
              <IconComponent size={32} />
            </div>
          </motion.div>

          {/* Title */}
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
            {service.description}
          </p>

          {/* Capabilities */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Core Capabilities</h4>
            <div className="space-y-2">
              {capabilities.slice(0, 3).map((capability, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">{capability.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${gradientClass}`}
                        initial={{ width: 0 }}
                        animate={{ width: isHovered ? `${capability.level}%` : '0%' }}
                        transition={{ duration: 0.8, delay: idx * 0.1 }}
                      />
                    </div>
                    <span className="text-xs text-slate-500">{capability.level}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <motion.div
            className="mt-auto"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to={`/contact?service=${encodeURIComponent(slugify(service.title))}`}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${gradientClass} text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group/btn`}
            >
              <span>Discuss Project</span>
              <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            animate={isHovered ? { y: [-5, 5, -5] } : { y: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Star size={16} className="text-yellow-400 fill-current" />
          </motion.div>

          <motion.div
            className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Zap size={16} className={`text-gradient-to-r ${gradientClass}`} />
          </motion.div>
        </div>

        {/* Hover Glow Effect */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${gradientClass} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10`} />
      </div>
    </motion.div>
  )
}

export default function PremiumServiceCards() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30 dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900/50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-indigo-400/10 rounded-full blur-3xl" />
      </div>

      <div className="container-px mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Cutting-edge technology solutions tailored to transform your business and drive innovation across every touchpoint.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
            <CheckCircle size={20} className="text-green-500" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              All services include consultation, development, and ongoing support
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
