import React, { useEffect, useMemo, useState } from 'react'
import { Counter, Icon, LogoMark, Ribbon, SectionHead, Stars, tr, useCtx } from './lib.jsx'
import { CONTACT, clients, clientsBlock, conceptBlock, concepts, contactBlock, footer, hero, nav, projects, reviews, reviewsBlock, servicesBlock, stats, ui, worksBlock } from './data.js'

export function Clients() {
  const { lang } = useCtx()
  return (
    <section id="clients" className="section clients">
      <div className="wrap">
        <SectionHead label={tr(clientsBlock.label, lang)} title={tr(clientsBlock.title, lang)}>
          <p className="shead-lead">{tr(clientsBlock.note, lang)}</p>
        </SectionHead>
        <div className="client-grid">
          {clients.map((c, i) => (
            <div className="client" key={c.name} data-reveal style={{ '--d': `${i * 45}ms` }}>
              <LogoMark shape={c.shape} />
              <span className="client-name">{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Services() {
  const { lang, goToWorks } = useCtx()
  return (
    <section id="services" className="section services">
      <div className="wrap">
        <SectionHead label={tr(servicesBlock.label, lang)} title={tr(servicesBlock.title, lang)} />
        <div className="service-grid">
          {servicesBlock.items.map((s, i) => (
            <article className="service-card" key={s.key} data-reveal style={{ '--d': `${i * 70}ms` }}>
              <button
                className="service-poster"
                onClick={() => goToWorks(s.filter)}
                aria-label={`${tr(s.title, lang)} — ${tr(servicesBlock.more, lang)}`}
              >
                <img src={s.poster} alt="" loading="lazy" />
                <span className="service-num">{s.n}</span>
                <span className="service-word display">{tr(s.word, lang)}</span>
                <span className="service-shine" aria-hidden="true" />
              </button>
              <div className="service-body">
                <h3>{tr(s.title, lang)}</h3>
                <ul>
                  {s.bullets.map((b, k) => (
                    <li key={k}>{tr(b, lang)}</li>
                  ))}
                </ul>
                <button className="service-link" onClick={() => goToWorks(s.filter)}>
                  <span>{tr(servicesBlock.more, lang)}</span>
                  <span className="circle-arrow">
                    <Icon name="arrow" />
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Stats() {
  const { lang } = useCtx()
  return (
    <section className="section stats">
      <div className="wrap">
        <div className="stats-row">
          {stats.map((s, i) => (
            <div className="stat panel" key={i} data-reveal style={{ '--d': `${i * 80}ms` }}>
              <span className="stat-icon">
                <Icon name={s.icon} />
              </span>
              <span className="stat-num display">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="stat-label">{tr(s.label, lang)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const FILTERS = [
  { key: 'all', label: { en: 'All', ar: 'الكل' } },
  { key: 'editing', label: { en: 'Editing', ar: 'مونتاج' } },
  { key: 'motion', label: { en: 'Motion', ar: 'موشن' } },
  { key: 'brand', label: { en: 'Brand', ar: 'هوية' } },
  { key: 'social', label: { en: 'Social', ar: 'سوشيال' } }
]

export function Works({ filter, setFilter }) {
  const { lang, openProject } = useCtx()
  const [showAll, setShowAll] = useState(false)
  const list = useMemo(() => {
    const f = projects.filter((p) => filter === 'all' || p.filter === filter)
    return showAll ? f : f.slice(0, filter === 'all' ? 6 : 4)
  }, [filter, showAll])
  const total = projects.filter((p) => filter === 'all' || p.filter === filter).length

  return (
    <section id="works" className="section works">
      <div className="wrap">
        <SectionHead label={tr(worksBlock.label, lang)} title={tr(worksBlock.title, lang)} />
        <div className="chips" role="tablist" aria-label="Filter work">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              className={`chip ${filter === f.key ? 'on' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {tr(f.label, lang)}
            </button>
          ))}
        </div>
        <div className="works-grid">
          {list.map((p, i) => (
            <article className={`work-card ${p.wide ? 'wide' : ''}`} key={p.id} data-reveal style={{ '--d': `${i * 60}ms` }}>
              <button className="work-media" onClick={() => openProject(p)} aria-label={`${p.title} — ${tr(worksBlock.view, lang)}`}>
                <img src={p.img} alt={`${p.title} — ${tr(p.sub, lang)}`} loading="lazy" />
                <span className="work-veil" aria-hidden="true" />
                <span className="work-open">
                  <Icon name="arrow" />
                </span>
              </button>
              <div className="work-meta">
                <div>
                  <h3 className="display">{p.title}</h3>
                  <p>{tr(p.sub, lang)}</p>
                </div>
                <span className="work-year">{p.year}</span>
              </div>
              <div className="work-tags">
                {p.tags.map((t, k) => (
                  <span className="tag" key={k}>
                    {tr(t, lang)}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        {total > list.length ? (
          <div className="works-more">
            <button className="btn btn-ghost" onClick={() => setShowAll(true)}>
              {tr(worksBlock.more, lang)} <Icon name="arrow" />
            </button>
          </div>
        ) : null}
        {showAll && total > 6 ? (
          <div className="works-more">
            <button className="btn btn-ghost" onClick={() => setShowAll(false)}>
              {tr(worksBlock.less, lang)}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function ConceptWork() {
  const { lang, openProject } = useCtx()
  return (
    <section id="concepts" className="section concepts">
      <div className="wrap">
        <SectionHead label={tr(conceptBlock.label, lang)} title={tr(conceptBlock.title, lang)}>
          <p className="shead-lead">{tr(conceptBlock.note, lang)}</p>
        </SectionHead>
        <div className="concept-grid">
          {concepts.map((c, i) => (
            <article className="concept-card" key={c.id} data-reveal style={{ '--d': `${i * 55}ms` }}>
              <button className="concept-media" onClick={() => openProject({ ...c, title: `${tr(conceptBlock.badge, lang)} — ${c.brand}`, sub: c.line })}>
                <img src={c.img} alt={`${c.brand} concept poster`} loading="lazy" />
                <span className="concept-badge">{tr(conceptBlock.badge, lang)}</span>
                <span className="concept-zoom">
                  <Icon name="arrow" />
                </span>
              </button>
              <div className="concept-meta">
                <h3 className="display">
                  <span className="concept-kicker">{tr(conceptBlock.badge, lang)}</span> — {c.brand}
                </h3>
                <p>{tr(c.line, lang)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Reviews() {
  const { lang } = useCtx()
  const [i, setI] = useState(0)
  const r = reviews[i]
  const move = (d) => setI((v) => (v + d + reviews.length) % reviews.length)
  return (
    <section id="reviews" className="section reviews">
      <div className="wrap">
        <SectionHead label={tr(reviewsBlock.label, lang)} title={tr(reviewsBlock.title, lang)} />
        <div className="review-card panel" data-reveal>
          <div className="review-brand">
            <span className="display">{r.brand}</span>
            <span className="review-brand-tag">{tr(reviewsBlock.role, lang)}</span>
          </div>
          <div className="review-body">
            <div className="review-top">
              <Stars />
              <span className="review-score">{r.rating}</span>
            </div>
            <blockquote key={i} className="review-quote">
              “{tr(r.quote, lang)}”
            </blockquote>
            <p className="review-author">{tr(r.author, lang)}</p>
            <div className="review-nav">
              <button className="circle-btn" onClick={() => move(-1)} aria-label={tr(reviewsBlock.prev, lang)}>
                <Icon name="arrowLeft" />
              </button>
              <button className="circle-btn" onClick={() => move(1)} aria-label={tr(reviewsBlock.next, lang)}>
                <Icon name="arrow" />
              </button>
              <span className="review-dots">
                {reviews.map((_, k) => (
                  <button
                    key={k}
                    className={`dot ${k === i ? 'on' : ''}`}
                    onClick={() => setI(k)}
                    aria-label={`Review ${k + 1}`}
                  />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const initialForm = {
  name: '',
  email: '',
  whatsapp: '',
  phone: '',
  brand: '',
  service: '',
  budget: '',
  timeline: '',
  message: ''
}

export function Contact() {
  const { lang, openCredits } = useCtx()
  const [form, setForm] = useState(initialForm)
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const body = [
      `${tr(contactBlock.form.name, lang)}: ${form.name}`,
      `${tr(contactBlock.form.email, lang)}: ${form.email}`,
      `${tr(contactBlock.form.whatsapp, lang)}: ${form.whatsapp}`,
      `${tr(contactBlock.form.phone, lang)}: ${form.phone}`,
      `${tr(contactBlock.form.brand, lang)}: ${form.brand}`,
      `${tr(contactBlock.form.service, lang)}: ${form.service}`,
      `${tr(contactBlock.form.budget, lang)}: ${form.budget}`,
      `${tr(contactBlock.form.timeline, lang)}: ${form.timeline}`,
      '',
      `${tr(contactBlock.form.message, lang)}:`,
      form.message
    ].join('\n')
    const subject = `New project — ${form.brand || form.name || 'Mira Nitro'}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const mailto = CONTACT.verified ? `mailto:${CONTACT.email}` : null
  const cards = [
    { icon: 'pin', label: contactBlock.cards.address, value: tr(CONTACT.address, lang), href: null },
    { icon: 'mail', label: contactBlock.cards.email, value: CONTACT.email, href: mailto, ltr: true },
    { icon: 'phone', label: contactBlock.cards.phone, value: CONTACT.phone, href: CONTACT.verified ? `tel:${CONTACT.phone.replace(/\s/g, '')}` : null, ltr: true },
    {
      icon: 'whatsapp',
      label: contactBlock.cards.whatsapp,
      value: tr(contactBlock.cards.whatsappCta, lang),
      href: CONTACT.verified ? `https://wa.me/${CONTACT.whatsapp.replace(/[^\d]/g, '')}` : null
    },
    ...(CONTACT.verified
      ? [{ icon: 'clock', label: contactBlock.cards.response, value: tr(CONTACT.response, lang), href: null }]
      : [])
  ]

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <SectionHead label={tr(contactBlock.label, lang)} title={tr(contactBlock.title, lang)} />
        <div className="contact-grid">
          <form className="contact-form panel" onSubmit={submit} data-reveal>
            <div className="field-row">
              <label className="field">
                <span>{tr(contactBlock.form.name, lang)}</span>
                <input value={form.name} onChange={set('name')} placeholder={tr(contactBlock.form.namePh, lang)} required />
              </label>
              <label className="field">
                <span>{tr(contactBlock.form.email, lang)}</span>
                <input type="email" value={form.email} onChange={set('email')} placeholder={tr(contactBlock.form.emailPh, lang)} required />
              </label>
            </div>
            <div className="field-row">
              <label className="field">
                <span>{tr(contactBlock.form.whatsapp, lang)}</span>
                <input value={form.whatsapp} onChange={set('whatsapp')} placeholder={tr(contactBlock.form.whatsappPh, lang)} inputMode="tel" />
              </label>
              <label className="field">
                <span>{tr(contactBlock.form.phone, lang)}</span>
                <input value={form.phone} onChange={set('phone')} placeholder={tr(contactBlock.form.phonePh, lang)} inputMode="tel" />
              </label>
            </div>
            <label className="field">
              <span>{tr(contactBlock.form.brand, lang)}</span>
              <input value={form.brand} onChange={set('brand')} placeholder={tr(contactBlock.form.brandPh, lang)} />
            </label>
            <label className="field">
              <span>{tr(contactBlock.form.service, lang)}</span>
              <select value={form.service} onChange={set('service')} required>
                <option value="">{tr(contactBlock.form.choose, lang)}</option>
                {contactBlock.serviceOptions.map((o, k) => (
                  <option key={k} value={tr(o, lang)}>
                    {tr(o, lang)}
                  </option>
                ))}
              </select>
            </label>
            <div className="field-row">
              <label className="field">
                <span>{tr(contactBlock.form.budget, lang)}</span>
                <select value={form.budget} onChange={set('budget')}>
                  <option value="">{tr(contactBlock.form.choose, lang)}</option>
                  {contactBlock.budgetOptions.map((o, k) => (
                    <option key={k} value={tr(o, lang)}>
                      {tr(o, lang)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>{tr(contactBlock.form.timeline, lang)}</span>
                <select value={form.timeline} onChange={set('timeline')}>
                  <option value="">{tr(contactBlock.form.choose, lang)}</option>
                  {contactBlock.timelineOptions.map((o, k) => (
                    <option key={k} value={tr(o, lang)}>
                      {tr(o, lang)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="field">
              <span>{tr(contactBlock.form.message, lang)}</span>
              <textarea rows="5" value={form.message} onChange={set('message')} placeholder={tr(contactBlock.form.messagePh, lang)} />
            </label>
            <button className="btn btn-cream btn-send" type="submit">
              {tr(contactBlock.form.send, lang)} <Icon name="send" />
            </button>
            <p className={`form-note ${sent ? 'on' : ''}`}>
              {sent ? tr(contactBlock.form.sent, lang) : tr(contactBlock.form.note, lang)}
            </p>
          </form>

          <div className="contact-side" data-reveal>
            {cards.map((c, i) => {
              const inner = (
                <>
                  <span className="contact-icon">
                    <Icon name={c.icon} />
                  </span>
                  <span className="contact-text">
                    <small>{tr(c.label, lang)}</small>
                    <strong className={c.ltr ? 'num' : undefined}>{c.value}</strong>
                  </span>
                  {c.href ? (
                    <span className="contact-go">
                      <Icon name="arrow" />
                    </span>
                  ) : null}
                </>
              )
              return c.href ? (
                <a className="contact-card" key={i} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {inner}
                </a>
              ) : (
                <div className="contact-card" key={i}>
                  {inner}
                </div>
              )
            })}
            <div className="contact-card follow">
              <span className="contact-text">
                <small>{tr(contactBlock.cards.follow, lang)}</small>
                <span className="socials">
                  {CONTACT.socials.map((s) => (
                    <a key={s.key} href={s.href} aria-label={s.label} className="social">
                      <Icon name={s.key === 'behance' ? 'behance' : s.key} />
                    </a>
                  ))}
                  <button className="social credits-btn" onClick={openCredits} aria-label={tr(ui.credits, lang)}>
                    <Icon name="spark" />
                  </button>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { lang } = useCtx()
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cta panel" data-reveal>
          <p className="eyebrow">{tr(footer.ctaLabel, lang)}</p>
          <h2 className="display">{tr(footer.ctaTitle, lang)}</h2>
          <p>{tr(footer.ctaLead, lang)}</p>
          <div className="footer-cta-btns">
            <a className="btn btn-cream" href="#contact">
              {tr(footer.cta1, lang)} <Icon name="spark" />
            </a>
            <a className="btn btn-ghost" href={CONTACT.verified ? `mailto:${CONTACT.email}` : '#contact'}>
              {tr(footer.cta2, lang)} <Icon name="whatsapp" />
            </a>
          </div>
        </div>

        <div className="footer-cols">
          <div className="footer-brand">
            <span className="display">MIRA<span className="brand-dot">.</span></span>
            <p>{tr(footer.tagline, lang)}</p>
            <span className="socials">
              {CONTACT.socials.map((s) => (
                <a key={s.key} href={s.href} aria-label={s.label} className="social">
                  <Icon name={s.key === 'behance' ? 'behance' : s.key} />
                </a>
              ))}
            </span>
          </div>
          <div className="footer-links">
            <h4>{tr(footer.browse, lang)}</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{tr(n.label, lang)}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>{tr(footer.touch, lang)}</h4>
            <ul>
              <li>
                {CONTACT.verified ? (
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                ) : (
                  <span className="num">{CONTACT.email}</span>
                )}
              </li>
              <li>
                {CONTACT.verified ? (
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
                ) : (
                  <span className="num">{CONTACT.phone}</span>
                )}
              </li>
              <li>{tr(CONTACT.address, lang)}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Mira Nitro. {tr(footer.rights, lang).replace(/^©\s*\d*\s*/, '')}</p>
          <a className="top-link" href="#home">
            {tr(footer.top, lang)} <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}
