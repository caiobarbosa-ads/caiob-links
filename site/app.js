// Português no HTML; o inglês troca os textos marcados com data-i18n.
const en = {
  focus: 'Infrastructure, reliability and automation.',
  place: 'Goiânia, Brazil',
  save: 'Save contact',
  qr: 'Show QR code',
  careerLabel: 'Career',
  careerText: 'Experience, projects and résumé.',
  githubText: 'Code and public projects.',
  linkedinText: 'Career history and network.',
  mailLabel: 'Email',
  copy: 'Copy',
  servicesText: 'I also build custom websites and systems.',
  servicesLink: 'See services ›',
  qrTitle: 'Point your camera.',
  close: 'Close',
  qrAlt: 'QR code for links.caiob.com.br',
}

const qrImg = document.querySelector('#qr img')
const pt = { qrAlt: qrImg.alt }
const nodes = document.querySelectorAll('[data-i18n]')
nodes.forEach((el) => { pt[el.dataset.i18n] = el.textContent })

const langBtn = document.getElementById('lang')
const career = document.getElementById('career')
let lang = 'pt'

function setLang(next) {
  lang = next
  const dict = lang === 'en' ? en : pt
  nodes.forEach((el) => { el.textContent = dict[el.dataset.i18n] })
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
  qrImg.alt = dict.qrAlt
  career.href = lang === 'en' ? 'https://caiob.com.br/en' : 'https://caiob.com.br'
  langBtn.textContent = lang === 'en' ? 'PT' : 'EN'
  langBtn.setAttribute('aria-label', lang === 'en' ? 'Ler em português' : 'Read in English')
}

langBtn.addEventListener('click', () => {
  setLang(lang === 'en' ? 'pt' : 'en')
  try { localStorage.setItem('lang', lang) } catch {}
})

let saved = null
try { saved = localStorage.getItem('lang') } catch {}
if (saved === 'en' || (!saved && !navigator.language.toLowerCase().startsWith('pt'))) setLang('en')

// Copiar o e-mail
const copyBtn = document.getElementById('copy')
const status = document.getElementById('status')
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('caio@caiob.com.br')
  } catch {
    location.href = 'mailto:caio@caiob.com.br'
    return
  }
  const done = lang === 'en' ? 'Copied' : 'Copiado'
  copyBtn.textContent = done
  status.textContent = done
  setTimeout(() => { copyBtn.textContent = (lang === 'en' ? en : pt).copy }, 1800)
})

// QR code para mostrar a quem está do lado
const qr = document.getElementById('qr')
const qrOpen = document.getElementById('qr-open')
qrOpen.addEventListener('click', () => qr.showModal())
// O Safari não devolve o foco ao botão quando o diálogo fecha
qr.addEventListener('close', () => qrOpen.focus({ focusVisible: false }))
qr.addEventListener('click', (e) => { if (e.target === qr) qr.close() })
