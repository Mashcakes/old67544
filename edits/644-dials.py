# The car panel: instruments that suit the car, and a US speed limit sign.
def swap644(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(2423,part('dials644.js'))
edit(286,'</style>',part('dials644.css')+'\n</style>')
swap644('paint147(\'speed\',`${dashTop77(c)}${driveBadges(c)}<span class="road-limit ${abs(c.s)*3.6>localLimit(c)+.2?\'bad\':\'\'}">${speedNumber(localLimit(c))}</span><strong>${speedNumber(abs(c.s)*3.6)}</strong> <small>${speedUnit()} · ${gearText(c)}</small><div class="between tiny"><span>${footPowered(c)?\'Energy\':electric(c)?\'Charge\':\'Fuel\'} ${Math.round(footPowered(c)?p.bio.stamina:c.fuel)}%</span><span>${Math.round(c.hp)}% HP</span></div>${meter(c.hp,c.hp<30?\'var(--red)\':\'var(--green)\')}${atWheel()?(modeName478(c)?`<div class="limiter-row off${easy505(c)?\' easy508\':\'\'}"><i></i><span class="mode504${mode502(c)===\'normal\'&&!isOpenRide(c)?\' easy505\':sporty478(c)?\' hot\':\'\'}">${esc(modeName478(c))}</span></div>`:\'\'):\'\'}`);',"carPanel644(c);")
