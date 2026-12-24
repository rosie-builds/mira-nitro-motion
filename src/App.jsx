import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { content, projects, services, tools, stats, clients, credits, CONTACT } from './data.js'

const Arrow = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Star = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

function useReveal(dep) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'))
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.setAttribute('data-in', '')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.setAttribute('data-in', ''); io.unobserve(en.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [dep])
}

function useCountUp(target, active) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf, start
    const dur = 1400
    const tick = (ts) => {
      if (!start) start = ts
      const p = Math.min(1, (ts - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active])
  return val
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('mn-lang') || 'en')
  const [theme, setTheme] = useState(() => localStorage.getItem('mn-theme') || 'light')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [creditsOpen, setCreditsOpen] = useState(false)

  const t = useCallback((key) => (content[lang] && content[lang][key]) ?? content.en[key] ?? key, [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('mn-lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('mn-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#12100f' : '#f8f2ec')
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || activeProject !== null || creditsOpen ? 'hidden' : ''
  }, [menuOpen, activeProject, creditsOpen])

  useReveal(lang)

  const navItems = [
    ['#works', t('nav.work')],
    ['#reel', t('nav.reel')],
    ['#about', t('nav.about')],
    ['#services', t('nav.services')],
    ['#contact', t('nav.contact')]
  ]

  return (
    <div className="site">
      <a className="skip" href="#works">{lang === 'ar' ? 'تخطَّ للعمل' : 'Skip to work'}</a>

      <header className={`hdr ${scrolled ? 'is-stuck' : ''}`}>
        <div className="wrap hdr-inner">
          <a className="brand" href="#home" aria-label="Mira Nitro">
            <span className="brand-mark" aria-hidden="true"><Star size={16} /></span>
            <span className="brand-name">Mira<span className="brand-dot">.</span>Nitro</span>
          </a>

          <nav className="nav-desk" aria-label="Primary">
            {navItems.map(([href, label]) => (
              <a key={href} href={href} className="nav-link">{label}</a>
            ))}
          </nav>

          <div className="hdr-actions">
            <div className="toggle" role="group" aria-label="Language">
              <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
              <button className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')} aria-pressed={lang === 'ar'}>ع</button>
            </div>
            <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" /><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M20 14.4A8.4 8.4 0 1 1 9.6 4a6.9 6.9 0 0 0 10.4 10.4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
              )}
            </button>
            <a className="btn btn-sm btn-solid hide-sm" href="#contact">{t('nav.start')}</a>
            <button className="icon-btn burger" onClick={() => setMenuOpen(true)} aria-label={t('nav.menu')} aria-expanded={menuOpen}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="menu" role="dialog" aria-modal="true">
          <div className="wrap menu-top">
            <span className="brand-name">Mira<span className="brand-dot">.</span>Nitro</span>
            <button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label={t('nav.close')}>✕</button>
          </div>
          <nav className="menu-nav wrap">
            {[['#home', t('nav.home')], ...navItems].map(([href, label], i) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} style={{ '--i': i }}>
                <span className="menu-num">0{i + 1}</span>{label}
              </a>
            ))}
          </nav>
          <div className="wrap menu-foot">
            <a className="btn btn-solid" href="#contact" onClick={() => setMenuOpen(false)}>{t('nav.start')}</a>
            <span className="muted">{CONTACT.location[lang]}</span>
          </div>
        </div>
      )}

      <Hero t={t} lang={lang} />

      <Reel t={t} />

      <About t={t} lang={lang} />

      <Why t={t} />

      <Clients t={t} />

      <Services t={t} lang={lang} />

      <Stats t={t} />

      <Work t={t} lang={lang} onOpen={setActiveProject} />

      <Testimonials t={t} />

      <Contact t={t} lang={lang} />

      <Footer t={t} lang={lang} onCredits={() => setCreditsOpen(true)} />

      {activeProject !== null && (
        <ProjectModal
          t={t} lang={lang}
          index={activeProject}
          onClose={() => setActiveProject(null)}
          onNav={(i) => setActiveProject((i + projects.length) % projects.length)}
        />
      )}

      {creditsOpen && <CreditsDialog t={t} onClose={() => setCreditsOpen(false)} />}
    </div>
  )
}

