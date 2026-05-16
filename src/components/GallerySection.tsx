import { useState, useRef, useEffect } from 'react'

const slides = [
  {
    image: '/images/bmw-m4-hero.jpg',
    title: 'BMW M4 Competition',
    subtitle: 'Night City Series',
  },
  {
    image: '/images/bmw-m4-side.jpg',
    title: 'Side Profile Dominance',
    subtitle: 'Aerodynamic Perfection',
  },
  {
    image: '/images/bmw-m4-interior.jpg',
    title: 'Cockpit Experience',
    subtitle: 'Driver-Centric Design',
  },
  {
    image: '/images/bmw-m4-rear.jpg',
    title: 'Quad Exhaust Power',
    subtitle: 'Signature Rear Identity',
  },
  {
    image: '/images/bmw-m4-engine.jpg',
    title: 'S58 Power Plant',
    subtitle: '503 HP Twin Turbo',
  },
]

export default function GallerySection() {
  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = (index: number) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrent(index)
    setTimeout(() => setIsTransitioning(false), 700)
  }

  const prev = () => goTo((current - 1 + slides.length) % slides.length)
  const next = () => goTo((current + 1) % slides.length)

  useEffect(() => {
    autoRef.current = setInterval(next, 5000)
    return () => { if (autoRef.current) clearInterval(autoRef.current) }
  }, [current])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const header = sectionRef.current?.querySelector('.section-header')
          header?.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="gallery-section" id="gallery" ref={sectionRef}>
      <div className="section-header">
        <span className="section-tag">Visual Stories</span>
        <h2 className="section-title">
          M4 <span className="highlight">Gallery</span>
        </h2>
        <div className="section-divider" />
      </div>

      {/* Slider */}
      <div className="gallery-slider">
        <div
          ref={trackRef}
          className="gallery-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="gallery-slide">
              <img src={slide.image} alt={slide.title} />
              <div className="gallery-slide-info">
                <h4>{slide.title}</h4>
                <p>{slide.subtitle}</p>
              </div>
              {/* Scan line effect */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
                pointerEvents: 'none',
                zIndex: 5
              }} />
            </div>
          ))}
        </div>

        {/* Side arrows */}
        <button
          onClick={prev}
          style={{
            position: 'absolute',
            left: 30,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            width: 56,
            height: 56,
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(0,0,0,0.6)',
            color: '#fff',
            fontSize: 22,
            cursor: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(10px)',
            clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
            transition: 'all 0.3s ease'
          }}
        >
          ‹
        </button>
        <button
          onClick={next}
          style={{
            position: 'absolute',
            right: 30,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            width: 56,
            height: 56,
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(0,0,0,0.6)',
            color: '#fff',
            fontSize: 22,
            cursor: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(10px)',
            clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
            transition: 'all 0.3s ease'
          }}
        >
          ›
        </button>
      </div>

      {/* Controls */}
      <div className="gallery-controls">
        <button className="gallery-btn" onClick={prev}>‹</button>
        <div className="gallery-dots">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`gallery-dot ${i === current ? 'active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button className="gallery-btn" onClick={next}>›</button>
      </div>

      {/* Slide counter */}
      <div style={{
        textAlign: 'center',
        marginTop: 16,
        fontFamily: 'Orbitron, sans-serif',
        fontSize: 12,
        letterSpacing: 4,
        color: 'rgba(255,255,255,0.3)'
      }}>
        <span style={{ color: '#00d4ff' }}>{String(current + 1).padStart(2, '0')}</span>
        {' / '}
        {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  )
}
