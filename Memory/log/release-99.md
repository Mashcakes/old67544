# Beta AE 0.1B 99 · traffic and full-scale roads audit

[Request](../PROMPTS.md#build-99--traffic-and-full-scale-roads-audit). Folder 97 preserves build 98. Public file: `out-on-parole.html`. Build-81 passes remain on hold.

- **763–765.** Increased the world grid spacing from 132 to 160 metres. Widened streets and ramps and connected walking, vehicle doors, and the camera to the elevated road surface.
- **766–768.** Updated lane selection for NPCs and Auto Drive, passing and merging on divided roads, junction reservations and recovery for vehicles that stop making progress. A queue at a light is not itself a breakdown.

**Checks and limits.** Chromium checks recorded no failures in 56 lane-retention cases or 16 ramp approaches. The patrol response and booking checks passed. An older local-road test missed an indicator; mixed bus and emergency traffic at Salt Creek has not been exhaustively verified. These are game dimensions, not a certified road design. The standalone passed `npm run env:check`.
