'use strict'
function normalize(value) {
  let s = value.replace(/^#/, '').toUpperCase()
  if (/^[0-9A-F]{3}$/.test(s)) s = [...s].map(c => c + c).join('')
  if (!/^[0-9A-F]{6}$/.test(s)) throw Error('Use three or six hex digits per colour.')
  return '#' + s
}

function luminance(hex) {
  const channels = normalize(hex).slice(1).match(/../g).map(x => {
    const s = parseInt(x, 16) / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

function compare(text, target = 4.5) {
  const colours = [...new Set(text.trim().split(/[\s,;]+/).filter(Boolean).map(normalize))]
  if (colours.length < 2 || colours.length > 16) throw Error('Enter 2 to 16 distinct colours.')
  const light = colours.map(luminance)
  const rows = light.map(a => light.map(b => {
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    return { ratio, pass: ratio >= target }
  }))
  const pairs = []
  rows.forEach((row, i) => row.forEach((cell, j) => {
    if (j > i) pairs.push({ a: colours[i], b: colours[j], ...cell })
  }))
  return { colours, rows, pairs, target }
}

function csv({ pairs, target }) {
  return ['color_a,color_b,ratio,threshold,result',
    ...pairs.map(({ a, b, ratio, pass }) =>
      [a, b, ratio, target, pass ? 'Pass' : 'Fail'].join(','))
  ].join('\r\n') + '\r\n'
}

if (typeof module !== 'undefined') module.exports = { normalize, luminance, compare, csv }
