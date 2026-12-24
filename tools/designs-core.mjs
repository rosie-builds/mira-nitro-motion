// Renders every design piece on the site (service posters, work covers,
// concept posters, client logo board) as a real image via Chrome.
// Usage: node tools/designs.mjs
import { chromium } from 'playwright-core'
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const ROOT = '/workspace/mira'
const OUT_PNG = path.join(ROOT, 'tools/out')
const OUT_WEBP = path.join(ROOT, 'public/media/designs')
const SHEET = '/downloads/mira-designs'
for (const d of [OUT_PNG, OUT_WEBP, SHEET]) fs.mkdirSync(d, { recursive: true })

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ttf': 'font/ttf',
  '.svg': 'image/svg+xml'
}

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  const file = path.join(ROOT, url)
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404)
    res.end('nope')
    return
  }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})

const FONT_CSS = `
@font-face{font-family:'Archivo';src:url('/fonts/archivo-black.ttf') format('truetype');font-weight:400;font-display:block}
@font-face{font-family:'Messiri';src:url('/fonts/el-messiri-var.ttf') format('truetype');font-weight:400 700;font-display:block}
@font-face{font-family:'Mono';src:url('/fonts/jetbrains-mono-var.ttf') format('truetype');font-weight:100 800;font-display:block}
@font-face{font-family:'Inter';src:url('/fonts/inter-var.ttf') format('truetype');font-weight:100 900;font-display:block}
`

