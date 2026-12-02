import { useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Recognition from './components/Recognition'
import Contact from './components/Contact'
import Footer from './components/Footer'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-primary"
    />
  )
}

export default function App() {
  const reduceMotion = useReducedMotion()
  const [intro, setIntro] = useState(!reduceMotion)
  // Site mounts when the intro zooms into the screen, so Hero animates in then.
  const [ready, setReady] = useState(!!reduceMotion)

  return (
    <div className="relative min-h-screen bg-ink text-cream">
      {intro && (
        <Intro onReveal={() => setReady(true)} onDone={() => setIntro(false)} />
      )}
      {ready && (
        <>
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero />
            <Projects />
            <Experience />
            <Recognition />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
