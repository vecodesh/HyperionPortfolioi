import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

// Lazy load heavy components for better performance
export const LazyHero3D = lazy(() => import('./Hero3D'))
export const LazyPremiumServiceCards = lazy(() => import('./PremiumServiceCards'))
export const LazyCaseStudies = lazy(() => import('../pages/CaseStudies'))
export const LazyInteractiveTimeline = lazy(() => import('./InteractiveTimeline'))
export const LazyMetricsDashboard = lazy(() => import('./MetricsDashboard'))
export const LazyBeforeAfterComparison = lazy(() => import('./BeforeAfterComparison'))
export const LazyDetailedCaseStudy = lazy(() => import('./DetailedCaseStudy'))
export const LazyImageGallery = lazy(() => import('./ImageGallery'))
export const LazyTeamProfiles = lazy(() => import('./TeamProfiles'))
export const LazyTestimonialsCarousel = lazy(() => import('./TestimonialsCarousel'))
export const LazyBlogSection = lazy(() => import('./BlogSection'))
export const LazyInteractiveStats = lazy(() => import('./InteractiveStats'))
export const LazyTrustElements = lazy(() => import('./TrustElements'))
// ScrollAnimations is used directly in components, not lazy loaded

// Loading skeleton component
export function LoadingSkeleton({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`skeleton ${className}`}
    >
      <div className="animate-pulse bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded-lg" />
    </motion.div>
  )
}

// Enhanced Suspense wrapper with loading states
export function LazyWrapper({
  children,
  fallback = <LoadingSkeleton className="w-full h-64" />
}: {
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  return (
    <Suspense fallback={fallback}>
      {children}
    </Suspense>
  )
}
