import React, { createContext, useContext, useEffect, useRef, useState } from 'react'

export const Ctx = createContext({
  lang: 'en',
  setLang: () => {},
  theme: 'dark',
  toggleTheme: () => {},
  openAssistant: () => {},
  openProject: () => {},
  openLogin: () => {},
  openCredits: () => {},
  goToWorks: () => {}
})

export const useCtx = () => useContext(Ctx)

export const tr = (v, lang) => {
  if (v && typeof v === 'object' && !Array.isArray(v)) return v[lang] != null ? v[lang] : v.en
  return v
}

/* Scroll reveal — adds .in when the element enters the viewport. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* Which section is on screen, for the nav highlight. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.32
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids.join(',')])
  return active
}

/* Count-up number that runs once when it scrolls into view. */
export function Counter({ value, suffix = '', className = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const run = () => {
      const start = performance.now()
      const dur = 1400
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur)
        const eased = 1 - Math.pow(1 - p, 3)
        setN(Math.round(value * eased))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    if (!('IntersectionObserver' in window)) {
      setN(value)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          run()
          io.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])
  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  )
}

export function SectionHead({ label, title, children }) {
  return (
    <header className="shead" data-reveal>
      {label ? <p className="eyebrow">{label}</p> : null}
      <h2 className="display shead-title">{title}</h2>
      <span className="shead-rule" aria-hidden="true" />
      {children}
    </header>
  )
}

/* Moving ribbon band. */
export function Ribbon({ items, reverse = false, tilt = 0, className = '', speed = 34 }) {
  const set = (
    <span className="ribbon-set" aria-hidden="true">
      {items.map((it, i) => (
        <span className="ribbon-item" key={i}>
          {it}
          <span className="ribbon-star">✦</span>
        </span>
      ))}
    </span>
  )
  return (
    <div
      className={`ribbon ${className}`}
      style={{ '--tilt': `${tilt}deg`, '--speed': `${speed}s` }}
    >
      <div className={`ribbon-track ${reverse ? 'rev' : ''}`}>
        {set}
        {set}
        {set}
      </div>
    </div>
  )
}

/* Fictional client marks, drawn with primitives. */
export function LogoMark({ shape, className = '' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6 }
  let art = null
  switch (shape) {
    case 'crescent':
      art = (
        <>
          <circle cx="24" cy="24" r="15" {...common} />
          <path d="M28 11a14 14 0 0 0 0 26 17 17 0 0 1 0-26z" fill="currentColor" stroke="none" />
        </>
      )
      break
    case 'diamond':
      art = (
        <>
          <path d="M24 6l16 18-16 18L8 24z" {...common} />
          <path d="M24 15l8 9-8 9-8-9z" fill="currentColor" stroke="none" />
        </>
      )
      break
    case 'hex':
      art = (
        <>
          <path d="M24 6l15 9v18l-15 9-15-9V15z" {...common} />
          <circle cx="24" cy="24" r="6" fill="currentColor" stroke="none" />
        </>
      )
      break
    case 'leaf':
      art = (
        <>
          <path d="M24 40V16" {...common} />
          <path d="M24 24c0-9 6-14 14-14 0 9-5 14-14 14z" {...common} />
          <path d="M24 30c0-7-5-11-12-11 0 7 4 11 12 11z" {...common} />
        </>
      )
      break
    case 'k':
      art = (
        <>
          <path d="M14 8v32" {...common} />
          <path d="M34 8L16 24l18 16" {...common} />
          <circle cx="34" cy="8" r="2.4" fill="currentColor" stroke="none" />
        </>
      )
      break
    case 'sun':
      art = (
        <>
          <circle cx="24" cy="24" r="8" {...common} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="24"
              y1="4"
              x2="24"
              y2="11"
              {...common}
              transform={`rotate(${deg} 24 24)`}
            />
          ))}
        </>
      )
      break
    case 'orbit':
      art = (
        <>
          <circle cx="24" cy="24" r="9" {...common} />
          <ellipse cx="24" cy="24" rx="19" ry="8" {...common} transform="rotate(-28 24 24)" />
          <circle cx="39" cy="15" r="2.6" fill="currentColor" stroke="none" />
        </>
      )
      break
    case 'grid':
      art = (
        <>
          <rect x="8" y="8" width="13" height="13" {...common} />
          <rect x="27" y="8" width="13" height="13" {...common} />
          <rect x="8" y="27" width="13" height="13" fill="currentColor" stroke="none" />
          <rect x="27" y="27" width="13" height="13" {...common} />
        </>
      )
      break
    case 'wave':
      art = (
        <>
          <path d="M6 30c6-12 12-12 18 0s12 12 18 0" {...common} />
          <path d="M6 20c6-12 12-12 18 0s12 12 18 0" {...common} opacity="0.55" />
        </>
      )
      break
    default:
      art = (
        <>
          <circle cx="18" cy="24" r="4" fill="currentColor" stroke="none" />
          <circle cx="30" cy="24" r="4" fill="currentColor" stroke="none" />
          <circle cx="24" cy="14" r="2.4" fill="currentColor" stroke="none" opacity="0.6" />
        </>
      )
  }
  return (
    <svg viewBox="0 0 48 48" className={`logo-mark ${className}`} aria-hidden="true">
      {art}
    </svg>
  )
}

