// Builds every design image and writes it to public/media/designs + /downloads/mira-designs
import { chromium } from 'playwright-core'
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import {
  BASE,
  FONT_CSS,
  page,
  servicePoster,
  workAxiom,
  workCovers,
  workMaison,
  workNightdrive,
  workNova,
  workPulse,
  workSidra,
  workUniversity
} from './designs-core.mjs'

const ROOT = '/workspace/mira'
const OUT_PNG = path.join(ROOT, 'tools/out')
const OUT_WEBP = path.join(ROOT, 'public/media/designs')
const SHEET = '/downloads/mira-designs'
for (const d of [OUT_PNG, OUT_WEBP, SHEET]) fs.mkdirSync(d, { recursive: true })

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.svg': 'image/svg+xml' }

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  const asset = /^\/(media|fonts|icons)\//.test(url)
  const file = asset ? path.join(ROOT, 'public', url) : path.join(ROOT, url)
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404)
    res.end('nope')
    return
  }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})

/* ── Concept poster ─────────────────────────────────────────────── */
function fit(brand, cap) {
  const per = 0.72 // Archivo Black average advance in em
  return Math.min(cap, Math.floor(1060 / (brand.length * per)))
}

function concept({ brand, line, ar, img, bg, accent, text, mode = 'full', align = 'left', flip = false, mono = false }) {
  const imgStyle = `${flip ? 'transform:scaleX(-1);' : ''}${mono ? 'filter:grayscale(1) contrast(1.25);' : ''}`
  const imgBlock = `<img class="img" src="/media/src/${img}.webp" alt="" style="${imgStyle}">`
  if (mode === 'full') {
    return page(
      `
    ${imgBlock}
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,${bg} 0%,rgba(10,6,7,.15) 32%,rgba(10,6,7,.55) 62%,${bg} 96%)"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(70% 50% at 50% 20%, ${accent}33, transparent 70%)"></div>
    <div class="grain"></div>
    <div style="position:absolute;inset:0;padding:56px 58px;display:flex;flex-direction:column">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div class="brandmark" style="color:${text}">MIRA<i style="background:${accent}"></i></div>
        <div class="mono" style="font-size:11px;color:${text};opacity:.6">CONCEPT · UNOFFICIAL DESIGN STUDY</div>
      </div>
      <div style="margin-top:auto;text-align:${align}">
        <div class="disp" style="font-size:${fit(brand, 186)}px;color:${text};line-height:.82">${brand}</div>
        <div style="width:120px;height:4px;background:${accent};margin:22px ${align === 'right' ? '0 22px auto' : '0 0 22px'}"></div>
        <div class="disp" style="font-size:40px;color:${text};text-transform:none;letter-spacing:0;line-height:1.15;max-width:820px">${line}</div>
        <div class="ar" style="font-size:34px;color:${accent};margin-top:14px">${ar}</div>
        <div class="mono" style="font-size:11px;color:${text};opacity:.55;margin-top:26px">CAMPAIGN CONCEPT · TYPE + IMAGE · 2026</div>
      </div>
    </div>`,
      1200,
      1600
    )
  }
  if (mode === 'split') {
    return page(
      `
    <div style="position:absolute;inset:0;background:${bg}"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:880px;overflow:hidden">
      ${imgBlock}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,${bg})"></div>
    </div>
    <div class="grain"></div>
    <div style="position:absolute;inset:0;padding:56px 58px;display:flex;flex-direction:column">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div class="brandmark" style="color:${text}">MIRA<i style="background:${accent}"></i></div>
        <div class="mono" style="font-size:11px;color:${text};opacity:.6">CONCEPT · UNOFFICIAL DESIGN STUDY</div>
      </div>
      <div style="margin-top:auto">
        <div class="disp" style="font-size:${fit(brand, 168)}px;color:${text};line-height:.82">${brand}</div>
        <div style="display:flex;gap:26px;align-items:flex-end;margin-top:20px">
          <div style="width:110px;height:4px;background:${accent};margin-bottom:12px"></div>
          <div>
            <div class="disp" style="font-size:34px;color:${text};text-transform:none;letter-spacing:0;line-height:1.2;max-width:700px">${line}</div>
            <div class="ar" style="font-size:30px;color:${accent};margin-top:10px">${ar}</div>
          </div>
        </div>
      </div>
    </div>`,
      1200,
      1600
    )
  }
  // panel: image inside a framed panel on a flat brand background
  return page(
    `
    <div style="position:absolute;inset:0;background:${bg}"></div>
    <div class="grain"></div>
    <div style="position:absolute;inset:0;padding:56px 58px;display:flex;flex-direction:column">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div class="brandmark" style="color:${text}">MIRA<i style="background:${accent}"></i></div>
        <div class="mono" style="font-size:11px;color:${text};opacity:.6">CONCEPT · UNOFFICIAL DESIGN STUDY</div>
      </div>
      <div class="disp" style="font-size:${brand.length > 9 ? 132 : 200}px;color:${text};line-height:.82;margin-top:34px">${brand}</div>
      <div style="flex:1;margin:30px 0;border-radius:18px;overflow:hidden;border:1px solid ${accent}55;position:relative">
        ${imgBlock}
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,${bg}cc)"></div>
        <div style="position:absolute;inset:0;padding:26px;display:flex;align-items:flex-end">
          <div class="disp" style="font-size:40px;color:${text};text-transform:none;letter-spacing:0;line-height:1.15">${line}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div class="ar" style="font-size:30px;color:${accent}">${ar}</div>
        <div class="mono" style="font-size:11px;color:${text};opacity:.55">CAMPAIGN CONCEPT · 2026</div>
      </div>
    </div>`,
    1200,
    1600
  )
}

