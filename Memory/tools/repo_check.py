#!/usr/bin/env python3
"""Check the repo archive, compare it with the working environment, and check edits/ for damage.

    python3 Memory/tools/repo_check.py          (or: npm run repo:check)
    python3 Memory/tools/repo_check.py --list   also print every file that is not identical

1. The archive: "Repo Archive/<CLONE>/" still holds every repo file, byte for byte,
   against Repo Archive/MANIFEST.tsv. Exit code 1 if not.
2. Working environment against the repo: identical, changed, truncated or missing.
   The repo keeps .js/.css/.glsl parts in edits/JS_CSS/; the working folder keeps
   them directly in edits/, where edits/assemble.py looks. They are matched by name.
3. The working edits/ folder on its own: empty files, Python that does not parse,
   JSON that does not load, images that do not decode, parts a script asks for
   that are not there.
Nothing is changed by this script.
"""
import ast, hashlib, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ARCH = ROOT / 'Repo Archive'
CLONE = 'old67544 @ 111860e'          # change these two lines after a resync
MANIFEST = 'MANIFEST.tsv'
MIRROR = ARCH / CLONE
if not (ARCH / MANIFEST).is_file():
    # The clone is kept only in some checkouts. Say so instead of crashing.
    print('Repo Archive/ is not in this checkout, so there is nothing to compare with. Not a fault in the project.')
    sys.exit(0)
rows = [l.split('\t') for l in (ARCH / MANIFEST).read_text(encoding='utf-8').splitlines()[1:] if l]
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
listing = '--list' in sys.argv

# ---- 1. the archive
bad = [p for h, n, p in rows if not (MIRROR / p).is_file() or sha(MIRROR / p) != h]
known = {r[2] for r in rows}
extra = sorted(str(p.relative_to(MIRROR)) for p in MIRROR.rglob('*') if p.is_file() and '.git' not in p.relative_to(MIRROR).parts and p.relative_to(MIRROR).as_posix() not in known)
print(f'1. Repo archive ({CLONE}): {len(rows) - len(bad)} of {len(rows)} files present and identical to the manifest.')
for p in bad:
    print('   MISSING OR CHANGED IN ARCHIVE:', p)
for p in extra:
    print('   not in the manifest (added to the archive by hand?):', p)
if (MIRROR / '.git').exists():
    try:
        head = subprocess.run(['git', '-C', str(MIRROR), 'rev-parse', 'HEAD'], capture_output=True, text=True).stdout.strip()
        dirty = subprocess.run(['git', '-C', str(MIRROR), 'status', '--porcelain'], capture_output=True, text=True).stdout.strip()
        print(f'   It is a git clone at commit {head[:7]}' + (', with no local changes.' if not dirty else ', WITH LOCAL CHANGES: it should have none.'))
    except OSError:
        print('   It is a git clone (git is not installed here, so the commit was not read).')

# ---- 2. working environment against the repo
MOVED = {'Latest Build (standalone)/asstra beta a4-1.html': 'Older Builds/3 - asstra beta a4-1 (stages to 336)/asstra beta a4-1.html'}   # superseded builds live in Older Builds/

def working(p):
    return MOVED.get(p) or ('edits/' + p[len('edits/JS_CSS/'):] if p.startswith('edits/JS_CSS/') else p)

same, moved, differ, cut, absent = [], [], [], [], []
for h, n, p in rows:
    w = ROOT / working(p)
    if not w.is_file():
        absent.append(p)
    elif sha(w) == h:
        (same if working(p) == p or p in MOVED else moved).append(p)
    else:
        a, b = (MIRROR / p).read_bytes(), w.read_bytes()
        (cut if len(b) < len(a) and a.startswith(b) else differ).append(p)
print(f'2. Working environment against the repo: {len(same)} identical at the same path, {len(moved)} identical but kept in edits/ instead of edits/JS_CSS/, {len(differ)} changed, {len(cut)} truncated, {len(absent)} missing.')
for label, group in (('TRUNCATED here', cut), ('MISSING here  ', absent), ('changed here  ', differ)):
    if listing or label[0] in 'TM' or len(group) <= 12:
        for p in group:
            print(f'   {label}: {working(p)}')
repo_edits = {working(p) for h, n, p in rows if p.startswith('edits/')}
only_here = sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / 'edits').rglob('*') if p.is_file() and p.relative_to(ROOT).as_posix() not in repo_edits)
print(f'   In the working edits/ but not in the repo: {only_here or "nothing"}')

# ---- 3. the working edits/ folder on its own
files = sorted(p for p in (ROOT / 'edits').rglob('*') if p.is_file())
problems = [f'empty file: {p.name}' for p in files if p.stat().st_size == 0]
text = {}
for p in files:
    if p.suffix == '.py':
        text[p] = p.read_text(encoding='utf-8')
        try:
            ast.parse(text[p])
        except SyntaxError as e:
            problems.append(f'Python does not parse: {p.name} ({e.msg}, line {e.lineno})')
    elif p.suffix == '.json':
        try:
            json.loads(p.read_text(encoding='utf-8'))
        except ValueError as e:
            problems.append(f'JSON does not load: {p.name} ({e})')
try:
    from PIL import Image
    for p in files:
        if p.suffix in ('.png', '.jpg'):
            try:
                Image.open(p).load()
            except Exception as e:
                problems.append(f'image does not decode: {p.name} ({e})')
    images = 'images decoded'
except ImportError:
    images = 'images NOT checked (Pillow is not installed)'
names = {p.name for p in files}
asked = set()
for p, t in text.items():
    if re.match(r'\d+-', p.name):
        asked |= set(re.findall(r"part\(\s*['\"]([^'\"]+)['\"]\s*\)", t))
problems += [f'a numbered script asks for a part that is not there: {n}' for n in sorted(asked - names)]
print(f'3. Working edits/ on its own: {len(files)} files, {sum(p.suffix == ".py" for p in files)} Python scripts parsed, {images}, {len(asked)} parts asked for by name. Problems: {len(problems)}.')
for x in problems:
    print('   ' + x)
sys.exit(1 if bad or cut or absent or problems else 0)
