import { useEffect, useRef } from 'react'

export default function CinematicStrip() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add('in-view')
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="cinematic-strip" ref={ref}>
      <div className="bg-img" />

      {/* Bottom fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '120px',
        background: 'linear-gradient(to top, #050505, transparent)',
        zIndex: 2
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '120px',
        background: 'linear-gradient(to bottom, #000, transparent)',
        zIndex: 2
      }} />

      <div className="cinematic-content">
        <p className="cinematic-quote">
          "The most powerful<br />
          <em>road-legal M car</em><br />
          ever produced."
        </p>
        <div style={{
          marginTop: 32,
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: 12,
          letterSpacing: 6,
          color: 'rgba(255,255,255,0.3)',
          textTransform: 'uppercase'
        }}>
          — BMW M Division, 2024
        </div>
      </div>

      {/* Scanlines */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)',
        pointerEvents: 'none',
        zIndex: 3
      }} />
    </div>
  )
}
