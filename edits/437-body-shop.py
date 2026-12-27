# One inspection from the road, Vehicles, the collision record and Tessa.
# The turntable borrows the film darkroom, not a second world or car save.
after(2105,part('inspection437.js'))
edit(286,'</style>',part('inspection437.css')+'\n</style>')
edit(1444,"if(el.querySelector('.loop418'))bind418(u);", "if(el.querySelector('.loop418'))bind418(u);if(u.id==='inspect437')bind437(u.arg);")
for n in [2101,2105]:
    edit(n,'${condition290(c)}${tireLink295(c)}','${condition290(c)}${bodyLink437(c)}${tireLink295(c)}')
edit(2105,'<div class="stack">${fitments44(c,allowed)}','<div class="stack">${bodyLink437(c)}${fitments44(c,allowed)}')
edit(2091,"<hr>${c.own?insuranceLink359('auto:'+c.id):''}","<hr>${bodyLink437(c,true)}${c.own?insuranceLink359('auto:'+c.id):''}")
edit(2091,"'grow',c.hp>=99||unsafe289(c)","'grow',c.hp>=100||unsafe289(c)")
edit(2105,' if(c?.hp<100)h+=condition290(c);', ' if(c?.hp<100)h+=condition290(c)+bodyLink437(c,false,r.side);')
edit(2105,'${[\'Front\',\'Rear\',\'Left side\',\'Right side\'][r.side]} · ${[\'Scrape\'',"${where437(r)} · ${['Scrape'")
edit(2105,'stroke-width="8" fill="none"/></svg>`', 'stroke-width="8" fill="none"/>${dot437(r)}</svg>`')
edit(2619,";flat(0,.024,0,w+.2,l+.09,'#3e3b45')", ";if(!c.bench437)flat(0,.024,0,w+.2,l+.09,'#3e3b45')")
edit(2105,'const label=plate62(c);if(sign<0)', 'const label=c.bench437||plate62(c);if(sign<0)')
edit(1551,'Drive controls → Tires shows pressure and tread by wheel.', 'Stop and open Drive controls → Body &amp; suspension to check the damage from each angle. Stand beside your own parked vehicle to fit a panel or realign a wheel. Tessa Respray handles full collision repairs. Drive controls → Tires shows pressure and tread by wheel.')