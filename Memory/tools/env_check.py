#!/usr/bin/env python3
"""Check that the working environment in the workspace root is complete, and that it and
the standalone HTML in "Latest Build (standalone)/" are the same build.

    python3 Memory/tools/env_check.py           (or: npm run env:check)
    python3 Memory/tools/env_check.py --full    also reassemble from the original HTML in a scratch copy

1. Presence: every root file and folder the build reads, the assets that get embedded,
   the original HTML in "Older Builds/pre build 0.1a/" (kept there at the owner's request,
   never in the root), and one standalone HTML in the latest build folder.
2. Correspondence, three ways, all in a scratch folder (the workspace is not rebuilt):
   a. packaging palmera.html with scripts/portable.mjs gives the standalone, byte for byte;
   b. unpacking the standalone gives palmera.html, byte for byte;
   c. both carry the version label that edits/version337.json says.
   With --full: d. the original HTML plus every numbered edit gives palmera.html.
3. Writes ENVIRONMENT-MANIFEST.tsv (every working-environment file with size and SHA-256)
   and "Latest Build (standalone)/ABOUT THIS BUILD.txt". Nothing else is changed.
Exit code 1 if anything is missing or does not correspond.
"""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ORIGINAL = '1797255460527_aml1ovxpi.html'
LATEST = ROOT / 'Latest Build (standalone)'
MANIFEST = 'ENVIRONMENT-MANIFEST.tsv'
NOTE = 'ABOUT THIS BUILD.txt'
FOLDERS = ['edits', 'public', 'scripts', 'src', 'art']
ROOT_FILES = ['REFERENCE.md', 'README.md', 'palmera.html', 'package.json', 'package-lock.json', 'index.html',
              'vite.config.ts', 'tsconfig.json', 'tsconfig.app.json', 'tsconfig.node.json', 'eslint.config.js', 'vercel.json', '.gitignore']
INSIDE = ['edits/assemble.py', 'edits/version337.json', 'scripts/assemble.py', 'scripts/portable.mjs', 'src/App.tsx', 'src/main.tsx', 'src/index.css']
EMBEDDED = re.findall(r"'([\w.-]+\.(?:svg|webp|mp3|woff2))'", (ROOT / 'scripts/portable.mjs').read_text()) + ['Barlow-LICENSE.txt', 'Inter-LICENSE.txt']
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
why = lambda r: next((l.strip() for l in r.stderr.splitlines() if re.match(r'\w*Error', l)), r.stderr.strip()[-200:])
problems, notes = [], []
ok = lambda cond, text: (notes if cond else problems).append(text) or cond

# 1. presence
missing = [f for f in ROOT_FILES + INSIDE + ['public/' + a for a in EMBEDDED] if not (ROOT / f).is_file() or not (ROOT / f).stat().st_size]
missing += [d + '/' for d in FOLDERS if not (ROOT / d).is_dir()]
ok(not missing, f'Working environment: {len(ROOT_FILES)} root files, {len(INSIDE)} build scripts and sources, {len(EMBEDDED)} embedded assets and {len(FOLDERS)} folders are present.' if not missing else 'MISSING or empty: ' + ', '.join(missing))
scripts = sorted((ROOT / 'edits').glob('[0-9]*-*.py'))
stage = max(int(p.name.split('-')[0]) for p in scripts) if scripts else 0
kept = ROOT / 'Older Builds' / 'pre build 0.1a' / ORIGINAL
ok(kept.is_file() and kept.stat().st_size > 0, f'The original HTML the edits are applied to is in "Older Builds/pre build 0.1a/" ({kept.stat().st_size:,} bytes).' if kept.is_file() else f'MISSING: Older Builds/pre build 0.1a/{ORIGINAL}')
ok(not (ROOT / ORIGINAL).exists(), 'No copy of the original HTML is in the root.' if not (ROOT / ORIGINAL).exists() else f'A copy of {ORIGINAL} is in the root. It belongs only in "Older Builds/pre build 0.1a/"; remove the root copy (an interrupted assembly can leave one).')
builds = sorted(LATEST.glob('*.html'))
if not ok(len(builds) == 1, f'Latest build folder holds one standalone HTML: {builds[0].name if builds else "NONE"}' if len(builds) == 1 else f'Latest build folder should hold exactly one HTML, found {len(builds)}: {[b.name for b in builds]}') or missing:
    print('\n'.join(['PROBLEMS'] + problems)); sys.exit(1)
build = builds[0]

