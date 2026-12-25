// Minimal, dependency-free PDF writer for the CV download.
// Produces a valid single-page A4 PDF with Helvetica text.
import { CONTACT } from './data.js'

const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')

export function buildCvPdf(lines) {
  // lines: [{ text, size, bold, gap }]
  let y = 790
  let content = ''
  for (const l of lines) {
    const size = l.size || 11
    const font = l.bold ? '/F2' : '/F1'
    if (l.text) {
      content += `BT ${font} ${size} Tf 1 0 0 1 56 ${y.toFixed(1)} Tm (${esc(l.text)}) Tj ET\n`
    }
    if (l.rule) {
      content += `0.55 0.13 0.25 RG 0.7 w 56 ${(y + 6).toFixed(1)} m 539 ${(y + 6).toFixed(1)} l S\n`
    }
    y -= l.gap || size + 8
  }
  const stream = content
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}endstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'
  ]
  let pdf = '%PDF-1.4\n'
  const offsets = []
  objects.forEach((body, i) => {
    offsets.push(pdf.length)
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`
  })
  const xref = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  for (const off of offsets) pdf += `${String(off).padStart(10, '0')} 00000 n \n`
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  return pdf
}

export function downloadCv() {
  const lines = [
    { text: 'MIRA NITRO', size: 26, bold: true, gap: 20 },
    { text: 'Video Editor  ·  Motion Designer  ·  Brand Designer', size: 11, gap: 16 },
    { text: `Cairo, Egypt  |  ${CONTACT.verified ? `${CONTACT.email}  |  ` : ''}miranitro.studio`, size: 10, gap: 22, rule: true },
    { text: 'PROFILE', size: 11, bold: true, gap: 15 },
    {
      text: 'Video editor and motion designer with 6+ years in the timeline. I build reels,',
      size: 10,
      gap: 13
    },
    {
      text: 'brand films, motion systems and identities for creators, studios and small teams.',
      size: 10,
      gap: 13
    },
    {
      text: 'Every cut starts from the brand identity instead of a template.',
      size: 10,
      gap: 22
    },
    { text: 'SERVICES', size: 11, bold: true, gap: 15 },
    { text: 'Video Editing & Post  -  story-first cutting, sound design, colour, delivery', size: 10, gap: 13 },
    { text: 'Motion Graphics  -  logo animation, kinetic type, transitions, reusable templates', size: 10, gap: 13 },
    { text: 'Brand Identity  -  logo, type and palette, layout rules, print and screen', size: 10, gap: 13 },
    { text: 'Social Media Design  -  posts and campaigns, Arabic and English, phone-first', size: 10, gap: 22 },
    { text: 'TOOLS', size: 11, bold: true, gap: 15 },
    { text: 'Adobe Premiere Pro  ·  After Effects  ·  Photoshop  ·  Illustrator  ·  DaVinci Resolve', size: 10, gap: 22 },
    { text: 'SELECTED WORK', size: 11, bold: true, gap: 15 },
    { text: 'NOVA  -  brand launch film (edit, sound, grade)', size: 10, gap: 13 },
    { text: 'PULSE  -  12-episode vertical social series in Arabic', size: 10, gap: 13 },
    { text: 'AXIOM  -  motion toolkit and editable template system', size: 10, gap: 13 },
    { text: "MAISON D'OR  -  visual identity and stationery system", size: 10, gap: 13 },
    { text: 'SIDRA  -  packaging system (box, cup, bag) and bilingual lockups', size: 10, gap: 13 },
    { text: 'AL-NOOR UNIVERSITY  -  logo redesign concept with Arabic lockup', size: 10, gap: 22 },
    { text: 'NUMBERS', size: 11, bold: true, gap: 15 },
    { text: '140+ projects delivered  ·  45+ clients  ·  6+ years of experience', size: 10, gap: 22 },
    { text: 'References available on request. Full portfolio at miranitro.studio', size: 9, gap: 14 }
  ]
  const pdf = buildCvPdf(lines)
  const blob = new Blob([pdf], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Mira-Nitro-CV.pdf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
