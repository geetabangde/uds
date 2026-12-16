import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

import Navbar from './components/Navbar/Navbar'
import CustomCursor from './components/CustomCursor/CustomCursor'
import ScrollProgress from './components/ScrollProgress/ScrollProgress'
import BackgroundMusic from './components/BackgroundMusic/BackgroundMusic'
import PageTransition from './components/PageTransition/PageTransition'

import Home from './pages/Home/Home'
import About from './pages/About/About'
// import Services from './pages/Services/Services'
import ServiceDetail from './pages/ServiceDetail/ServiceDetail'
import Blogs from './pages/Blogs/Blogs'
import BlogDetail from './pages/BlogDetail/BlogDetail'
import Portfolio from './pages/Portfolio/Portfolio'
import Products from './pages/Products/Products'
import ProjectDetail from './pages/ProjectDetail/ProjectDetail'
import Contact from './pages/Contact/Contact'
import Careers from './pages/Careers/Careers'

function SmoothScroll({ locked }) {
  const lenisRef = useRef(null)
  const lockedRef = useRef(locked)
  lockedRef.current = locked

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    lenisRef.current = lenis
    window.lenis = lenis

    if (lockedRef.current) {
      lenis.scrollTo(0, { immediate: true })
      lenis.stop()
    }

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
      delete window.lenis
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (locked) {
      lenis.scrollTo(0, { immediate: true })
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [locked])

  return null
}

function ScrollToTop() {
  const location = useLocation()
  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname])
  return null
}

function NotFound() {
  return (
    <PageTransition>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px', paddingTop: '85px' }}>
        <h1 style={{ fontSize: 'clamp(48px, 8vw, 96px)', marginBottom: '16px', letterSpacing: '-0.03em', lineHeight: 1 }}>404</h1>
        <p style={{ fontSize: '14px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '40px' }}>Page Coming Soon</p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-flex' }}>Back to Home</Link>
      </div>
    </PageTransition>
  )
}

function AnimatedRoutes({ homeIntroDone }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home introReady={homeIntroDone} />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/services" element={<Services />} /> */}
        <Route path="/projects" element={<Products />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<BlogDetail />} />
        {/*
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/portfolio" element={<Portfolio />} />
        */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

function AppInner() {
  const location = useLocation()
  const [homeIntroDone, setHomeIntroDone] = useState(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return window.location.pathname !== '/' || reduce
  })

  const introLocked = location.pathname === '/' && !homeIntroDone

  useEffect(() => {
    if (location.pathname !== '/') {
      if (!homeIntroDone) setHomeIntroDone(true)
      return
    }
    if (homeIntroDone) return

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    // The intro (video playing, header and heading still hidden) ends on whichever comes first:
    //  1. the timer, after 7 seconds, or
    //  2. the visitor doing something: scrolling, a click or tap, or a key press.
    const finishIntro = () => setHomeIntroDone(true)
    const timer = setTimeout(finishIntro, 7000)

    // Ignore the first moment, so a touch or a scroll that was already under way does not skip it
    const startedAt = Date.now()
    const onInteract = () => {
      if (Date.now() - startedAt > 600) finishIntro()
    }
    const triggers = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    triggers.forEach((name) => window.addEventListener(name, onInteract, { passive: true }))

    return () => {
      clearTimeout(timer)
      triggers.forEach((name) => window.removeEventListener(name, onInteract))
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [location.pathname, homeIntroDone])

  return (
    <>
      <ScrollToTop />
      <SmoothScroll locked={introLocked} />
      <CustomCursor />
      {!introLocked && <ScrollProgress />}
      <Navbar visible={!introLocked} />
      <BackgroundMusic />
      <AnimatedRoutes homeIntroDone={homeIntroDone} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
