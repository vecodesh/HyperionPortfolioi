import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react'

interface RippleButtonProps {
  children: React.ReactNode
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  className?: string
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  loading?: boolean
  [key: string]: any
}

export function RippleButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number; size: number }>>([])
  const [isHovered, setIsHovered] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return

    const button = buttonRef.current
    if (!button) return

    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2

    const newRipple = {
      id: Date.now(),
      x,
      y,
      size
    }

    setRipples(prev => [...prev, newRipple])
    onClick?.(e)

    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id))
    }, 600)
  }

  const baseClasses = 'relative overflow-hidden transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-lg hover:shadow-xl',
    secondary: 'bg-slate-600 text-white hover:bg-slate-700 focus:ring-slate-500 shadow-lg hover:shadow-xl',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/20',
    ghost: 'text-slate-700 hover:bg-slate-100 focus:ring-blue-500 dark:text-slate-300 dark:hover:bg-slate-800'
  }

  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm rounded-md',
    medium: 'px-4 py-2 text-base rounded-lg',
    large: 'px-6 py-3 text-lg rounded-lg'
  }

  return (
    <motion.button
      ref={buttonRef}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {/* Loading spinner */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Loader2 className="w-4 h-4 animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button content */}
      <span className={`flex items-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
        {children}
      </span>

      {/* Ripple effects */}
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.span
            key={ripple.id}
            className="absolute rounded-full bg-white/30 pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>

      {/* Hover glow effect */}
      <AnimatePresence>
        {isHovered && !disabled && !loading && (
          <motion.div
            className="absolute inset-0 rounded-lg bg-white/10 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  )
}

interface FormFieldProps {
  label: string
  error?: string
  success?: boolean
  required?: boolean
  className?: string
  children: React.ReactNode
}

export function FormField({
  label,
  error,
  success = false,
  required = false,
  className = '',
  children
}: FormFieldProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [hasValue, setHasValue] = useState(false)

  const handleFocus = (e: React.FocusEvent) => {
    setIsFocused(true)
    if (e.target && 'value' in e.target && e.target.value !== '') {
      setHasValue(true)
    }
  }

  const handleBlur = (e: React.FocusEvent) => {
    setIsFocused(false)
    if (e.target && 'value' in e.target && e.target.value === '') {
      setHasValue(false)
    }
  }

  const handleChange = (e: React.ChangeEvent) => {
    if (e.target && 'value' in e.target) {
      setHasValue(e.target.value !== '')
    }
  }

  return (
    <motion.div
      className={`form-field space-y-2 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.label
        className={`block text-sm font-medium transition-all duration-200 ${
          isFocused || hasValue
            ? 'text-blue-600 dark:text-blue-400 transform -translate-y-1'
            : 'text-slate-700 dark:text-slate-300'
        } ${error ? 'text-red-600 dark:text-red-400' : ''} ${success ? 'text-emerald-600 dark:text-emerald-400' : ''}`}
        animate={{
          scale: isFocused || hasValue ? 0.95 : 1,
          y: isFocused || hasValue ? -2 : 0
        }}
        transition={{ duration: 0.2 }}
      >
        {label}
        {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
      </motion.label>

      <motion.div
        className={`relative transition-all duration-200 ${
          isFocused ? 'ring-2 ring-blue-500 ring-offset-2' : ''
        } ${error ? 'ring-2 ring-red-500 ring-offset-2' : ''} ${success ? 'ring-2 ring-emerald-500 ring-offset-2' : ''}`}
        animate={{
          scale: isFocused ? 1.02 : 1,
        }}
        transition={{ duration: 0.2 }}
      >
        {React.isValidElement(children) && typeof children === 'object'
          ? React.cloneElement(children as React.ReactElement<any>, {
              onFocus: (e: React.FocusEvent) => {
                handleFocus(e)
                if ((children as React.ReactElement<any>).props.onFocus) {
                  (children as React.ReactElement<any>).props.onFocus(e)
                }
              },
              onBlur: (e: React.FocusEvent) => {
                handleBlur(e)
                if ((children as React.ReactElement<any>).props.onBlur) {
                  (children as React.ReactElement<any>).props.onBlur(e)
                }
              },
              onChange: (e: React.ChangeEvent) => {
                handleChange(e)
                if ((children as React.ReactElement<any>).props.onChange) {
                  (children as React.ReactElement<any>).props.onChange(e)
                }
              },
              className: `${(children as React.ReactElement<any>).props.className || ''} transition-all duration-200`
            })
          : children
        }

        {/* Status icons */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 10 }}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500"
            >
              <AlertCircle size={16} />
            </motion.div>
          )}
          {success && !error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 10 }}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-emerald-500"
            >
              <CheckCircle size={16} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.2 }}
            className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1"
            role="alert"
          >
            <AlertCircle size={14} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

