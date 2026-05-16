import { useEffect, useRef, useState } from 'react'

interface Props {
  isLoading: boolean
}

export default function LoadingScreen({ isLoading }: Props) {
  const barRef = useRef<HTMLDivElement>(null)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (!isLoading) return
    let current = 0
    const target = 100
    const interval = setInterval(() => {
      const increment = Math.random() * 4 + 1
      current = Math.min(current + increment, target)
      setPct(Math.floor(current))
      if (barRef.current) {
        barRef.current.style.width = `${current}%`
      }
      if (current >= target) clearInterval(interval)
    }, 40)
    return () => clearInterval(interval)
  }, [isLoading])

  return (
    <div className={`loading-screen ${!isLoading ? 'hidden' : ''}`}>
      {/* BMW Logo SVG */}
      <svg className="bmw-logo-svg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer ring */}
        <circle cx="100" cy="100" r="95" fill="none" stroke="white" strokeWidth="8"/>
        {/* BMW Circle */}
        <circle cx="100" cy="100" r="85" fill="none"/>
        {/* Top black quadrant */}
        <path d="M100 15 A85 85 0 0 1 185 100 L100 100 Z" fill="#1a1a1a"/>
        {/* Right white quadrant */}
        <path d="M185 100 A85 85 0 0 1 100 185 L100 100 Z" fill="white"/>
        {/* Bottom black quadrant */}
        <path d="M100 185 A85 85 0 0 1 15 100 L100 100 Z" fill="#1a1a1a"/>
        {/* Left white quadrant */}
        <path d="M15 100 A85 85 0 0 1 100 15 L100 100 Z" fill="white"/>
        {/* Blue overlays on top and bottom quadrants */}
        <path d="M100 15 A85 85 0 0 1 185 100 L100 100 Z" fill="#0066CC" opacity="0.9"/>
        <path d="M100 185 A85 85 0 0 1 15 100 L100 100 Z" fill="#0066CC" opacity="0.9"/>
        {/* Center circle */}
        <circle cx="100" cy="100" r="3" fill="white"/>
        {/* BMW Text */}
        <text x="100" y="145" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial, sans-serif" letterSpacing="3">BMW</text>
        {/* Neon glow ring */}
        <circle cx="100" cy="100" r="95" fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.4"/>
      </svg>

      <div className="loading-bar-container">
        <div ref={barRef} className="loading-bar" />
      </div>

      <p className="loading-text">Loading Experience</p>
      <p className="loading-percentage">{pct}%</p>

      {/* Corner decorations */}
      <div style={{
        position: 'absolute',
        top: 30,
        left: 30,
        width: 40,
        height: 40,
        borderTop: '1px solid rgba(0,212,255,0.4)',
        borderLeft: '1px solid rgba(0,212,255,0.4)'
      }} />
      <div style={{
        position: 'absolute',
        top: 30,
        right: 30,
        width: 40,
        height: 40,
        borderTop: '1px solid rgba(0,212,255,0.4)',
        borderRight: '1px solid rgba(0,212,255,0.4)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: 30,
        left: 30,
        width: 40,
        height: 40,
        borderBottom: '1px solid rgba(0,212,255,0.4)',
        borderLeft: '1px solid rgba(0,212,255,0.4)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 40,
        height: 40,
        borderBottom: '1px solid rgba(0,212,255,0.4)',
        borderRight: '1px solid rgba(0,212,255,0.4)'
      }} />
    </div>
  )
}
