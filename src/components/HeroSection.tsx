import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const rafRef = useRef<number>(0)

  // Three.js particle system
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    rendererRef.current = renderer

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    // Particle system
    const geometry = new THREE.BufferGeometry()
    const count = 1200
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10

      // Blue or red tint
      const isBlue = Math.random() > 0.3
      colors[i * 3] = isBlue ? 0 : 1
      colors[i * 3 + 1] = isBlue ? 0.6 : 0.1
      colors[i * 3 + 2] = isBlue ? 1 : 0.2

      sizes[i] = Math.random() * 2 + 0.5
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Light streak geometry (lines)
    const lineCount = 8
    const lineGroup = new THREE.Group()
    for (let i = 0; i < lineCount; i++) {
      const lineGeo = new THREE.BufferGeometry()
      const y = (Math.random() - 0.5) * 6
      const z = (Math.random() - 0.5) * 2
      const linePositions = new Float32Array([
        -12, y, z,
        12, y, z
      ])
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
      const isBlue = Math.random() > 0.4
      const lineMat = new THREE.LineBasicMaterial({
        color: isBlue ? 0x00d4ff : 0xff2244,
        transparent: true,
        opacity: 0,
      })
      const line = new THREE.Line(lineGeo, lineMat)
      line.userData = {
        delay: Math.random() * 6,
        speed: Math.random() * 0.5 + 0.2,
        maxOpacity: Math.random() * 0.4 + 0.1
      }
      lineGroup.add(line)
    }
    scene.add(lineGroup)

    let time = 0

    const animate = () => {
      time += 0.008

      // Rotate particles slowly
      particles.rotation.y = time * 0.03
      particles.rotation.x = Math.sin(time * 0.1) * 0.05

      // Animate light streaks
      lineGroup.children.forEach((obj) => {
        const line = obj as THREE.Line
        const mat = line.material as THREE.LineBasicMaterial
        const phaseTime = (time + line.userData.delay) % 8
        if (phaseTime < 1) {
          mat.opacity = phaseTime * line.userData.maxOpacity
          line.position.x = -15 + phaseTime * 2
        } else if (phaseTime < 5) {
          mat.opacity = line.userData.maxOpacity * (1 - (phaseTime - 1) * 0.15)
          line.position.x = -13 + phaseTime * 5
        } else {
          mat.opacity = 0
          line.position.x = -15
        }
      })

      // Parallax on mouse
      renderer.render(scene, camera)
      rafRef.current = requestAnimationFrame(animate)
    }

    animate()

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    let mouseX = 0
    let mouseY = 0
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.4
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3
      camera.position.x += (mouseX - camera.position.x) * 0.02
      camera.position.y += (-mouseY - camera.position.y) * 0.02
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMouseMove)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
      renderer.dispose()
    }
  }, [])

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${scrollY * 0.35}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    setTimeout(() => {
      if (bgRef.current) bgRef.current.classList.add('loaded')
    }, 200)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="hero-section" id="hero">
      {/* Parallax background image */}
      <div ref={bgRef} className="hero-bg-image" />

      {/* Dark overlay layers */}
      <div className="hero-overlay" />

      {/* Three.js canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          pointerEvents: 'none',
          width: '100%',
          height: '100%'
        }}
      />

      {/* Grid perspective */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 2,
        backgroundImage: `
          linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        maskImage: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.8) 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.8) 80%)'
      }} />

      {/* Hero Content */}
      <div className="hero-content" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-tag">
          <span>BMW M Division — 2024 Competition</span>
        </div>

        <h1 className="hero-headline">
          Power Meets
          <span className="accent">Precision</span>
        </h1>

        <p className="hero-subheadline">
          BMW M4 Competition — <strong>503 HP</strong> of pure engineering excellence.<br />
          Engineered for those who demand more from every corner.
        </p>

        <div className="hero-buttons">
          <button
            className="btn-primary"
            onClick={() => document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>Explore Now</span>
          </button>
          <button
            className="btn-secondary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>Book Test Drive</span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="scroll-indicator"
        onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="scroll-line" />
        <span className="scroll-text">Scroll</span>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '220px',
        background: 'linear-gradient(to top, #050505, transparent)',
        zIndex: 9,
        pointerEvents: 'none'
      }} />

      {/* Cinematic top bar */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100px',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
        zIndex: 9,
        pointerEvents: 'none'
      }} />

      {/* Side vignettes */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 4,
        background: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.6) 100%)',
        pointerEvents: 'none'
      }} />

      {/* M4 badge bottom right */}
      <div style={{
        position: 'absolute',
        bottom: 80,
        right: 60,
        zIndex: 10,
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '11px',
        letterSpacing: '6px',
        color: 'rgba(255,255,255,0.3)',
        textTransform: 'uppercase',
        writingMode: 'vertical-rl'
      }}>
        © BMW M GmbH
      </div>

      {/* Model year bottom left */}
      <div style={{
        position: 'absolute',
        bottom: 80,
        left: 60,
        zIndex: 10,
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '11px',
        letterSpacing: '6px',
        color: 'rgba(255,255,255,0.3)',
        textTransform: 'uppercase',
        writingMode: 'vertical-rl',
        transform: 'rotate(180deg)'
      }}>
        2024 Model Year
      </div>
    </section>
  )
}
