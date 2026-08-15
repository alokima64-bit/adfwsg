import { useEffect, useRef } from 'react'
import { profile } from '../data/resume.js'

/* ------------------------------------------------------------------
   Hero 背景
   - 默认：Canvas 动态粒子场（流动的 AI 网络感，稳定不依赖外链资源）
   - 如需视频背景：把 <ParticleField /> 换成下面的 <VideoBackground />，
     并将 VIDEO_SRC 指向你的 mp4 文件（放 public/videos/ 下）
   ------------------------------------------------------------------ */

const VIDEO_SRC = '' // 例如 '/videos/hero-bg.mp4'，留空则跳过视频层

function VideoBackground() {
  if (!VIDEO_SRC) return null
  return (
    <video className="hero__canvas" autoPlay muted loop playsInline>
      <source src={VIDEO_SRC} type="video/mp4" />
    </video>
  )
}

function ParticleField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf = 0
    let W = 0
    let H = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999 }

    const ACCENT = ['139,124,255', '77,201,246']

    let particles = []

    const init = () => {
      W = canvas.clientWidth
      H = canvas.clientHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(120, Math.max(46, Math.floor(W / 14)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.6 + 0.5,
        accent: Math.random() < 0.18,
        color: ACCENT[Math.floor(Math.random() * ACCENT.length)],
      }))
    }

    const step = () => {
      ctx.clearRect(0, 0, W, H)

      // 连线
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const d2 = dx * dx + dy * dy
          if (d2 < 130 * 130) {
            const a = (1 - Math.sqrt(d2) / 130) * 0.16
            ctx.strokeStyle = `rgba(200,200,215,${a.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      }

      // 粒子
      for (const p of particles) {
        // 鼠标排斥
        const mx = p.x - mouse.x
        const my = p.y - mouse.y
        const md2 = mx * mx + my * my
        if (md2 < 140 * 140 && md2 > 0.01) {
          const d = Math.sqrt(md2)
          const f = ((140 - d) / 140) * 0.6
          p.x += (mx / d) * f
          p.y += (my / d) * f
        }

        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.accent
          ? `rgba(${p.color},0.55)`
          : 'rgba(235,235,240,0.4)'
        ctx.fill()
      }

      raf = requestAnimationFrame(step)
    }

    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    init()
    step()
    window.addEventListener('resize', init)
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('mouseout', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', init)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('mouseout', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="hero__canvas" aria-hidden="true" />
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <VideoBackground />
      <ParticleField />
      <div className="hero__grid" />

      <div className="hero__inner">
        <div className="hero__topline">
          <span className="pulse mono">DAFEI&reg; — AIGC VISUAL DIRECTOR · 重庆</span>
          <span className="mono">PORTFOLIO / 2026</span>
        </div>

        <h1 className="hero__title">
          <div className="row">
            <span className="glow">视觉 × AI</span>
          </div>
          <div className="row row--2">
            <span>影像</span>
            <span className="mark">制造者</span>
          </div>
        </h1>

        <div className="hero__bottom">
          <div className="hero__scroll">
            <span className="track" />
            SCROLL
          </div>

          <div className="hero__meta">
            <div className="item">
              <span className="k">ROLE</span>
              <span className="v">AIGC 视觉 / 品牌设计</span>
            </div>
            <div className="item">
              <span className="k">BASE</span>
              <span className="v">中国 · 重庆</span>
            </div>
            <div className="item">
              <span className="k">STATUS</span>
              <span className="v">开放合作中</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
