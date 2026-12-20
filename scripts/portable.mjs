import { readFileSync as read, writeFileSync as write } from 'node:fs'
import { Script } from 'node:vm'

let html = read('palmera.html', 'utf8')
const portable = 'out-on-parole.html'
html = html.replace('const standalone206=false;', 'const standalone206=true;')
  .replace('<head>', '<head>\n<meta name="palmera-offline" content="full">')
  .replace("fetch('/out-on-parole.html',{cache:'no-cache'})", "Promise.reject(Error('Missing original'))")
for (const [asset, type] of Object.entries({
  'favicon.svg': 'image/svg+xml', 'palmera.webp': 'image/webp',
  'city-feeds.webp': 'image/webp', 'quickcart.webp': 'image/webp',
  'beacon-art.webp': 'image/webp', 'beacon-pier.webp': 'image/webp', 'beacon-stills.webp': 'image/webp',
  'palmera-fm.mp3': 'audio/mpeg',
  'palmera-vox.mp3': 'audio/mpeg',
  'palmera-speech.mp3': 'audio/mpeg',
  'palmera-cast.mp3': 'audio/mpeg',
  'drive.woff2': 'font/woff2', 'city.woff2': 'font/woff2',
})) {
  const bytes = read(`public/${asset}`)
  if (!bytes.length || !html.includes('/' + asset)) throw Error(`Missing or unused asset: ${asset}`)
  html = html.replaceAll('/' + asset, `data:${type};base64,${bytes.toString('base64')}`)
}
const licences = ['Barlow', 'Inter'].map(n => read(`public/${n}-LICENSE.txt`, 'utf8')).join('\n')
html = html.replace('</head>', `<!-- ${licences} -->\n</head>`)
if (!html.includes('const standalone206=true;') || /(?:url\(\s*['"]?|(?:src|href)=['"]|(?:audio206|fetch)\(['"])(?:\.?\/|https?:)/i.test(html)) {
  throw Error('Offline release still references an external resource')
}
new Script(html.split('<script>')[1].split('</script>')[0], { filename: portable })
write(`dist/${portable}`, html)
