import React, { useEffect, useRef, useState } from 'react'
import { Icon, tr, useCtx } from './lib.jsx'
import { CONTACT, conceptBlock, ui, worksBlock } from './data.js'

/* ── The little character ───────────────────────────────────────── */
function Blob({ size = 64, className = '' }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`blob ${className}`} aria-hidden="true">
      <g className="blob-float">
        <path
          className="blob-body"
          d="M60 16c-7 0-11 5-17 5s-13-4-21 5c-7 8-2 17 0 23 3 9-3 15 5 23 7 7 17 4 23 8 8 5 17 5 25 0 6-4 16-1 23-8 8-8 2-14 5-23 2-6 7-15 0-23-8-9-15-5-21-5s-10-5-17-5z"
        />
        <g className="blob-eyes">
          <ellipse cx="46" cy="58" rx="7.6" ry="8.8" fill="#26080F" />
          <ellipse cx="74" cy="58" rx="7.6" ry="8.8" fill="#26080F" />
          <circle cx="48.6" cy="54.6" r="2.7" fill="#fff" />
          <circle cx="76.6" cy="54.6" r="2.7" fill="#fff" />
        </g>
        <ellipse cx="33" cy="70" rx="7" ry="4.2" fill="#E58AA4" opacity="0.6" />
        <ellipse cx="87" cy="70" rx="7" ry="4.2" fill="#E58AA4" opacity="0.6" />
        <path d="M55 71c2.6 3.2 7.4 3.2 10 0" stroke="#26080F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <g className="blob-bow">
          <path d="M60 20c-4-4-10-3-10 2s6 5 10 1z" fill="#C73B62" />
          <path d="M60 20c4-4 10-3 10 2s-6 5-10 1z" fill="#A72A4E" />
          <circle cx="60" cy="21" r="2.4" fill="#F7EDE4" />
        </g>
        <g className="blob-hands">
          <ellipse cx="19" cy="72" rx="6.4" ry="5" fill="#F7EDE4" />
          <ellipse cx="101" cy="72" rx="6.4" ry="5" fill="#F7EDE4" />
        </g>
      </g>
    </svg>
  )
}

/* ── Assistant widget + chat ────────────────────────────────────── */
const KEYWORDS = [
  { keys: ['service', 'services', 'offer', 'work on', 'خدمات', 'بتقدم', 'الخدمة'], reply: 'services' },
  { keys: ['price', 'pricing', 'cost', 'budget', 'how much', 'سعر', 'أسعار', 'تكلفة', 'ميزانية', 'بكام'], reply: 'pricing' },
  { keys: ['time', 'timeline', 'how long', 'deadline', 'مدة', 'وقت', 'امتى', 'متى', 'تسليم'], reply: 'timeline' },
  { keys: ['start', 'brief', 'project', 'ابدأ', 'مشروع', 'بريف'], reply: 'start' },
  { keys: ['contact', 'email', 'reach', 'whatsapp', 'تواصل', 'ايميل', 'إيميل', 'واتس'], reply: 'contact' },
  { keys: ['hi', 'hello', 'hey', 'salam', 'أهلا', 'اهلا', 'هاي', 'سلام'], reply: 'hello' }
]

export function Assistant({ open, setOpen }) {
  const { lang } = useCtx()
  const a = ui.assistant
  const [messages, setMessages] = useState([])
  const [typing, setTyping] = useState(false)
  const [value, setValue] = useState('')
  const logRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [messages, typing, open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const replyFor = (text) => {
    const q = text.toLowerCase()
    for (const k of KEYWORDS) {
      if (k.keys.some((word) => q.includes(word))) return tr(a.replies[k.reply], lang)
    }
    return tr(a.replies.fallback, lang)
  }

  const push = (userText, forcedKey) => {
    setMessages((m) => [...m, { role: 'user', text: userText }])
    setTyping(true)
    const answer = forcedKey ? tr(a.replies[forcedKey], lang) : replyFor(userText)
    window.setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: answer }])
      setTyping(false)
    }, 700)
  }

  const chip = (key) => {
    const label = tr(a.chips.find((c) => c.key === key).label, lang)
    push(label, key)
  }

  const send = (e) => {
    e.preventDefault()
    const text = value.trim()
    if (!text) return
    setValue('')
    push(text)
  }

  const started = messages.length > 0

  return (
    <>
      <button
        className={`assistant-fab ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label={tr(a.name, lang)}
        aria-expanded={open}
      >
        <Blob size={46} />
        <span className="fab-ping" aria-hidden="true" />
      </button>

      <div className={`assistant ${open ? 'open' : ''}`} role="dialog" aria-label={tr(a.name, lang)} aria-hidden={!open}>
        <header className="assistant-head">
          <span className="assistant-avatar">
            <Blob size={34} />
          </span>
          <span className="assistant-id">
            <strong>{tr(a.name, lang)}</strong>
            <small>
              <span className="live-dot" aria-hidden="true" />
              {tr(a.online, lang)}
            </small>
          </span>
          <button className="assistant-close" onClick={() => setOpen(false)} aria-label={tr(ui.close, lang)}>
            <Icon name="close" />
          </button>
        </header>

        <div className="assistant-body" ref={logRef}>
          {!started ? (
            <div className="assistant-intro">
              <Blob size={92} className="blob-big" />
              <h4 className="display">{tr(a.hi, lang)}</h4>
              <p>{tr(a.sub, lang)}</p>
              <span className="open-pill">
                <span className="live-dot" aria-hidden="true" />
                {tr(a.open, lang)}
              </span>
              <div className="assistant-big">
                <button onClick={() => push(tr(a.chat, lang))}>
                  <span className="ab-icon">
                    <Icon name="mail" />
                  </span>
                  <strong>{tr(a.chat, lang)}</strong>
                  <small>{tr(a.chatSub, lang)}</small>
                </button>
                <button onClick={() => push(tr(a.live, lang))}>
                  <span className="ab-icon">
                    <Icon name="whatsapp" />
                  </span>
                  <strong>{tr(a.live, lang)}</strong>
                  <small>{tr(a.liveSub, lang)}</small>
                </button>
              </div>
              <div className="assistant-chips">
                {a.chips.map((c) => (
                  <button key={c.key} onClick={() => chip(c.key)}>
                    <span className="chip-dot" aria-hidden="true" />
                    {tr(c.label, lang)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="chat">
              {messages.map((m, i) => (
                <div key={i} className={`msg ${m.role}`}>
                  {m.role === 'bot' ? (
                    <span className="msg-avatar">
                      <Blob size={26} />
                    </span>
                  ) : null}
                  <span className="bubble">{m.text}</span>
                </div>
              ))}
              {typing ? (
                <div className="msg bot">
                  <span className="msg-avatar">
                    <Blob size={26} />
                  </span>
                  <span className="bubble typing">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              ) : null}
              <div className="chat-chips">
                {a.chips.map((c) => (
                  <button key={c.key} onClick={() => chip(c.key)}>
                    {tr(c.label, lang)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <form className="assistant-input" onSubmit={send}>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={tr(a.placeholder, lang)}
            aria-label={tr(a.placeholder, lang)}
          />
          <button type="submit" aria-label={tr(a.send, lang)}>
            <Icon name="send" />
          </button>
        </form>
      </div>
    </>
  )
}

/* ── Modals ─────────────────────────────────────────────────────── */
function Modal({ open, onClose, children, className = '' }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className={`modal ${className}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        {children}
      </div>
    </div>
  )
}

