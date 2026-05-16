import { useEffect, useRef } from 'react'

const features = [
  {
    icon: '🏎️',
    title: 'M TwinPower Turbo',
    desc: 'S58 3.0L inline-6 with twin-scroll turbochargers delivering relentless power across every rev range.',
  },
  {
    icon: '🔧',
    title: 'M Active Differential',
    desc: 'Fully variable locking rear differential with instant torque vectoring for perfect cornering balance.',
  },
  {
    icon: '🧠',
    title: 'M Drive Logic',
    desc: 'Intelligent chassis electronics adapt in milliseconds, delivering optimal dynamics in any condition.',
  },
  {
    icon: '🛞',
    title: 'M Carbon Ceramics',
    desc: 'Optional carbon ceramic brakes reduce unsprung weight by 23 kg for extreme stopping power.',
  },
  {
    icon: '📱',
    title: 'BMW iDrive 8',
    desc: 'Curved 12.3" + 14.9" touchscreen with M-specific displays and real-time telemetry data.',
  },
  {
    icon: '🌐',
    title: 'M xDrive AWD',
    desc: 'Fully variable all-wheel drive system with pure rear-wheel drive mode for ultimate driver control.',
  },
]

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const header = sectionRef.current?.querySelector('.section-header')
          header?.classList.add('visible')

          const cards = sectionRef.current?.querySelectorAll('.feature-card')
          cards?.forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 120)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="features-section" id="technology" ref={sectionRef}>
      <div className="features-bg" />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
        <div className="section-header">
          <span className="section-tag">M Technology</span>
          <h2 className="section-title">
            Engineered <span className="highlight">Excellence</span>
          </h2>
          <div className="section-divider" />
        </div>
      </div>

      <div className="features-grid">
        {features.map((feat, i) => (
          <div
            key={i}
            className="feature-card glass-card"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="feature-icon">{feat.icon}</div>
            <h4 className="feature-title">{feat.title}</h4>
            <p className="feature-desc">{feat.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA Banner */}
      <div style={{
        maxWidth: 1200,
        margin: '80px auto 0',
        padding: '0 40px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(0,102,255,0.06) 100%)',
          border: '1px solid rgba(0,212,255,0.2)',
          padding: '60px 60px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 30,
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Top border glow */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: 'linear-gradient(90deg, transparent, #00d4ff, transparent)'
          }} />

          <div>
            <h3 style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 'clamp(22px, 3vw, 36px)',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '-1px',
              marginBottom: 12,
              color: '#fff'
            }}>
              Ready to Experience<br />
              <span style={{ color: '#00d4ff' }}>The Ultimate?</span>
            </h3>
            <p style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: 16,
              letterSpacing: 2,
              color: 'rgba(255,255,255,0.4)',
              textTransform: 'uppercase'
            }}>
              Book your exclusive M4 test drive today
            </p>
          </div>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }} id="contact">
            <button className="btn-primary">
              <span>Configure M4</span>
            </button>
            <button className="btn-secondary">
              <span>Book Test Drive</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
