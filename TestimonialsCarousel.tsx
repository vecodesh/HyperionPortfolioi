import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { PanInfo } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { ChevronLeft, ChevronRight, Quote, Star, Rocket, Users, Clock, Award } from 'lucide-react'
import { testimonials } from '../lib/content'

export default function TestimonialsCarousel() {
  const reduceMotion = useReducedMotion()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const dragRef = useRef(null)
  const [dragOffset, setDragOffset] = useState(0)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50
    if (info.offset.x > threshold) {
      setDirection(-1)
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    } else if (info.offset.x < -threshold) {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }
    setDragOffset(0)
  }

  const nextTestimonial = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToTestimonial = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const containerVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? -30 : 30
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? -30 : 30
    })
  } as const

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  return (
    <section className="py-16 bg-gradient-to-br from-black via-cyan-900/20 to-magenta-900/20 dark:from-black dark:via-cyan-900/20 dark:to-magenta-900/20 relative overflow-hidden">
      {/* Holographic bg elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-cyan-400/20 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-magenta-400/20 rounded-full blur-xl animate-pulse" />
      </div>
      <div className="container-px mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Stories</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Discover authentic experiences, straight from those we serve.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial Display */}
          <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-black/50 backdrop-blur-sm shadow-2xl shadow-cyan-500/10">
            <AnimatePresence
              custom={direction}
              mode="wait"
              onExitComplete={() => null}
            >
              <motion.div
                key={currentIndex}
                ref={dragRef}
                drag={!reduceMotion}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                variants={!reduceMotion ? containerVariants : undefined}
                initial={!reduceMotion ? "enter" : undefined}
                animate={!reduceMotion ? "center" : undefined}
                exit={!reduceMotion ? "exit" : undefined}
                custom={direction}
                transition={!reduceMotion ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] } : {}}
                className="card p-8 md:p-12 text-center relative"
                style={{
                  boxShadow: '0 0 20px rgba(0, 255, 255, 0.1)',
                  borderImage: 'linear-gradient(45deg, #00ffff, #ff0080) 1'
                }}
              >
                <div className="mb-6">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-12 h-12 text-cyan-400 mx-auto mb-4 drop-shadow-lg"
                  >
                    <Quote />
                  </motion.div>
                  <blockquote className="text-xl md:text-2xl font-medium text-slate-100 leading-relaxed drop-shadow-md">
                    "{testimonials[currentIndex].quote}"
                  </blockquote>
                </div>

                <div className="flex items-center justify-center gap-4">
                  <motion.img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].author}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-cyan-400/30"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                      (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                    }}
                  />
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-magenta-500/20 rounded-full flex items-center justify-center ring-2 ring-cyan-400/30" 
                    style={{ display: 'none' }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                  >
                    <span className="text-2xl font-bold text-cyan-400">
                      {testimonials[currentIndex].author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </motion.div>
                  <div className="text-left">
                    <motion.div 
                      className="font-bold text-lg text-slate-100"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                    >
                      {testimonials[currentIndex].author}
                    </motion.div>
                    <motion.div 
                      className="text-cyan-400 font-medium"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                    >
                      {testimonials[currentIndex].role}
                    </motion.div>
                    <motion.div 
                      className="text-slate-400 text-sm"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.7 }}
                    >
                      {testimonials[currentIndex].company}
                    </motion.div>
                  </div>
                </div>

                {/* Animated Star Rating */}
                <motion.div 
                  className="flex justify-center gap-1 mt-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                      className="cursor-pointer"
                    >
                      <Star
                        className="w-5 h-5 text-yellow-400 transition-all duration-300 hover:text-yellow-300"
                        fill={i < 5 ? "currentColor" : "none"}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Neon Navigation Buttons */}
          <motion.button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 backdrop-blur-sm border border-cyan-400/30 shadow-lg hover:shadow-cyan-500/20 rounded-full transition-all duration-300 hover:scale-110"
            whileHover={{ boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-cyan-400" />
          </motion.button>

          <motion.button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 backdrop-blur-sm border border-cyan-400/30 shadow-lg hover:shadow-cyan-500/20 rounded-full transition-all duration-300 hover:scale-110"
            whileHover={{ boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-cyan-400" />
          </motion.button>

          {/* Neon Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-cyan-400 scale-125 shadow-lg shadow-cyan-400/50'
                    : 'bg-slate-600/50 hover:bg-cyan-400/50'
                }`}
                whileHover={{ scale: 1.5 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Neon Auto-play Toggle */}
          <div className="text-center mt-6">
            <motion.button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors px-4 py-2 rounded-full border border-cyan-400/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isAutoPlaying ? 'Pause' : 'Play'} Auto-rotation
            </motion.button>
          </div>
        </div>

        {/* Enhanced Neon Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: '700+', label: 'Projects Completed', icon: <Rocket className="w-8 h-8 text-cyan-400 mx-auto mb-2" /> },
            { number: '98%', label: 'Client Satisfaction', icon: <Users className="w-8 h-8 text-green-400 mx-auto mb-2" /> },
            { number: '24/7', label: 'Support Available', icon: <Clock className="w-8 h-8 text-magenta-400 mx-auto mb-2" /> },
            { number: '15+', label: 'Years Experience', icon: <Award className="w-8 h-8 text-purple-400 mx-auto mb-2" /> }
          ].map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-2">
                {stat.icon}
              </div>
              <motion.div 
                className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2 drop-shadow-lg group-hover:drop-shadow-2xl"
                style={{ textShadow: '0 0 10px #00ffff' }}
              >
                {stat.number}
              </motion.div>
              <div className="text-slate-300 text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
