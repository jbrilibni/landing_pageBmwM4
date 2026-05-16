import { useEffect, useRef, useState } from 'react'

interface SpeedometerProps {
  value: number
  max: number
  label: string
  unit: string
  color: string
  index: number
}

function Speedometer({ value, max, label, unit, color, index }: SpeedometerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const currentValRef = useRef(0)
  const targetValRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const DPR = Math.min(window.devicePixelRatio || 1, 2)
    const SIZE = 240
    canvas.width = SIZE * DPR
    canvas.height = SIZE * DPR
    canvas.style.width = SIZE + 'px'
    canvas.style.height = SIZE + 'px'
    ctx.scale(DPR, DPR)

    const cx = SIZE / 2
    const cy = SIZE / 2
    const radius = 95
    const startAngle = Math.PI * 0.75
    const endAngle = Math.PI * 2.25
    const totalRange = endAngle - startAngle

    // Stagger entrance
    setTimeout(() => {
      targetValRef.current = value
    }, index * 300 + 500)

    const hexToRgb = (hex: string) => {
      const r = parseInt(hex.slice(1, 3), 16)
      const g = parseInt(hex.slice(3, 5), 16)
      const b = parseInt(hex.slice(5, 7), 16)
      return `${r},${g},${b}`
    }
    const rgb = hexToRgb(color)

    const draw = (val: number) => {
      ctx.clearRect(0, 0, SIZE, SIZE)

      // Outer glow ring
      const outerGlow = ctx.createRadialGradient(cx, cy, radius - 20, cx, cy, radius + 20)
      outerGlow.addColorStop(0, `rgba(${rgb},0)`)
      outerGlow.addColorStop(0.5, `rgba(${rgb},0.05)`)
      outerGlow.addColorStop(1, `rgba(${rgb},0)`)
      ctx.beginPath()
      ctx.arc(cx, cy, radius + 18, 0, Math.PI * 2)
      ctx.fillStyle = outerGlow
      ctx.fill()

      // Background arc
      ctx.beginPath()
      ctx.arc(cx, cy, radius, startAngle, endAngle)
      ctx.strokeStyle = 'rgba(255,255,255,0.05)'
      ctx.lineWidth = 10
      ctx.lineCap = 'butt'
      ctx.stroke()

      // Segment ticks
      const segCount = 30
      for (let i = 0; i <= segCount; i++) {
        const angle = startAngle + (totalRange * i) / segCount
        const isMajor = i % 5 === 0
        const innerR = isMajor ? radius - 18 : radius - 10
        const outerR = radius + (isMajor ? 8 : 4)
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR)
        ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR)
        ctx.strokeStyle = isMajor ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)'
        ctx.lineWidth = isMajor ? 2 : 1
        ctx.stroke()

        // Major tick labels
        if (isMajor) {
          const labelR = innerR - 14
          const labelVal = Math.round((max * i) / segCount)
          ctx.fillStyle = 'rgba(255,255,255,0.25)'
          ctx.font = `10px Orbitron, monospace`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(
            labelVal >= 1000 ? `${Math.round(labelVal / 1000)}K` : `${labelVal}`,
            cx + Math.cos(angle) * labelR,
            cy + Math.sin(angle) * labelR
          )
        }
      }

      // Value arc with gradient
      const ratio = val / max
      const valueAngle = startAngle + totalRange * ratio

      if (ratio > 0.01) {
        // Shadow arc for glow effect
        ctx.beginPath()
        ctx.arc(cx, cy, radius, startAngle, valueAngle)
        ctx.strokeStyle = `rgba(${rgb},0.3)`
        ctx.lineWidth = 18
        ctx.lineCap = 'butt'
        ctx.stroke()

        // Main arc
        ctx.beginPath()
        ctx.arc(cx, cy, radius, startAngle, valueAngle)
        ctx.strokeStyle = color
        ctx.lineWidth = 8
        ctx.lineCap = 'butt'
        ctx.stroke()
      }

      // Needle
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(valueAngle)
      // Needle glow
      ctx.shadowColor = color
      ctx.shadowBlur = 15
      ctx.beginPath()
      ctx.moveTo(-8, -2)
      ctx.lineTo(radius - 20, 0)
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(-12, 0)
      ctx.lineTo(-8, -2)
      ctx.lineTo(-8, 2)
      ctx.fillStyle = color
      ctx.fill()
      ctx.shadowBlur = 0
      ctx.restore()

      // Center hub
      const hubGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12)
      hubGrad.addColorStop(0, '#333')
      hubGrad.addColorStop(1, '#111')
      ctx.beginPath()
      ctx.arc(cx, cy, 12, 0, Math.PI * 2)
      ctx.fillStyle = hubGrad
      ctx.fill()
      ctx.beginPath()
      ctx.arc(cx, cy, 5, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.shadowColor = color
      ctx.shadowBlur = 10
      ctx.fill()
      ctx.shadowBlur = 0

      // Value text
      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      ctx.font = `bold 28px Orbitron, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(
        val >= 1000 ? Math.round(val).toLocaleString() : Math.round(val).toString(),
        cx,
        cy + 26
      )

      // Unit
      ctx.fillStyle = color
      ctx.font = `bold 11px Rajdhani, sans-serif`
      ctx.letterSpacing = '3px'
      ctx.fillText(unit, cx, cy + 46)
    }

    // Oscillation targets
    let oscillationDir = 1
    let frame = 0

    const animate = () => {
      frame++

      // Ease current to target
      const diff = targetValRef.current - currentValRef.current
      currentValRef.current += diff * 0.035

      // Natural oscillation after stabilization
      if (frame > 150 && Math.abs(diff) < value * 0.05) {
        if (Math.random() < 0.01) {
          oscillationDir = -oscillationDir
          const amplitude = value * 0.06
          targetValRef.current = value + oscillationDir * amplitude * Math.random()
          targetValRef.current = Math.max(0, Math.min(targetValRef.current, max))
        }
      }

      draw(currentValRef.current)
      animRef.current = requestAnimationFrame(animate)
    }

    animRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animRef.current)
    }
  }, [value, max, color, unit, index])

  return (
    <div className="speedo-wrap">
      <canvas ref={canvasRef} />
      <span className="speedo-label">{label}</span>
    </div>
  )
}

export default function SpeedometerSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="speedometer-section"
      id="performance"
      ref={sectionRef}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: 'opacity 1s ease, transform 1s ease'
      }}
    >
      <div className="speedometer-bg" />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '60px', padding: '0 20px' }}>
        <span style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: '11px',
          letterSpacing: '8px',
          textTransform: 'uppercase',
          color: '#00d4ff',
          display: 'block',
          marginBottom: '12px'
        }}>
          Live Instrument Cluster
        </span>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 'clamp(24px, 4vw, 48px)',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '-1px',
          color: '#fff'
        }}>
          Performance <span style={{ color: '#00d4ff' }}>Metrics</span>
        </h2>
        <div style={{
          width: 60,
          height: 2,
          background: 'linear-gradient(90deg, #00d4ff, #ff2244)',
          margin: '20px auto 0',
          boxShadow: '0 0 12px #00d4ff'
        }} />
      </div>

      {/* Speedometers */}
      <div className="speedometer-container">
        {visible && (
          <>
            <Speedometer value={244} max={300} label="Velocity" unit="KM/H" color="#00d4ff" index={0} />
            <Speedometer value={7200} max={9000} label="Engine RPM" unit="RPM" color="#ff2244" index={1} />
            <Speedometer value={503} max={600} label="Horsepower" unit="BHP" color="#8844ff" index={2} />
          </>
        )}
      </div>

      {/* Bottom footnote */}
      <p style={{
        textAlign: 'center',
        marginTop: 50,
        fontFamily: 'Rajdhani, sans-serif',
        fontSize: 12,
        letterSpacing: 3,
        color: 'rgba(255,255,255,0.2)',
        textTransform: 'uppercase'
      }}>
        * Instruments display simulated values for demonstration purposes
      </p>
    </section>
  )
}
