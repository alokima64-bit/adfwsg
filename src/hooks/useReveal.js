import { useEffect } from 'react'

// 滚动进入视口时添加 .in-view 触发渐入动画
export function useReveal(ref, options = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const targets = el.querySelectorAll('.reveal')
    if (!targets.length) return

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options },
    )

    targets.forEach((t) => obs.observe(t))
    return () => obs.disconnect()
  }, [ref])
}
