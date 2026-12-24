import { chromium } from 'playwright-core'
import fs from 'node:fs'
const out = '/downloads/mira-live'
fs.mkdirSync(out, { recursive: true })
const base = 'https://mira-motion.vercel.app'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const issues = []
async function open(w, h) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  const p = await ctx.newPage()
  p.on('pageerror', e => issues.push('PAGEERROR ' + e.message))
  p.on('response', r => { if (r.status() >= 400) issues.push('HTTP ' + r.status() + ' ' + r.url()) })
  p.on('requestfailed', r => issues.push('FAILED ' + r.url()))
  await p.goto(base, { waitUntil: 'networkidle', timeout: 45000 })
  await p.waitForTimeout(900)
  return { ctx, p }
}
const to = async (p, s, o = 90) => { await p.evaluate(([s, o]) => { const el = document.querySelector(s); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - o, behavior: 'instant' }) }, [s, o]); await p.waitForTimeout(1300) }

{ const { ctx, p } = await open(1440, 900); await p.screenshot({ path: `${out}/01-hero.png` }); await to(p, '#works'); await p.screenshot({ path: `${out}/02-work.png` }); await ctx.close() }
{ const { ctx, p } = await open(1440, 900); await to(p, '#reel'); await p.click('.player-play'); await p.waitForTimeout(2200); await p.screenshot({ path: `${out}/03-reel.png` }); await ctx.close() }
{ const { ctx, p } = await open(1440, 900); await to(p, '#services'); await p.screenshot({ path: `${out}/04-services.png` }); await to(p, '#contact'); await p.screenshot({ path: `${out}/05-contact.png` }); await ctx.close() }
{ const { ctx, p } = await open(390, 844); await p.screenshot({ path: `${out}/06-mobile-hero.png` }); await to(p, '#works', 70); await p.screenshot({ path: `${out}/07-mobile-work.png` }); await ctx.close() }
{ const { ctx, p } = await open(1440, 900); await p.click('.toggle button:nth-child(2)'); await p.waitForTimeout(800); await p.screenshot({ path: `${out}/08-ar-hero.png` }); await ctx.close() }
await b.close()
console.log('issues:', issues.length ? JSON.stringify([...new Set(issues)], null, 1) : 'none')