export function ProjectModal({ project, onClose }) {
  const { lang } = useCtx()
  const open = Boolean(project)
  const isConcept = project && project.brand
  return (
    <Modal open={open} onClose={onClose} className="project-modal">
      {project ? (
        <>
          <div className="pm-media">
            <img src={project.img} alt={`${project.title} — ${tr(project.sub, lang)}`} />
            {isConcept ? <span className="concept-badge on-media">{tr(conceptBlock.badge, lang)}</span> : null}
          </div>
          <div className="pm-body">
            <div className="pm-head">
              <div>
                <h3 className="display">{project.title}</h3>
                <p className="pm-sub">{tr(project.sub, lang)}</p>
              </div>
              {project.year ? <span className="pm-year">{project.year}</span> : null}
            </div>
            <div className="pm-tags">
              {(project.tags || []).map((t, i) => (
                <span className="tag" key={i}>
                  {tr(t, lang)}
                </span>
              ))}
            </div>
            <p className="pm-desc">{tr(project.desc, lang)}</p>
            {project.date ? (
              <dl className="pm-facts">
                <div>
                  <dt>{tr(worksBlock.client, lang)}</dt>
                  <dd>{project.title}</dd>
                </div>
                <div>
                  <dt>{tr(worksBlock.year, lang)}</dt>
                  <dd>{tr(project.date, lang)}</dd>
                </div>
                <div>
                  <dt>{tr(worksBlock.role, lang)}</dt>
                  <dd>{project.tags.map((t) => tr(t, lang)).join(' · ')}</dd>
                </div>
              </dl>
            ) : null}
            <div className="pm-actions">
              <a className="btn btn-cream" href="#contact" onClick={onClose}>
                {tr(ui.assistant.chips[3].label, lang)} <Icon name="arrow" />
              </a>
              {CONTACT.verified ? (
                <a className="btn btn-ghost" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </Modal>
  )
}

export function LoginModal({ open, onClose }) {
  const { lang } = useCtx()
  const [sent, setSent] = useState(false)
  return (
    <Modal open={open} onClose={onClose} className="small-modal">
      <h3 className="display">{tr(ui.loginTitle, lang)}</h3>
      <p className="modal-note">{tr(ui.loginNote, lang)}</p>
      <form
        className="login-form"
        onSubmit={(e) => {
          e.preventDefault()
          setSent(true)
        }}
      >
        <label className="field">
          <span>{tr(ui.loginEmail, lang)}</span>
          <input type="email" required placeholder="you@brand.com" />
        </label>
        <label className="field">
          <span>{tr(ui.loginPass, lang)}</span>
          <input type="password" required placeholder="••••••••" />
        </label>
        <button className="btn btn-cream" type="submit">
          {tr(ui.loginSubmit, lang)} <Icon name="arrow" />
        </button>
      </form>
      {sent ? <p className="form-note on">{tr(ui.loginDemo, lang)}</p> : null}
    </Modal>
  )
}

export function CreditsModal({ open, onClose }) {
  const { lang } = useCtx()
  return (
    <Modal open={open} onClose={onClose} className="small-modal">
      <h3 className="display">{tr(ui.creditsTitle, lang)}</h3>
      <p className="modal-note">{tr(ui.creditsNote, lang)}</p>
    </Modal>
  )
}

export function TopButton() {
  const { lang } = useCtx()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      className={`top-fab ${show ? 'on' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <Icon name="up" />
      <span>Top</span>
    </button>
  )
}
