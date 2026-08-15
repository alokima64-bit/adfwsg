import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal.js'
import { profile, portfolioLink } from '../data/resume.js'

export default function Contact() {
  const ref = useRef(null)
  useReveal(ref)

  const ways = [
    { k: 'PHONE / 电话', v: profile.phone, href: profile.phoneLink, note: '可电话沟通' },
    { k: 'PORTFOLIO / 作品集', v: '百度网盘', href: portfolioLink.url, note: `提取码 ${portfolioLink.pwd}` },
    ...(profile.email
      ? [{ k: 'MAIL / 邮箱', v: profile.email, href: `mailto:${profile.email}`, note: '' }]
      : []),
    { k: 'BASE / 坐标', v: '中国 · 重庆', href: null, note: profile.address },
  ]

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="contact__bg">
        <div className="gridline" />
      </div>

      <div className="contact__inner">
        <div className="contact__label mono reveal">LET&rsquo;S CREATE TOGETHER</div>

        <h2 className="contact__title reveal">
          <span className="row">一起</span>
          <span className="row">
            <span className="text-gradient">创造</span>
            <span className="text-outline">更多</span>
          </span>
        </h2>

        <div className="contact__ways reveal">
          {ways.map((w) => (
            <a
              className="contact__way"
              key={w.k}
              href={w.href || undefined}
              target={w.href?.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              style={{ pointerEvents: w.href ? 'auto' : 'none' }}
            >
              <span className="k">{w.k}</span>
              <span className="v">
                {w.v} {w.note && <small>— {w.note}</small>}
              </span>
              {w.href && <span className="go">GO ↗</span>}
            </a>
          ))}
        </div>
      </div>

      <footer className="contact__foot">
        <span>© 2026 {profile.brand} · {profile.name} — 中国 · 重庆</span>
        <span className="top">
          <a href="#top">BACK TO TOP ↑</a>
        </span>
      </footer>
    </section>
  )
}