const BASE = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:#0a0607}
body{font-family:'Inter',sans-serif;color:#f7ede4;-webkit-font-smoothing:antialiased;overflow:hidden}
.stage{position:relative;overflow:hidden;background:#0a0607}
.disp{font-family:'Archivo',sans-serif;text-transform:uppercase;letter-spacing:-.02em;line-height:.88}
.ar{font-family:'Messiri',serif;font-weight:700;direction:rtl;line-height:1.35}
.mono{font-family:'Mono',monospace;letter-spacing:.2em;text-transform:uppercase}
.img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.grain{position:absolute;inset:0;opacity:.16;mix-blend-mode:overlay;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}
.brandmark{display:flex;align-items:center;gap:10px;font-family:'Archivo';font-size:20px;letter-spacing:.02em}
.brandmark i{width:10px;height:10px;border-radius:99px;background:#c73b62;display:block}
.tagline{font-family:'Mono';font-size:13px;letter-spacing:.26em;text-transform:uppercase;color:#e58aa4}
`

function page(body, w, h, extra = '') {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${FONT_CSS}${BASE}${extra}</style></head><body><div class="stage" style="width:${w}px;height:${h}px">${body}</div></body></html>`
}

/* ── 1. Service posters (1200×1500) ─────────────────────────────── */
function servicePoster({ n, word, ar, title, bullets, img, tint }) {
  return page(
    `
  <img class="img" src="/media/src/${img}" alt="">
  <div style="position:absolute;inset:0;background:
    linear-gradient(180deg, rgba(10,6,7,.72) 0%, rgba(10,6,7,.18) 34%, rgba(10,6,7,.72) 68%, #0a0607 96%),
    linear-gradient(120deg, ${tint}, transparent 62%);mix-blend-mode:normal"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:56px 60px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:13px;color:#c3adaa">${n} / 04</div>
    </div>
    <div class="disp" style="font-size:196px;margin-top:28px;color:#f7ede4;text-shadow:0 30px 90px rgba(0,0,0,.6)">${word}</div>
    <div class="ar" style="font-size:52px;color:#e58aa4;margin-top:-6px">${ar}</div>
    <div style="margin-top:auto">
      <div class="tagline" style="font-size:14px">Service</div>
      <div class="disp" style="font-size:52px;margin-top:10px;color:#f7ede4">${title}</div>
      <div style="width:96px;height:3px;background:#c73b62;margin:26px 0 24px"></div>
      <div style="display:grid;gap:12px">
        ${bullets
          .map(
            (b) =>
              `<div style="display:flex;gap:14px;align-items:baseline"><span style="width:7px;height:7px;border-radius:99px;background:#c73b62;flex:none;transform:translateY(-4px)"></span><span style="font-size:24px;color:#e3d2cd;line-height:1.45">${b}</span></div>`
          )
          .join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:34px;border-top:1px solid rgba(247,237,228,.14);padding-top:20px">
        <div class="mono" style="font-size:12px;color:#9c8481">miranitro.studio</div>
        <div style="display:flex;align-items:center;gap:10px">
          <span class="mono" style="font-size:12px;color:#f7ede4">SEE MY WORK</span>
          <span style="width:44px;height:44px;border-radius:99px;background:#f7ede4;color:#26080f;display:grid;place-items:center;font-size:18px">→</span>
        </div>
      </div>
    </div>
  </div>`,
    1200,
    1500
  )
}

/* ── 2. NOVA — launch film still ────────────────────────────────── */
function workNova() {
  const bars = Array.from({ length: 46 }, (_, i) => {
    const h = 10 + Math.round(Math.abs(Math.sin(i * 0.7)) * 34)
    return `<i style="display:block;width:100%;height:${h}px;background:${i < 18 ? '#c73b62' : 'rgba(247,237,228,.22)'};border-radius:2px"></i>`
  }).join('')
  return page(
    `
  <img class="img" src="/media/src/nova.webp" alt="">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,7,.55),transparent 40%,rgba(10,6,7,.92))"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:54px 56px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:12px;color:#e58aa4">LAUNCH FILM · 90&quot; · 2026</div>
    </div>
    <div style="margin-top:auto">
      <div class="disp" style="font-size:150px">NOVA</div>
      <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:12px">
        <div>
          <div class="ar" style="font-size:34px;color:#e58aa4">فيلم إطلاق — مونتاج وصوت</div>
          <div style="font-size:19px;color:#c3adaa;margin-top:8px;max-width:620px;line-height:1.55">Cold open, product beats on the cut, a quiet ending that lets the brand line land.</div>
        </div>
        <div style="display:flex;align-items:center;gap:14px">
          <span style="width:74px;height:74px;border-radius:99px;border:1px solid rgba(247,237,228,.35);display:grid;place-items:center;font-size:26px">▶</span>
        </div>
      </div>
      <div style="margin-top:34px;border-top:1px solid rgba(247,237,228,.14);padding-top:18px">
        <div style="display:grid;grid-template-columns:repeat(46,1fr);gap:4px;align-items:end;height:52px">${bars}</div>
        <div style="display:flex;justify-content:space-between;margin-top:10px" class="mono">
          <span style="font-size:11px;color:#9c8481">00:00:04:12</span>
          <span style="font-size:11px;color:#9c8481">EDIT · SOUND · GRADE</span>
          <span style="font-size:11px;color:#9c8481">00:01:30:00</span>
        </div>
      </div>
    </div>
  </div>`,
    1600,
    1200
  )
}

/* ── 3. PULSE — Arabic social series ────────────────────────────── */
function workPulse() {
  const posts = [
    { head: 'طاقة تبدأ من هنا', sub: 'PULSE · 01', img: 'pulse', rot: -3 },
    { head: 'كل نبضة ليها معنى', sub: 'PULSE · 02', img: 'axiom', rot: 2 },
    { head: 'اسمع اللي جواك', sub: 'PULSE · 03', img: 'nightdrive', rot: -1.5 }
  ]
  return page(
    `
  <div style="position:absolute;inset:0;background:radial-gradient(70% 70% at 50% 30%, #2a0a13, #0a0607 70%)"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:48px 52px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:12px;color:#e58aa4">SOCIAL SERIES · AR / EN · 12 EPISODES</div>
    </div>
    <div style="display:flex;gap:26px;align-items:center;justify-content:center;flex:1;margin-top:8px">
      ${posts
        .map(
          (p) => `
        <div style="width:310px;height:520px;border-radius:16px;overflow:hidden;position:relative;border:1px solid rgba(199,59,98,.35);box-shadow:0 40px 90px -40px #000;transform:rotate(${p.rot}deg)">
          <img class="img" src="/media/src/${p.img}.webp" alt="">
          <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,7,.35),rgba(10,6,7,.9))"></div>
          <div style="position:absolute;inset:0;padding:20px;display:flex;flex-direction:column;justify-content:space-between">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-family:'Archivo';font-size:15px;letter-spacing:.04em">PULSE<span style="color:#c73b62">.</span></span>
              <span class="mono" style="font-size:9px;color:#e58aa4">${p.sub}</span>
            </div>
            <div>
              <div class="ar" style="font-size:30px;color:#f7ede4;text-shadow:0 10px 30px #000;line-height:1.3">${p.head}</div>
              <div style="width:44px;height:3px;background:#c73b62;margin-top:14px"></div>
            </div>
          </div>
        </div>`
        )
        .join('')}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid rgba(247,237,228,.14);padding-top:16px">
      <div class="disp" style="font-size:64px">PULSE</div>
      <div class="ar" style="font-size:26px;color:#c3adaa">قالب واحد · ١٢ حلقة · كابشن مقروء على الموبايل</div>
    </div>
  </div>`,
    1600,
    1200
  )
}

/* ── 4. AXIOM — motion system ───────────────────────────────────── */
function workAxiom() {
  return page(
    `
  <img class="img" src="/media/src/axiom.webp" alt="">
  <div style="position:absolute;inset:0;background:radial-gradient(60% 60% at 60% 40%, transparent, rgba(10,6,7,.85) 80%)"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:52px 56px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:12px;color:#e58aa4">MOTION SYSTEM · LOGO BUILD · LOWER THIRDS</div>
    </div>
    <div style="margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between;gap:30px">
      <div>
        <div class="disp" style="font-size:132px;line-height:.84">AXIOM</div>
        <div style="display:flex;gap:8px;margin-top:18px">
          <span class="mono" style="font-size:10px;padding:6px 12px;border:1px solid rgba(199,59,98,.45);border-radius:99px;color:#e58aa4">3D</span>
          <span class="mono" style="font-size:10px;padding:6px 12px;border:1px solid rgba(199,59,98,.45);border-radius:99px;color:#e58aa4">KINETIC TYPE</span>
          <span class="mono" style="font-size:10px;padding:6px 12px;border:1px solid rgba(199,59,98,.45);border-radius:99px;color:#e58aa4">TEMPLATES</span>
        </div>
      </div>
      <div style="text-align:right;max-width:420px">
        <div class="ar" style="font-size:30px;color:#f7ede4">نظام موشن كامل</div>
        <div style="font-size:17px;color:#c3adaa;margin-top:10px;line-height:1.6">One grid, one curve, one set of rules — everything the in-house team needs to keep it consistent.</div>
      </div>
    </div>
  </div>`,
    1600,
    1200
  )
}

/* ── 5. Maison d'Or — identity board ───────────────────────────── */
function workMaison() {
  const sw = ['#5c1229', '#c73b62', '#e7c9a8', '#f7ede4', '#2a0a13']
  return page(
    `
  <img class="img" src="/media/src/maisondor.webp" alt="">
  <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,6,7,.94) 0%,rgba(10,6,7,.72) 42%,rgba(10,6,7,.25) 100%)"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:54px 56px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:12px;color:#e58aa4">IDENTITY · STATIONERY · 2026</div>
    </div>
    <div style="margin-top:auto;max-width:760px">
      <div style="width:92px;height:92px;border:1px solid rgba(231,201,168,.6);border-radius:99px;display:grid;place-items:center;font-family:'Archivo';font-size:30px;color:#e7c9a8;margin-bottom:22px">Md</div>
      <div class="disp" style="font-size:92px;line-height:.9">MAISON<br>D&rsquo;OR</div>
      <div class="ar" style="font-size:28px;color:#e58aa4;margin-top:16px">هوية بصرية لاستوديو مجوهرات</div>
      <div style="display:flex;gap:10px;margin-top:26px">
        ${sw.map((c) => `<span style="width:44px;height:44px;border-radius:8px;background:${c};border:1px solid rgba(247,237,228,.14)"></span>`).join('')}
      </div>
      <div class="mono" style="font-size:11px;color:#9c8481;margin-top:16px">WORDMARK · TYPE SYSTEM · PRINT · SOCIAL KIT</div>
    </div>
  </div>`,
    1600,
    1200
  )
}

/* ── 6. SIDRA — packaging ──────────────────────────────────────── */
function workSidra() {
  return page(
    `
  <img class="img" src="/media/src/pack.webp" alt="">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,7,.35),rgba(10,6,7,.55) 55%,rgba(10,6,7,.95))"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:52px 56px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:12px;color:#e58aa4">PACKAGING SYSTEM · 3 SKUS</div>
    </div>
    <div style="display:flex;gap:14px;margin-top:34px">
      <div style="padding:10px 16px;border-radius:99px;background:rgba(10,6,7,.6);border:1px solid rgba(247,237,228,.2);font-size:15px">Box · 500g</div>
      <div style="padding:10px 16px;border-radius:99px;background:rgba(10,6,7,.6);border:1px solid rgba(247,237,228,.2);font-size:15px">Cup · 8oz</div>
      <div style="padding:10px 16px;border-radius:99px;background:rgba(10,6,7,.6);border:1px solid rgba(247,237,228,.2);font-size:15px">Bag · Kraft</div>
    </div>
    <div style="margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between">
      <div>
        <div class="disp" style="font-size:150px">SIDRA</div>
        <div class="ar" style="font-size:44px;color:#e58aa4;margin-top:-4px">سِدرة</div>
      </div>
      <div style="text-align:right">
        <div class="mono" style="font-size:11px;color:#9c8481">CREAM ON WINE · ONE GRID · BILINGUAL</div>
        <div style="font-size:17px;color:#c3adaa;margin-top:8px;max-width:360px">Print-safe palette, one lockup, three formats that still read on a shelf.</div>
      </div>
    </div>
  </div>`,
    1600,
    1200
  )
}

/* ── 7. Thumbnail Lab — cover pack ─────────────────────────────── */
function workCovers() {
  const items = [
    { w: 'STOP', s: 'SCROLLING', c: '#c73b62', t: '#f7ede4', img: 'pulse' },
    { w: '3', s: 'SECONDS', c: '#f7ede4', t: '#26080f', img: 'coverlab' },
    { w: 'EDIT', s: 'FASTER', c: '#5c1229', t: '#f7ede4', img: 'suite' },
    { w: 'AR', s: 'CAPTIONS', c: '#e58aa4', t: '#26080f', img: 'axiom' }
  ]
  return page(
    `
  <div style="position:absolute;inset:0;background:#0c0608"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:48px 52px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:12px;color:#e58aa4">COVER PACK · 4 OF 12 · A/B TESTED</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1;margin:26px 0">
      ${items
        .map(
          (i) => `
        <div style="position:relative;border-radius:12px;overflow:hidden;border:1px solid rgba(247,237,228,.12)">
          <img class="img" src="/media/src/${i.img}.webp" alt="">
          <div style="position:absolute;inset:0;background:${i.c};opacity:.78"></div>
          <div style="position:absolute;inset:0;padding:18px;display:flex;flex-direction:column;justify-content:space-between">
            <span class="mono" style="font-size:10px;color:${i.t};opacity:.75">MIRA · 2026</span>
            <div>
              <div class="disp" style="font-size:64px;color:${i.t}">${i.w}</div>
              <div class="disp" style="font-size:26px;color:${i.t};opacity:.85">${i.s}</div>
            </div>
          </div>
        </div>`
        )
        .join('')}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end">
      <div class="disp" style="font-size:56px">THUMBNAIL LAB</div>
      <div class="ar" style="font-size:24px;color:#c3adaa">أغلفة بتتقرأ على حجم الموبايل</div>
    </div>
  </div>`,
    1600,
    1200
  )
}

/* ── 8. NIGHTDRIVE — music video ───────────────────────────────── */
function workNightdrive() {
  const wave = Array.from({ length: 64 }, (_, i) => {
    const h = 6 + Math.round(Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.13)) * 46)
    return `<i style="display:block;width:100%;height:${h}px;background:${i % 8 === 0 ? '#e58aa4' : 'rgba(247,237,228,.28)'};border-radius:2px"></i>`
  }).join('')
  return page(
    `
  <img class="img" src="/media/src/nightdrive.webp" alt="">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,7,.45),transparent 35%,rgba(10,6,7,.9))"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:52px 56px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:12px;color:#e58aa4">MUSIC VIDEO · 128 BPM · 2026</div>
    </div>
    <div style="margin-top:auto">
      <div class="disp" style="font-size:126px">NIGHT<br>DRIVE</div>
      <div style="display:flex;gap:10px;margin-top:16px" class="mono">
        <span style="font-size:11px;padding:6px 12px;border:1px solid rgba(247,237,228,.24);border-radius:99px;color:#e3d2cd">CUT ON THE HIT</span>
        <span style="font-size:11px;padding:6px 12px;border:1px solid rgba(247,237,228,.24);border-radius:99px;color:#e3d2cd">GRADE FOR PHONES</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(64,1fr);gap:3px;align-items:end;height:54px;margin-top:26px">${wave}</div>
    </div>
  </div>`,
    1600,
    1200
  )
}

