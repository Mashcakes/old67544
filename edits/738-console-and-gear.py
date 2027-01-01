# Keep the challenge, its bindings, and the existing item IDs and timing.
span695('#royal-gate{margin:auto;', '.debug-split{display:grid', '')
edit(286,'</style>',part('console738.css')+'\n</style>')
span695('royalGate.innerHTML=`<form', 'document.body.append(royalGate);', '''royalGate.innerHTML=`<form autocomplete="off"><header><span>${ic('key',21)}</span>Debug access</header><label id="royal-question" for="royal-answer"></label><input type="text" id="royal-answer" placeholder="Your answer" spellcheck="false" autocapitalize="off" autocomplete="off" autofocus><footer><button class="btn" type="button">Cancel</button><button class="btn primary" type="submit">Enter ${ic('right',16)}</button></footer></form>`;
''')
unique690("$('royal-question').textContent='what does the '", "$('royal-question').textContent='What does the '")
unique690("'Enable all cheats',()=>all(true),'small'", "'Enable all cheats',()=>all(true),'small primary'")
unique690('background:#30251f;border:1px solid #e6985f52','background:#10263882;border:1px solid #bbddea42')
unique690('color:#ffc496;font-weight:650;display:block', 'color:#f9dfb9;font-weight:650;display:block')
unique690('.mass542 small{font-size:12px;color:#d6bfad}', '.mass542 small{font-size:12px;color:#cfdee9}')
unique690('#panel.console371 .mass542 .btn:first-child{color:#21170e;background:#ffb780}', '')
unique690('color:#ffb887;background:#503123', 'color:#f8d9af;background:#f1c38419;box-shadow:inset 0 0 0 1px #f9d6a732')
# No gadget operation is modelled: the only player inputs are symbols and beats.
unique690("'Orbit token',58,'Reusable · unlocks Orbit challenges'", "'Compact tool kit',58,'Reusable · basic challenges'")
unique690("'Prism tile',145,'Reusable · for advanced symbol boards'", "'Diagnostic reader',145,'Reusable · advanced challenges'")
unique690("'Nova charm',245,'Reusable · for guarded circuits'", "'Service tablet',245,'Reusable · professional challenges'")
unique690("['Analog','Pulse','Twin signal','Prism']", "['Mechanical','Standard','Electronic','High security']")
unique690("'Trail constellation'", "'Tracker pattern'")
unique690("'Vault emblems'", "'Vault pattern'")
unique690("'Vault cadence'", "'Vault timing'")
unique690("'Give puzzle pieces'", "'Give challenge gear'")
unique690("'Find challenge pieces'", "'Workshop tools'")
unique690("'vehicle lock token witness ignition", "'vehicle lock gear witness ignition")
unique690("'containers transfer bag storage shelf fridge", "'challenge gear service tablet diagnostic reader compact tool kit witness containers transfer bag storage shelf fridge")
unique690('Orbit, Prism and Nova are reusable game pieces. Only pieces on you count toward a challenge.', 'Keep your gear on you for timing and memory challenges. You can reuse it.')
unique690('Carry challenge tokens with you.', 'Carry challenge gear with you.')
unique690("missing730(s).map(k=>ITEMS[k][0]).join(' and ')", "ITEMS[missing730(s)[0]][0]")
# Show one current equipment prompt rather than a repeated shopping list.
span695('function strip730(stages){','function missingLink730(stages){','''function strip730(stages){
 if(!stages.length)return '';
 const rows=stages.map((s,i)=>`<div><b>${i+1}</b><strong>${esc(s.name)}</strong><span><small>${task730(s)}</small></span></div>`);
 const need=stages.flatMap(missing730)[0],gear=need?ITEMS[need][0]+' required':stages.some(s=>s.items.length)?'Gear ready':'No gear needed';
 return `<div class="strip730">${rows.join('')}</div><div class="gear738 ${need?'gold':'good'}">${ic(need?'tool':'check',16)}${esc(gear)}</div>`
}
''')
