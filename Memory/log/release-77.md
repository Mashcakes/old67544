# Release 77 · Beta OE 0.1A 77 · stage 651 · 2026-12-29

## Found first
Items were only counts. Bags, drawers and trunks had litres but no places; the phone, wallet and cash were not objects at all. A transfer screen between containers already existed (550) and is kept.

## Done
- **651 slots.** The inventory screen now shows hands, named pockets, wallet, bag cells and one container in reach. Tap a thing, then its new place; drag with a mouse; or use the buttons. One, half or all.
- Phone, wallet and cash are objects. A phone left behind cannot ring or be used; P then says where it is.
- Things on tables stand in their own cell, with a "Pick up from" prompt.
- Full list of what is done and what is not: [INVENTORY.md](../INVENTORY.md).

## [VERIFIED]
- `slotChecks651.py`: 1,500 random changes to items, clothes, bags and cash, after each of which places and counts agree; moves, swaps, furniture, floor; phone, wallet and cash left and fetched, with reloads; a stop without a license; damaged saves; real taps and drags at seven sizes.
- 28 related checks: 23 pass in the shared run, `benchChecks646`, `vaultChecks` and `routineChecks` when run alone. `coverageChecks358` and `readingChecks364` fail, and fail the same way on build 76.

## Limits
- Nobody played it by hand. Dragging is for a mouse; on touch it is tap and tap, or buttons.
- Using an item from the inventory takes one tap more than before (select, then Use).
- Pocket sizes are game values: one litre each. Moving a piece of furniture forgets the arrangement inside it, never the items.
- Selling or losing a car sends a phone, wallet or cash left in it to the home shelves.
