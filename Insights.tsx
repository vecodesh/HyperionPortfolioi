import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User, Tag } from 'lucide-react';
import Section from '../components/Section';
import { insights } from '../lib/content';

const Insights = () => {
  const featuredInsights = [
    {
      id: 1,
      title: "The Future of AI in Enterprise Software",
      excerpt: "Exploring how artificial intelligence is revolutionizing business operations and decision-making processes.",
      category: "Technology",
      readTime: "8 min read",
      date: "Dec 15, 2024",
      author: "Dr. Sarah Chen",
      image: "/api/placeholder/600/400",
      featured: true
    },
    {
      id: 2,
      title: "Digital Transformation: A Strategic Approach",
      excerpt: "Key strategies for successful digital transformation in traditional industries.",
      category: "Strategy",
      readTime: "6 min read",
      date: "Dec 10, 2024",
      author: "Michael Rodriguez",
      image: "/api/placeholder/600/400",
      featured: true
    },
    {
      id: 3,
      title: "Sustainable Technology Solutions",
      excerpt: "How green technology is shaping the future of software development and IT infrastructure.",
      category: "Sustainability",
      readTime: "7 min read",
      date: "Dec 5, 2024",
      author: "Emma Thompson",
      image: "/api/placeholder/600/400",
      featured: false
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Industry Insights
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Stay ahead with expert analysis, trends, and strategic insights from our technology leaders.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-blue-600/30 rounded-full text-sm font-medium">Technology</span>
              <span className="px-4 py-2 bg-purple-600/30 rounded-full text-sm font-medium">Strategy</span>
              <span className="px-4 py-2 bg-green-600/30 rounded-full text-sm font-medium">Sustainability</span>
              <span className="px-4 py-2 bg-orange-600/30 rounded-full text-sm font-medium">Innovation</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Articles */}
      <Section title="Featured Articles" subtitle="Deep insights from our experts">
        <div className="space-y-12">
          {featuredInsights.map((article, index) => (
            <motion.article
              key={article.id}
              className={`flex flex-col ${article.featured ? 'lg:flex-row' : 'md:flex-row'} gap-8 bg-gray-800 dark:bg-gray-100 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`${article.featured ? 'lg:w-1/2' : 'md:w-1/3'} relative overflow-hidden`}>
                <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <div className="text-6xl opacity-20">📊</div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>
              
              <div className={`${article.featured ? 'lg:w-1/2' : 'md:w-2/3'} p-8 flex flex-col justify-between`}>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white dark:text-gray-900 group-hover:text-blue-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-400 dark:text-gray-600 text-lg mb-6 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                
                <div className="flex flex-wrap items-center justify-between text-sm text-gray-500 dark:text-gray-500">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User size={16} />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Tag size={16} />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <Link 
                    to={`/insights/${article.id}`}
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium group-hover:translate-x-1 transition-transform"
                  >
                    Read More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* Insights Categories */}
      <Section title="Explore by Category" subtitle="Dive deep into specific areas of expertise">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {insights.map(([title, description], index) => {
            const id = title.toLowerCase().replace(/\s+/g, '-');
            const icons = ['🔬', '⚡', '🌿', '📈', '🔮'];
            const icon = icons[index % icons.length];
            return (
              <motion.div
                key={id}
                className="bg-gray-800 dark:bg-gray-100 p-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-700 dark:border-gray-300 group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-primary-400 mb-6 group-hover:scale-110 transition-transform duration-300 text-4xl">
                  {icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white dark:text-gray-900">{title}</h3>
                <p className="text-gray-400 dark:text-gray-600 mb-6 leading-relaxed">{description}</p>
                <Link 
                  to={`/insights?category=${id}`}
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium group-hover:translate-x-1 transition-transform"
                >
                  Explore Articles
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Stay Updated</h2>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Get the latest insights, trends, and strategic advice delivered to your inbox.
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Insights;


