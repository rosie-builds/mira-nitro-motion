import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { content, projects, services, tools, stats, clients, reviews, credits, CONTACT } from './data.js'

/* ── icons ─────────────────────────────────────────────── */
const Arrow = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Mark = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6L4.6 19.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)
const StarFull = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="m12 2 2.9 6.2 6.8.8-5 4.6 1.4 6.7-6.1-3.4-6.1 3.4 1.4-6.7-5-4.6 6.8-.8Z" />
  </svg>
)
const Moon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20 14.4A8.4 8.4 0 1 1 9.6 4a6.9 6.9 0 0 0 10.4 10.4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)
const Sun = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)
const Glyph = ({ name }) => {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' }
  const stroke = { stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'instagram':
      return <svg {...common}><rect x="3.5" y="3.5" width="17" height="17" rx="5" {...stroke} /><circle cx="12" cy="12" r="4" {...stroke} /><circle cx="17" cy="7" r="1" fill="currentColor" /></svg>
    case 'facebook':
      return <svg {...common}><path d="M14.5 8.5h2.2V5.6h-2.4c-2.3 0-3.6 1.4-3.6 3.7v1.6H8.6v2.9h2.1V21h3.1v-7.2h2.3l.4-2.9h-2.7V9.6c0-.7.3-1.1 1.1-1.1Z" fill="currentColor" /></svg>
    case 'whatsapp':
      return <svg {...common}><path d="M20 11.6a8 8 0 0 1-11.9 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" {...stroke} /><path d="M9 9.4c.4-.1.7 0 .9.4l.5 1c.1.3 0 .5-.2.7l-.4.4c.4 1 1.2 1.8 2.2 2.2l.4-.4c.2-.2.4-.3.7-.2l1 .5c.4.2.5.5.4.9-.2.8-1 1.4-1.9 1.3-2.6-.3-4.7-2.4-5-5-.1-.9.5-1.7 1.4-1.8Z" fill="currentColor" /></svg>
    case 'behance':
      return <span className="txt-glyph">Bē</span>
    case 'linkedin':
      return <span className="txt-glyph txt-glyph-in">in</span>
    case 'mail':
      return <svg {...common}><rect x="3" y="5.5" width="18" height="13" rx="2.5" {...stroke} /><path d="m4.5 8 6.4 4.6c.7.5 1.5.5 2.2 0L19.5 8" {...stroke} /></svg>
    case 'pin':
      return <svg {...common}><path d="M12 21s6.5-5.6 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 15.4 12 21 12 21Z" {...stroke} /><circle cx="12" cy="10.4" r="2.4" {...stroke} /></svg>
    case 'clock':
      return <svg {...common}><circle cx="12" cy="12" r="8.4" {...stroke} /><path d="M12 7.6V12l3 1.8" {...stroke} /></svg>
    case 'calendar':
      return <svg {...common}><rect x="3.6" y="5.4" width="16.8" height="15" rx="2.4" {...stroke} /><path d="M3.6 10h16.8M8.4 3.6v3.2M15.6 3.6v3.2" {...stroke} /></svg>
    case 'trophy':
      return <svg {...common}><path d="M7.4 4.4h9.2v3.9a4.6 4.6 0 0 1-9.2 0V4.4Z" {...stroke} /><path d="M7.4 5.8H5.2v1.4a3 3 0 0 0 3 3M16.6 5.8h2.2v1.4a3 3 0 0 1-3 3M12 12.9v3.4M8.8 19.6h6.4" {...stroke} /></svg>
    case 'star':
      return <svg {...common}><path d="m12 3.6 2.6 5.4 6 .8-4.4 4.1 1.1 5.9-5.3-3-5.3 3 1.1-5.9L3.4 9.8l6-.8Z" {...stroke} /></svg>
    default:
      return <Mark />
  }
}

/* ── hooks ─────────────────────────────────────────────── */
function useReveal(dep) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'))
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.setAttribute('data-in', '')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.setAttribute('data-in', ''); io.unobserve(en.target) } })
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [dep])
}

