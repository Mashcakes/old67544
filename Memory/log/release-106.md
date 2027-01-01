# Beta AE 0.1B 106 · device themes and TV scrolling

[Request](../PROMPTS.md#build-106--device-themes-and-tv-streaming-navigation). Stages 793–794. Folder 104 preserves build 105. Standalone: `out-on-parole.html`. Earlier build-81 passes remain on hold.

- 793: Game dialog styling was overriding app headers and fields, including inside desktop windows. Restored native colors and control contrast, including Vylo’s masthead and single destination field. Ride and delivery maps follow the device appearance. No changes to routing, stored preferences or save format.
- 794: The TV cabinet clipped Beacon’s scrolling panel. Only the guide now scrolls inside the cabinet, keeping its bar and speaker rail fixed. Beacon, GameDay and Soundwave scroll on the app surface. Season changes keep the new episode list within reach, and Back restores the previous viewport.

**[VERIFIED]** Chromium desktop and touch: `displayChecks794.py` and `screenChecks.py`. Also exercised Beacon on phone and desktop, both HUD skins, light/dark phone controls, WinBox, MacFruit, Chroma and Fernix windows, narrow portrait and short landscape sets, wheel, touch, keyboard and playback. `cloudChecks376.py`, `shadeChecks.py` and `cutChecks569.py` passed. No physical-device testing.

**[LIMITS]** Two older unrelated checks still stop at the same expectations as build 105: `deviceChecks.py` expects a download button while the depleted phone shows charging options, and `deskChecks352.py` expects 254 business locations rather than 257. Neither system was changed.
