// Packs the project into one zip beside the built game, for the Project section of the debug menu.
//
//   node scripts/project-zip.mjs        (runs in `npm run build`, after portable.mjs)
//
// In:  the loose-file build environment in the workspace root, the Memory notes and the original HTML
//      the edits are applied to. Text is compressed hard; images, audio and fonts are stored as they are.
// Out: dist/out-on-parole-project.zip (everything), dist/out-on-parole-project-lean.zip (without the pictures
//      the build never reads) and dist/out-on-parole-project.json (what the menu shows and checks).
// Left out, to keep the download small: node_modules/, dist/ and the standalone HTML (all rebuilt by
// `npm install` and `npm run release`), superseded builds, the repo archive, caches and platform files.
//
// The same sources always give the same zip, byte for byte: entries are sorted and carry one fixed date.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { zipSync } from 'fflate'

const root = process.cwd()
const TOP = 'out-on-parole-project/'
const STORED = new Set(['png', 'webp', 'mp3', 'woff2', 'jpg', 'jpeg', 'gif', 'zip'])
const SKIP_ROOT = new Set(['.vite-source-tags.js', '.DS_Store', 'PROJECT-DOWNLOAD.txt'])
const SKIP_NAME = name => name === '__pycache__' || name.startsWith('.') || name === 'node_modules'
const GROUPS = [
  ['Root files', 'palmera.html (the assembled game), package and tool configuration, README and REFERENCE', null],
  ['edits/', 'numbered edit scripts, the parts they pull in, and the check scripts', 'edits'],
  ['public/', 'images, audio and fonts that are packed into the standalone game', 'public'],
  ['scripts/', 'assembly, packaging and this download', 'scripts'],
  ['src/', 'the hosted page that mounts the game', 'src'],
  ['art/', 'source art', 'art'],
  ['Memory/', 'handoff, plan, requests, decisions and the long-term log', 'Memory'],
  ['Older Builds/', 'the original HTML that every edit is applied to, and the text note of each kept build', 'Older Builds/pre build 0.1a'],
  ['Latest Build (standalone)/', 'the text note of this build; the game itself is rebuilt', null],
]
const LEFT_OUT = [
  'node_modules/ · run npm install',
  'dist/ and the standalone HTML · npm run release rebuilds both',
  'Superseded builds as HTML (their text notes are included) and the repo archive',
  'uploads/ · screenshots attached to requests, never read by the build',
  'Caches and files written by the hosting platform',
]

// The host does not upload .gitignore and rewrites vercel.json. A local build keeps a copy of both in
// scripts/host-dotfiles.json, and a build on the host packs that copy, so the download is the same either way.
const SNAP = 'scripts/host-dotfiles.json', NEED = ['.gitignore', 'vercel.json']
// Resync guard: vercel.json in this workspace holds the deployment's env block, so the kept copy in
// host-dotfiles.json is always the one packed and it is never rewritten from disk. .env* is never packed.
const onHost = true
let snap = fs.existsSync(path.join(root, SNAP)) ? JSON.parse(fs.readFileSync(path.join(root, SNAP), 'utf8')) : {}
if (!onHost) {
  const fresh = Object.fromEntries(NEED.filter(n => fs.existsSync(path.join(root, n))).map(n => [n, fs.readFileSync(path.join(root, n), 'utf8')]))
  if (JSON.stringify(fresh) !== JSON.stringify(snap)) fs.writeFileSync(path.join(root, SNAP), JSON.stringify(fresh, null, 1) + '\n')
  snap = fresh
}

function walk(rel) {
  const abs = path.join(root, rel)
  if (!fs.existsSync(abs)) return []
  return fs.readdirSync(abs).sort().flatMap(name => {
    if (SKIP_NAME(name)) return []
    const child = rel + '/' + name, stat = fs.statSync(path.join(root, child))
    return stat.isDirectory() ? walk(child) : stat.isFile() ? [child] : []
  })
}
const read = rel => onHost && snap[rel] != null ? Buffer.from(snap[rel]) : fs.readFileSync(path.join(root, rel))

