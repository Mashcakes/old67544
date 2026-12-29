# Inventory · where it is and where it is going

**[RECORDED] The goal, from the owner:** a realistic, item-based slot inventory. Eventually everything can be interacted with and picked up, clutter included; every usable surface and container has its own slots; clothes, equipment, pockets, wallets and their contents are slots too (money inside a wallet inside a pocket). Shortcuts such as the phone stay, as long as the thing is on you. Project Zomboid is the inspiration for this system only. Do not copy it.

## How it works

- **Counted goods** (stage 651). `G.inv`, drawers, trunks and floor piles are still `{item: number}`, because about a hundred places in the game read them. `G.slots651` only says *where* each stack sits. `kit651()` and `box651()` make places agree with counts whenever they are read. Change counts, never places.
- **Individual things** (stage 652). Anything that is *this one* and not *one of three* is an object in `G.slots651.objs` with an id, a type and a place `at`: `me:<person>:wallet|pocket:n|bag|hands`, a container key, or `floor|lot|x|z`. `ensure652()` makes your papers and keys from the records the game already keeps, and drops what no longer exists. New kinds of thing belong here.
- Files: `edits/slots651.js` (slots, screen, counted moves), `edits/things652.js` (objects, burglary, paying, weight, keys). Checks: `slotChecks651.py`, `thingChecks652.py`.

## Done

| Thing | State |
| --- | --- |
| Two hands, named pockets by outfit, bag cells; cells in drawers, shelves, table tops, cars, floor piles | Done (651) |
| Phone, wallet and cash as objects | Done (651); any cash amount since 652 |
| Resident ID, driver license, bank card | Done. In the wallet, a pocket, the bag, or left somewhere of yours. A stop asks for the license itself |
| Home keys, one key per car | Done. No key, no driving off in your own car. Locked out of home: someone inside, a locksmith, or the building manager |
| Paying from the wallet | Done, **off by default**: cash only; cash then card; card then cash. Needs the card in the wallet you carry |
| The worn bag | Done. Put it down with everything in it, hang it up, leave it in a trunk, put it on again |
| Glasses, watch, neck and ear pieces | Done. Off into a pocket or drawer, on again |
| Other people's homes and closed shops | Done. Drawers, fridge, shelves, tills and one wallet, the same until about ten days later. "Take valuables" is gone |
| Furniture and appliances | Done for one person's lift (about 86 lb at start, more with fitness). In both arms, put down, into a trunk if it fits, home, then sold or placed |
| Pickpocketing | Takes a wallet with the cash in it |
| Weight | Done for everything carried. Over a comfortable load: no running, then slower |

## Not done, in a sensible order

1. **Clothes as items with their own pockets.** An outfit is one number today; tops, trousers, jackets and hats must be split first.
2. **Counted goods as objects.** Two bottles are still "2 bottles". Needed for spoilage, half-used things and named books.
3. **What is in the hands** shown on the body for small items, needed to use them, dropped when hurt. Hands still share the bag's total litres.
4. **Stolen goods remember.** Pawn Kings does not ask, neighbours do not recognise their television, serial numbers do not exist. The mark is lost when a piece enters home storage.
5. **Break-ins at your home and car**, taking real things of yours; insurance; locks and alarms.
6. **Two people carrying** a sofa or fridge; a hand truck; a van's cargo bay.
7. Laptops and spare phones as movable objects (listed, not movable); bags inside bags.
8. Clutter: cups, plates, books and shop stock that belong to furniture.
9. Your own furniture is moved in Build mode, not by hand.
10. Papers, tickets and receipts; garage, mailbox and locker keys; other residents' own cash and keys.
11. Fridge, pantry and closet as one system with the shelves.