# 2. correspondence, in a scratch folder
want = json.loads((ROOT / 'edits/version337.json').read_text())
label = f"Version {want['stage']} {want['fixed']} {want['number']} {want['build']}"
with tempfile.TemporaryDirectory() as t:
    t = Path(t)
    os.symlink(ROOT / 'palmera.html', t / 'palmera.html'); os.symlink(ROOT / 'public', t / 'public'); (t / 'dist').mkdir()
    r = subprocess.run(['node', str(ROOT / 'scripts/portable.mjs')], cwd=t, capture_output=True, text=True)
    packed = t / 'dist' / 'out-on-parole.html'
    if r.returncode or not packed.is_file():
        problems.append('a. Packaging palmera.html FAILED: ' + why(r))
    else:
        same = packed.read_bytes() == build.read_bytes()
        ok(same, 'a. Packaging palmera.html gives the standalone in the latest build folder, byte for byte.' if same else 'a. Packaged palmera.html DIFFERS from the standalone in the latest build folder.')
    r = subprocess.run(['node', 'Memory/tools/unpack.mjs', str(build), str(t / 'unpacked.html')], cwd=ROOT, capture_output=True, text=True)
    same = r.returncode == 0 and (t / 'unpacked.html').read_bytes() == (ROOT / 'palmera.html').read_bytes()
    ok(same, 'b. Unpacking the standalone gives palmera.html, byte for byte.' if same else 'b. The standalone does NOT unpack to palmera.html. ' + why(r))
    found = [re.search(r'id="version337"[^>]*>([^<]*)<', p.read_text(encoding='utf-8')) for p in (ROOT / 'palmera.html', build)]
    found = [m.group(1) if m else None for m in found]
    ok(found == [label, label], f'c. Both carry the label "{label}".' if found == [label, label] else f'c. Version label mismatch: version337.json says "{label}", palmera.html and standalone say {found}.')
    if '--full' in sys.argv:
        s = t / 'env'; s.mkdir()
        shutil.copytree(ROOT / 'edits', s / 'edits', ignore=shutil.ignore_patterns('__pycache__', '*.png'))
        shutil.copyfile(kept, s / ORIGINAL)
        if (ROOT / 'node_modules').is_dir(): os.symlink(ROOT / 'node_modules', s / 'node_modules')
        r = subprocess.run([sys.executable, 'edits/assemble.py'], cwd=s, capture_output=True, text=True)
        same = r.returncode == 0 and (s / 'palmera.html').read_bytes() == (ROOT / 'palmera.html').read_bytes()
        ok(same, f'd. The original HTML plus {len(scripts)} numbered edits reassemble palmera.html, byte for byte.' if same else 'd. Reassembly FAILED or differs. ' + why(r))
    else:
        notes.append('d. Reassembly from the original HTML not run (use --full).')
dist = ROOT / 'dist' / 'out-on-parole.html'
if dist.is_file():
    ok(dist.read_bytes() == build.read_bytes(), 'dist/out-on-parole.html, the copy that gets deployed, is identical to the standalone.' if dist.read_bytes() == build.read_bytes() else 'dist/out-on-parole.html DIFFERS from the standalone: run npm run build.')

# 3. manifest and note
files = [p for p in ROOT.iterdir() if p.is_file() and p.name != MANIFEST]
for d in FOLDERS:
    files += [p for p in (ROOT / d).rglob('*') if p.is_file() and '__pycache__' not in p.parts]
files = sorted(files, key=lambda p: p.relative_to(ROOT).as_posix())
extra = [kept] + ([p for p in sorted((ROOT / 'dist').rglob('*')) if p.is_file() and 'workspace' not in p.relative_to(ROOT / 'dist').parts[:1] and not p.name.startswith('out-on-parole-project')] if (ROOT / 'dist').is_dir() else []) + [build]
files += extra
rows = [(p.relative_to(ROOT).as_posix(), p.stat().st_size, sha(p)) for p in files]
per = {d: sum(1 for r in rows if r[0].startswith(d + '/')) for d in FOLDERS}
env = len(rows) - len(extra)
head = [f'# Working environment, build output and latest standalone build · {label} · stages to {stage}',
        f'# {env} working-environment files in the root, {sum(r[1] for r in rows[:env]):,} bytes: ' + ', '.join(f'{d}/ {n}' for d, n in per.items()) + f', root {env - sum(per.values())}',
        f'# then: the original HTML in Older Builds/pre build 0.1a/ (assembly reads it), {len(extra) - 2} build-output files in dist/, and the standalone in the latest build folder.',
        '# node_modules/ (npm install), dist/workspace/ (the browsable copy of these same files) and the project zip in dist/ (it contains this list) are not listed.',
        '# Rebuilt by: npm run env:check', 'path\tbytes\tsha256']
(ROOT / MANIFEST).write_text('\n'.join(head + [f'{a}\t{b}\t{c}' for a, b, c in rows]) + '\n', encoding='utf-8')
if not problems:
    (LATEST / NOTE).write_text(f'''The latest build of Out on Parole - Palmera City.

File      {build.name}   (in this folder, beside this note)
Size      {build.stat().st_size:,} bytes
SHA-256   {sha(build)}
Label     {label}   (bottom corner of the title screen)
Stages    to {stage}

One file. Open it in a browser; it needs nothing else and no network.

It was packaged from the working environment in the folder above this one:
palmera.html ({(ROOT / "palmera.html").stat().st_size:,} bytes, SHA-256 {sha(ROOT / "palmera.html")[:16]}...) plus the assets in public/.
"npm run env:check" confirms the two still correspond and rewrites this note.

If this note is visible but the HTML file is not, the file browser is hiding
large files; the file is {build.stat().st_size / 1048576:.1f} MB. The same file can always be fetched
from the site: open /workspace/ for the whole workspace, or /out-on-parole.html
for this build alone.
''', encoding='utf-8')
print('\n'.join(notes))
big = [r for r in rows if r[1] > 4 * 1048576]
print(f'{MANIFEST}: {len(rows)} files listed ({env} working files, {len(extra) - 2} in dist/). Largest folder: edits/ with {len(list((ROOT / "edits").iterdir()))} entries. Files over 4 MB: ' + ', '.join(f'{a} ({b / 1048576:.1f} MB)' for a, b, _ in big if not a.startswith('dist/')))
if problems:
    print('\n'.join(['PROBLEMS'] + problems)); sys.exit(1)
print('OK: the working environment is complete and corresponds to the standalone build.')