/* ─────────────────────────── Hero ─────────────────────────── */
function Hero({ t, lang }) {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="pill" data-reveal>
            <span className="dot" aria-hidden="true" />{t('hero.badge')}
          </div>
          <p className="kicker" data-reveal style={{ '--d': '60ms' }}>{t('hero.kicker')}</p>
          <h1 className="display hero-h1" data-reveal style={{ '--d': '120ms' }}>
            {t('hero.h1a')} <em>{t('hero.h1b')}</em>
          </h1>
          <p className="hero-lead" data-reveal style={{ '--d': '200ms' }}>{t('hero.lead')}</p>
          <div className="hero-cta" data-reveal style={{ '--d': '260ms' }}>
            <a className="btn btn-solid" href="#contact">{t('hero.cta1')} <Arrow /></a>
            <a className="btn btn-ghost" href="#works">{t('hero.cta2')}</a>
          </div>
          <div className="hero-meta" data-reveal style={{ '--d': '320ms' }}>
            <span className="rule" aria-hidden="true" />
            <span>{t('hero.years')}</span>
            <span className="sep" aria-hidden="true">·</span>
            <span>{CONTACT.location[lang]}</span>
          </div>
        </div>

        <div className="hero-photo" data-reveal style={{ '--d': '160ms' }}>
          <div className="photo-frame">
            <img src="/media/mira-hero.webp" alt={t('hero.photo')} width="1000" height="1776" fetchpriority="high" />
          </div>
          <div className="sticker" aria-hidden="true">
            <Star size={14} />
            <span>MIRA<br />NITRO</span>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1, 2].map((k) => (
            <div className="marquee-group" key={k}>
              {t('marquee').map((w, i) => (
                <span key={i} className="marquee-item">{w} <Star size={14} /></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Showreel ─────────────────────────── */
function Reel({ t }) {
  const DURATION = 58
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [muted, setMuted] = useState(false)
  const boxRef = useRef(null)

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setTime((v) => {
        const next = v + 0.2
        if (next >= DURATION) { setPlaying(false); return DURATION }
        return next
      })
    }, 200)
    return () => clearInterval(id)
  }, [playing])

  const fmt = (s) => `00:${String(Math.floor(s)).padStart(2, '0')}`
  const pct = (time / DURATION) * 100

  const fullscreen = () => {
    const el = boxRef.current
    if (!el) return
    if (document.fullscreenElement) document.exitFullscreen?.()
    else el.requestFullscreen?.()
  }

  return (
    <section className="section reel" id="reel">
      <div className="wrap">
        <div className="sec-head">
          <span className="label" data-reveal>{t('reel.label')}</span>
          <h2 className="sec-title" data-reveal style={{ '--d': '60ms' }}>{t('reel.title')}</h2>
        </div>

        <div className={`player ${playing ? 'is-playing' : ''}`} ref={boxRef} data-reveal>
          <img className="player-poster" src="/media/reel.webp" alt="" width="1600" height="900" loading="lazy" />
          <div className="player-shade" aria-hidden="true" />

          <div className="player-top">
            <span className="player-badge">MIRA NITRO — REEL 2026</span>
            <span className="player-meta">{t('reel.meta')}</span>
          </div>

          <button className="player-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t('reel.pause') : t('reel.play')}>
            {playing ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            ) : (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.6v12.8a1 1 0 0 0 1.53.85l10-6.4a1 1 0 0 0 0-1.7l-10-6.4A1 1 0 0 0 8 5.6Z" /></svg>
            )}
            <span>{playing ? t('reel.pause') : t('reel.play')}</span>
          </button>

          <div className="player-bar">
            <div className="player-progress">
              <span className="player-fill" style={{ width: `${pct}%` }} />
              <span className="player-knob" style={{ insetInlineStart: `${pct}%` }} />
            </div>
            <div className="player-controls">
              <span className="tc">{fmt(time)} / {fmt(DURATION)}</span>
              <div className="player-btns">
                <button onClick={() => setMuted((m) => !m)} aria-label="Mute">
                  {muted ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 9v6h3l5 4V5L7 9H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="m16 9 5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 9v6h3l5 4V5L7 9H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  )}
                </button>
                <button onClick={fullscreen} aria-label="Fullscreen">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 9V4h5M20 15v5h-5M20 9V4h-5M4 15v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <p className="reel-caption" data-reveal>{t('reel.caption')}</p>
      </div>
    </section>
  )
}

/* ─────────────────────────── About ─────────────────────────── */
function About({ t, lang }) {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-media" data-reveal>
          <div className="photo-frame tall">
            <img src="/media/mira-about.webp" alt={t('about.photo')} width="900" height="1100" loading="lazy" />
          </div>
          <div className="about-badge">
            <strong>6+</strong>
            <span>{lang === 'ar' ? 'سنين خبرة' : 'years of craft'}</span>
          </div>
        </div>

        <div className="about-copy">
          <span className="label" data-reveal>{t('about.label')}</span>
          <h2 className="sec-title" data-reveal style={{ '--d': '60ms' }}>{t('about.title')}</h2>
          <p className="lead" data-reveal style={{ '--d': '120ms' }}>{t('about.p1')}</p>
          <p data-reveal style={{ '--d': '160ms' }}>{t('about.p2')}</p>

          <div className="tools" data-reveal style={{ '--d': '200ms' }}>
            <h3 className="tools-title">{t('about.tools')}</h3>
            <ul className="tools-list">
              {tools.map((tool) => (
                <li key={tool.name} className="tool">
                  <span className="tool-abbr">{tool.abbr}</span>
                  <span className="tool-name">{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Why ─────────────────────────── */
function Why({ t }) {
  const items = [1, 2, 3, 4, 5]
  return (
    <section className="section why" id="why">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <span className="label" data-reveal>{t('why.label')}</span>
            <h2 className="sec-title" data-reveal style={{ '--d': '60ms' }}>{t('why.title')}</h2>
          </div>
          <p className="sec-note" data-reveal style={{ '--d': '120ms' }}>{t('why.intro')}</p>
        </div>
        <div className="why-grid">
          {items.map((n, i) => (
            <article className="why-card" key={n} data-reveal style={{ '--d': `${i * 70}ms` }}>
              <span className="why-num">0{n}</span>
              <h3>{t(`why.${n}.title`)}</h3>
              <p>{t(`why.${n}.desc`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Clients ─────────────────────────── */
function Clients({ t }) {
  return (
    <section className="section clients" id="clients">
      <div className="wrap">
        <div className="clients-head">
          <span className="label" data-reveal>{t('clients.label')}</span>
          <h2 className="clients-title" data-reveal style={{ '--d': '60ms' }}>{t('clients.title')}</h2>
        </div>
        <div className="clients-strip" data-reveal>
          {clients.map((c) => (
            <span className="client-mark" key={c}>{c}</span>
          ))}
        </div>
        <p className="clients-note" data-reveal>{t('clients.note')}</p>
      </div>
    </section>
  )
}

/* ─────────────────────────── Services ─────────────────────────── */
function Services({ t, lang }) {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <div className="sec-head">
          <span className="label" data-reveal>{t('services.label')}</span>
          <h2 className="sec-title" data-reveal style={{ '--d': '60ms' }}>{t('services.title')}</h2>
        </div>
        <div className="svc-grid">
          {services.map((s, i) => (
            <article className="svc-card" key={s.key} data-reveal style={{ '--d': `${i * 70}ms` }}>
              <div className="svc-media">
                <img src={s.img} alt="" loading="lazy" />
                <span className="svc-num">{s.n}</span>
              </div>
              <div className="svc-body">
                <h3>{t(`services.${s.key}.title`)}</h3>
                <p>{t(`services.${s.key}.desc`)}</p>
                <a className="svc-link" href="#works">{t('services.more')} <Arrow size={16} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Stats ─────────────────────────── */
function Stats({ t }) {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section className="section stats" id="stats" ref={ref}>
      <div className="wrap">
        <span className="label" data-reveal>{t('stats.label')}</span>
        <div className="stats-grid">
          {stats.map((s, i) => <StatItem key={s.key} s={s} t={t} active={active} i={i} />)}
        </div>
      </div>
    </section>
  )
}
function StatItem({ s, t, active, i }) {
  const v = useCountUp(s.value, active)
  return (
    <div className="stat" data-reveal style={{ '--d': `${i * 80}ms` }}>
      <span className="stat-value">{v}<span className="stat-suffix">{s.suffix}</span></span>
      <span className="stat-label">{t(s.key)}</span>
    </div>
  )
}

/* ─────────────────────────── Work ─────────────────────────── */
function Work({ t, lang, onOpen }) {
  return (
    <section className="section work" id="works">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <span className="label" data-reveal>{t('work.label')}</span>
            <h2 className="sec-title" data-reveal style={{ '--d': '60ms' }}>{t('work.title')}</h2>
          </div>
          <p className="sec-note" data-reveal style={{ '--d': '120ms' }}>{t('work.note')}</p>
        </div>

        <div className="work-grid">
          {projects.map((p, i) => (
            <button
              key={p.id}
              className={`work-card span-${p.span}`}
              onClick={() => onOpen(i)}
              data-reveal
              style={{ '--d': `${(i % 3) * 70}ms` }}
              aria-label={`${p.title[lang]} — ${t('work.view')}`}
            >
              <img src={p.img} alt="" loading="lazy" />
              <span className="work-shade" aria-hidden="true" />
              <span className="work-top">
                <span className="work-index">0{i + 1}</span>
                <span className="work-year">{p.year}</span>
              </span>
              <span className="work-body">
                <span className="work-tags">
                  {p.tags[lang].map((tag) => <span key={tag}>{tag}</span>)}
                </span>
                <span className="work-title">{p.title[lang]}</span>
                <span className="work-sub">{p.sub[lang]}</span>
                <span className="work-cta">{t('work.view')} <Arrow size={16} /></span>
              </span>
            </button>
          ))}
        </div>

        <p className="work-foot" data-reveal>{t('work.all')}</p>
      </div>
    </section>
  )
}

function ProjectModal({ t, lang, index, onClose, onNav }) {
  const p = projects[index]
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(index + 1)
      if (e.key === 'ArrowLeft') onNav(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, onClose, onNav])

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={p.title[lang]} onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label={t('work.close')}>✕</button>
        <div className="modal-media">
          <img src={p.img} alt="" />
        </div>
        <div className="modal-body">
          <span className="modal-kicker">{p.sub[lang]} · {p.year}</span>
          <h3>{p.title[lang]}</h3>
          <p>{p.desc[lang]}</p>
          <div className="modal-meta">
            <div>
              <span className="modal-meta-label">{t('work.role')}</span>
              <span>{p.tags[lang].join(' · ')}</span>
            </div>
            <div>
              <span className="modal-meta-label">{t('work.year')}</span>
              <span>{p.year}</span>
            </div>
          </div>
          <div className="modal-nav">
            <button onClick={() => onNav(index - 1)}>← {t('work.prev')}</button>
            <button onClick={() => onNav(index + 1)}>{t('work.next')} →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── Testimonials ─────────────────────────── */
function Testimonials({ t }) {
  const quotes = [1, 2, 3]
  const [i, setI] = useState(0)
  const go = (d) => setI((v) => (v + d + quotes.length) % quotes.length)
  return (
    <section className="section quotes" id="testimonials">
      <div className="wrap quotes-grid">
        <div>
          <span className="label" data-reveal>{t('testimonials.label')}</span>
          <h2 className="sec-title" data-reveal style={{ '--d': '60ms' }}>{t('testimonials.title')}</h2>
          <div className="quote-controls" data-reveal>
            <button onClick={() => go(-1)} aria-label={t('work.prev')}>‹</button>
            <span>{String(i + 1).padStart(2, '0')} / 0{quotes.length}</span>
            <button onClick={() => go(1)} aria-label={t('work.next')}>›</button>
          </div>
        </div>
        <div className="quote-stage" data-reveal style={{ '--d': '120ms' }}>
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote key={i}>
            <p>{t(`testimonials.q${quotes[i]}`)}</p>
            <footer>— {t(`testimonials.a${quotes[i]}`)}</footer>
          </blockquote>
          <div className="quote-dots">
            {quotes.map((q, k) => (
              <button key={q} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Quote ${k + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Contact ─────────────────────────── */
function Contact({ t, lang }) {
  const [form, setForm] = useState({ name: '', email: '', brand: '', service: '', budget: '', timeline: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const lines = [
      `${t('contact.form.name')}: ${form.name}`,
      `${t('contact.form.email')}: ${form.email}`,
      `${t('contact.form.brand')}: ${form.brand}`,
      `${t('contact.form.service')}: ${form.service}`,
      `${t('contact.form.budget')}: ${form.budget}`,
      `${t('contact.form.timeline')}: ${form.timeline}`,
      '',
      form.message
    ]
    const subject = `${lang === 'ar' ? 'بريف مشروع' : 'Project brief'} — ${form.name || 'Mira Nitro'}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="label" data-reveal>{t('contact.label')}</span>
            <h2 className="display contact-title" data-reveal style={{ '--d': '60ms' }}>{t('contact.title')}</h2>
            <p className="lead" data-reveal style={{ '--d': '120ms' }}>{t('contact.lead')}</p>

            <dl className="contact-list" data-reveal style={{ '--d': '160ms' }}>
              <div>
                <dt>{t('contact.emailLabel')}</dt>
                <dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd>
              </div>
              <div>
                <dt>{t('contact.locationLabel')}</dt>
                <dd>{CONTACT.location[lang]}</dd>
              </div>
              <div>
                <dt>{t('contact.responseLabel')}</dt>
                <dd>{CONTACT.response[lang]}</dd>
              </div>
            </dl>
          </div>

          <form className="form" onSubmit={submit} data-reveal style={{ '--d': '200ms' }}>
            <div className="field-row">
              <label className="field">
                <span>{t('contact.form.name')}</span>
                <input required value={form.name} onChange={set('name')} autoComplete="name" />
              </label>
              <label className="field">
                <span>{t('contact.form.email')}</span>
                <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </label>
            </div>
            <label className="field">
              <span>{t('contact.form.brand')}</span>
              <input value={form.brand} onChange={set('brand')} />
            </label>
            <div className="field-row">
              <label className="field">
                <span>{t('contact.form.service')}</span>
                <select required value={form.service} onChange={set('service')}>
                  <option value="">{t('contact.form.choose')}</option>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n} value={t(`contact.service.${n}`)}>{t(`contact.service.${n}`)}</option>)}
                </select>
              </label>
              <label className="field">
                <span>{t('contact.form.budget')}</span>
                <select value={form.budget} onChange={set('budget')}>
                  <option value="">{t('contact.form.choose')}</option>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n} value={t(`contact.budget.${n}`)}>{t(`contact.budget.${n}`)}</option>)}
                </select>
              </label>
            </div>
            <label className="field">
              <span>{t('contact.form.timeline')}</span>
              <select value={form.timeline} onChange={set('timeline')}>
                <option value="">{t('contact.form.choose')}</option>
                {[1, 2, 3, 4].map((n) => <option key={n} value={t(`contact.timeline.${n}`)}>{t(`contact.timeline.${n}`)}</option>)}
              </select>
            </label>
            <label className="field">
              <span>{t('contact.form.message')}</span>
              <textarea rows="4" required value={form.message} onChange={set('message')} />
            </label>
            <button className="btn btn-solid btn-wide" type="submit">{t('contact.form.send')} <Arrow /></button>
            <p className="form-note">{t('contact.form.note')}</p>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Footer ─────────────────────────── */
function Footer({ t, lang, onCredits }) {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <span className="brand-name big">Mira<span className="brand-dot">.</span>Nitro</span>
          <p>{t('hero.kicker')}</p>
        </div>
        <div className="footer-col">
          <h4>{t('footer.nav')}</h4>
          <a href="#works">{t('nav.work')}</a>
          <a href="#about">{t('nav.about')}</a>
          <a href="#services">{t('nav.services')}</a>
          <a href="#contact">{t('nav.contact')}</a>
        </div>
        <div className="footer-col">
          <h4>{t('footer.contact')}</h4>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <span>{CONTACT.location[lang]}</span>
        </div>
        <div className="footer-col">
          <h4>{t('footer.credits')}</h4>
          <button className="linkish" onClick={onCredits}>{t('credits.title')}</button>
          <a href="#home">{t('footer.top')} ↑</a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>{t('footer.rights')}</span>
      </div>
    </footer>
  )
}

function CreditsDialog({ t, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={t('credits.title')} onClick={onClose}>
      <div className="modal-box credits-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label={t('credits.close')}>✕</button>
        <h3>{t('credits.title')}</h3>
        <p className="credits-note">{t('credits.note')}</p>
        <ul className="credits-list">
          {credits.map((c) => (
            <li key={c.file}>
              <a href={c.url} target="_blank" rel="noopener noreferrer">{c.title}</a>
              <span>{c.file}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
