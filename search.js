const query = document.querySelector('#query')
const sections = [...document.querySelectorAll('main section')]
const links = [...document.querySelectorAll('nav a')]
const jump = document.querySelector('#jump')
const platforms = document.querySelectorAll('button[data-os]')
const feedback = document.querySelector('#feedback')
const compact = window.matchMedia('(max-width: 520px)')
function sizeHint() {
  query.placeholder = compact.matches ? 'Search shortcuts' : 'Search actions, keys or command IDs'
}
compact.addEventListener('change', sizeHint)
sizeHint()
let platform = 'both'

function normalize(value) {
  return value.toLowerCase()
    .replace(/⌘|command/g, 'cmd').replace(/⌥|option/g, 'alt')
    .replace(/⌃|control/g, 'ctrl').replace(/⇧/g, 'shift')
    .replace(/return/g, 'enter').replace(/escape/g, 'esc')
    .replace(/arrowup/g, '↑').replace(/arrowdown/g, '↓')
    .replace(/\+\+/g, 'plus').replace(/[\s+]/g, '')
}

function keyText(cell) {
  return normalize(cell.textContent.replace(/(Ctrl|Cmd)1–9/g, (_, mod) =>
    Array.from({length: 9}, (_, i) => mod + (i + 1)).join(' ')))
}

const index = sections.map(section => [...section.querySelectorAll('tbody tr')].map(row => ({
  row,
  text: normalize(section.querySelector('h2').textContent + ' ' + row.cells[0].textContent + ' ' + row.dataset.ids),
  win: keyText(row.cells[1]),
  mac: keyText(row.cells[2])
})))

function highlight() {
  const top = document.querySelector('.tools').getBoundingClientRect().bottom + 40
  const visible = sections.filter(s => !s.hidden)
  const current = visible.filter(s => s.getBoundingClientRect().top <= top).pop() || visible[0]
  for (const link of links) {
    if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}

function filter() {
  const terms = query.value.trim().split(/\s+/).map(normalize).filter(Boolean)
  let count = 0
  index.forEach((group,i) => {
    let found = 0
    for (const item of group) {
      item.row.hidden = !terms.every(term => item.text.includes(term) ||
        (platform !== 'mac' && item.win.includes(term)) ||
        (platform !== 'win' && item.mac.includes(term)))
      if (!item.row.hidden) found++
    }
    sections[i].hidden = links[i].hidden = jump.options[i+1].hidden = found === 0
    count += found
  })
  feedback.hidden = terms.length === 0
  document.querySelector('#status').textContent = count ?
    count + (count === 1 ? ' match' : ' matches') : 'No matches. Try a key or action.'
  highlight()
}

function search() {
  filter()
  if (location.hash) history.replaceState(null, '', location.pathname + location.search)
  const tools = document.querySelector('.tools')
  if (window.scrollY > tools.offsetHeight) window.scrollTo(0, document.querySelector('.hero').offsetHeight + document.querySelector('header').offsetHeight)
}

for (const button of platforms) {
  button.addEventListener('click', () => {
    const current = sections.find(s => !s.hidden && s.getBoundingClientRect().bottom > 130)
    platform = document.body.dataset.os = button.dataset.os
    platforms.forEach(b => b.setAttribute('aria-pressed', String(button === b)))
    filter()
    if (query.value) search()
    else if (current && window.scrollY > 300) current.scrollIntoView()
  })
}

function reset() {
  query.value = ''
  query.focus({preventScroll:true})
  search()
}

query.addEventListener('input', search)
document.querySelector('#reset').addEventListener('click', reset)
document.querySelector('#print').addEventListener('click', () => window.print())
jump.addEventListener('change', () => {
  if (jump.value) location.hash = jump.value
  jump.value = ''
})
document.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return
  if (event.key === '/' && event.target !== query && event.target !== jump) {
    event.preventDefault()
    query.focus()
    query.select()
  } else if (event.key === 'Escape' && (query.value || event.target === query)) {
    event.preventDefault()
    reset()
  }
})
window.addEventListener('scroll', highlight, {passive:true})
window.addEventListener('hashchange', () => {
  if (sections.some(s => s.hidden && '#' + s.id === location.hash)) {
    query.value = ''
    filter()
    document.getElementById(location.hash.slice(1)).scrollIntoView()
  }
})
filter()
