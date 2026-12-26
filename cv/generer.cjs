// Fabrique les deux CV du site : node cv/generer.cjs
// Textes : cv/fr.json et cv/en.json. Mise en page : cv/cv.css. Résultat : public/files/*.pdf
const fs = require('fs')
const path = require('path')
const { chromium } = require('@playwright/test')

const out = process.argv[2] || path.join(__dirname, '../public/files')
const files = { fr: 'Gilbert-Trinidad-CV.pdf', en: 'Gilbert-Trinidad-Resume.pdf' }
const list = (items, cls = '') => `<ul class="${cls}">${items.map(i => `<li>${i}</li>`).join('')}</ul>`

function page(lang, t) {
  const project = p => `<div class="proj"><h4>${p.name} <span>· ${p.kind}</span></h4>${list(p.points)}</div>`
  const job = j => `<div class="job"><h3>${j.title} <span>· ${j.place}</span></h3><span class="date">${j.date}</span></div><p class="sub">${j.text}</p>${j.projects.map(project).join('')}${j.points ? `<div class="proj only">${list(j.points)}</div>` : ''}`
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${t.docTitle}</title><link rel="stylesheet" href="cv.css"></head><body>
<header><div><h1>Gilbert Trinidad</h1><p class="role">Product Designer / Builder</p></div>
<div class="contact"><p>${t.city}</p><p><a href="mailto:gilbert.trinidad.pro@gmail.com">gilbert.trinidad.pro@gmail.com</a> · ${t.phone}</p><p><a href="https://gilbert-trinidad.com"><b>${t.portfolio}</b></a></p></div></header>
<p class="intro"><b>${t.introLead}</b> ${t.intro}</p>
<h2>${t.h.skills}</h2><div class="skills">${t.skills.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>
<h2>${t.h.exp}</h2><section>${t.jobs.map(job).join('')}</section>
<h2>${t.h.dev}</h2><ul class="dev">${t.dev.map(d => `<li><b>${d[0]}</b><span>· ${d[1]}</span><i>· ${d[2]}</i><em>${d[3]}</em><span class="date">${d[4]}</span></li>`).join('')}</ul>
<div class="cols"><div><h2>${t.h.edu}</h2><ul class="edu">${t.edu.map(e => `<li><span><b>${e[0]}</b>${e[1]}</span><span class="date">${e[2]}</span></li>`).join('')}</ul></div>
<div><h2>${t.h.tools}</h2>${list(t.tools, 'tools')}<h2>${t.h.lang}</h2><p>${t.languages}</p></div></div>
</body></html>`
}

;(async () => {
  const browser = await chromium.launch()
  for (const lang of ['fr', 'en']) {
    const tmp = path.join(__dirname, `.${lang}.html`)
    fs.writeFileSync(tmp, page(lang, JSON.parse(fs.readFileSync(path.join(__dirname, `${lang}.json`), 'utf8'))))
    const p = await browser.newPage()
    await p.goto(`file://${tmp}`)
    await p.evaluate(() => document.fonts.ready)
    // Le CV doit tenir sur une page A4 : sinon, on s'arrête au lieu de publier un CV coupé
    const reste = await p.evaluate(() => document.body.getBoundingClientRect().height - Math.max(...[...document.body.children].map(e => e.getBoundingClientRect().bottom)))
    if (reste < 24) throw new Error(`${lang} : le texte est trop long pour une page (marge du bas : ${Math.round(reste)} px)`)
    await p.pdf({ path: path.join(out, files[lang]), preferCSSPageSize: true, printBackground: true, tagged: true })
    fs.unlinkSync(tmp)
  }
  await browser.close()
})()
