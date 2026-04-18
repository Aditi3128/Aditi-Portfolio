import { Suspense, lazy, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { useScrollAnimation } from './hooks/useScrollAnimation'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Experience = lazy(() => import('./pages/Experience'))
const Contact = lazy(() => import('./pages/Contact'))

export function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function FadeUp({ children, delay = 0, className = '' }) {
  const motionState = useScrollAnimation({ delay, threshold: 0.18, rootMargin: '0px 0px -80px 0px' })

  return (
    <motion.div
      ref={motionState.ref}
      className={className}
      initial={motionState.initial}
      animate={motionState.animate}
      transition={motionState.transition}
    >
      {children}
    </motion.div>
  )
}

export const heroVariants = {
  hidden: { opacity: 0, x: -36, y: 12 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  }),
}

export const badgeVariants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.05, type: 'spring', stiffness: 200 },
  }),
}

function AnimatedRoutes() {
  const location = useLocation()

  useEffect(() => {
    const glow = document.createElement('div')
    glow.id = 'cursor-glow'
    document.body.appendChild(glow)

    const move = (event) => {
      glow.style.left = `${event.clientX}px`
      glow.style.top = `${event.clientY}px`
    }

    window.addEventListener('mousemove', move)

    return () => {
      window.removeEventListener('mousemove', move)
      glow.remove()
    }
  }, [])

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<div className="page-shell flex min-h-[60vh] items-center justify-center px-6 text-sm text-[var(--text-muted)]">Loading...</div>}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.key}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      <Footer />
    </>
  )
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
