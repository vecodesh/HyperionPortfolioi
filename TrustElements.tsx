import { motion } from 'framer-motion'
import { Shield, Award, Users, Clock, CheckCircle, Star } from 'lucide-react'

const certifications = [
  { name: 'ISO 27001', icon: Shield, color: 'text-emerald-500' },
  { name: 'SOC 2 Type II', icon: Award, color: 'text-blue-500' },
  { name: 'GDPR Compliant', icon: CheckCircle, color: 'text-purple-500' },
  { name: '24/7 Support', icon: Clock, color: 'text-amber-500' },
]

const clientLogos = [
  { name: 'TechCorp', logo: 'TC' },
  { name: 'InnovateLabs', logo: 'IL' },
  { name: 'DigitalFirst', logo: 'DF' },
  { name: 'CloudSystems', logo: 'CS' },
  { name: 'DataDriven', logo: 'DD' },
  { name: 'FutureTech', logo: 'FT' },
  { name: 'SmartSolutions', logo: 'SS' },
  { name: 'NextGen', logo: 'NG' },
]

export default function TrustElements() {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-50/50 to-blue-50/50 dark:from-slate-800/50 dark:to-slate-900/50">
      <div className="container-px mx-auto">
        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8">
            Certified & Trusted
          </h3>
          <div className="flex flex-wrap justify-center gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 bg-white dark:bg-slate-800 px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <cert.icon className={`w-5 h-5 ${cert.color}`} />
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {cert.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Client Logos Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-slate-100 mb-8">
            Trusted by Industry Leaders
          </h3>
          <div className="relative overflow-hidden">
            <motion.div
              animate={{
                x: [0, -1920],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              }}
              className="flex gap-8 items-center"
            >
              {/* First set of logos */}
              {clientLogos.map((client, index) => (
                <motion.div
                  key={`first-${index}`}
                  className="flex-shrink-0 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    {client.logo}
                  </div>
                  <div className="text-center mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">
                    {client.name}
                  </div>
                </motion.div>
              ))}
              {/* Duplicate set for seamless loop */}
              {clientLogos.map((client, index) => (
                <motion.div
                  key={`second-${index}`}
                  className="flex-shrink-0 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    {client.logo}
                  </div>
                  <div className="text-center mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">
                    {client.name}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Awards and Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8">
            Awards & Recognition
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Best Digital Agency 2024',
                description: 'Recognized for outstanding digital transformation projects',
                icon: Award,
                color: 'text-yellow-500'
              },
              {
                title: 'Innovation Excellence Award',
                description: 'Leading the way in AI-powered business solutions',
                icon: Star,
                color: 'text-purple-500'
              },
              {
                title: 'Client Satisfaction Leader',
                description: '99.9% client satisfaction rate for 3 consecutive years',
                icon: Users,
                color: 'text-emerald-500'
              }
            ].map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <award.icon className={`w-8 h-8 ${award.color} mx-auto mb-4`} />
                <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-2">
                  {award.title}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {award.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Real-time Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8">
            Real-Time Impact
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '1,247', label: 'Projects Delivered', suffix: '+' },
              { number: '98.7', label: 'Client Satisfaction', suffix: '%' },
              { number: '24', label: 'Hour Response Time', suffix: '/7' },
              { number: '15', label: 'Years of Excellence', suffix: '+' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.number}{stat.suffix}
                </div>
                <div className="text-slate-600 dark:text-slate-400 text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
