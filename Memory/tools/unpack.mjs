// Recover the hosted-form palmera.html from a standalone build: the exact inverse of scripts/portable.mjs.
//   node Memory/tools/unpack.mjs "<standalone.html>" "<output palmera.html>"
// Run from the workspace root. It fails loudly if an embedded asset differs from public/.
import { readFileSync as read, writeFileSync as write } from 'node:fs'
let html = read(process.argv[2], 'utf8')
const assets = { 'favicon.svg': 'image/svg+xml', 'palmera.webp': 'image/webp', 'city-feeds.webp': 'image/webp', 'quickcart.webp': 'image/webp', 'beacon-art.webp': 'image/webp', 'beacon-pier.webp': 'image/webp', 'beacon-stills.webp': 'image/webp', 'palmera-fm.mp3': 'audio/mpeg', 'palmera-vox.mp3': 'audio/mpeg', 'palmera-speech.mp3': 'audio/mpeg', 'palmera-cast.mp3': 'audio/mpeg', 'drive.woff2': 'font/woff2', 'city.woff2': 'font/woff2' }
for (const [asset, type] of Object.entries(assets)) {
  const uri = `data:${type};base64,${read(`public/${asset}`).toString('base64')}`
  if (!html.includes(uri)) throw Error('Embedded asset differs from public/: ' + asset)
  html = html.replaceAll(uri, '/' + asset)
}
const licences = ['Barlow', 'Inter'].map(n => read(`public/${n}-LICENSE.txt`, 'utf8')).join('\n')
const once = (a, b) => { if (html.split(a).length !== 2) throw Error('Expected exactly once: ' + a.slice(0, 50)); html = html.replace(a, () => b) }
once(`<!-- ${licences} -->\n</head>`, '</head>')
once("Promise.reject(Error('Missing original'))", "fetch('/out-on-parole.html',{cache:'no-cache'})")
once('<head>\n<meta name="palmera-offline" content="full">', '<head>')
once('const standalone206=true;', 'const standalone206=false;')
write(process.argv[3], html)
