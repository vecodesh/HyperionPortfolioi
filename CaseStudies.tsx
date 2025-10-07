import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, ArrowRight, ExternalLink, Calendar, Users, TrendingUp } from 'lucide-react'
import { portfolio } from '../lib/content'
import DetailedCaseStudy from '../components/DetailedCaseStudy'
import ImageGallery from '../components/ImageGallery'

export default function CaseStudies() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<typeof portfolio[0] | null>(null)

  const categories = ['all', ...Array.from(new Set(portfolio.map(p => p.industry)))]

  const filteredProjects = selectedCategory === 'all'
    ? portfolio
    : portfolio.filter(p => p.industry === selectedCategory)

  const handleCaseStudyClick = (project: typeof portfolio[0]) => {
    setSelectedCaseStudy(project)
  }

  const handleBackToList = () => {
    setSelectedCaseStudy(null)
  }

  if (selectedCaseStudy) {
    return <DetailedCaseStudy caseStudy={selectedCaseStudy} onClose={handleBackToList} />
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-slate-800/50 dark:to-slate-900/50">
        <div className="container-px mx-auto py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Case Studies
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Discover how we've helped businesses transform their operations and achieve remarkable growth through innovative technology solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-slate-200 dark:border-slate-700">
        <div className="container-px mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-slate-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Filter by industry:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {category === 'all' ? 'All Industries' : category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16">
        <div className="container-px mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="section-title">
              {selectedCategory === 'all' ? 'All Case Studies' : `${selectedCategory} Projects`}
            </h2>
            <p className="section-subtitle">
              {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => handleCaseStudyClick(project)}
              >
                <div className="card hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  {/* Project Image Placeholder */}
                  <img
                    src={project.images[0]}
                    alt={project.client}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                      (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                    }}
                  />
                  <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center relative overflow-hidden" style={{ display: 'none' }}>
                    <div className="text-6xl font-bold text-blue-600 dark:text-blue-400">
                      {project.client.split(' ').map((w: string) => w[0]).join('')}
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full font-medium">
                        {project.industry}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors">
                        {project.client}
                      </h3>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {project.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={14} />
                        {project.teamSize} people
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-600">
                          {project.results[0]}
                        </span>
                      </div>
                    </div>

                    <button className="w-full btn-outline text-sm">
                      View Full Case Study
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Portfolio Projects */}
      <section className="py-16 bg-slate-50 dark:bg-slate-800/50">
        <div className="container-px mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Explore our portfolio of successful implementations
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {portfolio.slice(0, 2).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="card hover:shadow-2xl transition-all duration-300"
              >
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover mb-6"
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                    (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                  }}
                />
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center mb-6" style={{ display: 'none' }}>
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                    {project.title.split(' ').map((w: string) => w[0]).join('')}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech: string) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 btn-outline text-sm">
                    View Details
                  </button>
                  <button className="btn-primary text-sm">
                    <ExternalLink size={14} className="mr-1" />
                    Live Demo
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="container-px mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-white"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Let's discuss how we can help transform your business with our proven methodology and cutting-edge solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                Schedule Consultation
              </button>
              <button className="border border-blue-300 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                View All Projects
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

