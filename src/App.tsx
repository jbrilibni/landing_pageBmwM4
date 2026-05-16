import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import LoadingScreen from './components/LoadingScreen'
import HeroSection from './components/HeroSection'
import StatsSection from './components/StatsSection'
import SpeedometerSection from './components/SpeedometerSection'
import ShowcaseSection from './components/ShowcaseSection'
import GallerySection from './components/GallerySection'
import EngineSection from './components/EngineSection'
import FeaturesSection from './components/FeaturesSection'
import CinematicStrip from './components/CinematicStrip'
import FooterSection from './components/FooterSection'
import CustomCursor from './components/CustomCursor'
import ParticlesBackground from './components/ParticlesBackground'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (loading) return

    const lenis = new Lenis({
      duration: 1.3,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId: number
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Scroll reveal for generic elements
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )
    revealElements.forEach((el) => revealObserver.observe(el))

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      revealObserver.disconnect()
    }
  }, [loading])

  return (
    <div className="relative bg-black min-h-screen overflow-x-hidden">
      <CustomCursor />
      <ParticlesBackground />
      <LoadingScreen isLoading={loading} />
      {!loading && (
        <>
          <Navbar />
          <main>
            <HeroSection />
            <StatsSection />
            <SpeedometerSection />
            <ShowcaseSection />
            <CinematicStrip />
            <FeaturesSection />
            <GallerySection />
            <EngineSection />
          </main>
          <FooterSection />
        </>
      )}
    </div>
  )
}

export default App
