import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './styles/global.css'
import { Footer, Header } from './components/Layout'
import Home from './pages/Home'
import Work from './pages/Work'
import About from './pages/About'
import Contact from './pages/Contact'
import VisualPlayground from './pages/VisualPlayground'
import ProjectPage, { NotFound } from './pages/ProjectPage'

function Site() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef(pathname)
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    previousPath.current = pathname
  }, [pathname, hash])

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div id="top" />
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<Work />} />
      <Route path="/work/:slug" element={<ProjectPage />} />
      <Route path="/visual-playground" element={<VisualPlayground />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </>
}

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <LazyMotion features={domAnimation} strict>
      <BrowserRouter basename={import.meta.env.BASE_URL}><Site /></BrowserRouter>
    </LazyMotion>
  </MotionConfig>,
)
