import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { AccessibilityProvider, SkipToMain } from './components/AccessibilityProvider'
import { LazyWrapper, LoadingSkeleton } from './components/LazyComponents'
import SEOHead from './components/SEOHead'
import { ChatWidget } from './components/ChatWidget'

// Lazy load all components for better performance
const Layout = lazy(() => import('./layout/Layout'))
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Industries = lazy(() => import('./pages/Industries'))
const Insights = lazy(() => import('./pages/Insights'))
const Careers = lazy(() => import('./pages/Careers'))
const Contact = lazy(() => import('./pages/Contact'))
const CaseStudies = lazy(() => import('./pages/CaseStudies'))
const Solutions = lazy(() => import('./pages/Solutions'))

export default function App() {
  // Register service worker for PWA functionality
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('Service Worker registered successfully:', registration)
        })
        .catch((error) => {
          console.log('Service Worker registration failed:', error)
        })
    }
  }, [])

  return (
    <AccessibilityProvider>
      <SkipToMain />
      <BrowserRouter>
        <SEOHead />
        <Suspense fallback={
          <div className="h-screen grid place-items-center">
            <LoadingSkeleton className="w-32 h-32" />
          </div>
        }>
          <Routes>
            <Route element={
              <LazyWrapper>
                <Layout />
              </LazyWrapper>
            }>
              <Route index element={
                <LazyWrapper>
                  <Home />
                </LazyWrapper>
              } />
              <Route path="about" element={
                <LazyWrapper>
                  <About />
                </LazyWrapper>
              } />
              <Route path="services" element={
                <LazyWrapper>
                  <Services />
                </LazyWrapper>
              } />
              <Route path="industries" element={
                <LazyWrapper>
                  <Industries />
                </LazyWrapper>
              } />
              <Route path="solutions" element={
                <LazyWrapper>
                  <Solutions />
                </LazyWrapper>
              } />
              <Route path="insights" element={
                <LazyWrapper>
                  <Insights />
                </LazyWrapper>
              } />
              <Route path="case-studies" element={
                <LazyWrapper>
                  <CaseStudies />
                </LazyWrapper>
              } />
              <Route path="careers" element={
                <LazyWrapper>
                  <Careers />
                </LazyWrapper>
              } />
              <Route path="contact" element={
                <LazyWrapper>
                  <Contact />
                </LazyWrapper>
              } />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <ChatWidget />
      </BrowserRouter>
    </AccessibilityProvider>
  )
}
