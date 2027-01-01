# Beta AE 0.1B 105 · voices, layered laundry and inventory mosaic

[Request](../PROMPTS.md#build-105--voice-consistency-layered-laundry-and-inventory-mosaic). Stages 789–792. Folder 103 preserves build 104. Standalone: `out-on-parole.html`. Earlier build-81 passes remain on hold.

- 789: Automatic and legacy default speech now use the Palmera Central path for dialogue, NPCs and broadcasts. TV, live spots, dubbed lines and radio hosts use the same generator and voice shaping, with individual registers and the existing audio controls. Timed lines fit their cuts. Explicit regional choices remain available.
- 790–791: Outfits retain their copy IDs; each layer has its own inventory ID for wear, odor, moisture, stains, repairs and laundry. Empty pockets before washing. Clean, dry foldable garments take half their fabric volume and use smaller grid footprints where possible. New characters start with background-specific outfits and spare layers; loading a save does not reissue the starter wardrobe.
- 792: The inventory camera resolves opaque mosaic cells over the transparent avatar, clears the old render when clothes change and retains the in-world filter.

**[VERIFIED]** Desktop and touch Chromium: `careChecks791.py`, `cityChecks349.py` and `cutChecks569.py`. Also checked a custom new character through reload, a previous save with an unchanged manual slot, an eight-piece mixed wash, stain treatment, mending, and the mosaic while changing clothes. The hosted source and standalone both produced audio for 333 broadcast samples; matched preview and NPC sample data for the same voice settings. Device voice choices depend on locally installed voices. No external speech service was added.
