import { useEffect, useRef, useState } from 'react'

export default function EngineSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [rpm, setRpm] = useState(800)
  const [isRevving, setIsRevving] = useState(false)
  const barsRef = useRef<HTMLDivElement[]>([])
  const rpmRef = useRef(800)
  const rafRef = useRef<number>(0)

  const barCount = 32

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          const header = sectionRef.current?.querySelector('.section-header')
          header?.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Animate vibe bars
  useEffect(() => {
    if (!visible) return

    const animate = () => {
      barsRef.current.forEach((bar, i) => {
        if (!bar) return
        const base = rpmRef.current / 8000
        const freq = Math.sin(Date.now() * 0.005 * (i + 1) * 0.3) * 0.5 + 0.5
        const height = (base * 0.7 + freq * 0.3) * 100
        bar.style.height = `${Math.max(8, height)}%`
        const hue = Math.floor(180 + (i / barCount) * 180)
        bar.style.background = `hsl(${hue}, 100%, 50%)`
        bar.style.boxShadow = `0 0 ${height * 0.1}px hsl(${hue}, 100%, 50%)`
        bar.style.opacity = (0.4 + base * 0.6).toString()
      })

      // Slowly oscillate rpm
      if (!isRevving) {
        rpmRef.current = 800 + Math.sin(Date.now() * 0.001) * 400 + Math.random() * 100
        setRpm(Math.floor(rpmRef.current))
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [visible, isRevving])

  const handleRev = () => {
    if (isRevving) return
    setIsRevving(true)
    const startTime = Date.now()
    const revUp = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / 1500, 1)
      const eased = Math.pow(progress, 0.4)
      const newRpm = 800 + eased * 7200
      rpmRef.current = newRpm
      setRpm(Math.floor(newRpm))
      if (progress >= 1) {
        clearInterval(revUp)
        // Rev down
        const downStart = Date.now()
        const revDown = setInterval(() => {
          const el = Date.now() - downStart
          const pr = Math.min(el / 2000, 1)
          const newR = 8000 - pr * 7200
          rpmRef.current = newR
          setRpm(Math.floor(newR))
          if (pr >= 1) {
            clearInterval(revDown)
            setIsRevving(false)
          }
        }, 16)
      }
    }, 16)
  }

  return (
    <section className="engine-section" id="engine" ref={sectionRef}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', marginBottom: 80 }}>
        <div className="section-header">
          <span className="section-tag">Engine Vibe</span>
          <h2 className="section-title">
            Feel the <span className="highlight">S58 Roar</span>
          </h2>
          <div className="section-divider" />
        </div>
      </div>

      <div className="engine-content">
        {/* Info */}
        <div className="engine-info">
          <h3>Twin-Turbo<br />Inline-6 Masterpiece</h3>
          <p>
            The BMW S58 engine is the heart of the M4 Competition — a 3.0-liter
            twin-turbocharged inline-6 producing 503 HP and 650 Nm of torque.
            Developed purely for performance, every component is precision-engineered.
          </p>

          {/* Engine specs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 36 }}>
            {[
              { label: 'Displacement', value: '2,993 cc' },
              { label: 'Configuration', value: 'I6 Twin Turbo' },
              { label: 'Compression', value: '9.3:1' },
              { label: 'Fuel System', value: 'Direct Injection' },
            ].map((item) => (
              <div key={item.label} className="spec-row">
                <span className="spec-label">{item.label}</span>
                <span className="spec-value">{item.value}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <img
              src="/images/bmw-m4-engine.jpg"
              alt="BMW M4 Engine"
              style={{
                width: '100%',
                height: 220,
                objectFit: 'cover',
                filter: 'brightness(0.7) saturate(1.2)',
                border: '1px solid rgba(0,212,255,0.15)'
              }}
            />
          </div>
        </div>

        {/* Visualizer */}
        <div className="engine-visual">
          {/* RPM Display */}
          <div className="rpm-display">
            <div className="rpm-value">{rpm.toLocaleString()}</div>
            <div className="rpm-label">RPM — Engine Speed</div>
            {/* RPM bar */}
            <div style={{
              marginTop: 16,
              height: 4,
              background: 'rgba(255,255,255,0.05)',
              borderRadius: 2,
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${(rpm / 8000) * 100}%`,
                background: rpm > 6000
                  ? 'linear-gradient(90deg, #00d4ff, #ff2244)'
                  : 'linear-gradient(90deg, #00d4ff, #8844ff)',
                transition: 'width 0.1s ease',
                boxShadow: '0 0 10px #00d4ff'
              }} />
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 6,
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 9,
              letterSpacing: 2,
              color: 'rgba(255,255,255,0.2)'
            }}>
              <span>0</span><span>2K</span><span>4K</span><span>6K</span><span>8K</span>
            </div>
          </div>

          {/* Waveform Visualizer */}
          <div style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(0,212,255,0.1)',
            padding: '24px 20px 20px',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 1,
              background: 'linear-gradient(90deg, transparent, #00d4ff, transparent)'
            }} />
            <div style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: 11,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)',
              marginBottom: 16,
              textAlign: 'center'
            }}>
              Engine Frequency Visualizer
            </div>
            <div className="engine-vibe-bars" style={{ height: 120 }}>
              {Array.from({ length: barCount }).map((_, i) => (
                <div
                  key={i}
                  ref={(el) => { if (el) barsRef.current[i] = el }}
                  style={{
                    flex: 1,
                    background: '#00d4ff',
                    borderRadius: '2px 2px 0 0',
                    minHeight: 8,
                    alignSelf: 'flex-end',
                    transition: 'height 0.08s ease'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Rev button */}
          <button
            className={`btn-primary`}
            onClick={handleRev}
            style={{
              width: '100%',
              padding: '20px',
              clipPath: 'none',
              background: isRevving
                ? 'linear-gradient(135deg, #ff2244, #ff6600)'
                : 'linear-gradient(135deg, #00d4ff, #0066ff)',
              cursor: 'none',
              fontSize: 13,
              letterSpacing: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              boxShadow: isRevving ? '0 0 30px rgba(255,34,68,0.4)' : '0 0 30px rgba(0,212,255,0.3)',
              transition: 'all 0.3s ease'
            }}
          >
            <span>{isRevving ? '⚡ REVVING...' : '🔊 REV ENGINE'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
