'use strict'
const el = id => document.getElementById(id)

function download(name, text, type) {
  const a = document.createElement('a')
  const url = URL.createObjectURL(new Blob([text], { type }))
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}

function header(text, scope) {
  const th = document.createElement('th')
  th.scope = scope
  th.textContent = text
  if (text.startsWith('#')) {
    const swatch = document.createElement('i')
    swatch.style.backgroundColor = text
    th.prepend(swatch)
  }
  return th
}

function render() {
  const table = el('grid')
  table.replaceChildren()
  el('export').disabled = true
  try {
    const result = compare(el('palette').value, Number(el('level').value))
    const { colours, rows, pairs } = result
    const labels = table.createTHead().insertRow()
    labels.append(header('Ratio', 'col'), ...colours.map(c => header(c, 'col')))
    const body = table.createTBody()
    rows.forEach((line, i) => {
      const row = body.insertRow()
      row.append(header(colours[i], 'row'))
      line.forEach(({ ratio, pass }, j) => {
        const cell = row.insertCell()
        if (i === j) { cell.textContent = '—'; return }
        cell.dataset.pass = String(pass)
        const value = document.createElement('strong')
        value.textContent = ratio.toFixed(2) + ':1'
        const label = document.createElement('span')
        label.textContent = pass ? 'Pass' : 'Fail'
        cell.append(value, label)
      })
    })
    el('notice').textContent = pairs.filter(p => p.pass).length + ' of ' + pairs.length + ' pairs pass.'
    el('export').onclick = () => download('contrast.csv', csv(result), 'text/csv')
    el('export').disabled = false
  } catch (error) {
    el('notice').textContent = error.message
  }
}
el('palette').addEventListener('input', render)
el('level').addEventListener('change', render)
render()
