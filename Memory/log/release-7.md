# Build 7 · release verification

**[VERIFIED 2026-12-19]** `npm run env:check -- --full` found 342 numbered scripts. Scratch reassembly, offline packaging, unpacking and the comparison with `dist/out-on-parole.html` were byte-identical. The hosted source and offline labels both read `Version Beta AE 0.1A 7`. `npm run memory` indexed 64 passes, 335 stage rows and 48 next steps. `Memory/tools/requests.py` retained all 82 older asks.

The current play paths are in `../HANDOFF.md`. See `stages-299-onward.md` for individual checks and exceptions. The build check is not a claim that every street route succeeds; the next regression is 356b.
