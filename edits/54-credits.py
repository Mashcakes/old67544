# Beacon TV is shared. A performance and career belong to the actor, not
# the person who opened the app. Migrate only after all residents exist.
edit(1014,'g.modern=readModern();','g.modern=readModern();g.studio=readStudio54(g);')
edit(1092,'g.modern=readModern(raw.modern);','g.modern=readModern(raw.modern);g.studio=readStudio54(g,raw.studio,raw.modern?.web);')
edit(1580,',credits:int(x.credits,0,0,999),takes:list(x.takes,12)', '')
edit(1580,'function castingDesk43(){',part('credits54.js')+'\nfunction castingDesk43(){')
edit(1580,"w.takes.includes(o.key)?tag('Featuring '+esc(p.f.name),'good'):''",'billing54(o.key)')
edit(1580,'w.takes.includes(f.key)','production54(f.key)')
edit(1580,'w.credits++;','')
section(1580,'w.takes.unshift(f.key);','skill(data.answer?',"if(!fileRole54(f,payday))return;")
edit(1580,"pay(payday,'Beacon cast fee');",'')
edit(1580,'w.credits','screenCount54()')
for n in (1826,2179):edit(n,'web43().credits=Math.min(999,web43().credits+1);','addCredit54();')
section(1580,'hours=f.minutes/60*(1-start),r=rng(f.seed),',' const take={...f,actors,', 'hours=f.minutes/60*(1-start),actors=cast54(f);')
edit(286,'</style>','''.feature43 .bill54{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:8px;background:#10122372;font-size:13px;line-height:1.5;overflow-wrap:anywhere}.bill54 svg{flex:none;color:#ffc595}.feature43 .bill54 small{display:block;color:#f1e7e6;font:500 11px/1.5 Inter,sans-serif;letter-spacing:0}
</style>''')