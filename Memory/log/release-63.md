# Release 63 · Beta OE 0.1A 63 · stages 627–629 · 2026-12-28

**Shipped without records and with its regression unfinished** (43 of 75 run, none failed). Written up during build 64, whose full regression covers this code.

## Done
- **627 police return.** Officers left on foot ran to your last position and stood there about 40 s with the car empty in the road. They now go back to the car and search in the direction you left. Two cars nose to nose back off. Units rejoin the lane they face.
- **628 pursuit policy and speeding.** A traffic offence is chased only while risk stays low; violent cases carry on. If you were identified, the charge arrives next morning. Up to about 5 mph over is let go. Warning or ticket depends on speed, record and how promptly you stopped.
- **629 farm hills.** The side hills lay on top of the older county ridge. They now start behind it.

## Sources, search summaries only
- California Vehicle Code 17004.7 (leginfo.legislature.ca.gov); PERF pursuit guide for the COPS Office (portal.cops.usdoj.gov).
- 68.6% of drivers stopped for speeding were ticketed: Bureau of Justice Statistics, 2008 survey. **Old figure.** The 2020 report gives about 43% ticketed and 43% warned for all traffic stops. The game is set near 69% for speeding.
- **Assumptions:** the 5 mph tolerance, the risk formula, the $320 charge.

## [VERIFIED]
`policeChecks627.py` passes. The four unresolved checks of release 62 all passed alone: they fail only when the machine is busy.
