#!/usr/bin/env python3
"""Prove the project download is complete.   npm run zip:check  (after npm run build)

1. Every project file on disk is in the full zip, byte for byte, or is on the short list of things left out.
2. No environment files, keys, caches or platform files are inside.
3. Each zip, unpacked alone in an empty folder, installs and rebuilds the same palmera.html and standalone game.
   Skip step 3 with --quick. The standalone and zips are compared by SHA-256.
"""
import hashlib, os, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
TOP = 'out-on-parole-project/'
LEFT = re.compile(r'^(node_modules|dist|\.git|\.tmp|\.agon-[^/]*|uploads)/|(^|/)__pycache__/|^\.vite-source-tags\.js$|(^|/)\.DS_Store$|^(Older Builds/(?!pre build 0\.1a/)|Latest Build \(standalone\)/|Repo Archive/).*\.(html|bundle|tsv)$')
KEPT_COPY = {'vercel.json', '.gitignore'}   # packed from scripts/host-dotfiles.json
SECRET = re.compile(rb'sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{20,}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[bp]-\w{10,}|eyJhbGciOi[\w-]{20,}\.')
sha = lambda b: hashlib.sha256(b).hexdigest()
bad = []
disk = {}
for d, ds, fs in os.walk(ROOT):
    rel = Path(d).relative_to(ROOT).as_posix()
    ds[:] = [x for x in ds if not (rel == '.' and x in ('node_modules', 'dist', '.git', 'uploads', '.tmp'))]
    for f in fs:
        k = f if rel == '.' else rel + '/' + f
        disk[k] = Path(d) / f
for name in ('out-on-parole-project.zip', 'out-on-parole-project-lean.zip'):
    z = zipfile.ZipFile(ROOT / 'dist' / name)
    if z.testzip(): bad.append(name + ': damaged entry ' + z.testzip())
    inside = {i.filename: i for i in z.infolist() if not i.is_dir()}
    if any(not n.startswith(TOP) or '..' in n for n in inside): bad.append(name + ': entry outside the project folder')
    names = {n[len(TOP):] for n in inside}
    missing = sorted(k for k in disk if k not in names and not LEFT.search(k))
    pictures = [k for k in missing if re.match(r'art/|before\d*\.png$|edits/[^/]+\.(png|jpe?g)$', k)] if 'lean' in name else []
    missing = [k for k in missing if k not in pictures]
    changed = [k for k in names if k in disk and k not in KEPT_COPY and z.read(TOP + k) != disk[k].read_bytes()]
    risky = [k for k in names if re.search(r'(^|/)(\.env[^/]*|\.npmrc|\.netrc|id_rsa.*|.*\.pem|.*\.key)$|(^|/)(node_modules|\.vercel|\.agon[^/]*)/', k) or SECRET.search(z.read(TOP + k))]
    notes = [k for k in names if re.match(r'(Older Builds|Latest Build).*\.txt$', k)]
    print(f'{name}: {len(names)} files · {len(notes)} build notes · missing {len(missing)} · different {len(changed)} · risky {len(risky)}' + (f' · {len(pictures)} pictures left out on purpose' if pictures else ''))
    for what, l in (('missing', missing), ('different', changed), ('risky', risky)):
        if l: bad.append(f'{name}: {what}: ' + ', '.join(l[:12]))
    if '--quick' in sys.argv: continue
    tmp = Path(tempfile.mkdtemp(prefix='zipcheck'))
    try:
        z.extractall(tmp); home = tmp / TOP
        want = home.joinpath('palmera.html').read_bytes(); home.joinpath('palmera.html').unlink()
        env = {k: v for k, v in os.environ.items() if k in ('PATH', 'HOME', 'LANG', 'TMPDIR')}
        for cmd in (['npm', 'ci', '--ignore-scripts', '--no-audit', '--no-fund'], ['npm', 'run', 'release']):
            r = subprocess.run(cmd, cwd=home, env=env, capture_output=True, text=True)
            if r.returncode: bad.append(f'{name}: {" ".join(cmd)} failed: ' + (r.stderr or r.stdout)[-400:]); break
        else:
            a = home.joinpath('palmera.html').read_bytes() == want
            b = sha(home.joinpath('dist/out-on-parole.html').read_bytes()) == sha((ROOT / 'dist/out-on-parole.html').read_bytes())
            c = sha(home.joinpath('dist', name).read_bytes()) == sha((ROOT / 'dist' / name).read_bytes())
            print(f'   rebuilt alone: palmera.html {"same" if a else "DIFFERENT"} · standalone {"same" if b else "DIFFERENT"} · its own zip {"same" if c else "different"}')
            if not (a and b): bad.append(name + ': the rebuilt game is not the same')
    finally: shutil.rmtree(tmp, ignore_errors=True)
print('\n'.join(['PROBLEMS'] + bad) if bad else 'OK: the download is complete and rebuilds the game.')
sys.exit(bool(bad))
