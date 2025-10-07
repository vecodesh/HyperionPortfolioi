import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Moon, Sun, Home, Briefcase, FolderOpen, Building2, BookOpen, Users, Phone } from 'lucide-react'

interface PremiumNavigationProps {
  dark: boolean
  setDark: (dark: boolean) => void
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
}

const navItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Services', href: '/services', icon: Briefcase },
  { label: 'Solutions', href: '/solutions', icon: Briefcase },
  { label: 'Industries', href: '/industries', icon: Building2 },
  { label: 'Works', href: '/case-studies', icon: FolderOpen },
  { label: 'About', href: '/about', icon: Users },
  { label: 'Careers', href: '/careers', icon: Users },
  { label: 'Insights', href: '/insights', icon: BookOpen },
  { label: 'Contact', href: '/contact', icon: Phone },
]

export default function PremiumNavigation({ dark, setDark, mobileOpen, setMobileOpen }: PremiumNavigationProps) {
  const location = useLocation()

  // Memoize active navigation items to prevent unnecessary re-renders
  const activeNavItems = useMemo(() => {
    return navItems.map(item => ({
      ...item,
      isActive: location.pathname === item.href
    }))
  }, [location.pathname])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50"
    >
      {/* Glassmorphism Background */}
      <div className="absolute inset-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-white/20 dark:border-slate-800/20 shadow-lg shadow-slate-900/5 dark:shadow-black/20" />

      {/* Main Navigation */}
      <div className="relative container-px mx-auto h-20 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3"
        >
          <Link to="/" className="flex items-center gap-3 font-bold text-xl transition-transform duration-200 hover:scale-105">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 via-magenta-500 to-cyan-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="gradient-text hidden sm:block">Hyperion Technology Solutions</span>
            <span className="gradient-text sm:hidden">HTS</span>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {activeNavItems.map((item) => (
            <OptimizedNavItem
              key={item.href}
              item={item}
            />
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative p-3 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 transition-all duration-200 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 backdrop-blur-sm"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            <motion.div
              animate={{ rotate: dark ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </motion.div>
          </motion.button>

          <Link to="/contact" className="no-underline">
            <motion.span
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary text-sm px-6 py-2.5 inline-block"
            >
              Get Started
            </motion.span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="lg:hidden p-2 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 transition-all duration-200 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 backdrop-blur-sm"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <motion.div
            animate={{ rotate: mobileOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        initial={false}
        animate={{
          height: mobileOpen ? 'auto' : 0,
          opacity: mobileOpen ? 1 : 0
        }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="lg:hidden overflow-hidden border-t border-white/20 dark:border-slate-800/20 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl"
      >
        <div className="container-px mx-auto py-6">
          <div className="flex flex-col gap-4">
            <nav className="flex flex-col gap-2">
              {activeNavItems.map((item) => (
                <MobileNavItem
                  key={item.href}
                  item={item}
                  onClick={() => setMobileOpen(false)}
                />
              ))}
            </nav>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-600 dark:text-slate-400">Theme</span>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-2 rounded-lg bg-slate-100/80 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 transition-all duration-200 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
                  onClick={() => setDark(!dark)}
                  aria-label="Toggle theme"
                >
                  <motion.div
                    animate={{ rotate: dark ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {dark ? <Sun size={16} /> : <Moon size={16} />}
                  </motion.div>
                </motion.button>
              </div>

              <Link to="/contact" className="no-underline w-full sm:w-auto">
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary text-sm px-6 py-2.5 inline-block w-full sm:w-auto text-center"
                >
                  Get Started
                </motion.span>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.header>
  )
}

interface OptimizedNavItemProps {
  item: typeof navItems[0] & { isActive: boolean }
}

function OptimizedNavItem({ item }: OptimizedNavItemProps) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.href}
      className={`nav-link no-underline`}
      style={{ textDecoration: 'none' }}
    >
      <Icon size={16} />
      <span>{item.label}</span>


    </NavLink>
  )
}

interface MobileNavItemProps {
  item: typeof navItems[0] & { isActive: boolean }
  onClick: () => void
}

function MobileNavItem({ item, onClick }: MobileNavItemProps) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.href}
      onClick={onClick}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-base transition-all duration-200 no-underline ${
                  item.isActive
                    ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-50/80 dark:bg-cyan-900/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/50'
                }`}
      style={{ textDecoration: 'none' }}
    >
      <Icon size={18} />
      <span>{item.label}</span>


    </NavLink>
  )
}
