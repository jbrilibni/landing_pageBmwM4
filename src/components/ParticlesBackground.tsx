import { useEffect, useRef } from 'react'

export default function ParticlesBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const particles: HTMLDivElement[] = []
    const count = 40

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      const size = Math.random() * 2.5 + 0.5
      const left = Math.random() * 100
      const duration = Math.random() * 15 + 10
      const delay = Math.random() * 10
      const drift = (Math.random() - 0.5) * 100

      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        --drift: ${drift}px;
        background: ${Math.random() > 0.5 ? '#00d4ff' : '#ff2244'};
        opacity: ${Math.random() * 0.4};
      `
      container.appendChild(p)
      particles.push(p)
    }

    return () => {
      particles.forEach(p => p.remove())
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="particles-container"
      aria-hidden="true"
    />
  )
}
