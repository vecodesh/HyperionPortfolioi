import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import Section from './Section'
import { ArrowRight } from 'lucide-react'

const htsCaseStudies = [
  {
    id: 'healthcare-management',
    title: 'Healthcare Management System: Streamlining patient care with comprehensive digital solutions',
    client: 'Regional Healthcare Network',
    industry: 'Healthcare',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
    description: 'Developed a comprehensive healthcare management system improving patient care coordination and operational efficiency.',
    link: '/case-studies/healthcare-management'
  },
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform: Building scalable online retail solutions for growing businesses',
    client: 'Multi-Vendor Marketplace',
    industry: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    description: 'Created a robust multi-vendor e-commerce platform with advanced inventory management and payment integration.',
    link: '/case-studies/ecommerce-platform'
  },
  {
    id: 'financial-software',
    title: 'Financial Management Software: Automating financial processes for enhanced accuracy',
    client: 'Financial Services Firm',
    industry: 'Finance',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    description: 'Developed comprehensive financial management software with automated reporting and compliance features.',
    link: '/case-studies/financial-software'
  },
  {
    id: 'education-portal',
    title: 'Education Portal: Transforming learning experiences with interactive digital platforms',
    client: 'Educational Institution',
    industry: 'Education',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    description: 'Built an interactive learning management system enhancing student engagement and educational outcomes.',
    link: '/case-studies/education-portal'
  },
  {
    id: 'inventory-system',
    title: 'Inventory Management: Optimizing supply chain operations with smart automation',
    client: 'Manufacturing Company',
    industry: 'Manufacturing',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
    description: 'Implemented an intelligent inventory management system reducing costs and improving operational efficiency.',
    link: '/case-studies/inventory-system'
  },
  {
    id: 'mobile-app',
    title: 'Mobile Application: Delivering seamless user experiences across iOS and Android platforms',
    client: 'Service Provider',
    industry: 'Technology',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
    description: 'Developed cross-platform mobile applications with intuitive design and robust functionality.',
    link: '/case-studies/mobile-app'
  }
];

export default function CaseStudiesGrid() {
  const reduceMotion = useReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  } as const

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  } as const

  return (
    <Section title="Case Studies" subtitle="Discover how we've helped businesses transform their digital presence and achieve remarkable results." align="center" className="bg-gradient-to-b from-black to-gray-900">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {htsCaseStudies.map((project, index) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500"
            whileHover={!reduceMotion ? { y: -8, scale: 1.02 } : {}}
          >
            {/* Project Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={project.image}
                alt={project.client}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Industry Tags */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="bg-purple-600/20 backdrop-blur-sm text-purple-300 px-3 py-1 rounded-full text-sm font-medium border border-purple-500/30">
                  {project.industry}
                </span>
                {project.subIndustry && (
                  <span className="bg-cyan-600/20 backdrop-blur-sm text-cyan-300 px-3 py-1 rounded-full text-sm font-medium border border-cyan-500/30">
                    {project.subIndustry}
                  </span>
                )}
              </div>

              {/* Client Logo/Name */}
              <div className="absolute bottom-4 left-4">
                <h3 className="text-2xl font-bold text-white mb-1">{project.client}</h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h4 className="text-lg font-semibold text-white mb-3 leading-tight group-hover:text-purple-400 transition-colors">
                {project.title}
              </h4>

              <p className="text-gray-400 mb-6 text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* CTA */}
              <div className="flex items-center justify-between">
                <Link
                  to={project.link}
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors group/link"
                >
                  View Case Study
                  <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </motion.div>
        ))}
      </motion.div>

      {/* View All Works Button */}
      <div className="text-center mt-12">
        <motion.div
          whileHover={!reduceMotion ? { scale: 1.05 } : {}}
          whileTap={!reduceMotion ? { scale: 0.95 } : {}}
        >
          <Link 
            to="/case-studies" 
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-purple-500/30"
          >
            View all works
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </Section>
  )
}


