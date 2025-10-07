import React from 'react'
import { motion } from 'framer-motion'

export default function DesignCSS() {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-6xl md:text-7xl lg:text-8xl font-light text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Design
            </motion.h1>

            <motion.div
              className="space-y-4 text-lg md:text-xl text-gray-300 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p>Intelligent design is the essence of nature;</p>
              <p>that's our inspiration in crafting</p>
              <p>tomorrow's tech realm</p>
            </motion.div>

            <motion.a
              href="/services/design"
              className="inline-flex items-center gap-3 text-white hover:text-purple-400 font-medium text-lg transition-colors group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ x: 10 }}
            >
              Learn more
              <svg 
                className="w-6 h-6 transition-transform group-hover:translate-x-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Right CSS Butterfly */}
          <motion.div
            className="relative h-[600px] w-full flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* CSS Butterfly Wings */}
            <div className="relative">
              {/* Left Wing */}
              <motion.div
                className="absolute -left-32 top-0 w-64 h-80 bg-gradient-to-br from-purple-500/70 via-purple-600/50 to-purple-700/30 rounded-full transform -rotate-12 origin-bottom-right"
                style={{
                  clipPath: 'ellipse(70% 85% at 80% 50%)',
                  filter: 'blur(0.5px)',
                }}
                animate={{
                  rotateZ: [-12, -8, -12],
                  scaleY: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Right Wing */}
              <motion.div
                className="absolute -right-32 top-0 w-64 h-80 bg-gradient-to-bl from-cyan-500/70 via-cyan-600/50 to-cyan-700/30 rounded-full transform rotate-12 origin-bottom-left"
                style={{
                  clipPath: 'ellipse(70% 85% at 20% 50%)',
                  filter: 'blur(0.5px)',
                }}
                animate={{
                  rotateZ: [12, 8, 12],
                  scaleY: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.2
                }}
              />

              {/* Wing Details */}
              <motion.div
                className="absolute -left-24 top-8 w-48 h-64 bg-gradient-to-br from-purple-400/40 via-purple-500/20 to-transparent rounded-full transform -rotate-12"
                style={{
                  clipPath: 'ellipse(60% 75% at 75% 50%)',
                }}
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <motion.div
                className="absolute -right-24 top-8 w-48 h-64 bg-gradient-to-bl from-cyan-400/40 via-cyan-500/20 to-transparent rounded-full transform rotate-12"
                style={{
                  clipPath: 'ellipse(60% 75% at 25% 50%)',
                }}
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />

              {/* Center Body */}
              <motion.div
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-32 bg-gradient-to-b from-white via-gray-200 to-white rounded-full"
                animate={{
                  scaleY: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Glowing Center */}
              <motion.div
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>

            {/* Floating Particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  x: [0, Math.random() * 20 - 10, 0],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: Math.random() * 2
                }}
              />
            ))}

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-transparent to-cyan-500/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
      <div className="absolute bottom-20 left-10 w-1 h-1 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/3 left-20 w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
    </section>
  )
}