const CONCEPTS = [
  { name: 'concept-nike', brand: 'NIKE', line: 'Run the dark out.', ar: 'اجري والدنيا تنوّر', img: 'sneaker', bg: '#140507', accent: '#e01b2f', text: '#f7ede4', mode: 'full' },
  { name: 'concept-adidas', brand: 'ADIDAS', line: 'Three lines, one direction.', ar: 'تلات خطوط، اتجاه واحد', img: 'sneaker', bg: '#f4f4f1', accent: '#111111', text: '#111111', mode: 'panel', flip: true, mono: true },
  { name: 'concept-spotify', brand: 'SPOTIFY', line: 'Sound you can see.', ar: 'صوت بيتشاف', img: 'headphones', bg: '#07110c', accent: '#1db954', text: '#f2fff7', mode: 'full' },
  { name: 'concept-starbucks', brand: 'STARBUCKS', line: 'The slow ten minutes.', ar: 'عشر دقايق على مهلها', img: 'coffeecup', bg: '#06251b', accent: '#d8c3a0', text: '#f4efe4', mode: 'split' },
  { name: 'concept-cocacola', brand: 'COCA-COLA', line: 'Ice cold, always.', ar: 'ساقعة على طول', img: 'can', bg: '#7a0510', accent: '#f7ede4', text: '#f7ede4', mode: 'full' },
  { name: 'concept-apple', brand: 'APPLE', line: 'Nothing left to remove.', ar: 'مفيش حاجة تانية تتشال', img: 'phoneback', bg: '#efeeec', accent: '#1b1b1e', text: '#1b1b1e', mode: 'panel' },
  { name: 'concept-netflix', brand: 'NETFLIX', line: 'Friday, 9pm, lights off.', ar: 'الجمعة، ٩ بالليل، النور مقفول', img: 'cinema', bg: '#0a0406', accent: '#e50914', text: '#f7ede4', mode: 'full' },
  { name: 'concept-redbull', brand: 'RED BULL', line: 'Fuel the next hour.', ar: 'وقّد الساعة اللي جاية', img: 'energydrink', bg: '#07122b', accent: '#e4002b', text: '#f4f7ff', mode: 'split' }
]

/* ── Client marks board ────────────────────────────────────────── */
function logoBoard() {
  const shapes = [
    `<circle cx="24" cy="24" r="15" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M28 11a14 14 0 0 0 0 26 17 17 0 0 1 0-26z" fill="currentColor"/>`,
    `<path d="M24 6l16 18-16 18L8 24z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M24 15l8 9-8 9-8-9z" fill="currentColor"/>`,
    `<path d="M24 6l15 9v18l-15 9-15-9V15z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="24" cy="24" r="6" fill="currentColor"/>`,
    `<path d="M24 40V16" stroke="currentColor" stroke-width="1.6"/><path d="M24 24c0-9 6-14 14-14 0 9-5 14-14 14z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M24 30c0-7-5-11-12-11 0 7 4 11 12 11z" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
    `<path d="M14 8v32" stroke="currentColor" stroke-width="1.6"/><path d="M34 8L16 24l18 16" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="34" cy="8" r="2.4" fill="currentColor"/>`,
    `<circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<line x1="24" y1="4" x2="24" y2="11" stroke="currentColor" stroke-width="1.6" transform="rotate(${d} 24 24)"/>`).join('')}`,
    `<circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="24" cy="24" rx="19" ry="8" fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(-28 24 24)"/><circle cx="39" cy="15" r="2.6" fill="currentColor"/>`,
    `<rect x="8" y="8" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="27" y="8" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="8" y="27" width="13" height="13" fill="currentColor"/><rect x="27" y="27" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
    `<path d="M6 30c6-12 12-12 18 0s12 12 18 0" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 20c6-12 12-12 18 0s12 12 18 0" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".55"/>`,
    `<circle cx="18" cy="24" r="4" fill="currentColor"/><circle cx="30" cy="24" r="4" fill="currentColor"/><circle cx="24" cy="14" r="2.4" fill="currentColor" opacity=".6"/>`
  ]
  const names = ['VESPER', 'AUREL', 'NOCTIS', 'SELVA', 'KAIRO', 'LUMEN', 'ORBIS', 'PRAXIS', 'HALCYON', 'MARROW']
  const cells = names
    .map(
      (n, i) => `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;border:1px solid rgba(247,237,228,.07);border-radius:16px;padding:26px 10px;color:#c3adaa">
      <svg viewBox="0 0 48 48" width="52" height="52">${shapes[i]}</svg>
      <span class="mono" style="font-size:11px;letter-spacing:.18em">${n}</span>
    </div>`
    )
    .join('')
  return page(
    `
  <div style="position:absolute;inset:0;background:radial-gradient(70% 60% at 50% 0%, #2a0a13, #0a0607 70%)"></div>
  <div class="grain"></div>
  <div style="position:absolute;inset:0;padding:48px 52px;display:flex;flex-direction:column">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div class="brandmark">MIRA<i></i></div>
      <div class="mono" style="font-size:11px;color:#e58aa4">FICTIONAL CLIENT MARKS · 10</div>
    </div>
    <div class="disp" style="font-size:56px;margin:22px 0 20px">CLIENT MARKS</div>
    <div style="display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(2,minmax(0,1fr));gap:12px;flex:1">${cells}</div>
    <div class="mono" style="font-size:10px;color:#9c8481;margin-top:16px">DRAWN IN-HOUSE · NO REAL BRAND ANYWHERE · 2026</div>
  </div>`,
    1600,
    900
  )
}

