# Beta AE 0.1B 101 · empty clothing stack

[Request](../PROMPTS.md#build-101--empty-clothing-stack-and-wardrobe-base). Stage 776 only. Folder 99 preserves build 100. Public standalone: `out-on-parole.html`. The earlier build-81 passes remain on hold.

**[VERIFIED] Cause.** With the outfit stowed and the last separate removed, the renderer still selected look 67 and a synthetic tank and shorts. The wardrobe's base mesh was gated on a separate manual action. This reproduced both on the live character and in the equipment preview, including after reload.

**[VERIFIED] Change.** The actual outfit and worn upper and lower layers now determine the empty state. When empty, the actor and equipment preview use the existing `core334` wardrobe model and camera mosaic. Accessories do not create a substitute shirt or shorts. The manual folded outfit remains distinct: inventory removal keeps the real pieces and their pocket contents wherever they were placed. Re-equipping from inventory works directly. The existing age and custody protections remain in force.

**[VERIFIED] Checks.** `CHECK_TIMEOUT=64000 python3 -B edits/cityChecks349.py` passed in Chromium for desktop transfers, touch Take off, both removal orders, masked actor and avatar, save/reload, direct re-equipping, restored pockets and the manual wardrobe, visitor and officer checks. Additional checks covered a new character starting in separates, removing all seven pieces to the ground, older save migration, household switching, accessories and three camera modes. Touch checks used browser emulation, not a physical phone.
