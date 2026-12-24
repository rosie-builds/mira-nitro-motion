import { chromium } from 'playwright-core'
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
const ROOT='/workspace/mira'
const s=http.createServer((req,res)=>{const u=decodeURIComponent(req.url.split('?')[0]);const f=/^\/(media|fonts|icons)\//.test(u)?path.join(ROOT,'public',u):path.join(ROOT,u);if(!fs.existsSync(f)){res.writeHead(404);res.end();return}res.writeHead(200);fs.createReadStream(f).pipe(res)})
await new Promise(r=>s.listen(5179,r))
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']})
const p=await b.newPage()
await p.goto('http://127.0.0.1:5179/tools/out/service-editing.html')
await p.evaluate(()=>document.fonts.ready)
const r = await p.evaluate(()=>{
  const els=[...document.querySelectorAll('.ar,.disp')]
  return els.slice(0,4).map(e=>({cls:e.className, text:e.textContent.trim().slice(0,20), font:getComputedStyle(e).fontFamily}))
})
console.log(JSON.stringify(r,null,1))
console.log('loaded fonts:', await p.evaluate(()=>[...document.fonts].map(f=>f.family+':'+f.weight+':'+f.status).join(' | ')))
console.log('check Messiri:', await p.evaluate(()=>document.fonts.check('700 40px Messiri')), 'Archivo:', await p.evaluate(()=>document.fonts.check('40px Archivo')))
await b.close(); s.close()
