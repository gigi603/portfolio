// Petit serveur pour les tests : sert le dossier dist comme Vercel
// (une adresse sans fichier renvoie l'application, un fichier absent renvoie 404).
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const racine = join(process.cwd(), 'dist')
const port = Number(process.env.PORT || 4173)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.mp4': 'video/mp4', '.pdf': 'application/pdf',
}

async function fichier (chemin) {
  try { return (await stat(chemin)).isFile() ? chemin : null } catch { return null }
}

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  const demande = normalize(join(racine, url))
  if (!demande.startsWith(racine)) { res.writeHead(403).end(); return }
  let cible = await fichier(demande)
  if (!cible && !extname(url)) {
    cible = url.startsWith('/demo/unfate') ? join(racine, 'demo/unfate/index.html') : join(racine, 'index.html')
  }
  if (!cible) { res.writeHead(404).end('Introuvable'); return }
  res.writeHead(200, { 'Content-Type': types[extname(cible)] || 'application/octet-stream' })
  res.end(await readFile(cible))
}).listen(port, () => console.log(`dist servi sur http://localhost:${port}`))
