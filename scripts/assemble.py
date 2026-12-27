#!/usr/bin/env python3
"""Assemble palmera.html.  Run from anywhere:  python3 scripts/assemble.py  (or: npm run assemble)

edits/assemble.py is the repo's own script and is left exactly as it is. It
expects the original HTML, 1797255460527_aml1ovxpi.html, in the workspace root.
That file is kept in "Older Builds/pre build 0.1a/". This wrapper lends it to
the root for the length of the run and takes it away again, even if assembly
stops on an error.
"""
import shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NAME = '1797255460527_aml1ovxpi.html'
KEPT = ROOT / 'Older Builds' / 'pre build 0.1a' / NAME
LENT = ROOT / NAME

if not KEPT.is_file():
    sys.exit(f'Missing the original HTML: {KEPT}')
if LENT.exists() and LENT.read_bytes() != KEPT.read_bytes():
    sys.exit(f'{NAME} in the workspace root differs from the kept copy. Remove it, or decide which one is right, then run again.')
lent = not LENT.exists()
if lent:
    shutil.copyfile(KEPT, LENT)
try:
    code = subprocess.run([sys.executable, 'edits/assemble.py'], cwd=ROOT).returncode
finally:
    if lent:
        LENT.unlink(missing_ok=True)
sys.exit(code)