/* ── Pieces ────────────────────────────────────────────────────── */
const PIECES = [
  { name: 'service-editing', w: 1200, h: 1500, html: servicePoster({ n: '01', word: 'EDITING', ar: 'مونتاج', title: 'Video Editing & Post', bullets: ['Story-first cutting for films and ads', 'Sound design, colour and delivery', 'Every format the platform needs'], img: 'suite.webp', tint: 'rgba(92,18,41,.55)' }) },
  { name: 'service-motion', w: 1200, h: 1500, html: servicePoster({ n: '02', word: 'MOTION', ar: 'موشن جرافيك', title: 'Motion Graphics', bullets: ['Logo animation and kinetic type', 'Transitions and lower thirds', 'Templates your team can reuse'], img: 'axiom.webp', tint: 'rgba(142,33,68,.5)' }) },
  { name: 'service-identity', w: 1200, h: 1500, html: servicePoster({ n: '03', word: 'IDENTITY', ar: 'هوية بصرية', title: 'Brand Identity', bullets: ['Logo, type and palette', 'Layout rules that hold up', 'Ready for print and screen'], img: 'sidra.webp', tint: 'rgba(60,25,15,.5)' }) },
  { name: 'service-social', w: 1200, h: 1500, html: servicePoster({ n: '04', word: 'SOCIAL', ar: 'سوشيال ميديا', title: 'Social Media Design', bullets: ['Posts and campaigns that stop the scroll', 'Readable at phone size, AR + EN', 'Templates your team can run'], img: 'pulse.webp', tint: 'rgba(199,59,98,.45)' }) },
  { name: 'work-nova', w: 1600, h: 1200, html: workNova() },
  { name: 'work-pulse', w: 1600, h: 1200, html: workPulse() },
  { name: 'work-axiom', w: 1600, h: 1200, html: workAxiom() },
  { name: 'work-maisondor', w: 1600, h: 1200, html: workMaison() },
  { name: 'work-sidra', w: 1600, h: 1200, html: workSidra() },
  { name: 'work-covers', w: 1600, h: 1200, html: workCovers() },
  { name: 'work-nightdrive', w: 1600, h: 1200, html: workNightdrive() },
  { name: 'work-university', w: 1600, h: 1200, html: workUniversity() },
  ...CONCEPTS.map((c) => ({ name: c.name, w: 1200, h: 1600, html: concept(c) })),
  { name: 'clients-board', w: 1600, h: 900, html: logoBoard() }
]

const run = async () => {
  await new Promise((r) => server.listen(5178, r))
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'] })
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1600 }, deviceScaleFactor: 1 })
  const tab = await ctx.newPage()

  for (const piece of PIECES) {
    const file = path.join(OUT_PNG, `${piece.name}.html`)
    fs.writeFileSync(file, piece.html)
    await tab.setViewportSize({ width: piece.w, height: piece.h })
    await tab.goto(`http://127.0.0.1:5178/tools/out/${piece.name}.html`, { waitUntil: 'load' })
    await tab.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images).map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))))
    })
    const png = path.join(OUT_PNG, `${piece.name}.png`)
    await tab.screenshot({ path: png, type: 'png' })
    execFileSync('convert', [png, '-quality', '88', path.join(OUT_WEBP, `${piece.name}.webp`)])
    fs.copyFileSync(png, path.join(SHEET, `${piece.name}.png`))
    console.log('✓', piece.name, `${piece.w}×${piece.h}`)
  }

  await browser.close()
  server.close()
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
