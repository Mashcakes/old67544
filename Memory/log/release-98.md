# Beta AE 0.1B 98 · dance floors and county edges audit

[Request](../PROMPTS.md#build-98--dance-floors-and-county-edges-audit). Folder 96 preserves build 97. Public file: `out-on-parole.html`. The earlier build-81 passes remain on hold.

- **759.** A dance pose now returns a transform, not a path. The front row stays available to the player and the other dancers keep their spots. Step, clap and turn with the club beat or let the character dance. Debug → Interiors shows the pads and who is joining.
- **760–761.** Adjusted the approaches at Juniper Cut and Old Tule Road, lane aprons, tree clearance, the farm drive and junction markings. Joined terrain strips around the farm and valley, extended the coast and used matching coastal limits for pedestrians and vehicles.
- **762.** The park homes use scheduled residents for doorstep visits, outdoor activity and occupied windows. Debug → Town lives links to their homes.

**Checks and limits.** Chromium passed the guest route, song, player position, staff and foot-contact checks in `interiorChecks383.dance()`. Sampled both floor orientations at Club Velvet, Rivet Hall, Sol Social Club and The Lyric, all 15 home assignments, the home locator and 20 views of road, hill and beach edges. Straight-line sidewalk probes still intersected some signposts; not every route or camera angle has been verified. No physical mobile GPU test.
