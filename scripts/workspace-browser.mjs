// Makes the workspace browsable from the preview window, at /workspace/.
//
//   Live preview (vite dev):  /workspace/ lists the files on disk at that moment and
//                             /workspace/files/<path> returns them byte for byte. Vite itself
//                             rewrites HTML and scripts it serves, so the plain paths are not exact.
//   Built site (dist/):       `node scripts/workspace-browser.mjs` copies the working environment,
//                             the standalone build and the documentation to dist/workspace/files/
//                             and writes dist/workspace/index.html. It runs last in `npm run build`.
//
// Nothing in the workspace is moved or changed. Only dist/workspace/ is written.
// Installed packages (node_modules/), .git folders and names that start with a dot are never served.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { pathToFileURL } from 'node:url'

const LATEST = 'Latest Build (standalone)'
const ENV_DIRS = ['edits', 'public', 'scripts', 'src', 'art']
const SHOWN_DOTFILES = ['.gitignore', '.gitattributes', '.vercelignore', '.ignore']
const TYPES = {
  html: 'text/html; charset=utf-8', json: 'application/json; charset=utf-8', svg: 'image/svg+xml', png: 'image/png',
  webp: 'image/webp', mp3: 'audio/mpeg', woff2: 'font/woff2', jpg: 'image/jpeg', gif: 'image/gif', pdf: 'application/pdf',
}
const TEXT = new Set(['js', 'mjs', 'ts', 'tsx', 'css', 'py', 'md', 'txt', 'tsv', 'glsl', 'yml', 'yaml', 'lock', 'csv'])

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const size = n => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB'
// Resync guard: vercel.json holds this deployment's env block, so it is treated like a dotfile.
const hidden = name => name.startsWith('.') || name === 'node_modules' || name === '__pycache__' || name === 'vercel.json'
const encode = rel => rel.split('/').map(encodeURIComponent).join('/')
// Keep the local toolchain intact without publishing build configs as site assets.
const withheld = rel => /\.py$/i.test(rel) || /^(?:(?:vite|eslint)\.config\.\w+|tsconfig(?:\.\w+)?\.json|package(?:-lock)?\.json|scripts\/host-dotfiles\.json)$/.test(rel)

function walk(root, rel, skip = () => false) {
  const abs = path.join(root, rel)
  if (!fs.existsSync(abs)) return []
  if (fs.statSync(abs).isFile()) return [{ rel, bytes: fs.statSync(abs).size }]
  const out = []
  for (const name of fs.readdirSync(abs).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
    const child = rel ? rel + '/' + name : name
    if (hidden(name) || skip(child)) continue
    const stat = fs.statSync(path.join(root, child))
    if (stat.isDirectory()) out.push(...walk(root, child, skip))
    else if (stat.isFile()) out.push({ rel: child, bytes: stat.size })
  }
  return out
}

