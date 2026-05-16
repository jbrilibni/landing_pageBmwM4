import { useState, useRef, useEffect } from 'react'

const panels = [
  {
    id: 'exterior',
    label: 'Exterior',
    image: '/images/bmw-m4-side.jpg',
    title: 'Aggressive Design',
    desc: 'The BMW M4 exterior commands attention with its wide M-specific body, iconic kidney grille, and aerodynamic precision engineering.',
    specs: [
      { label: 'Body Style', value: 'Coupe' },
      { label: 'Wheelbase', value: '2,857 mm' },
      { label: 'Drag Coefficient', value: '0.32 Cd' },
      { label: 'Grille', value: 'Iconic Kidney' },
    ],
  },
  {
    id: 'interior',
    label: 'Interior',
    image: '/images/bmw-m4-interior.jpg',
    title: 'Driver-Focused Cockpit',
    desc: 'Every element of the M4 interior is crafted for the driver. Carbon fiber trim, M sport seats, and the curved iDrive display create a command center.',
    specs: [
      { label: 'Seats', value: 'M Sport Carbon' },
      { label: 'Display', value: '12.3" + 14.9"' },
      { label: 'Trim', value: 'Carbon Fiber' },
      { label: 'Ambient Light', value: '64 Colors' },
    ],
  },
  {
    id: 'performance',
    label: 'Performance',
    image: '/images/bmw-m4-hero.jpg',
    title: 'Engineered to Dominate',
    desc: 'The S58 twin-turbocharged inline-6 produces 503 HP and 650 Nm of torque, catapulting the M4 from 0–100 km/h in just 3.5 seconds.',
    specs: [
      { label: 'Engine', value: 'S58 3.0L I6 TT' },
      { label: 'Power', value: '503 HP' },
      { label: 'Torque', value: '650 Nm' },
      { label: '0-100', value: '3.5 seconds' },
    ],
  },
  {
    id: 'technology',
    label: 'Technology',
    image: '/images/bmw-m4-engine.jpg',
    title: 'M Digital Intelligence',
    desc: 'BMW ConnectedDrive, M-specific displays, and adaptive M chassis electronics deliver a perfect balance of control and freedom.',
    specs: [
      { label: 'System', value: 'BMW OS 8.0' },
      { label: 'M Setup', value: 'Individual' },
      { label: 'Chassis', value: 'M Adaptive' },
      { label: 'Safety', value: 'BMW Active Guard' },
    ],
  },
]

export default function ShowcaseSection() {
  const [activeTab, setActiveTab] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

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

  const panel = panels[activeTab]

  return (
    <section className="showcase-section" id="showcase" ref={sectionRef}>
      <div className="section-header">
        <span className="section-tag">The BMW M4</span>
        <h2 className="section-title">
          Built to <span className="highlight">Impress</span>
        </h2>
        <div className="section-divider" />
      </div>

      {/* Tabs */}
      <div className="showcase-tabs">
        {panels.map((p, i) => (
          <button
            key={p.id}
            className={`showcase-tab ${i === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(i)}
          >
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="showcase-content">
        <div className={`showcase-panel active`} key={panel.id}>
          {/* Image */}
          <div className="showcase-image">
            <img src={panel.image} alt={panel.title} />
            <div className="showcase-image-glow" />
            {/* Corner accents */}
            <div style={{
              position: 'absolute',
              top: 12,
              left: 12,
              width: 30,
              height: 30,
              borderTop: '1.5px solid rgba(0,212,255,0.5)',
              borderLeft: '1.5px solid rgba(0,212,255,0.5)',
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'absolute',
              bottom: 12,
              right: 12,
              width: 30,
              height: 30,
              borderBottom: '1.5px solid rgba(0,212,255,0.5)',
              borderRight: '1.5px solid rgba(0,212,255,0.5)',
              pointerEvents: 'none'
            }} />
          </div>

          {/* Info */}
          <div className="showcase-info">
            <h3>{panel.title}</h3>
            <p>{panel.desc}</p>
            <div className="showcase-specs">
              {panel.specs.map((spec) => (
                <div key={spec.label} className="spec-row">
                  <span className="spec-label">{spec.label}</span>
                  <span className="spec-value">{spec.value}</span>
                </div>
              ))}
            </div>
            <button
              className="btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>Configure Your M4</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
