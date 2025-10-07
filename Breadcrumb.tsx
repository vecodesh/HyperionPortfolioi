import { Link, useLocation } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ChevronRight, Home } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href?: string
}

export default function Breadcrumb() {
  const location = useLocation()

  const getBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
    const paths = pathname.split('/').filter(Boolean)
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', href: '/' }
    ]

    if (paths.length === 0) return breadcrumbs

    const pathMap: Record<string, string> = {
      'about': 'About',
      'services': 'Services',
      'case-studies': 'Case Studies',
      'industries': 'Industries',
      'insights': 'Insights',
      'careers': 'Careers',
      'contact': 'Contact',
    }

    paths.forEach((path, index) => {
      const href = '/' + paths.slice(0, index + 1).join('/')
      const label = pathMap[path] || path.charAt(0).toUpperCase() + path.slice(1)
      breadcrumbs.push({ label, href })
    })

    return breadcrumbs
  }

  const breadcrumbs = getBreadcrumbs(location.pathname)

  if (breadcrumbs.length <= 1) return null

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="py-4 border-b border-white/20 dark:border-slate-800/20 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md breadcrumb-glass"
    >
      <div className="container-px mx-auto">
        <div className="flex items-center gap-2 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <div key={crumb.href || crumb.label} className="flex items-center gap-2">
              {index > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </motion.div>
              )}
              {index === breadcrumbs.length - 1 ? (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-slate-900 dark:text-slate-100 font-medium px-3 py-1 rounded-lg bg-blue-50/80 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                >
                  {crumb.label}
                </motion.span>
              ) : (
                <MagneticBreadcrumbLink
                  href={crumb.href || '#'}
                  index={index}
                  isHome={index === 0}
                >
                  {index === 0 && <Home className="w-4 h-4" />}
                  {crumb.label}
                </MagneticBreadcrumbLink>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}

interface MagneticBreadcrumbLinkProps {
  href: string
  index: number
  isHome: boolean
  children: React.ReactNode
}

function MagneticBreadcrumbLink({ href, index, isHome, children }: MagneticBreadcrumbLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-5, 5])

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    x.set((e.clientX - centerX) / (rect.width / 2))
    y.set((e.clientY - centerY) / (rect.height / 2))
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="perspective-1000"
    >
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          ref={ref}
          to={href}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-blue-50/50 dark:hover:bg-blue-900/20 breadcrumb-magnetic"
        >
          {children}
        </Link>
      </motion.div>
    </motion.div>
  )
}