const hashes = new Map()
function sha(file) {
  if (!fs.existsSync(file)) return ''
  const stat = fs.statSync(file), key = file + stat.mtimeMs + stat.size
  if (!hashes.has(key)) hashes.set(key, crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'))
  return hashes.get(key)
}

/** Everything the page shows. `published` sections are copied into the built site; the rest are only named there. */
export function sections(root) {
  const rootFiles = fs.readdirSync(root).filter(n => !hidden(n) && fs.statSync(path.join(root, n)).isFile())
    .sort((a, b) => a.localeCompare(b)).map(n => ({ rel: n, bytes: fs.statSync(path.join(root, n)).size }))
  const older = fs.existsSync(path.join(root, 'Older Builds'))
    ? fs.readdirSync(path.join(root, 'Older Builds')).filter(n => n !== 'pre build 0.1a' && fs.statSync(path.join(root, 'Older Builds', n)).isDirectory()).sort()
    : []
  return [
    { id: 'standalone', title: 'Current standalone build', published: true, open: true,
      note: 'The compiled game in one file. Open it or download it; it needs nothing else and no network.',
      groups: [{ name: LATEST + '/', files: walk(root, LATEST) }] },
    { id: 'environment', title: 'Working environment · loose files', published: true, open: true,
      note: 'The build and code environment in the workspace root: the numbered edits and their parts, the assembled unmerged HTML (palmera.html), assets, build scripts, the hosted page and the tool configuration.',
      groups: [{ name: 'Root files', files: rootFiles }, ...ENV_DIRS.map(d => ({ name: d + '/', files: walk(root, d) }))] },
    { id: 'output', title: 'Compiled output', published: true,
      note: 'dist/, written by npm run build: the hosted page and out-on-parole.html, which is the standalone build.',
      groups: [{ name: 'dist/', files: walk(root, 'dist', rel => rel === 'dist/workspace') }] },
    { id: 'memory', title: 'Reference and memory', published: true,
      note: 'Handoff, plan, the owner\'s requests, decisions and the long-term log. REFERENCE.md and README.md are with the root files above.',
      groups: [{ name: 'Memory/', files: walk(root, 'Memory') }] },
    { id: 'original', title: 'Original HTML the edits are applied to', published: true,
      note: 'An old build, kept with the older builds. Assembly borrows it for the length of a run.',
      groups: [{ name: 'Older Builds/', files: [...walk(root, 'Older Builds/README.md'), ...walk(root, 'Older Builds/pre build 0.1a')] }] },
    { id: 'archive', title: 'Older builds and repo archive', published: false,
      note: 'Superseded builds and the separate clone of the repo. Not part of the current build.',
      groups: [...older.map(n => ({ name: 'Older Builds/' + n + '/', files: walk(root, 'Older Builds/' + n) })),
        { name: 'Repo Archive/', files: walk(root, 'Repo Archive') }].filter(g => g.files.length) },
  ]
}

/** The listing page. mode 'live' reads the disk now; mode 'built' describes the copy inside dist/. */
export function page(root, mode) {
  const built = mode === 'built', all = sections(root)
  const href = rel => built && rel.startsWith('dist/') ? '/' + encode(rel.slice(5)) : '/workspace/files/' + encode(rel)
  let label = ''
  try { const v = JSON.parse(fs.readFileSync(path.join(root, 'edits/version337.json'), 'utf8')); label = `Version ${v.stage} ${v.fixed} ${v.number} ${v.build}` } catch {}
  const standalone = all[0].groups[0].files.find(f => f.rel.endsWith('.html'))
  const shaStandalone = standalone ? sha(path.join(root, standalone.rel)) : ''
  const shaDist = sha(path.join(root, 'dist/out-on-parole.html')), shaPalmera = sha(path.join(root, 'palmera.html'))
  const count = s => s.groups.reduce((n, g) => n + g.files.length, 0), bytes = s => s.groups.reduce((n, g) => n + g.files.reduce((m, f) => m + f.bytes, 0), 0)
  const dots = fs.readdirSync(root).filter(n => n.startsWith('.') && fs.statSync(path.join(root, n)).isFile()).sort()

  const rows = files => files.map(f => `<tr><td class="p">${esc(f.rel)}</td><td class="s">${size(f.bytes)}</td><td class="a">${withheld(f.rel) ? 'local workspace only' : `<a href="${href(f.rel)}">open</a><a href="${href(f.rel)}" download>download</a>`}</td></tr>`).join('')
  const group = (g, open) => `<details class="g"${open ? ' open' : ''}><summary><b>${esc(g.name)}</b><span>${g.files.length.toLocaleString('en')} ${g.files.length === 1 ? 'file' : 'files'} · ${size(g.files.reduce((n, f) => n + f.bytes, 0))}</span></summary><table>${rows(g.files)}</table></details>`
  const section = s => {
    const named = built && !s.published
    return `<section id="${s.id}"><h2>${esc(s.title)}<span>${count(s).toLocaleString('en')} files · ${size(bytes(s))}</span></h2><p>${esc(s.note)}</p>${named
      ? `<p class="warn">In the workspace, not copied into this published site (${size(bytes(s))}). They can be browsed from the live preview while a session is running.</p><ul class="named">${s.groups.map(g => `<li><b>${esc(g.name)}</b> ${g.files.length.toLocaleString('en')} files · ${size(g.files.reduce((n, f) => n + f.bytes, 0))}</li>`).join('')}</ul>`
      : s.groups.map(g => group(g, s.open && g.files.length <= 30)).join('')}</section>`
  }
  const fact = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`
  const same = shaStandalone && shaStandalone === shaDist
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Workspace · Out on Parole</title><link rel="icon" href="/favicon.svg">
<style>
@font-face{font-family:Drive;src:url(/drive.woff2) format("woff2");font-display:swap}
@font-face{font-family:City;src:url(/city.woff2) format("woff2");font-display:swap}
:root{--bg:#10151b;--panel:#171e26;--line:#2a3542;--ink:#e8edf2;--dim:#93a1b0;--hot:#ff8a4c;--ok:#6fd49a;--bad:#ff6b6b}
html{background:var(--bg);color:var(--ink);font:15px/1.5 City,ui-sans-serif,sans-serif}
body{margin:0 auto;max-width:1060px;padding:28px 20px 80px}
h1{font:700 34px/1.05 Drive,sans-serif;letter-spacing:.04em;text-transform:uppercase;margin:0}
h1 small{display:block;font:500 14px City,sans-serif;letter-spacing:0;text-transform:none;color:var(--dim);margin-top:8px}
header{border-bottom:2px solid var(--hot);padding-bottom:18px;margin-bottom:18px}
a{color:var(--hot);text-decoration:none}a:hover,a:focus-visible{text-decoration:underline}
dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:18px 0}
dl div{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:10px 12px;min-width:0}
dt{font-size:12px;color:var(--dim);text-transform:uppercase;letter-spacing:.07em}
dd{margin:2px 0 0;overflow-wrap:anywhere}dd code{font-size:12px;color:var(--dim)}
.ok{color:var(--ok)}.bad{color:var(--bad)}
nav{display:flex;flex-wrap:wrap;gap:8px;align-items:center;position:sticky;top:0;background:var(--bg);padding:10px 0;z-index:2;border-bottom:1px solid var(--line)}
nav a{border:1px solid var(--line);border-radius:999px;padding:4px 12px;color:var(--ink);font-size:13px}
nav input{flex:1 1 200px;min-width:0;background:var(--panel);border:1px solid var(--line);border-radius:8px;color:var(--ink);font:inherit;padding:7px 10px}
nav input:focus-visible,summary:focus-visible,a:focus-visible{outline:2px solid var(--hot);outline-offset:2px}
section{margin-top:30px;scroll-margin-top:60px}
h2{font:700 22px Drive,sans-serif;letter-spacing:.05em;text-transform:uppercase;margin:0 0 4px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline}
h2 span,summary span{font:500 13px City,sans-serif;letter-spacing:0;text-transform:none;color:var(--dim)}
section>p{margin:0 0 10px;color:var(--dim);max-width:75ch}p.warn{color:var(--ink)}
details.g{background:var(--panel);border:1px solid var(--line);border-radius:8px;margin:8px 0;overflow:hidden}
summary{cursor:pointer;padding:9px 12px;display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}
table{width:100%;border-collapse:collapse;font-size:13.5px}
tr{border-top:1px solid var(--line)}td{padding:5px 12px;vertical-align:top}
td.p{overflow-wrap:anywhere;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px}
td.s{white-space:nowrap;color:var(--dim);text-align:right;width:80px}
td.a{white-space:nowrap;width:150px;text-align:right}td.a a{margin-left:12px}
ul.named{margin:0;padding-left:18px;color:var(--dim)}pre{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:10px 12px;overflow:auto;font-size:12.5px;margin:6px 0 14px}
#none{display:none;color:var(--dim);margin-top:20px}
@media(max-width:560px){td.a{width:auto}td.a a{display:block;margin:0 0 2px}td.s{width:auto}h1{font-size:27px}}
</style></head><body>
<header><h1>Workspace<small>Out on Parole — Palmera City · ${esc(label || 'version not found')} · <a href="/">open the game</a></small></h1></header>
<p>${built
    ? 'A copy of the workspace made when this site was built. Every link returns the file exactly as it was in the workspace at that moment.'
    : 'Read from the workspace on disk right now. Every link returns the file exactly as it is stored.'}</p>
<dl>
${fact('Standalone build', standalone ? `<a href="${href(standalone.rel)}">${esc(path.basename(standalone.rel))}</a> · ${standalone.bytes.toLocaleString('en')} bytes<br><code>sha256 ${shaStandalone.slice(0, 16)}…</code>` : '<span class="bad">not found in the latest build folder</span>')}
${fact('Unmerged HTML', shaPalmera ? `<a href="${href('palmera.html')}">palmera.html</a> · ${fs.statSync(path.join(root, 'palmera.html')).size.toLocaleString('en')} bytes<br><code>sha256 ${shaPalmera.slice(0, 16)}…</code>` : '<span class="bad">palmera.html not found</span>')}
${fact('Compiled output', shaDist ? `dist/out-on-parole.html<br><span class="${same ? 'ok' : 'bad'}">${same ? 'identical to the standalone build' : 'differs from the standalone build'}</span>` : '<span class="bad">dist/out-on-parole.html not found · run npm run build</span>')}
${fact('Listed here', `${all.filter(s => !built || s.published).reduce((n, s) => n + count(s), 0).toLocaleString('en')} files · ${size(all.filter(s => !built || s.published).reduce((n, s) => n + bytes(s), 0))}`)}
</dl>
<nav aria-label="Sections">${all.filter(s => count(s)).map(s => `<a href="#${s.id}">${esc(s.title.split(' · ')[0])}</a>`).join('')}<input id="q" type="search" placeholder="Filter by file name or path" aria-label="Filter files"></nav>
${all.filter(s => count(s)).map(section).join('\n')}
<p id="none">No file matches.</p>
<section id="hidden"><h2>Not served</h2>
<p>Python scripts and build configuration files are listed here but not served individually. Installed packages (node_modules/) and caches are left out on purpose. The preview refuses any name that starts with a dot, so these root files cannot be linked; the ones that belong to the workspace are shown here in full.</p>
${dots.map(n => SHOWN_DOTFILES.includes(n) ? `<p class="warn"><b>${esc(n)}</b> · ${fs.statSync(path.join(root, n)).size} bytes</p><pre>${esc(fs.readFileSync(path.join(root, n), 'utf8'))}</pre>` : `<p><b>${esc(n)}</b> · ${size(fs.statSync(path.join(root, n)).size)} · written by the hosting platform</p>`).join('')}
</section>
<script>
const q=document.getElementById('q'),rows=[...document.querySelectorAll('tr')],groups=[...document.querySelectorAll('details.g')],was=new Map(groups.map(g=>[g,g.open]));
q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let any=false;
 for(const r of rows){const hit=!v||r.firstChild.textContent.toLowerCase().includes(v);r.hidden=!hit;any=any||hit}
 for(const g of groups){const n=g.querySelectorAll('tr:not([hidden])').length;g.hidden=!!v&&!n;g.open=v?n>0&&n<=400:was.get(g)}
 document.getElementById('none').style.display=any?'none':'block'});
</script>
</body></html>
`
}

/** Build step: copy the published sections into dist/workspace/files/ and write the page. */
export function publish(root = process.cwd()) {
  const dist = path.join(root, 'dist')
  if (!fs.existsSync(dist)) return console.log('workspace browser: no dist/ yet, nothing published')
  const target = path.join(dist, 'workspace')
  fs.rmSync(target, { recursive: true, force: true })
  let files = 0, bytes = 0, held = 0
  for (const s of sections(root)) {
    if (!s.published || s.id === 'output') continue
    for (const g of s.groups) for (const f of g.files) {
      if (withheld(f.rel)) { held++; continue }
      const to = path.join(target, 'files', f.rel)
      fs.mkdirSync(path.dirname(to), { recursive: true })
      fs.copyFileSync(path.join(root, f.rel), to)
      files++; bytes += f.bytes
    }
  }
  fs.mkdirSync(target, { recursive: true })
  fs.writeFileSync(path.join(target, 'index.html'), page(root, 'built'))
  console.log(`workspace browser: ${files} files (${size(bytes)}) copied to dist/workspace/files/, page at /workspace/${held ? ` · ${held} local files listed but not published` : ''}`)
}

/** Vite plugin: serves /workspace/ from disk in the live preview, and publishes after a production build. */
export function workspaceBrowser() {
  let root = process.cwd(), command = 'serve'
  return {
    name: 'workspace-browser',
    configResolved(config) { root = config.root; command = config.command },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        let url
        try { url = decodeURIComponent((req.url || '').split('?')[0]) } catch { return next() }
        const send = (status, type, body) => { res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body) }
        // The in-game downloads ask for these files; in the live preview they only exist in dist/.
        const built = { '/out-on-parole.html': TYPES.html, '/out-on-parole-project.zip': 'application/zip', '/out-on-parole-project-lean.zip': 'application/zip', '/out-on-parole-project.json': TYPES.json }
        if (built[url]) {
          const file = path.join(root, 'dist', url)
          if (!fs.existsSync(file)) return next()
          res.writeHead(200, { 'content-type': built[url], 'content-length': fs.statSync(file).size, 'cache-control': 'no-store' })
          return fs.createReadStream(file).pipe(res)
        }
        if (url === '/workspace') { res.writeHead(302, { location: '/workspace/' }); return res.end() }
        if (url === '/workspace/' || url === '/workspace/index.html') return send(200, TYPES.html, page(root, 'live'))
        if (!url.startsWith('/workspace/files/')) return next()
        const rel = url.slice('/workspace/files/'.length), parts = rel.split('/')
        if (!rel || parts.some(p => !p || p === '..' || hidden(p))) return send(404, 'text/plain; charset=utf-8', 'Not found')
        const file = path.join(root, ...parts)
        if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return send(404, 'text/plain; charset=utf-8', 'Not found')
        const ext = path.extname(file).slice(1).toLowerCase()
        res.writeHead(200, { 'content-type': TYPES[ext] || (TEXT.has(ext) ? 'text/plain; charset=utf-8' : 'application/octet-stream'), 'content-length': fs.statSync(file).size, 'cache-control': 'no-store' })
        fs.createReadStream(file).pipe(res)
      })
    },
    closeBundle() { if (command === 'build') publish(root) },
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) publish()
