import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Palette, BarChart3, Smartphone, Globe, Zap, Shield } from 'lucide-react'
import Section from './Section'

const services = [
  {
    id: 'strategy-cx',
    title: 'Strategy + Customer Experience',
    description: 'Strategic planning and customer-centric design to create meaningful digital experiences that drive business growth.',
    icon: Palette,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    link: '/services/strategy-cx'
  },
  {
    id: 'data-intelligence',
    title: 'Data + Intelligence',
    description: 'Harness the power of data analytics and AI to make informed decisions and unlock business insights.',
    icon: BarChart3,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    link: '/services/data-intelligence'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing + Transformation',
    description: 'Comprehensive digital marketing strategies and transformation services to amplify your brand presence.',
    icon: Globe,
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=600&fit=crop',
    link: '/services/digital-marketing'
  },
  {
    id: 'ecommerce-accelerators',
    title: 'E-commerce + Accelerators',
    description: 'Build powerful e-commerce platforms and accelerate your online business with cutting-edge solutions.',
    icon: Smartphone,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    link: '/services/ecommerce'
  },
  {
    id: 'innovation-engineering',
    title: 'Innovation + Product Engineering',
    description: 'Innovative product development and engineering solutions that bring your ideas to life.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
    link: '/services/innovation'
  },
  {
    id: 'platforms-technology',
    title: 'Platforms + Technology',
    description: 'Robust platform development and technology solutions that scale with your business needs.',
    icon: Shield,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
    link: '/services/platforms'
  }
]

export default function WhatWeDo() {
  return (
    <Section className="bg-gradient-to-b from-black to-gray-900 py-20">
      <div className="text-center mb-16">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What We Do
        </motion.h2>
        <motion.p 
          className="text-xl text-gray-400 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We deliver comprehensive digital solutions across strategy, technology, and innovation
        </motion.p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const IconComponent = service.icon
          return (
            <motion.div
              key={service.id}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Background Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Icon */}
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 rounded-xl flex items-center justify-center group-hover:bg-purple-600/30 transition-colors">
                    <IconComponent size={24} className="text-purple-400" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* CTA */}
                <div className="flex items-center justify-between">
                  <a
                    href={service.link}
                    className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors group/link"
                  >
                    Learn More
                    <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          )
        })}
      </div>

      {/* Explore What We Do Button */}
      <div className="text-center mt-12">
        <motion.a
          href="/services"
          className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-500/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Explore What We Do
          <ArrowRight size={20} />
        </motion.a>
      </div>
    </Section>
  )
}
