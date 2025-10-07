import { motion } from 'framer-motion'
import { ExternalLink, Users, Clock, TrendingUp, CheckCircle, Quote } from 'lucide-react'
import { portfolio, testimonials } from '../lib/content'
import InteractiveTimeline from './InteractiveTimeline'
import MetricsDashboard from './MetricsDashboard'
import BeforeAfterComparison from './BeforeAfterComparison'

interface DetailedCaseStudyProps {
  caseStudy?: typeof portfolio[0]
  onClose?: () => void
}

export default function DetailedCaseStudy({ caseStudy, onClose }: DetailedCaseStudyProps) {
  // If no specific case study is provided, show the first one as default
  const study = caseStudy || portfolio[0]

  return (
    <section className="py-16">
      <div className="container-px mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{study.client}</h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-6">
                {study.description}
              </p>
              <div className="flex items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1">
                  <TrendingUp size={16} />
                  {study.results[0]}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="card p-8 md:p-12 mb-16"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  A comprehensive digital transformation project that revolutionized
                  {study.client.toLowerCase()}'s operations and customer experience.
                </p>
                <div className="flex gap-4">
                  <button className="btn-primary">
                    <ExternalLink size={16} className="mr-2" />
                    View Live Project
                  </button>
                  {onClose && (
                    <button onClick={onClose} className="btn-outline">
                      Back to Case Studies
                    </button>
                  )}
                </div>
              </div>
              <img
                src={study.images[0]}
                alt={study.client}
                className="w-full h-full object-cover rounded-xl"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = 'none';
                  (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                }}
              />
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600 rounded-xl flex items-center justify-center" style={{ display: 'none' }}>
                <div className="text-6xl font-bold text-blue-600 dark:text-blue-400">
                  {study.client.split(' ').map(w => w[0]).join('')}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Before/After Comparison */}
          {study.beforeAfter && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <BeforeAfterComparison
                beforeImage={study.beforeAfter.before}
                afterImage={study.beforeAfter.after}
                beforeTitle="The Challenge"
                afterTitle="Our Solution"
              />
            </motion.div>
          )}

          {/* Interactive Timeline */}
          {study.timeline && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h3 className="text-3xl font-bold text-center mb-8">Project Timeline</h3>
              <InteractiveTimeline timeline={study.timeline} />
            </motion.div>
          )}

          {/* Key Results */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-3xl font-bold text-center mb-8">Key Results</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {study.results.map((result: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg"
                >
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">
                    {result}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Project Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          >
            <div className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <Clock className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                {study.duration}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Duration</div>
            </div>
            <div className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <Users className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                {study.teamSize}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Team Size</div>
            </div>
            <div className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <TrendingUp className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                300%
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Performance Gain</div>
            </div>
            <div className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <CheckCircle className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                99.95%
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Uptime</div>
            </div>
          </motion.div>

          {/* Metrics Dashboard */}
          {study.metrics && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h3 className="text-3xl font-bold text-center mb-8">Performance Metrics</h3>
              <MetricsDashboard metrics={study.metrics} />
            </motion.div>
          )}

          {/* Technologies Used */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-center mb-8">Technologies Used</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {study.technologies.map((tech: string) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Client Testimonial */}
          {study.testimonialId && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h3 className="text-3xl font-bold text-center mb-8">Client Testimonial</h3>
              {(() => {
                const testimonial = testimonials.find(t => t.id === study.testimonialId)
                if (!testimonial) return null

                return (
                  <div className="max-w-4xl mx-auto">
                    <div className="card p-8 md:p-12 relative">
                      <div className="absolute top-4 left-4 text-6xl text-blue-200 dark:text-blue-800">
                        <Quote className="w-12 h-12 opacity-50" />
                      </div>
                      <div className="relative z-10">
                        <blockquote className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 mb-8 leading-relaxed text-center">
                          "{testimonial.quote}"
                        </blockquote>
                        <div className="flex items-center justify-center">
                          <div className="text-center">
                            <img
                              src={testimonial.image}
                              alt={testimonial.author}
                              className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                              onError={(e) => {
                                (e.currentTarget as HTMLElement).style.display = 'none';
                                (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                              }}
                            />
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600 mx-auto mb-3 flex items-center justify-center" style={{ display: 'none' }}>
                              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                {testimonial.author.split(' ').map(w => w[0]).join('')}
                              </span>
                            </div>
                            <div className="font-bold text-slate-800 dark:text-slate-200">
                              {testimonial.author}
                            </div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">
                              {testimonial.role}, {testimonial.company}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="card p-8 md:p-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="text-blue-100 mb-6">
                Let's discuss how we can help you achieve similar results with our proven methodology and cutting-edge technology solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                  Schedule Consultation
                </button>
                <button className="border border-blue-300 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  View More Case Studies
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
