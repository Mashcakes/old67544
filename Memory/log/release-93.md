# Beta AE 0.1B 93 · audit through 735

[Request](../PROMPTS.md#build-93--workshop-seats-and-exterior-stability-audit). The earlier build-81 passes remain on hold. Build 92's original source, standalone and note are in Older Builds, folder 91. The hosted game and `out-on-parole.html` use the same assembled source.

- **734 · Mod shops.** The car leaving street traffic is no longer treated as the driver getting out. The same character rides in, parks, previews work and can drive out without buying. The door animation runs on manual exit or after approval. A work order needs the actual keys, a clear door and a successful charge. On collection the driver boards before reversing. The driver-side camera, gear, reversing lamps and distance-based wheel motion follow the crossing. The workshop debug view identifies a seated driver.
- **735 · Facades.** The outdoor depth projection stays fixed when visibility changes. Meshes and close details use distinct switch-in and switch-out distances. Shutters have continuous backing; trim, glazing, lights and awning stripes no longer need to compete for the same surface. Frame statistics show mesh detail counts.

**Checks.** `edits/workshopChecks734.py` passed both bays at all five sites, driver draw count in each crossing phase, voluntary exit, boarding, blocked exit, cancellation, saving and loading while seated, pickup custody, touch handoff, a paid order through reload and collection, LOD thresholds and fixed-camera comparisons. Separate checks covered missing keys, replacement, interrupted payment, outside pickup and towing. `streetChecks370.street()` checked 560 generic fascia bounds, 453 retail signs and five dedicated shop fronts.

**Rendering limits.** Across 28 fixed views at 914 × 595, changing the visibility distance by 0.68 m produced 10,655 pixel changes of at least 18 RGB levels in build 92 and zero in 93. This tests depth stability in Chromium WebGL, not every GPU or all edge shimmer in motion.

**Packaging.** Hosted desktop and offline touch starts both showed build 93, with no external requests in the offline run. `Memory/tools/env_check.py --full` reproduced the source from 654 numbered edits and matched the standalone byte for byte.
