/**
 * Generates public/Laxmi-Narayan-Sahu-Resume-TEMPLATE.pdf.
 * Contains only the portfolio owner's name/initials and editable placeholders —
 * no invented education, experience, certifications, or achievements.
 */
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'Laxmi-Narayan-Sahu-Resume-TEMPLATE.pdf')

const lines = [
  'Laxmi Narayan Sahu',
  'LNS | Personal Developer Portfolio',
  '',
  'RESUME TEMPLATE - EDIT BEFORE SHARING',
  '------------------------------------------------------------',
  'This file is an editable placeholder. No education, work',
  'history, skills, certifications, or achievements have been',
  'invented. Replace this PDF with your real resume.',
  '',
  'EDIT: Add your professional title / tagline',
  'EDIT: Add your email address',
  'EDIT: Add your phone number (optional)',
  'EDIT: Add your location',
  'EDIT: Add your GitHub / LinkedIn URLs',
  '',
  'EDUCATION',
  'EDIT: Add institution, program, and dates (verified only)',
  '',
  'EXPERIENCE',
  'EDIT: Add roles, organizations, dates, and outcomes',
  '',
  'PROJECTS',
  'EDIT: Add project names, descriptions, and links',
  '',
  'SKILLS',
  'EDIT: Add languages, frameworks, and tools you know',
  '',
  'CERTIFICATIONS & ACHIEVEMENTS',
  'EDIT: Add verified credentials, or remove this section',
]

const escape = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')

let textOps = 'BT\n/F1 12 Tf\n50 760 Td\n16 TL\n'
lines.forEach((line, i) => {
  const size = i === 0 ? 22 : i === 1 ? 11 : 10
  textOps += `/F1 ${size} Tf\n(${escape(line)}) Tj\nT*\n`
})
textOps += 'ET\n'

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  `<< /Length ${Buffer.byteLength(textOps, 'ascii')} >>\nstream\n${textOps}endstream`,
]

let pdf = '%PDF-1.4\n'
const offsets = [0]
objects.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf, 'ascii'))
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`
})
const xrefStart = Buffer.byteLength(pdf, 'ascii')
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
offsets.slice(1).forEach((offset) => {
  pdf += `${String(offset).padStart(10, '0')} 00000 n \n`
})
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`

writeFileSync(out, pdf, 'ascii')
console.log(`Generated ${out}`)
