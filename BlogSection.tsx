import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Calendar, Clock, ArrowRight, User, Tag } from 'lucide-react'
import { blogPosts } from '../lib/content'

export default function BlogSection() {
  const reduceMotion = useReducedMotion()
  const featuredPost = blogPosts.find(post => post.featured)
  const recentPosts = blogPosts.filter(post => !post.featured).slice(0, 3)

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
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  } as const

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Holographic bg elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-cyan-400/20 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-magenta-400/20 rounded-full blur-xl animate-pulse" />
      </div>
      <div className="container-px mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Insights</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Stay updated with the latest trends, best practices, and insights from our technology experts.
          </p>
        </motion.div>

        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <motion.div
              variants={itemVariants}
              className="group card rounded-2xl overflow-hidden border border-cyan-400/20 bg-black/50 backdrop-blur-sm shadow-2xl shadow-cyan-500/10 hover:shadow-2xl hover:shadow-magenta-500/20 transition-all duration-300 relative"
              style={{
                boxShadow: '0 0 20px rgba(0, 255, 255, 0.1)'
              }}
              whileHover={!reduceMotion ? { 
                scale: 1.02, 
                rotateY: 3,
                boxShadow: '0 0 30px rgba(0, 255, 255, 0.3), 0 0 40px rgba(255, 0, 128, 0.2)'
              } : {}}
            >
              <div className="md:flex">
                <div className="md:w-1/2 relative overflow-hidden">
                  <motion.img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1 }}
                    whileHover={!reduceMotion ? { scale: 1.05 } : {}}
                    transition={{ duration: 0.3 }}
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                      (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                    }}
                  />
                  <div className="aspect-video bg-gradient-to-br from-cyan-500/20 to-magenta-500/20 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center ring-2 ring-cyan-400/30" style={{ display: 'none' }}>
                    <div className="text-6xl font-bold text-cyan-400">
                      {featuredPost.title.split(' ').map(w => w[0]).join('')}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center relative z-10">
                  <div className="mb-4">
                    <motion.span 
                      className="px-3 py-1 bg-cyan-500/20 text-cyan-400 border border-cyan-400/30 backdrop-blur-sm rounded-full text-sm font-medium shadow-lg shadow-cyan-500/20"
                      whileHover={!reduceMotion ? { scale: 1.05, boxShadow: '0 0 15px rgba(0, 255, 255, 0.4)' } : {}}
                    >
                      {featuredPost.category}
                    </motion.span>
                    <motion.span 
                      className="ml-2 px-3 py-1 bg-magenta-500/20 text-magenta-400 border border-magenta-400/30 backdrop-blur-sm rounded-full text-sm font-medium shadow-lg shadow-magenta-500/20"
                      whileHover={!reduceMotion ? { scale: 1.05, boxShadow: '0 0 15px rgba(255, 0, 128, 0.4)' } : {}}
                    >
                      Featured
                    </motion.span>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-slate-100 drop-shadow-md hover:text-cyan-400 transition-colors cursor-pointer">
                    {featuredPost.title}
                  </h3>

                  <p className="text-slate-300 mb-6 line-clamp-3">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-slate-400 mb-6">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(featuredPost.publishDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      {featuredPost.readTime}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="px-2 py-1 bg-cyan-500/20 text-cyan-400 border border-cyan-400/30 backdrop-blur-sm rounded text-xs shadow-lg shadow-cyan-500/20"
                        whileHover={!reduceMotion ? { 
                          scale: 1.05, 
                          boxShadow: '0 0 15px rgba(0, 255, 255, 0.4)' 
                        } : {}}
                      >
                        <motion.div
                          animate={!reduceMotion ? { rotate: 360 } : {}}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Tag size={10} />
                        </motion.div>
                        #{tag}
                      </motion.span>
                    ))}
                  </div>

                  <motion.button 
                    className="btn-primary self-start bg-black/50 border border-cyan-400/30 text-cyan-400 backdrop-blur-sm hover:bg-cyan-500/10 hover:border-cyan-400/50"
                    whileHover={!reduceMotion ? { 
                      scale: 1.05, 
                      boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)' 
                    } : {}}
                  >
                    Read Full Article
                    <ArrowRight size={16} className="ml-2" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Recent Posts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {recentPosts.map((post, index) => (
            <motion.div
              key={post.id}
              variants={itemVariants}
              className="group card rounded-2xl overflow-hidden border border-magenta-400/20 bg-black/50 backdrop-blur-sm shadow-2xl shadow-magenta-500/10 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 relative cursor-pointer"
              style={{
                boxShadow: '0 0 20px rgba(255, 0, 128, 0.1)'
              }}
              whileHover={!reduceMotion ? { 
                scale: 1.05, 
                rotateY: -5,
                boxShadow: '0 0 30px rgba(255, 0, 128, 0.3), 0 0 40px rgba(0, 255, 255, 0.2)'
              } : {}}
            >
              <div className="relative overflow-hidden rounded-t-xl">
                <motion.img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1 }}
                  whileHover={!reduceMotion ? { scale: 1.05 } : {}}
                  transition={{ duration: 0.3 }}
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                    (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                  }}
                />
                <div className="aspect-video bg-gradient-to-br from-magenta-500/20 to-cyan-500/20 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center ring-2 ring-magenta-400/30" style={{ display: 'none' }}>
                  <div className="text-4xl font-bold text-magenta-400">
                    {post.title.split(' ').map(w => w[0]).join('')}
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <motion.span 
                    className="px-2 py-1 bg-magenta-500 text-white text-xs rounded-full shadow-lg shadow-magenta-500/20"
                    whileHover={!reduceMotion ? { scale: 1.05, boxShadow: '0 0 10px rgba(255, 0, 128, 0.5)' } : {}}
                  >
                    {post.category}
                  </motion.span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6 relative z-10">
                <h4 className="text-lg font-bold mb-3 text-slate-100 drop-shadow-md group-hover:text-magenta-400 transition-colors line-clamp-2">
                  {post.title}
                </h4>

                <p className="text-slate-300 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                  <div className="flex items-center gap-1">
                    <User size={12} />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.slice(0, 2).map((tag) => (
                    <motion.span
                      key={tag}
                      className="px-2 py-1 bg-magenta-500/20 text-magenta-400 border border-magenta-400/30 backdrop-blur-sm rounded text-xs shadow-lg shadow-magenta-500/20"
                      whileHover={!reduceMotion ? { 
                        scale: 1.05, 
                        boxShadow: '0 0 15px rgba(255, 0, 128, 0.4)' 
                      } : {}}
                    >
                      <motion.div
                        animate={!reduceMotion ? { rotate: 360 } : {}}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Tag size={10} />
                      </motion.div>
                      #{tag}
                    </motion.span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {new Date(post.publishDate).toLocaleDateString()}
                  </span>
                  <motion.button 
                    className="text-magenta-400 hover:text-magenta-300 text-sm font-medium flex items-center gap-1 bg-black/50 border border-magenta-400/30 backdrop-blur-sm px-3 py-1 rounded-lg transition-all duration-300 hover:bg-magenta-500/10 hover:border-magenta-400/50"
                    whileHover={!reduceMotion ? { 
                      scale: 1.05, 
                      boxShadow: '0 0 15px rgba(255, 0, 128, 0.3)' 
                    } : {}}
                  >
                    Read More
                    <ArrowRight size={12} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Posts Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button 
            className="btn-outline border-cyan-400/50 text-cyan-400 hover:bg-cyan-500/10"
            whileHover={!reduceMotion ? { 
              scale: 1.05, 
              boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)' 
            } : {}}
          >
            Explore all insights
            <ArrowRight size={16} className="ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
