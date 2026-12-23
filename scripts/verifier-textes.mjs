// Vérifie les textes du site (src/i18n) avant chaque mise à jour :
// - bloquant : clé présente en français et absente en anglais (ou l'inverse),
//   « vibe coding », « freelance » dans le titre de Gilbert ;
// - à signaler : textes encore marqués [À CONFIRMER] (bloquant au moment de /publier).
import { appendFileSync } from 'node:fs'
import fr from '../src/i18n/fr.js'
import en from '../src/i18n/en.js'

const cles = (o, p = '') => Object.entries(o).flatMap(([k, v]) =>
  v && typeof v === 'object' && !Array.isArray(v) ? cles(v, `${p}${k}.`) : [`${p}${k}`])
const valeurs = (o) => JSON.stringify(o)

const bloquants = []
const signalements = []

const kfr = new Set(cles(fr))
const ken = new Set(cles(en))
for (const k of kfr) if (!ken.has(k)) bloquants.push(`Texte sans traduction anglaise : ${k}`)
for (const k of ken) if (!kfr.has(k)) bloquants.push(`Texte anglais sans version française : ${k}`)

for (const [langue, t] of [['fr', fr], ['en', en]]) {
  if (/vibe[ -]?coding/i.test(valeurs(t))) bloquants.push(`« vibe coding » apparaît dans les textes (${langue})`)
  const titres = [t.meta?.title, t.hero?.title, t.hero?.h1b].filter(Boolean).join(' ')
  if (/freelance/i.test(titres)) bloquants.push(`« freelance » apparaît dans le titre de Gilbert (${langue})`)
  const aConfirmer = (valeurs(t).match(/\[(À CONFIRMER|TO CONFIRM)[^\]]*\]/gi) || []).length
  if (aConfirmer) signalements.push(`${aConfirmer} texte(s) encore marqué(s) [À CONFIRMER] (${langue}) : à remplir avant /publier`)
}

const rapport = [
  '## Textes du site',
  bloquants.length ? `### ❌ Bloquant (${bloquants.length})\n${bloquants.map((b) => `- ${b}`).join('\n')}` : '✅ Rien de bloquant : FR et EN complets, règles de contenu respectées.',
  signalements.length ? `### ⚠️ À signaler\n${signalements.map((s) => `- ${s}`).join('\n')}` : '',
].filter(Boolean).join('\n\n')

console.log(rapport)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, rapport + '\n')
process.exit(bloquants.length ? 1 : 0)
