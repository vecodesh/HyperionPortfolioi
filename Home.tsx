import React from 'react'
import HeroBanner from '../components/HeroBanner'
import CaseStudiesGrid from '../components/CaseStudiesGrid'
import AnimatedStats from '../components/AnimatedStats'
import ClientsMarquee from '../components/ClientsMarquee'
import WhatWeDo from '../components/WhatWeDo'
import TestimonialsCarousel from '../components/TestimonialsCarousel'
import CTA from '../components/CTA'
import BlogSection from '../components/BlogSection'
import Section from '../components/Section'
import { about } from '../lib/content'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="bg-black text-white">
      {/* Hero Banner with Carousel */}
      <HeroBanner
        subtitle="Innovative software solutions for modern businesses."
        ctaText="View Portfolio"
        ctaHref="/case-studies"
        years={5}
      />

      {/* Case Studies Section */}
      <CaseStudiesGrid />

      {/* Animated Statistics */}
      <AnimatedStats />

      {/* Our Story Section */}
      <Section className="bg-gradient-to-b from-gray-900 to-black py-20">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Story
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            In a world brimming with possibilities, we sprouted, seizing our destiny to create an extraordinary narrative - a tale that encapsulates laughter, tears, challenges, and triumphs.
          </motion.p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              {about.intro}
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              {about.body}
            </p>
            <a 
              href="/about" 
              className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium transition-colors"
            >
              About us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>
          
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop" 
              alt="Our Story" 
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent rounded-2xl" />
          </motion.div>
        </div>
      </Section>

      {/* What We Do Section */}
      <WhatWeDo />

      {/* Clients Section */}
      <ClientsMarquee />

      {/* Testimonials Section */}
      <TestimonialsCarousel />

      {/* Insights/Blog Section */}
      <BlogSection />

      {/* CTA Section */}
      <CTA />
    </div>
  )
}
