import React, { useEffect, useMemo, useState } from 'react'
import {
  Ctx,
  Icon,
  LogoMark,
  Ribbon,
  SectionHead,
  tr,
  useActiveSection,
  useCtx,
  useReveal
} from './lib.jsx'
import { downloadCv } from './cv.js'
import {
  CONTACT,
  about,
  clients,
  clientsBlock,
  hero,
  nav,
  tools,
  ui,
  why
} from './data.js'
import { Assistant, CreditsModal, LoginModal, ProjectModal, TopButton } from './assistant.jsx'
import { Clients, ConceptWork, Contact, Footer, Reviews, Services, Stats, Works } from './sections.jsx'

const NAV_ICONS = { home: 'home', about: 'info', services: 'spark', clients: 'users', works: 'grid', contact: 'mail' }

const SECTION_IDS = ['home', 'about', 'services', 'clients', 'works', 'concepts', 'reviews', 'contact']

function Nav({ active, onNavigate }) {
  const { lang, setLang, theme, toggleTheme, openLogin, openCredits } = useCtx()
  return (
    <div className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <a className="brand" href="#home" onClick={(e) => onNavigate(e, 'home')}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 44 44">
              <path d="M8 34V12l9 12 5-8 5 8 9-12v22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="35" cy="9" r="3.4" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-word">
            MIRA<span className="brand-dot">.</span>
          </span>
        </a>
        <div className="nav-links">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${active === item.id ? 'active' : ''}`}
              onClick={(e) => onNavigate(e, item.id)}
            >
              {tr(item.label, lang)}
            </a>
          ))}
        </div>
        <div className="nav-tools">
          <button className="pill icon-pill" onClick={toggleTheme} aria-label={tr(ui.themeLight, lang)} title={tr(ui.themeLight, lang)}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button className="pill lang-pill" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label="Switch language">
            <span className="lang-dot" aria-hidden="true">{lang === 'en' ? 'ع' : 'EN'}</span>
            {tr(ui.lang, lang)}
          </button>
          <button className="pill" onClick={openLogin}>
            <Icon name="user" />
            <span>{tr(ui.clientLogin, lang)}</span>
          </button>
          <button className="pill cv-pill" onClick={downloadCv}>
            <Icon name="download" />
            <span>{tr(ui.downloadCv, lang)}</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

function MobileHeader({ onOpen }) {
  const { lang } = useCtx()
  return (
    <header className="mheader">
      <button className="mh-btn" aria-label="Notifications" onClick={() => {}}>
        <Icon name="bell" />
      </button>
      <a className="mh-avatar" href="#about" aria-label={lang === 'ar' ? 'ميرا نيترو' : 'Mira Nitro'}>
        <img src="/media/mira-hero.webp" alt="" />
      </a>
      <span className="mh-name">{lang === 'ar' ? hero.nameAr : hero.name}</span>
      <button className="mh-btn mh-burger" onClick={onOpen} aria-label={tr(ui.menu, lang)}>
        <i />
        <i />
        <i />
      </button>
    </header>
  )
}

function Drawer({ open, onClose, active }) {
  const { lang, setLang, theme, toggleTheme, openLogin } = useCtx()
  const go = (e, id) => {
    e.preventDefault()
    onClose()
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
  }
  return (
    <>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open} aria-label={tr(ui.menu, lang)}>
        <div className="drawer-head">
          <span className="drawer-brand">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <path d="M8 34V12l9 12 5-8 5 8 9-12v22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="35" cy="9" r="3.4" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-word">MIRA<span className="brand-dot">.</span></span>
          </span>
          <button className="drawer-tool" onClick={toggleTheme} aria-label={tr(ui.themeLight, lang)}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button className="drawer-tool wide" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
            {tr(ui.lang, lang)}
          </button>
          <button className="drawer-tool" onClick={() => { onClose(); openLogin() }} aria-label={tr(ui.clientLogin, lang)}>
            <Icon name="user" />
          </button>
          <button className="drawer-tool" onClick={onClose} aria-label={tr(ui.close, lang)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="drawer-tiles">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`drawer-tile ${active === n.id ? 'on' : ''}`}
              onClick={(e) => go(e, n.id)}
            >
              <span className="drawer-tile-icon">
                <Icon name={NAV_ICONS[n.id]} />
              </span>
              <span className="drawer-tile-label">{tr(n.label, lang)}</span>
            </a>
          ))}
        </div>
        <div className="drawer-foot">
          <button className="btn btn-outline" onClick={() => { onClose(); openLogin() }}>
            <Icon name="user" /> {tr(ui.clientLogin, lang)}
          </button>
          <button className="btn btn-cream" onClick={() => { onClose(); downloadCv() }}>
            <Icon name="download" /> {tr(ui.downloadCv, lang)}
          </button>
        </div>
      </aside>
    </>
  )
}

function Hero() {
  const { lang } = useCtx()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const go = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-wrap">
        <h1 className="hero-name display" data-reveal>
          {lang === 'ar' ? hero.nameAr : hero.name}
        </h1>

        <div
          className="hero-stage"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
          }}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <div className="hero-portrait" style={{ '--px': tilt.x, '--py': tilt.y }}>
            <div className="portrait-frame">
              <img src="/media/mira-hero.webp" alt="Mira Nitro" width="804" height="1429" fetchPriority="high" />
            </div>
            <span className="portrait-badge">
              <span className="portrait-badge-dot" aria-hidden="true" />
              {tr(hero.avail, lang)}
            </span>
          </div>
        </div>

        <div className="hero-copy" data-reveal>
          <p className="hero-tag">
            {tr(hero.tagL, lang)} <em>{tr(hero.tagR, lang)}</em>
          </p>
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            {tr(hero.status, lang)}
          </p>
          <p className="hero-lead">{tr(hero.lead, lang)}</p>
          <div className="hero-ctas">
            <a className="btn btn-cream" href="#contact" onClick={go('contact')}>
              {tr(hero.cta1, lang)} <Icon name="arrow" />
            </a>
            <a className="btn btn-ghost" href="#works" onClick={go('works')}>
              {tr(hero.cta2, lang)}
            </a>
          </div>
        </div>

        <a className="hero-scroll" href="#about" onClick={go('about')}>
          <span>{tr(hero.scroll, lang)}</span>
          <Icon name="up" className="scroll-icon" />
        </a>
      </div>
      <Ribbon items={tr(hero.marquee, lang)} className="ribbon-hero-wide" speed={48} />
    </section>
  )
}

function About() {
  const { lang } = useCtx()
  return (
    <section id="about" className="section about">
      <div className="wrap">
        <SectionHead label={tr(about.label, lang)} title={tr(about.title, lang)} />
        <div className="about-grid">
          <div className="about-photo" data-reveal>
            <span className="about-photo-glow" aria-hidden="true" />
            <img src="/media/mira-about.webp" alt="Mira Nitro" width="900" height="1100" loading="lazy" />
            <span className="about-stamp display">6<span>+</span></span>
          </div>
          <div className="about-card panel" data-reveal>
            <span className="badge">
              {tr(about.badge, lang)} <i>{about.years}</i>
            </span>
            <h3 className="display about-h3">
              {tr(about.h3a, lang)} <em>{tr(about.h3b, lang)}</em>
            </h3>
            <p>{tr(about.p1, lang)}</p>
            <p>{tr(about.p2, lang)}</p>
            <p>{tr(about.p3, lang)}</p>
            <p className="about-p4">{tr(about.p4, lang)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tools() {
  const { lang } = useCtx()
  return (
    <section className="section tools-section">
      <div className="wrap">
        <p className="eyebrow" data-reveal>{tr(about.tools, lang)}</p>
        <div className="tools-row">
          {tools.map((t, i) => (
            <div className="tool-card panel" key={t.abbr} data-reveal style={{ '--d': `${i * 70}ms` }}>
              <span className="tool-abbr display">{t.abbr}</span>
              <span className="tool-name">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Why() {
  const { lang } = useCtx()
  return (
    <section className="section why">
      <div className="wrap">
        <SectionHead label={tr(why.label, lang)} title={tr(why.title, lang)}>
          <p className="shead-lead">{tr(why.intro, lang)}</p>
        </SectionHead>
        <ol className="why-list">
          {why.items.map((item, i) => (
            <li className="why-item" key={item.n} data-reveal style={{ '--d': `${i * 60}ms` }}>
              <span className="why-num display">{item.n}</span>
              <span className="why-dot" aria-hidden="true" />
              <div className="why-body">
                <h4>{tr(item.title, lang)}</h4>
                <p>{tr(item.desc, lang)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('mira-lang') || 'en' } catch { return 'en' }
  })
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('mira-theme') || 'dark' } catch { return 'dark' }
  })
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [project, setProject] = useState(null)
  const [loginOpen, setLoginOpen] = useState(false)
  const [creditsOpen, setCreditsOpen] = useState(false)
  const [worksFilter, setWorksFilter] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 260)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useReveal()

  useEffect(() => {
    try {
      localStorage.setItem('mira-lang', lang)
      localStorage.setItem('mira-theme', theme)
    } catch { /* storage blocked */ }
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    root.setAttribute('lang', lang)
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
    root.setAttribute('data-scrolled', scrolled ? 'true' : 'false')
  }, [lang, theme, scrolled])

  useEffect(() => {
    const lock = project || loginOpen || creditsOpen || menuOpen
    document.body.classList.toggle('no-scroll', Boolean(lock))
  }, [project, loginOpen, creditsOpen, menuOpen])

  const ctx = useMemo(
    () => ({
      lang,
      setLang,
      theme,
      toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
      openAssistant: () => setAssistantOpen(true),
      openProject: setProject,
      openLogin: () => setLoginOpen(true),
      openCredits: () => setCreditsOpen(true),
      goToWorks: (filter = 'all') => {
        setWorksFilter(filter)
        setTimeout(() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40)
      }
    }),
    [lang, theme]
  )

  const onNavigate = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <Ctx.Provider value={ctx}>
      <Nav active={active} onNavigate={onNavigate} />
      <MobileHeader onOpen={() => setMenuOpen(true)} />
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
      <main>
        <Hero />
        <About />
        <Tools />
        <Why />
        <Clients />
        <Services />
        <Stats />
        <Works filter={worksFilter} setFilter={setWorksFilter} />
        <ConceptWork />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <TopButton />
      <Assistant open={assistantOpen} setOpen={setAssistantOpen} />
      <ProjectModal project={project} onClose={() => setProject(null)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <CreditsModal open={creditsOpen} onClose={() => setCreditsOpen(false)} />
    </Ctx.Provider>
  )
}
