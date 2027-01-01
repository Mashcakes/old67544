# One unlock rule, including the older Life > Rewards route. Earned perks
# stay with the household member; scores are milestones, never currency.
unique690('function redeem677(k){',part('earn782.js')+'\nfunction redeem677(k){')
unique690('const d=PERKS[k];if(!d||perk(k)||p.xp<d[1])return false;', 'const d=PERKS[k];if(!d||perk(k)||p.xp<d[1]||lock782(k))return false;')
unique690('p.xp-=d[1];p.perks.push(k);hudTimer=0;', "p.xp-=d[1];p.perks.push(k);if(k==='endless782')p.road90=null;hudTimer=0;")
region711(' const cards=Object.entries(PERKS).map(([k,[label,cost,effect]])=>{', ' return `<div class="hello677"><h2>Perks</h2>', ' const cards=cards782(o);\n')
unique690('keeps these perks. They cost aspiration points, not score.', 'keeps these perks. Reach each score milestone, then spend points. Score is never spent.')
unique690("${Object.entries(PERKS).map(([k,d])=>tile('spark',d[0],d[2],()=>{if(redeem677(k))redraw(true)},tag(perk(k)?'Owned':d[1]+' pts',perk(k)?'good':'gold'),perk(k)||p.xp<d[1])).join('')}", "${ladder782.map(([k])=>{const d=PERKS[k],lock=lock782(k);return tile('spark',d[0],d[2]+(lock?'<br>'+lock:''),()=>{if(redeem677(k))redraw(true)},tag(perk(k)?'Owned':numbers677(d[1])+' pts',perk(k)?'good':'gold'),perk(k)||!!lock||p.xp<d[1])}).join('')}")
unique690("if(k==='hygiene')v*=trait('neat',a)?.76:1;", """if(k==='hygiene')v*=(trait('neat',a)?.76:1)*(perk('tidy782',a)?.95:1);
if(k==='water'&&perk('sip782',a))v*=.96;
if(k==='fun'&&perk('play782',a))v*=.93;
if(k==='energy'&&perk('pace782',a))v*=.92;
if(perk('cruise782',a))v*=.54;""")
unique690("*(perk('deal')?.85:1)*(relation('ray')", "*(perk('deal')?.85:1)*(perk('card782')?.96:1)*(relation('ray')")
unique690("*(perk('social')?1.25:1)*perceptionMult", "*(perk('social')?1.25:1)*(perk('chat782')?1.05:1)*perceptionMult")
unique690("*(perk('focus',a)?1.4:1)", "*(perk('focus',a)?1.4:1)*(perk('apprentice782',a)?1.09:1)")
unique690('function wheelRecord229(){', "function wheelRecord229(){\n if(perk('endless782'))return {time229:0,dist229:0,used:0,at:now(),rest229:false};")
unique690('const hours=Math.min([182,162,134,77,37][tier]', "const extension782=perk('endless782')?1e6:perk('tour782')?2:perk('road782')?1.18:1;\n const hours=extension782*Math.min([182,162,134,77,37][tier]")
unique690('const range=block*Math.min([13.5,12,10.4,6.5,3.5][tier]', 'const range=extension782*block*Math.min([13.5,12,10.4,6.5,3.5][tier]')
unique690('function chargeAttention(g,delta,dt=0){', "function chargeAttention(g,delta,dt=0){\n if(perk('endless782')&&g.kind==='gps'&&g.mode==='focus'){g.used90=0;g.focus215=(g.focus215||0)+delta;if(g.limit>56)g.fast215=true;return}")
unique690('function estimate90(g,forecast){', '''function estimate90(g,forecast){
 if(perk('endless782')&&g.mode==='focus')return '<section class="stamina90 forecast229"><div class="between"><strong>Driver focus</strong><b>∞ Unlimited</b></div><div class="load90"><i style="width:100%"></i></div></section>';''')
unique690("g.kind!=='gps'?'Focus · No mood cost':pace60(g).name", "g.kind!=='gps'?'Focus · No mood cost':perk('endless782')?'∞ Unlimited focus':pace60(g).name")
edit(286,'</style>',part('earn782.css')+'\n</style>')
