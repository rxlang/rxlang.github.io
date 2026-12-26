// 全局轻量动效：鼠标追光、3D 微倾卡片、滚动渐入（支持动态插入的 DOM）
let started = false

export function initEffects() {
  if (started || typeof window === 'undefined') return
  started = true

  const finePointer = window.matchMedia('(pointer: fine)').matches
  if (finePointer) {
    document.addEventListener('pointermove', (e) => {
      const t = e.target instanceof Element ? e.target : null
      if (!t) return
      const card = t.closest('.spot-card')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      const tilt = t.closest('.tilt-card')
      if (tilt) {
        const r = tilt.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5
        const py = (e.clientY - r.top) / r.height - 0.5
        tilt.style.transform = `perspective(1000px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`
      }
    }, { passive: true })
    document.addEventListener('pointerout', (e) => {
      const t = e.target instanceof Element ? e.target : null
      const tilt = t ? t.closest('.tilt-card') : null
      if (tilt && !tilt.contains(e.relatedTarget)) tilt.style.transform = ''
    }, { passive: true })
  }

  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) {
        en.target.classList.add('is-revealed')
        io.unobserve(en.target)
      }
    }
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0.06 })

  const scan = () => {
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach(el => io.observe(el))
  }
  scan()

  const mo = new MutationObserver(() => scan())
  mo.observe(document.documentElement, { childList: true, subtree: true })

  // 兜底：任何情况下内容都不会永久透明
  setTimeout(() => {
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach(el => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight) el.classList.add('is-revealed')
    })
  }, 1500)
}
