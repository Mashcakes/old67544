#!/usr/bin/env python3
"""Rebuild Memory/REQUESTS.md: every ask in the older prompt history, set beside what the
log records and what can be seen in the current build.

    python3 Memory/tools/requests.py        (or: npm run memory)

The list of asks (ASKS below) is curated by hand from Memory/sources/. Everything else
is read fresh: stage titles, estimates and "remaining" text from Memory/log/, and a
plain text search of palmera.html. Edit ASKS, never the generated file.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LOG = ROOT / 'Memory' / 'log'
MARK = '<!-- verbatim below this line -->'
game = (ROOT / 'palmera.html').read_text(encoding='utf-8')

# stage -> latest (title, est, delivered, remaining, file, pass title)
stages = {}
order = lambda p: (0 if 'onward' in p.name else 1, -int(re.search(r'stages-(\d+)', p.name).group(1)))
for f in sorted(LOG.glob('stages-*.md'), key=order):
    lines = f.read_text(encoding='utf-8').split('\n')
    cur = ''
    for l in lines[lines.index(MARK) + 1 if MARK in lines else 0:]:
        if l.startswith('#'):
            cur = l.lstrip('# ').strip()
        m = re.match(r'^\| (\d+)[a-z]?(?: / [\w ]+?)?(?: · ([^|]+?))? \| ([^|]*?) \| (.*)\|\s*$', l)
        if m and int(m.group(1)) not in stages:
            cols = [c.strip() for c in m.group(4).split(' | ')]
            stages[int(m.group(1))] = dict(title=(m.group(2) or '').strip(), est=m.group(3).strip(), remaining=cols[-1] if len(cols) > 1 else '', file=f.name, sec=cur)

# (prompt number, the ask in plain words, stages that answer it, text to look for in the build)
ASKS = [
 (1, 'Mirror reflections and view angles accurate', [207, 213], r'Look in mirror'),
 (1, 'The game downloaded from the main menu is complete and runs on its own', [206], r'palmera-offline'),
 (1, 'TV, film, radio, dialogue, voice and music generation more natural and varied', [204, 208, 210, 211], r'Open Lines'),
 (1, 'Live TV has ad breaks', [208], None),
 (1, 'Posters and stills for shows made from actual gameplay, different each playthrough', [209], None),
 (2, 'Enter the house from the garage', [212], r'Home garage'),
 (2, 'Music controls pause and play as they would in real life', [211], r'Soundwave'),
 (2, 'Reflections were facing the wrong way; fix point of view and field of view', [213], None),
 (2, 'Food-order clone app more realistic', [214], r'QuickCart'),
 (2, 'Apps, operating systems and devices look like real-life clones, with variety', [225, 230, 238, 270], r'Control Center'),
 (2, 'Field of view for player and NPCs', [213], None),
 (3, 'Garage size, cars and interior match the house and its garage doors', [216], None),
 (3, 'Focus driving fatigue realistic for city scale and skill; mode changes apply on Resume', [215, 229, 234, 313], r'Driving Focus'),
 (3, 'Laundry cheats in the debug menu', [218], r'cheats218'),
 (3, 'Laundry depth: machines, detergents, fabrics, dry times', [218], None),
 (3, 'Build and buy mode inside and outside; fix cupboards, porches, sidewalks, lawns', [217], None),
 (3, 'Light switches', [217], None),
 (3, 'Call emergency services by phone; work out who is responsible for crimes and accidents, for player and NPCs', [219], r'Emergency SOS'),
 (3, 'Turning music or Roomtone voices off also turns them off in films and TV', [215, 222], None),
 (3, 'No director controls when watching; only in the directing job', [215, 224], r'Directing'),
 (3, 'Visual bugs and camera angles in play, menus and scenes', [223, 276], None),
 (3, 'Sound design for clothes, shoes, surfaces, UI, crowds; not repetitive', [221], None),
 (3, 'Medical treatment realistic: no crutches and diagnosis over the phone', [220, 319, 320], None),
 (3, 'Movement no longer cancels actions', [215, 157, 159], None),
 (3, 'Parole app: removable and sensibly named when not playing a parole mode', [219], r'CaseLink'),
 (4, 'Calendar shows month and day, not day numbers', [227], None),
 (4, 'Post-it notes and items on fridges and desks', [228, 233, 267], r'Jotpad'),
 (4, 'More app, program, OS and game clones', [230, 231, 236], r'Playbay'),
 (4, 'Focus driving fatigue times and distances limited realistically', [229, 234], None),
 (6, 'Camera usable with the car stopped, and more as a passenger', [237], None),
 (6, 'Remove unimmersive phone apps such as inventory', [238], None),
 (6, 'Cooking and crafting as real activities and jobs', [239, 240], None),
 (6, 'Head hair grows and can be styled', [241], r'regrowth|grow241|length241'),
 (6, 'Dates shown the way each OS and device shows them, with weekday and year', [238, 227], None),
 (6, 'All generated images come from in-game objects, never real life', [239, 209], None),
 (7, 'Frame rate, stutter, save speed and memory leaks improved without breaking or removing anything', [243, 147, 139], None),
 (7, 'Homes with several floors; floor plans that match the exterior and neighbourhood', [246, 257, 264, 302], None),
 (7, 'Geography, ecosystems, vegetation, animals', [258, 259, 310, 324, 326], None),
 (7, 'Changing clothes simulated properly, not curtains; no clean outfit; toilet', [245, 285, 304, 328], None),
 (7, 'Saves keep moods, needs and money exactly', [242], None),
 (7, 'Do by hand what is usually automatic, without losing the automation (sit, then choose the TV)', [244], None),
 (8, 'NPCs live full lives; nobody walks the same street all day', [250, 322, 323], None),
 (8, 'Pawn shops buy and sell what a pawn shop would', [249, 256], r'Pawn'),
 (8, 'Vehicle interiors: misplaced rods, parts appearing with door animations', [251], None),
 (8, 'Clothing: no unisex items when a gender is chosen; better store and dressing UI', [248, 255], r'Unisex'),
 (8, 'Buses stop driving through other vehicles and carry real NPC riders on real routes', [252, 253, 254, 278, 279, 340], None),
 (9, 'Smaller, tested save system: a clone zip format with its own extension, `.identity` parts inside, old formats still importable', [260, 261, 265], r'\.identity'),
 (9, 'Floor planning, architecture, construction and demolition as apps and services', [262, 263, 264], r'Plumbline'),
 (10, 'Notes: access, upload, stickies on objects', [267, 268], None),
 (10, 'Desktop depth: a Linux clone, modular PCs, laptops, browser, games', [269, 270], r'Fernix'),
 (10, 'Website endings changed from .pcity to clone domains (.cap .job .hub .ass .state .uni .war .fax .geek)', [266], r'[a-z]\.cap\b'),
 (11, 'PalmZip renamed to something of this universe, such as a .bag file', [265], r'\.bag\b'),
 (12, 'Remove the pinned quest and GPS panel; jobs and quests appear as reminders only if the player sets them', [271, 272], None),
 (12, 'Quests only in parole and hard modes, and only through planning', [273], None),
 (12, 'Remove the enter-car animation and model swap for ordinary cars; getting in must not be tedious', [275], None),
 (12, 'TV anchors and actors keep their heads and details when not speaking', [274, 276], None),
 (13, 'Calendar notifications sit under the bag or bottom middle, out of the way', [283], None),
 (13, 'The character walks to the car door to get in and out', [284], None),
 (13, 'Mosaic for unclothed actions improved', [285], None),
 (13, 'Character model changing before entering a ride fixed', [284], None),
 (13, 'Driver-mode clone (phone in the dashboard)', [287], r'DashPlay'),
 (13, 'Road line, markers and waypoint overlay back as settings, off by default', [286], None),
 (13, 'Fire, fire department, emergency contacts and jobs', [288, 289], r'Station 4'),
 (13, 'Damage and destruction of things in the world', [290], None),
 (14, 'Reminders and alarms, recurring or not, like the real apps', [291, 292, 306, 307], None),
 (14, 'Cloud storage plans, pricing and limits like the real ones', [293, 277], r'Nimbus'),
 (14, 'Live TV volume and dialogue controls', [294], None),
 (14, 'Wheels and tyres; wheels that stopped turning', [295], None),
 (14, 'Police systems, traffic stops, road blocks', [296, 321, 338, 339, 341, 342], None),
 (14, 'Public holidays on US dates under clone names; they affect apps, ads, TV, stores, police; decorate and attend', [297, 298], r'Liberty Day'),
 (15, 'More frame-rate work and tests for leaks, stutter and drops', [243], None),
 (16, 'All generated voices and dialogue off by default (work on them continues)', [299], None),
 (16, 'A laptop does not replace the desktop; devices are separate objects with their own uses', [300, 301], None),
 (16, 'Home interiors, walls, doors and layouts that fit 2026 USA housing', [302, 303], None),
 (16, 'Privacy mosaic as an overlay, not an object; undressing glitches in the shower', [304], None),
 (16, 'Social media and messages behave like the real apps, with their ecosystem limits', [305], None),
 (17, 'Map, city and road layout overhauled on real geography and planning', [309, 310, 311, 312], None),
 (17, 'A reminder can also be an alarm; more reminder types for jobs and routine things', [306, 307], None),
 (17, 'Planner has its own purpose instead of repeating Calendar, Clock and Reminders', [308], r'Planner'),
 (18, 'Mosaic looks like a camera effect, not something worn', [328], r'develop328'),
 (18, 'Bathrooms: fixtures, layouts, interactions', [329, 330, 331, 332, 333], None),
 (19, 'During the mosaic, the clothing layer is switched off and a base model switched on, seamlessly', [334], r'layers334'),
]
NOTE = {
 2: 'Standing tail only differs by one character from prompt 1.',
 5: 'No new asks. Work recorded for it: the pass for stages 232–236.',
 15: 'Mostly a shorter form of prompt 14.',
 20: 'No new asks. Nothing in the log is tied to it; **[UNKNOWN]** what was built for it.',
}
pct = lambda s: int(s[:-1]) if re.fullmatch(r'\d+%', s) else None
short = lambda s, n: s if len(s) <= n else s[:n - 1].rstrip() + '…'

out = ['<!-- generated by Memory/tools/requests.py · edit the ASKS list there, not this file -->\n',
 '# Requests ledger · what was asked, what the notes say, what the build shows\n',
 'Each row is one ask from the older prompt history (`Memory/sources/`, quoted in `PROMPTS.md` as "Older prompt history"). Three different things are kept apart on purpose:\n',
 '- **Asked** is history. **[RECORDED]** the owner wrote it; it says nothing about whether it was done.',
 '- **The log says** is the project\'s own estimate for the stages that took the ask on. **[RECORDED]**, not rechecked. The match between an ask and a stage is **[INFERRED]** from the subject; no note ties them together.',
 '- **In the build** is a plain text search of today\'s `palmera.html` for a name that belongs to that feature. **[VERIFIED]** each time this file is rebuilt, and only as "the code is there". It does not show the feature works or matches the ask.\n',
 'Nothing here was play-tested for this ledger. An ask counts as open until someone tests it against the owner\'s words.\n']
summary = []
by = {}
for a in ASKS:
    by.setdefault(a[0], []).append(a)
for n in range(1, 21):
    rows = by.get(n, [])
    out.append(f'## Prompt {n}' + (f' · stages {min(min(r[2]) for r in rows if r[2])}–{max(max(x for x in r[2] if x < 337) for r in rows if r[2])}' if rows else ''))
    if n in NOTE:
        out.append(NOTE[n] + '\n')
    if not rows:
        out.append('')
        continue
    out += ['', '| Asked | Stages (latest estimate in the log) | Lowest | In the build | What the log still lists as open |', '| --- | --- | ---: | --- | --- |']
    for _, ask, st, pat in rows:
        known = [(s, stages[s]) for s in st if s in stages]
        ests = [pct(v['est']) for _, v in known if pct(v['est']) is not None]
        low = min(ests) if ests else None
        cell = ', '.join(f"{s} {v['title'] or '(untitled)'} {v['est']}" for s, v in known) or 'none found'
        hits = len(re.findall(pat, game)) if pat else None
        seen = '—' if pat is None else (f'code present ({hits})' if hits else '**not found**')
        rem = next((v['remaining'] for s, v in known if v['remaining'] and v['remaining'] not in ('Not recorded.',)), '')
        out.append(f"| {ask} | {cell} | {str(low) + '%' if low is not None else '?'} | {seen} | {short(rem, 230).replace('|', '/') or '—'} |")
        summary.append((n, ask, low, st, seen))
    out.append('')
weak = sorted([s for s in summary if s[2] is not None and s[2] <= 65], key=lambda s: s[2])
out += ['## Asks whose weakest stage is at 65% or less\n', 'By the log\'s own estimates **[RECORDED]**. These are the first candidates for focused stages; `PLAN.md` groups them.\n',
        '| Lowest | Prompt | Asked | Stages |', '| ---: | ---: | --- | --- |']
out += [f"| {s[2]}% | {s[0]} | {s[1]} | {', '.join(map(str, s[3]))} |" for s in weak]
missing = [s for s in summary if s[4] == '**not found**']
out += ['', f'## Totals\n', f'{len(ASKS)} asks from 20 prompts. {len(weak)} have a stage at 65% or less. {sum(1 for s in summary if s[4].startswith("code"))} of the {sum(1 for s in summary if s[4] != "—")} that were searched for have their code present; {len(missing)} were not found.']
(ROOT / 'Memory' / 'REQUESTS.md').write_text('\n'.join(out) + '\n', encoding='utf-8')
print(f'{len(ASKS)} asks; {len(weak)} weak; searched-and-missing: {[m[1][:40] for m in missing]}')
