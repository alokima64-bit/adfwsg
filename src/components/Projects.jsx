import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal.js'
import { projects } from '../data/resume.js'

// 每个项目生成一张程序化"占位海报"（渐变 + 光斑 + 纹理）
// 后续替换为真实剧照：把 <ProjArtwork /> 换成 <img src="/images/xxx.jpg" />
function ProjArtwork({ hue, index }) {
  const [r, g, b] = hue
  const style = {
    background: `
      radial-gradient(120% 90% at 20% 10%, rgba(${r},${g},${b},0.34), transparent 55%),
      radial-gradient(90% 80% at 85% 85%, rgba(139,124,255,0.22), transparent 60%),
      linear-gradient(160deg, #191922 0%, #0d0d12 55%, #101018 100%)`,
  }

  return (
    <div className="art" style={style}>
      <span
        className="orb orb--1"
        style={{ background: `radial-gradient(circle, rgba(${r},${g},${b},0.9), transparent 70%)` }}
      />
      <span
        className="orb orb--2"
        style={{ background: 'radial-gradient(circle, rgba(77,201,246,0.75), transparent 70%)' }}
      />
      <span className="shape shape--ring" />
      <span className="shape shape--ring2" />
      <span className="cross" style={{ left: '12%', top: '14%' }} />
      <span className="cross" style={{ right: '10%', bottom: '12%' }} />
      <span className="big-index">{index}</span>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="projects" id="projects" ref={ref}>
      <div className="container">
        <header className="sec-head reveal">
          <span className="sec-head__index">
            <b>02</b>/ WORKS
          </span>
          <h2 className="sec-head__title">精选<span className="text-gradient">项目</span></h2>
          <div className="sec-head__line" />
          <span className="sec-head__sub">SELECTED PROJECTS</span>
        </header>

        <div className="projects__list">
          {projects.map((p, i) => (
            <article
              className={`proj ${i % 2 === 1 ? 'flip' : ''} reveal`}
              key={p.id}
            >
              <a
                className="proj__media"
                href={p.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`查看 ${p.title} 项目资产`}
              >
                <ProjArtwork hue={p.hue} index={p.id} />
                <span className="open-badge">OPEN ↗</span>
              </a>

              <div className="proj__info">
                <div className="meta">
                  <span className="mono">NO. {p.id} — {p.year}</span>
                  <span className="type">{p.type}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="desc">{p.desc}</p>
                <a className="more" href={p.link} target="_blank" rel="noreferrer">
                  <span>查看项目资产</span>
                  <span className="arrow">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
