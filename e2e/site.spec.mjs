// Relecture automatique : accessibilité (axe, WCAG 2.2 A et AA), liens internes
// et erreurs JavaScript, en français et en anglais, sur ordinateur et mobile.
// axe ne trouve qu'une partie des problèmes : la relecture par l'agent
// `accessibilite` et un test au clavier restent nécessaires.
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = [
  { nom: 'Accueil', chemin: '/' },
  { nom: 'Unfate', chemin: '/project/4' },
  { nom: 'SPCoach', chemin: '/project/1' },
  { nom: 'Mélodie', chemin: '/project/2' },
  { nom: 'Confidentialité', chemin: '/politique' },
  { nom: 'Page 404', chemin: '/page-qui-n-existe-pas' },
]
const langues = ['fr', 'en']
const graves = ['critical', 'serious']

for (const langue of langues) {
  for (const p of pages) {
    test(`${p.nom} (${langue})`, async ({ page, request }) => {
      const erreurs = []
      page.on('pageerror', (e) => erreurs.push(e.message))
      await page.addInitScript((l) => localStorage.setItem('locale', l), langue)
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(p.chemin)
      await page.waitForLoadState('networkidle')

      // 1. Accessibilité
      const resultat = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      const bloquants = resultat.violations.filter((v) => graves.includes(v.impact))
      const resume = bloquants.map((v) =>
        `${v.impact} · ${v.id} : ${v.help} (${v.nodes.length} élément(s), ex. ${v.nodes[0].target.join(' ')})`)
      test.info().annotations.push(...resultat.violations.map((v) => ({ type: `axe ${v.impact}`, description: `${v.id} : ${v.help}` })))

      // 2. Liens vers des fichiers du site (CV, vidéos, démo) : doivent exister
      const liens = await page.$$eval('a[href^="/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))])
      const casses = []
      for (const lien of liens.filter((l) => /\.[a-z0-9]+$/i.test(l) || l.startsWith('/demo/'))) {
        const r = await request.get(lien)
        if (!r.ok()) casses.push(`${lien} (${r.status()})`)
      }

      expect.soft(erreurs, 'Erreurs JavaScript').toEqual([])
      expect.soft(casses, 'Liens cassés').toEqual([])
      expect(resume, 'Problèmes d\'accessibilité graves').toEqual([])
    })
  }
}