// Only project metadata belongs in the archive, never local platform or device dotfiles.
const rootFiles = [...new Set([...fs.readdirSync(root).filter(n => (!n.startsWith('.') || ['.gitattributes', '.vercelignore', '.gitignore'].includes(n)) && n !== 'vercel.json' && !SKIP_ROOT.has(n) && fs.statSync(path.join(root, n)).isFile()), ...NEED.filter(n => snap[n] != null)])].sort()
const notes = dir => walk(dir).filter(f => /\.(txt|md)$/i.test(f))
const LATEST = 'Latest Build (standalone)'
const groups = GROUPS.map(([name, what, dir]) => ({ name, what, list: dir ? walk(dir) : name === LATEST + '/' ? notes(LATEST) : rootFiles }))
const older = groups.find(g => g.name === 'Older Builds/')
older.list = [...new Set([...older.list, ...notes('Older Builds')])].sort()

let label = 'unknown', stage = 0
try {
  const v = JSON.parse(fs.readFileSync(path.join(root, 'edits/version337.json'), 'utf8'))
  label = `Version ${v.stage} ${v.fixed} ${v.number} ${v.build}`
  stage = Math.max(...fs.readdirSync(path.join(root, 'edits')).filter(n => /^\d+-.*\.py$/.test(n)).map(n => parseInt(n)))
} catch {}

const when = new Date(2026, 0, 1)
const mb = n => (n / 1048576).toFixed(1) + ' MB'
// Pictures the build never reads: screenshots written by the check scripts, source art, two reference shots.
const picture = rel => /^art\//.test(rel) || /^before\d*\.png$/.test(rel) || /^edits\/[^/]+\.(png|jpe?g)$/i.test(rel)
const PACKS = [
  { id: 'full', title: 'everything', keep: () => true, note: 'Every project file.' },
  { id: 'lean', title: 'build essentials', keep: rel => !picture(rel), note: 'Everything the build reads. Leaves out the pictures it never reads: check screenshots, source art and two reference shots.' },
]
const dist = path.join(root, 'dist')
fs.mkdirSync(dist, { recursive: true })
const packs = PACKS.map(pack => {
  const entries = {}, summary = []
  let files = 0, unpacked = 0
  for (const g of groups) {
    const list = g.list.filter(pack.keep)
    let bytes = 0
    for (const rel of list) {
      const data = read(rel), ext = path.extname(rel).slice(1).toLowerCase()
      entries[TOP + rel] = [new Uint8Array(data), { level: STORED.has(ext) ? 0 : 9, mtime: when }]
      bytes += data.length
    }
    files += list.length; unpacked += bytes
    if (list.length) summary.push({ name: g.name, what: g.what, files: list.length, bytes })
  }
  const text = `Out on Parole - Palmera City · project files (${pack.title})
${label} · stages to ${stage}

This is the loose-file build environment the game is made from, with the Memory notes.
${pack.note}
${files.toLocaleString('en')} files, ${mb(unpacked)} unpacked.

${summary.map(s => `  ${s.name.padEnd(28)} ${String(s.files).padStart(5)} files  ${mb(s.bytes).padStart(8)}  ${s.what}`).join('\n')}

To build the game from it:
  npm install            Node 20.19 or newer. Installs the tools, including the two that assembly needs.
  npm run release        Python 3. Reassembles palmera.html from the original HTML and the numbered
                         edits, then writes dist/out-on-parole.html, the standalone game in one file.

Start with README.md, then Memory/HANDOFF.md.

Not in this download, to keep it small:
${LEFT_OUT.map(l => '  ' + l).join('\n')}
\`npm run env:check\` expects the standalone in "Latest Build (standalone)/". After a release, copy
dist/out-on-parole.html there under the build's name.
`
  entries[TOP + 'PROJECT-DOWNLOAD.txt'] = [new TextEncoder().encode(text), { level: 9, mtime: when }]
  const zip = Buffer.from(zipSync(entries)), file = `out-on-parole-project${pack.id === 'full' ? '' : '-' + pack.id}.zip`
  fs.writeFileSync(path.join(dist, file), zip)
  console.log(`project zip (${pack.title}): ${files} files, ${mb(unpacked)} -> ${mb(zip.length)}`)
  return { id: pack.id, title: pack.title, note: pack.note, file,
    name: `out-on-parole-project-${label.replace(/^Version /, '').replace(/\s+/g, '-')}${pack.id === 'full' ? '' : '-' + pack.id}.zip`,
    bytes: zip.length, sha256: crypto.createHash('sha256').update(zip).digest('hex'), files: files + 1, unpacked: unpacked + Buffer.byteLength(text), groups: summary }
})
fs.writeFileSync(path.join(dist, 'out-on-parole-project.json'), JSON.stringify({ label, stage, left_out: LEFT_OUT, packs }, null, 1) + '\n')
console.log(`project zips written${onHost ? ' · built on the host' : ''}`)
