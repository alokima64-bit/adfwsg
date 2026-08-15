import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/resume.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      // 高亮当前章节
      const ids = navLinks.map((l) => l.id)
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__brand">
          {profile.brand}
          <span className="dot" />
        </a>

        <nav>
          <ul className="nav__links">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? 'active' : ''}>
                  <span className="idx">{l.index}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="nav__cta" href="#contact">
          LET&rsquo;S TALK
        </a>
      </div>
    </header>
  )
}
