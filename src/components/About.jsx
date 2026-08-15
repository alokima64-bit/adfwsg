import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal.js'
import { profile, experiences, portfolioLink } from '../data/resume.js'

export default function About() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container">
        <header className="sec-head reveal">
          <span className="sec-head__index">
            <b>01</b>/ PROFILE
          </span>
          <h2 className="sec-head__title">关于<span className="text-gradient">我</span></h2>
          <div className="sec-head__line" />
          <span className="sec-head__sub">PERSONAL PROFILE</span>
        </header>

        <div className="about__grid">
          {/* 左：头像 + 联系方式 */}
          <div className="about__left">
            <div className="avatar reveal">
              <div className="avatar__ring" />
              <div className="avatar__ring avatar__ring--2" />
              <div className="avatar__core">
                <span className="initials">DF</span>
              </div>
              <span className="avatar__tag mono">DAFEI · 2026</span>
            </div>

            <div className="contact-card reveal" style={{ transitionDelay: '120ms' }}>
              <div className="contact-card__head">CONTACT INFO</div>
              <div className="contact-card__row">
                <span className="k">PHONE</span>
                <a className="v" href={profile.phoneLink}>{profile.phone}</a>
              </div>
              {profile.email && (
                <div className="contact-card__row">
                  <span className="k">MAIL</span>
                  <a className="v" href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
              )}
              <div className="contact-card__row">
                <span className="k">EDUCATION</span>
                <span className="v">通化师范学院 · 本科</span>
              </div>
              <div className="contact-card__row">
                <span className="k">CITY</span>
                <span className="v">{profile.city}</span>
              </div>
              <div className="contact-card__row">
                <span className="k">PORTFOLIO</span>
                <a className="v" href={portfolioLink.url} target="_blank" rel="noreferrer">
                  百度网盘 ↗
                </a>
              </div>
            </div>
          </div>

          {/* 右：介绍 + 经历 + 数据 */}
          <div className="about__right">
            <div className="reveal">
              <h3 className="about__name">{profile.name}（{profile.brand}）</h3>
              <div className="about__role">{profile.role}</div>
            </div>

            <div className="about__intro reveal">
              {profile.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="reveal">
              <div className="timeline">
                {experiences.map((e, i) => (
                  <div className="timeline__item" key={i}>
                    <div className="timeline__period mono">{e.period}</div>
                    <div className="timeline__company">{e.company}</div>
                    <span className="timeline__role">{e.role}</span>
                    <ul className="timeline__items">
                      {e.items.map((it, j) => (
                        <li key={j}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal">
              <div className="stats">
                {profile.stats.map((s, i) => (
                  <div className="stat" key={i}>
                    <div className="stat__value">
                      {s.value}
                      <span className="stat__unit">{s.unit}</span>
                    </div>
                    <div className="stat__label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
