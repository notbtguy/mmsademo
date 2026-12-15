const fs = require('fs')
const path = require('path')

const cx = 200
const cy = 200

// Places each character of `text` along a circular arc.
// angleStart/angleEnd are degrees, measured clockwise from 12 o'clock (0deg = top, 180deg = bottom).
// `flip` rotates each glyph by 180deg extra, used for bottom-arc text so it reads
// upright (a "smile") instead of hanging upside-down off the ring.
function arcText(text, radius, angleStart, angleEnd, { flip = false, fontSize = 18, weight = 800, color = '#0d1b4c', spacing = 1 } = {}) {
  // Devanagari uses combining marks (matras) that must stay attached to
  // their base consonant — splitting by raw UTF-16 code unit (plain
  // .split('')) breaks these clusters apart and overlaps glyphs.
  // Intl.Segmenter groups by user-perceived character (grapheme cluster).
  const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })
  const chars = Array.from(segmenter.segment(text), (s) => s.segment)
  const totalChars = chars.length
  const step = (angleEnd - angleStart) / Math.max(totalChars - 1, 1)
  let out = ''
  chars.forEach((ch, i) => {
    const angleDeg = angleStart + step * i
    const angleRad = (angleDeg * Math.PI) / 180
    const x = cx + radius * Math.sin(angleRad)
    const y = cy - radius * Math.cos(angleRad)
    const rotation = flip ? angleDeg + 180 : angleDeg
    out += `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-family="Arial, 'Noto Sans Devanagari', sans-serif" font-size="${fontSize}" font-weight="${weight}" fill="${color}" text-anchor="middle" transform="rotate(${rotation.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)})">${ch === ' ' ? ' ' : ch}</text>\n`
  })
  return out
}

const topText = arcText("MAHARASHTRA MEDICAL STUDENT'S ASSOCIATION", 148, -112, 112, { fontSize: 16.5, weight: 800 })
const bottomText = arcText('एकता • सेवा • नेतृत्व', 118, 235, 125, { flip: true, fontSize: 19, weight: 700 })

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="stateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff8a1f"/>
      <stop offset="100%" stop-color="#f5c76a"/>
    </linearGradient>
  </defs>

  <circle cx="200" cy="200" r="196" fill="#0d1b4c"/>
  <circle cx="200" cy="200" r="170" fill="#ffffff"/>
  <circle cx="200" cy="200" r="170" fill="none" stroke="#0d1b4c" stroke-width="2"/>

  ${topText}

  <path d="M 158,128
           L 178,120 L 196,124 L 210,118 L 228,122 L 240,116
           L 258,124 L 262,136 L 278,140 L 290,152
           L 288,166 L 298,176 L 294,190
           L 282,196 L 284,208 L 270,214
           L 268,226 L 252,230
           L 246,242 L 228,240
           L 218,250 L 200,246
           L 186,252 L 172,244
           L 160,248 L 148,236
           L 134,234 L 128,222
           L 114,216 L 112,202
           L 100,194 L 104,180
           L 94,168 L 102,154
           L 96,142 L 110,134
           L 118,122 L 134,126
           L 146,116 Z"
        fill="url(#stateGrad)" opacity="0.92"/>

  <g stroke="#0d1b4c" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="200" cy="130" r="7" fill="#0d1b4c"/>
    <line x1="200" y1="137" x2="200" y2="276" stroke-width="7"/>
    <path d="M 200,152
             C 172,162 172,180 200,190
             C 228,200 228,218 200,228
             C 172,238 172,256 200,266"
          stroke-width="5"/>
    <path d="M 200,152 l -9,-8 M 200,152 l 3,-11" stroke-width="4"/>
  </g>

  <g fill="#0d1b4c">
    <path d="M 140,290 C 165,280 185,280 200,288 C 215,280 235,280 260,290
             L 260,300 C 235,292 215,292 200,298 C 185,292 165,292 140,300 Z"/>
    <circle cx="178" cy="264" r="7"/>
    <path d="M 178,271 C 168,271 162,280 162,290 L 194,290 C 194,280 188,271 178,271 Z"/>
    <circle cx="222" cy="264" r="7"/>
    <path d="M 222,271 C 212,271 206,280 206,290 L 238,290 C 238,280 232,271 222,271 Z"/>
  </g>

  <path d="M 85,300 A 128,128 0 0 0 112,336" fill="none" stroke="#0d1b4c" stroke-width="2"/>
  <path d="M 315,300 A 128,128 0 0 1 288,336" fill="none" stroke="#0d1b4c" stroke-width="2"/>

  ${bottomText}
</svg>
`

fs.writeFileSync(path.join(__dirname, 'mmsa-logo.svg'), svg)
console.log('Generated mmsa-logo.svg')
