import React from 'react'
import { motion } from 'framer-motion'
import Section from './Section'

const clients = [
  { name: 'Healthcare Network', logo: 'HN' },
  { name: 'Financial Services', logo: 'FS' },
  { name: 'Educational Institute', logo: 'EI' },
  { name: 'E-commerce Platform', logo: 'EP' },
  { name: 'Manufacturing Co', logo: 'MC' },
  { name: 'Tech Solutions', logo: 'TS' },
  { name: 'Digital Agency', logo: 'DA' },
  { name: 'Startup Hub', logo: 'SH' },
]

export default function ClientsMarquee() {
  return (
    <Section className="bg-gradient-to-b from-gray-900 to-black py-16">
      <div className="text-center mb-12">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Clients
        </motion.h2>
        <motion.p 
          className="text-xl text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Our clients are everything to us; so are we to them.
        </motion.p>
      </div>
      
      <div className="relative overflow-hidden">
        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-10" />
        
        <motion.div
          className="flex space-x-8 md:space-x-12"
          animate={{
            x: [0, -2400],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {/* First set of logos */}
          {clients.map((client, index) => (
            <motion.div
              key={`first-${index}`}
              className="flex-shrink-0 w-40 h-20 flex items-center justify-center bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex flex-col items-center space-y-2">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">{client.logo}</span>
                </div>
                <span className="text-white/80 group-hover:text-white font-medium text-sm transition-colors">
                  {client.name}
                </span>
              </div>
            </motion.div>
          ))}
          
          {/* Duplicate set for seamless loop */}
          {clients.map((client, index) => (
            <motion.div
              key={`second-${index}`}
              className="flex-shrink-0 w-40 h-20 flex items-center justify-center bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex flex-col items-center space-y-2">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">{client.logo}</span>
                </div>
                <span className="text-white/80 group-hover:text-white font-medium text-sm transition-colors">
                  {client.name}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Third set for extra smoothness */}
          {clients.map((client, index) => (
            <motion.div
              key={`third-${index}`}
              className="flex-shrink-0 w-40 h-20 flex items-center justify-center bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex flex-col items-center space-y-2">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">{client.logo}</span>
                </div>
                <span className="text-white/80 group-hover:text-white font-medium text-sm transition-colors">
                  {client.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* View All Clients Button */}
      <div className="text-center mt-12">
        <motion.a
          href="/clients"
          className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View all clients
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.a>
      </div>
    </Section>
  )
}


