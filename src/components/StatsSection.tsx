import { useEffect, useRef, useState } from 'react'

const stats = [
  { number: 503, unit: 'HP', label: 'Peak Horsepower', icon: '⚡', decimals: 0 },
  { number: 650, unit: 'Nm', label: 'Maximum Torque', icon: '🔩', decimals: 0 },
  { number: 3.5, unit: 's', label: '0 – 100 km/h', icon: '🏁', decimals: 1 },
  { number: 250, unit: '+', label: 'Top Speed km/h', icon: '🚀', decimals: 0 },
]

function useCountUp(target: number, decimals: number, isVisible: boolean) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (!isVisible) return
    const duration = 2200
    const start = performance.now()
    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = target * eased
      setValue(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setValue(target)
      }
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [isVisible, target, decimals])

  return value
}

function StatItem({
  stat,
  index,
  isVisible
}: {
  stat: typeof stats[0],
  index: number,
  isVisible: boolean
}) {
  const value = useCountUp(stat.number, stat.decimals, isVisible)

  return (
    <div
      className="stat-item"
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="stat-icon">{stat.icon}</div>
      <div className="stat-number">
        <span className="counter-number">
          {stat.decimals > 0 ? value.toFixed(stat.decimals) : value}
        </span>
        <span className="stat-unit"> {stat.unit}</span>
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  )
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          const items = sectionRef.current?.querySelectorAll('.stat-item')
          items?.forEach((item, i) => {
            setTimeout(() => item.classList.add('visible'), i * 150)
          })
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-section" id="stats" ref={sectionRef}>
      {/* Background text watermark */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'Orbitron, sans-serif',
        fontSize: 'clamp(60px, 14vw, 180px)',
        fontWeight: 900,
        color: 'rgba(255,255,255,0.012)',
        letterSpacing: '-5px',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        pointerEvents: 'none',
      }}>
        M POWER
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <StatItem key={i} stat={stat} index={i} isVisible={isVisible} />
        ))}
      </div>

      {/* Tech badges */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: '60px',
        gap: '12px',
        flexWrap: 'wrap',
        padding: '0 20px'
      }}>
        {[
          { label: 'Twin Turbo', color: '#00d4ff' },
          { label: 'S58 Engine', color: '#00d4ff' },
          { label: 'M xDrive', color: '#ff2244' },
          { label: 'M Carbon Brakes', color: '#8844ff' },
          { label: '8-Speed M DCT', color: '#00d4ff' },
        ].map((badge) => (
          <span key={badge.label} style={{
            fontFamily: 'Rajdhani, sans-serif',
            fontSize: '11px',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            color: badge.color,
            padding: '10px 22px',
            border: `1px solid ${badge.color}33`,
            background: `${badge.color}0a`,
            transition: 'all 0.3s ease',
          }}>
            {badge.label}
          </span>
        ))}
      </div>
    </section>
  )
}