/* ── 9. AL-NOOR — university logo redesign ─────────────────────── */
function workUniversity() {
  return page(
    `
  <img class="img" src="/media/src/campus.webp" alt="">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,7,.75),rgba(10,6,7,.55) 45%,rgba(10,6,7,.94))"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:54px 56px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:12px;color:#e58aa4">LOGO REDESIGN · CONCEPT · 2026</div>
    </div>
    <div style="display:flex;align-items:center;gap:38px;flex:1">
      <div style="width:300px;height:300px;border-radius:99px;border:1px solid rgba(199,59,98,.5);display:grid;place-items:center;background:rgba(10,6,7,.55);backdrop-filter:blur(4px)">
        <svg viewBox="0 0 120 120" width="190" height="190" fill="none" stroke="#f7ede4" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M24 92V54a36 36 0 0 1 72 0v38"/>
          <path d="M40 92V60a20 20 0 0 1 40 0v32"/>
          <path d="M60 40v54"/>
          <path d="M38 76l22-12 22 12"/>
        </svg>
      </div>
      <div>
        <div class="ar" style="font-size:76px;color:#f7ede4">جامعة النور</div>
        <div class="disp" style="font-size:44px;margin-top:8px;color:#e58aa4">AL-NOOR UNIVERSITY</div>
        <div style="width:120px;height:3px;background:#c73b62;margin:22px 0"></div>
        <div style="font-size:17px;color:#c3adaa;max-width:520px;line-height:1.6">An arch, an open book and a rising line inside one geometric system — drawn to hold at 16px as well as on a facade.</div>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(247,237,228,.16);padding-top:16px" class="mono">
      <span style="font-size:11px;color:#9c8481">CONSTRUCTED ON A 12-UNIT GRID</span>
      <span style="font-size:11px;color:#9c8481">ARABIC LOCKUP · EL MESSIRI</span>
    </div>
  </div>`,
    1600,
    1200
  )
}

export { page, servicePoster, workNova, workPulse, workAxiom, workMaison, workSidra, workCovers, workNightdrive, workUniversity, FONT_CSS, BASE }