export function Stars({ n = 5 }) {
  return (
    <span className="stars" aria-label={`${n} out of 5`}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.6l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17.6 6.1 20.8l1.2-6.6L2.4 9.6l6.7-.9z"
            fill="currentColor"
          />
        </svg>
      ))}
    </span>
  )
}

export function Icon({ name, className = '' }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const map = {
    home: <path d="M4 11.2L12 4l8 7.2V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" {...p} />,
    info: (
      <>
        <circle cx="12" cy="12" r="8.6" {...p} />
        <path d="M12 11v5.4M12 7.9v.1" {...p} />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="9" r="3.2" {...p} />
        <path d="M3.4 19c.7-3 3-4.6 5.6-4.6S14 16 14.7 19" {...p} />
        <path d="M15.5 6.2a3 3 0 0 1 0 5.6M17 14.8c1.9.5 3.1 2 3.6 4.2" {...p} />
      </>
    ),
    grid: (
      <>
        <rect x="3.6" y="3.6" width="7" height="7" rx="1.6" {...p} />
        <rect x="13.4" y="3.6" width="7" height="7" rx="1.6" {...p} />
        <rect x="3.6" y="13.4" width="7" height="7" rx="1.6" {...p} />
        <rect x="13.4" y="13.4" width="7" height="7" rx="1.6" {...p} />
      </>
    ),
    bell: (
      <>
        <path d="M18 15.5V11a6 6 0 1 0-12 0v4.5L4.5 18h15z" {...p} />
        <path d="M10 20.5a2.2 2.2 0 0 0 4 0" {...p} />
      </>
    ),
    arrow: <path d="M4 12h15m-6-6l6 6-6 6" {...p} />,
    arrowLeft: <path d="M20 12H5m6-6l-6 6 6 6" {...p} />,
    up: <path d="M12 19V5m-6 6l6-6 6 6" {...p} />,
    close: <path d="M6 6l12 12M18 6L6 18" {...p} />,
    moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" {...p} />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4.2" {...p} />
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" {...p} />
      </>
    ),
    download: <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16" {...p} />,
    user: (
      <>
        <circle cx="12" cy="8" r="3.6" {...p} />
        <path d="M4.8 20c.9-3.6 3.8-5.6 7.2-5.6s6.3 2 7.2 5.6" {...p} />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" {...p} />
        <circle cx="12" cy="10" r="2.6" {...p} />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2.5" {...p} />
        <path d="M4 7l8 6 8-6" {...p} />
      </>
    ),
    phone: <path d="M6.5 3.5h3l1.6 4-2.1 1.6a12 12 0 0 0 5.9 5.9l1.6-2.1 4 1.6v3a2.5 2.5 0 0 1-2.7 2.5C10.6 19.6 4.4 13.4 4 6.2A2.5 2.5 0 0 1 6.5 3.5z" {...p} />,
    whatsapp: (
      <>
        <path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-3.9A8 8 0 1 1 20 12z" {...p} />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" {...p} />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.4" {...p} />
        <path d="M12 7.6V12l3 2" {...p} />
      </>
    ),
    trophy: (
      <>
        <path d="M8 4h8v4.5a4 4 0 0 1-8 0z" {...p} />
        <path d="M8 5.5H5.2A2.2 2.2 0 0 0 7 9.4M16 5.5h2.8A2.2 2.2 0 0 1 17 9.4M12 12.5V16m-3 4h6" {...p} />
      </>
    ),
    star: <path d="M12 3.5l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.9l6.1-.8z" {...p} />,
    calendar: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="2.5" {...p} />
        <path d="M3.5 9.5h17M8 3.5V6m8-2.5V6" {...p} />
      </>
    ),
    instagram: (
      <>
        <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5" {...p} />
        <circle cx="12" cy="12" r="4" {...p} />
        <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
    behance: <path d="M4 6h5.2a3 3 0 0 1 0 6H4zm0 6h5.8a3.2 3.2 0 0 1 0 6.4H4zM15 13.5h5a2.6 2.6 0 0 0-5-.6 2.8 2.8 0 0 0 2.8 3.2c1 0 1.7-.4 2.2-1" {...p} />,
    linkedin: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" {...p} />
        <path d="M8 10v7M8 7.2v.1M12 17v-4a2.2 2.2 0 0 1 4.4 0v4" {...p} />
      </>
    ),
    send: <path d="M21 3L10.5 13.5M21 3l-6.6 18-3.9-7.5L3 9.6z" {...p} />,
    play: <path d="M8 5.5l11 6.5-11 6.5z" {...p} />,
    spark: <path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9z" {...p} />
  }
  return (
    <svg viewBox="0 0 24 24" className={`icon ${className}`} aria-hidden="true">
      {map[name] || map.spark}
    </svg>
  )
}
