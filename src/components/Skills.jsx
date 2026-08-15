import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal.js'
import { skills } from '../data/resume.js'

export default function Skills() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="container">
        <header className="sec-head reveal">
          <span className="sec-head__index">
            <b>03</b>/ CAPABILITIES
          </span>
          <h2 className="sec-head__title">个人<span className="text-gradient">优势</span></h2>
          <div className="sec-head__line" />
          <span className="sec-head__sub">WHAT I DO BEST</span>
        </header>

        <div className="skills__grid reveal">
          {skills.map((s, i) => (
            <div className="skill-card" key={s.id}>
              <div className="skill-card__top">
                <span className="skill-card__id mono">CAP / {s.id}0{i + 1}</span>
                <span className="skill-card__num mono">0{i + 1}</span>
              </div>
              <h3 className="skill-card__title">{s.title}</h3>
              <p className="skill-card__desc">{s.desc}</p>
              <div className="skill-card__tags">
                {s.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
