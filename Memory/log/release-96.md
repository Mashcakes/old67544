# Beta AE 0.1B 96 · audit through 751

[Request](../PROMPTS.md#build-96--walking-wheel-motion-and-night-instruments-audit). Folder 94 preserves the source, standalone and note for build 95. The public file is still `out-on-parole.html`. The earlier build-81 passes remain on hold.

- **749 · Movement.** Five additional walking styles, two greeting styles, an optional walking pace, and reactions to fatigue, stress, weather and nearby activity. Try **Appearance → Motion & voice** or **Movement** in the wardrobe. Jog remains the default. The same previews are available under **Identity & voice** in Debug.
- **750 · Wheel travel.** The wheels follow signed travel through turns, braking and reverse. Displayed spoke motion is filtered separately from physical travel to reduce apparent reversal at speed. Cabin and exterior steering use the same input. The driving inspector shows front-wheel angles and rim blur.
- **751 · Instruments.** Kept each instrument layout and daytime lighting. Gear and warning lights follow the existing dusk transitions. Digital faces also illuminate speed units and the full energy gauge. Pump and battery symbols distinguish fuel from charge and turn amber at low reserve. Pedal-only vehicles retain the stamina label.

**Checks.** `motionChecks749.py` passed movement and preview, 1,568 wheel samples at 24–120 Hz, camera changes, day/night instrument transitions, key handoff, recovery and title reload. `hudChecks682.py` passed 160 desktop and touch views. The older sport-mode and grip assertions in `dialChecks644.py` and `balanceChecks538.py` also fail on the archived build 95. These were not changed. Chromium emulation is not a physical mobile GPU test.