function useCountUp(target, active) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf, start
    const dur = 1300
    const tick = (ts) => {
      if (!start) start = ts
      const p = Math.min(1, (ts - start) / dur)
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active])
  return val
}

function StatCard({ item, label, index }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const value = useCountUp(item.value, seen)
  return (
    <div className="stat" ref={ref} data-reveal style={{ transitionDelay: `${index * 90}ms` }}>
      <span className="stat-ico"><Glyph name={item.icon} /></span>
      <span className="stat-num">{value}<i>{item.suffix}</i></span>
      <span className="stat-lbl">{label}</span>
    </div>
  )
}

/* ── app ───────────────────────────────────────────────── */
export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('mn-lang') || 'en')
  const [theme, setTheme] = useState(() => localStorage.getItem('mn-theme') || 'light')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeProject, setActiveProject] = useState(null)
  const [creditsOpen, setCreditsOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [review, setReview] = useState(0)
  const [sent, setSent] = useState(false)
  const [activeId, setActiveId] = useState('home')

  const t = useCallback((key) => (content[lang] && content[lang][key]) ?? content.en[key] ?? key, [lang])
  const L = useCallback((obj) => (obj && (obj[lang] ?? obj.en)) || '', [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('mn-lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('mn-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1a1016' : '#fbf3ec')
  }, [theme])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || activeProject || creditsOpen ? 'hidden' : ''
  }, [menuOpen, activeProject, creditsOpen])

  useEffect(() => {
    const ids = ['home', 'about', 'services', 'clients', 'works', 'contact']
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (hit) setActiveId(hit.target.id)
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useReveal(lang)

  const navItems = [
    ['#home', t('nav.home')],
    ['#about', t('nav.about')],
    ['#services', t('nav.services')],
    ['#clients', t('nav.clients')],
    ['#works', t('nav.works')],
    ['#contact', t('nav.contact')]
  ]

  const visibleProjects = useMemo(() => (showAll ? projects : projects.filter((p) => p.featured)), [showAll])
  const current = reviews[review]

  const mailtoHref = useMemo(() => {
    const body = [t('contact.form.name'), t('contact.form.brand'), '', t('contact.form.message')].join('\n')
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(lang === 'ar' ? 'مشروع جديد — ميرا نيترو' : 'New project — Mira Nitro')}&body=${encodeURIComponent(body)}`
  }, [lang, t])

  return (
    <div className="site">
      <a className="skip" href="#works">{lang === 'ar' ? 'تخطَّ للعمل' : 'Skip to work'}</a>
      <span className="progress" style={{ transform: `scaleY(${progress})` }} aria-hidden="true" />

      {/* ── nav ── */}
      <header className={`hdr ${scrolled ? 'is-stuck' : ''}`}>
        <div className="hdr-pill">
          <a className="brand" href="#home" aria-label="Mira Nitro">
            <span className="brand-mark"><Mark size={15} /></span>
            <span className="brand-word">Mira<i>.</i>Nitro</span>
          </a>
          <nav className="nav-desk" aria-label="Primary">
            {navItems.map(([href, label]) => (
              <a key={href} href={href} className={`nav-link${activeId === href.slice(1) ? ' is-active' : ''}`}>{label}</a>
            ))}
          </nav>
          <div className="hdr-tools">
            <button className="round" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
              {theme === 'dark' ? <Sun /> : <Moon />}
            </button>
            <div className="lang" role="group" aria-label="Language">
              <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
              <button className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')} aria-pressed={lang === 'ar'}>ع</button>
            </div>
            <a className="pill pill-solid hide-sm" href="#contact">{t('nav.start')}</a>
            <button className="round burger" onClick={() => setMenuOpen(true)} aria-label={t('nav.menu')} aria-expanded={menuOpen}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* ── social rail ── */}
      <aside className="rail" aria-label="Social">
        {CONTACT.socials.map((s) => (
          <a key={s.key} href={s.href} aria-label={s.label} title={s.label}><Glyph name={s.key} /></a>
        ))}
        <span className="rail-line" aria-hidden="true" />
      </aside>

      {/* ── hero ── */}
      <section className="hero" id="home">
        <div className="hero-stage">
          <h1 className="hero-name">Mira Nitro</h1>
          <div className="hero-portrait">
            <img src="/media/mira-hero.webp" alt={t('hero.photo')} width="760" height="1010" />
            <span className="hero-years"><b>6+</b>{t('hero.years')}</span>
          </div>
          <p className="hero-tag hero-tag-l">{t('hero.h1a')}</p>
          <p className="hero-tag hero-tag-r">{t('hero.h1b')}<br /><em>{t('hero.h1c')}</em></p>
          <div className="hero-copy">
            <span className="status"><i />{t('hero.status')}</span>
            <p className="hero-lead">{t('hero.lead')}</p>
            <div className="hero-cta">
              <a className="pill pill-solid" href="#contact">{t('hero.cta1')} <Arrow /></a>
              <a className="pill pill-ghost" href="#works">{t('hero.cta2')}</a>
            </div>
          </div>
          <div className="ribbon" aria-hidden="true">
            <div className="ribbon-track">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i}>
                  {content[lang].marquee.map((w) => (<React.Fragment key={w}><b>{w}</b><i>✳</i></React.Fragment>))}
                </span>
              ))}
            </div>
          </div>
          <a className="scroll-cue" href="#about">{t('hero.scroll')}<span /></a>
        </div>
      </section>

      {/* ── about ── */}
      <section className="section" id="about">
        <div className="wrap">
          <p className="eyebrow" data-reveal>{t('about.label')}</p>
          <h2 className="h2" data-reveal>{t('about.title')}</h2>
          <span className="rule" data-reveal />
          <div className="about-grid">
            <div className="about-figure" data-reveal>
              <img src="/media/mira-about.webp" alt={t('hero.photo')} width="760" height="1010" />
            </div>
            <div className="about-card" data-reveal>
              <span className="badge">{t('about.badge')} <b>+6</b></span>
              <h3 className="h3">{t('about.h3a')} <em>{t('about.h3b')}</em></h3>
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
              <p>{t('about.p4')}</p>
              <div className="tools">
                <h4 className="h4">{t('about.tools')}</h4>
                <div className="tools-grid">
                  {tools.map((tool) => (
                    <div className="tool" key={tool.abbr}>
                      <span className="tool-abbr">{tool.abbr}</span>
                      <span className="tool-name">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── why ── */}
      <section className="section" id="why">
        <div className="wrap">
          <p className="eyebrow" data-reveal>{t('why.label')}</p>
          <h2 className="h2" data-reveal>{t('why.title')}</h2>
          <p className="lead" data-reveal>{t('why.intro')}</p>
          <span className="rule" data-reveal />
          <ol className="why-list">
            {[1, 2, 3, 4, 5].map((n) => (
              <li key={n} data-reveal style={{ transitionDelay: `${n * 60}ms` }}>
                <span className="why-num">{String(n).padStart(2, '0')}</span>
                <div className="why-body">
                  <h3 className="why-title">{t(`why.${n}.title`)}</h3>
                  <p>{t(`why.${n}.desc`)}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="brands" data-reveal>
            <h4 className="h4">{t('why.brands')}</h4>
            <ul>
              {clients.slice(0, 4).map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ── services ── */}
      <section className="section" id="services">
        <div className="wrap">
          <p className="eyebrow" data-reveal>{t('services.label')}</p>
          <h2 className="h2" data-reveal>{t('services.title')}</h2>
          <span className="rule" data-reveal />
          <div className="svc-grid">
            {services.map((s, i) => (
              <article className="svc" key={s.key} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <div className={`svc-art art-${i + 1}`}>
                  <span className="svc-word">{L(s.word)}</span>
                  <span className="svc-n">{s.n}</span>
                </div>
                <div className="svc-body">
                  <h3 className="svc-title">{t(`services.${s.key}.title`)}</h3>
                  <ul className="svc-list">
                    <li>{t(`services.${s.key}.b1`)}</li>
                    <li>{t(`services.${s.key}.b2`)}</li>
                    <li>{t(`services.${s.key}.b3`)}</li>
                  </ul>
                  <div className="svc-foot">
                    <a className="svc-link" href="#works">{t('services.more')}</a>
                    <a className="circle-arrow" href="#works" aria-label={t('services.more')}><Arrow /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── clients ── */}
      <section className="section" id="clients">
        <div className="wrap">
          <p className="eyebrow" data-reveal>{t('clients.label')}</p>
          <h2 className="h2" data-reveal>{t('clients.title')}</h2>
          <span className="rule" data-reveal />
        </div>
        <div className="marquee" data-reveal>
          <div className="marquee-row">
            {[...clients, ...clients].map((c, i) => <span key={`a${i}`}>{c}</span>)}
          </div>
          <div className="marquee-row rev">
            {[...clients, ...clients].reverse().map((c, i) => <span key={`b${i}`}>{c}</span>)}
          </div>
        </div>
      </section>

      {/* ── stats ── */}
      <section className="section stats-sec" id="stats">
        <div className="wrap">
          <div className="stats-grid">
            {stats.map((s, i) => <StatCard key={s.key} item={s} label={t(s.key)} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── works ── */}
      <section className="section" id="works">
        <div className="wrap">
          <p className="eyebrow" data-reveal>{t('works.label')}</p>
          <h2 className="h2" data-reveal>{t('works.title')}</h2>
          <span className="rule" data-reveal />
          <div className="works-grid">
            {visibleProjects.map((p, i) => (
              <button className="work" key={p.id} onClick={() => setActiveProject(p)} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <img src={p.img} alt={L(p.title)} loading="lazy" />
                <span className="work-veil" />
                <span className="work-meta">
                  <span className="work-date">{L(p.date)}</span>
                  <span className="work-title">{L(p.title)}</span>
                  <span className="work-sub">{L(p.sub)}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="works-foot">
            <button className="pill pill-ghost" onClick={() => setShowAll((v) => !v)}>
              {showAll ? t('works.less') : t('works.more')} <Arrow />
            </button>
          </div>
        </div>
      </section>

      {/* ── testimonials ── */}
      <section className="section" id="testimonials">
        <div className="wrap">
          <p className="eyebrow" data-reveal>{t('testimonials.label')}</p>
          <h2 className="h2" data-reveal>{t('testimonials.title')}</h2>
          <span className="rule" data-reveal />
          <div className="quote-grid" data-reveal>
            <div className="quote-brand">
              <span>{current.brand}</span>
            </div>
            <div className="quote-body">
              <h3 className="quote-name">{current.brand}</h3>
              <p className="quote-role">{t('testimonials.role')}</p>
              <p className="quote-stars">
                {[0, 1, 2, 3, 4].map((i) => <StarFull key={i} />)}
                <b>{current.rating}</b>
              </p>
              <p className="quote-text">“{t(current.quote)}”</p>
              <p className="quote-author">{t(current.author)}</p>
              <div className="quote-nav">
                <button className="circle-arrow" onClick={() => setReview((review - 1 + reviews.length) % reviews.length)} aria-label={t('testimonials.prev')}>
                  <span className="flip"><Arrow /></span>
                </button>
                <button className="circle-arrow" onClick={() => setReview((review + 1) % reviews.length)} aria-label={t('testimonials.next')}>
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── contact ── */}
      <section className="section" id="contact">
        <div className="wrap">
          <p className="eyebrow" data-reveal>{t('contact.label')}</p>
          <h2 className="h2" data-reveal>{t('contact.title')}</h2>
          <span className="rule" data-reveal />
          <div className="contact-grid">
            <form
              className="brief"
              data-reveal
              onSubmit={(e) => {
                e.preventDefault()
                const f = e.target
                const body = [
                  `${t('contact.form.name')}: ${f.name.value}`,
                  `${t('contact.form.email')}: ${f.email.value}`,
                  `${t('contact.form.whatsapp')}: ${f.whatsapp.value}`,
                  `${t('contact.form.phone')}: ${f.phone.value}`,
                  `${t('contact.form.brand')}: ${f.brand.value}`,
                  `${t('contact.form.service')}: ${f.service.value}`,
                  `${t('contact.form.budget')}: ${f.budget.value}`,
                  `${t('contact.form.timeline')}: ${f.timeline.value}`,
                  '',
                  f.details.value
                ].join('\n')
                window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Project brief — Mira Nitro')}&body=${encodeURIComponent(body)}`
                setSent(true)
              }}
            >
              <div className="brief-row">
                <label>{t('contact.form.name')}<input name="name" placeholder={t('contact.form.namePh')} required /></label>
                <label>{t('contact.form.email')}<input name="email" type="email" placeholder={t('contact.form.emailPh')} required /></label>
              </div>
              <div className="brief-row">
                <label>{t('contact.form.whatsapp')}<input name="whatsapp" inputMode="tel" placeholder={t('contact.form.whatsappPh')} /></label>
                <label>{t('contact.form.phone')}<input name="phone" inputMode="tel" placeholder={t('contact.form.phonePh')} /></label>
              </div>
              <label>{t('contact.form.brand')}<input name="brand" placeholder={t('contact.form.brandPh')} /></label>
              <div className="brief-row">
                <label>{t('contact.form.service')}
                  <select name="service" defaultValue="">
                    <option value="" disabled>{t('contact.form.choose')}</option>
                    {[1, 2, 3, 4, 5].map((n) => <option key={n} value={t(`contact.service.${n}`)}>{t(`contact.service.${n}`)}</option>)}
                  </select>
                </label>
                <label>{t('contact.form.budget')}
                  <select name="budget" defaultValue="">
                    <option value="" disabled>{t('contact.form.choose')}</option>
                    {[1, 2, 3, 4, 5].map((n) => <option key={n} value={t(`contact.budget.${n}`)}>{t(`contact.budget.${n}`)}</option>)}
                  </select>
                </label>
              </div>
              <label>{t('contact.form.timeline')}
                <select name="timeline" defaultValue="">
                  <option value="" disabled>{t('contact.form.choose')}</option>
                  {[1, 2, 3, 4].map((n) => <option key={n} value={t(`contact.timeline.${n}`)}>{t(`contact.timeline.${n}`)}</option>)}
                </select>
              </label>
              <label>{t('contact.form.message')}
                <textarea name="details" rows="4" placeholder={t('contact.form.messagePh')} />
              </label>
              <button className="pill pill-solid send" type="submit">{t('contact.form.send')} <Arrow /></button>
              <p className="brief-note">{sent ? (lang === 'ar' ? 'افتح الإيميل وأرسل الرسالة.' : 'Your mail app is open — hit send.') : t('contact.form.note')}</p>
            </form>

            <div className="cards" data-reveal>
              <a className="ccard accent" href={mailtoHref}>
                <span className="ccard-ico"><Glyph name="pin" /></span>
                <span className="ccard-body"><i>{t('contact.card.address')}</i><b>{L(CONTACT.location)}</b></span>
              </a>
              <a className="ccard" href={mailtoHref}>
                <span className="ccard-ico"><Glyph name="mail" /></span>
                <span className="ccard-body"><i>{t('contact.card.email')}</i><b>{CONTACT.email}</b></span>
                <span className="ccard-go"><Arrow /></span>
              </a>
              <div className="ccard">
                <span className="ccard-ico"><Glyph name="clock" /></span>
                <span className="ccard-body"><i>{t('contact.card.response')}</i><b>{L(CONTACT.response)}</b></span>
              </div>
              <div className="ccard">
                <span className="ccard-ico"><Glyph name="calendar" /></span>
                <span className="ccard-body"><i>{t('contact.card.availability')}</i><b>{L(CONTACT.availability)}</b></span>
              </div>
              <div className="ccard">
                <span className="ccard-ico"><Glyph name="instagram" /></span>
                <span className="ccard-body"><i>{t('contact.card.follow')}</i>
                  <span className="ccard-social">
                    {CONTACT.socials.map((s) => (
                      <a key={s.key} href={s.href} aria-label={s.label}><Glyph name={s.key} /></a>
                    ))}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── footer ── */}
      <footer className="footer">
        <div className="wrap">
          <div className="cta-card" data-reveal>
            <p className="eyebrow">{t('footer.cta.label')}</p>
            <h2 className="cta-title">{t('footer.cta.title')}</h2>
            <p className="cta-lead">{t('footer.cta.lead')}</p>
            <div className="cta-btns">
              <a className="pill pill-solid" href="#contact">{t('footer.cta.b1')} <Arrow /></a>
              <a className="pill pill-ghost" href={mailtoHref}>{t('footer.cta.b2')}</a>
            </div>
          </div>

          <div className="foot-grid">
            <div className="foot-brand">
              <a className="brand" href="#home"><span className="brand-mark"><Mark size={15} /></span><span className="brand-word">Mira<i>.</i>Nitro</span></a>
              <p>{t('footer.tagline')}</p>
              <div className="foot-social">
                {CONTACT.socials.map((s) => (<a key={s.key} href={s.href} aria-label={s.label}><Glyph name={s.key} /></a>))}
              </div>
            </div>
            <div className="foot-col">
              <h4>{t('footer.browse')}</h4>
              <div className="foot-links">
                {navItems.slice(1).map(([href, label]) => (<a key={href} href={href}>{label}</a>))}
                <button className="linkish" onClick={() => setCreditsOpen(true)}>{t('credits.title')}</button>
              </div>
            </div>
            <div className="foot-col">
              <h4>{t('footer.touch')}</h4>
              <div className="foot-links">
                <a href={mailtoHref}>{CONTACT.email}</a>
                <span>{L(CONTACT.location)}</span>
                <a href="#top" className="to-top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>{t('footer.top')} <Arrow /></a>
              </div>
            </div>
          </div>

          <div className="foot-bar">
            <span>{t('footer.rights')}</span>
            <span>{t('footer.credit')}</span>
          </div>
        </div>
      </footer>

      {/* ── floating bits ── */}
      <a className="mascot" href="#contact" aria-label={t('footer.cta.b2')}>
        <span className="mascot-face"><Mark size={16} /></span>
        <span className="mascot-bubble">{t('footer.cta.b2')}</span>
      </a>
      <button className="to-top-fab" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={t('footer.top')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>

      {/* ── mobile menu ── */}
      {menuOpen && (
        <div className="sheet" role="dialog" aria-modal="true">
          <button className="round sheet-close" onClick={() => setMenuOpen(false)} aria-label={t('nav.close')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          </button>
          {navItems.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="pill pill-solid" href="#contact" onClick={() => setMenuOpen(false)}>{t('nav.start')}</a>
        </div>
      )}

      {/* ── project modal ── */}
      {activeProject && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setActiveProject(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="round modal-close" onClick={() => setActiveProject(null)} aria-label={t('works.close')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            </button>
            <img src={activeProject.img} alt={L(activeProject.title)} />
            <div className="modal-body">
              <p className="eyebrow">{L(activeProject.sub)}</p>
              <h3 className="h3">{L(activeProject.title)}</h3>
              <p>{L(activeProject.desc)}</p>
              <dl>
                <div><dt>{t('works.role')}</dt><dd>{L(activeProject.tags).join(' · ')}</dd></div>
                <div><dt>{t('works.year')}</dt><dd>{activeProject.year}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      )}

      {/* ── credits ── */}
      {creditsOpen && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setCreditsOpen(false)}>
          <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
            <button className="round modal-close" onClick={() => setCreditsOpen(false)} aria-label={t('credits.close')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            </button>
            <div className="modal-body">
              <h3 className="h3">{t('credits.title')}</h3>
              <p>{t('credits.note')}</p>
              <ul className="credits-list">
                {credits.map((c) => (<li key={c.file}><span>{c.file}</span><a href={c.url} target="_blank" rel="noreferrer">{c.title}</a></li>))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