interface LoadingSkeletonProps {
  className?: string
  variant?: 'default' | 'card' | 'text' | 'avatar' | 'button'
  lines?: number
}

export function LoadingSkeleton({
  className = '',
  variant = 'default',
  lines = 3
}: LoadingSkeletonProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'card':
        return 'rounded-lg p-6 space-y-4'
      case 'text':
        return 'space-y-2'
      case 'avatar':
        return 'rounded-full w-12 h-12'
      case 'button':
        return 'rounded-md h-10 w-24'
      default:
        return 'rounded w-full h-4'
    }
  }

  const renderSkeleton = () => {
    if (variant === 'text') {
      return (
        <div className="space-y-2">
          {Array.from({ length: lines }).map((_, i) => (
            <motion.div
              key={i}
              className={`h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded ${
                i === lines - 1 ? 'w-3/4' : 'w-full'
              }`}
              animate={{
                backgroundPosition: ['0% 0%', '100% 0%', '0% 0%']
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'linear'
              }}
              style={{
                backgroundSize: '200% 100%'
              }}
            />
          ))}
        </div>
      )
    }

    if (variant === 'card') {
      return (
        <motion.div
          className={`bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 ${className}`}
          animate={{
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <div className="h-48 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded-t-lg" />
          <div className="p-6 space-y-4">
            <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded w-3/4" />
            <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded w-1/2" />
            <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded w-2/3" />
          </div>
        </motion.div>
      )
    }

    return (
      <motion.div
        className={`bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 ${getVariantClasses()} ${className}`}
        animate={{
          backgroundPosition: ['0% 0%', '100% 0%', '0% 0%']
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'linear'
        }}
        style={{
          backgroundSize: '200% 100%'
        }}
      />
    )
  }

  return (
    <div className={`animate-pulse ${className}`}>
      {renderSkeleton()}
    </div>
  )
}

interface ReadingProgressProps {
  className?: string
  color?: string
  height?: number
}

export function ReadingProgress({
  className = '',
  color = 'bg-blue-600',
  height = 3
}: ReadingProgressProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setProgress(Math.min(100, Math.max(0, scrollPercent)))
    }

    const handleScroll = () => {
      requestAnimationFrame(updateProgress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    updateProgress()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.div
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-150 ${className}`}
      style={{ height: `${height}px` }}
    >
      <motion.div
        className={`h-full ${color} shadow-sm`}
        style={{ width: `${progress}%` }}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{
          duration: 0.1,
          ease: 'linear'
        }}
      />
    </motion.div>
  )
}

interface ScrollIndicatorProps {
  className?: string
  threshold?: number
}

export function ScrollIndicator({
  className = '',
  threshold = 100
}: ScrollIndicatorProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const updateScrollIndicator = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)
      setIsVisible(currentScrollY > threshold)
    }

    const handleScroll = () => {
      requestAnimationFrame(updateScrollIndicator)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    updateScrollIndicator()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 z-40 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 ${className}`}
          aria-label="Scroll to top"
        >
          <motion.svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polyline points="18,15 12,9 6,15" />
          </motion.svg>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
