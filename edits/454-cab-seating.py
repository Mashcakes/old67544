# A booking remembers a place, not an extra copy of the passenger. The
# driver's seat stays -1 in the rig. Only the passenger anchor moves rows.
after(2105,part('boarding454.js'))
edit(286,'</style>',part('boarding454.css')+'\n</style>')
edit(1091,'Object.assign(g.rideJob,readMeter105(trip));', 'Object.assign(g.rideJob,readMeter105(trip),{seat454:pickSeat454(typ,trip.seat454)});')
edit(2188,'0,1,2,3,5,6,7,14,15,27,28,31,32,33,34,36,37,38,41,42,44,46,47,48],comfortCars105=[3,5,6,14,27,28,32,33,34,41,42,46,47,48]', '0,1,2,3,5,6,7,14,27,28,31,32,33,34,36,37,38,41,42,44,46,47,49],comfortCars105=[3,5,6,14,27,28,32,33,34,41,42,46,47,49]')
edit(2188,'street77:true,stand77:waiting', 'street77:true,seat454:1,stand77:waiting')
edit(2425,'j=G.rideJob={carId:c.id,type,driver:', 'j=G.rideJob={carId:c.id,type,seat454:pickSeat454(type,o.seat454),driver:')
edit(2188,'${productRows106(o,v)}<div class="when106">','${productRows106(o,v)}${t?\'\':seatRow454(o)}<div class="when106">')
edit(2188,'${stageLine}${driver}${ride}${inCar&&cabin237()', '${stageLine}${driver}${ride}${seatRow454(j,inCar)}${inCar&&cabin237()')
edit(2188,"'Look for '+plate+'. Get in on the curb side.'", "'Look for '+plate+'. Use the rear curbside door.'+(j.seat454===-1?' Slide behind me once you’re in.':'')")
edit(1475,'body+`<div class="note ride-note">', 'body+(lift?seatRow454(o):atMeter77(o)?seatRow454(G.rideJob,true):\'\')+`<div class="note ride-note">')
edit(2425,'<p>${esc(rideLine61(j))}</p><div class="stack">','<p>${esc(rideLine61(j))}</p>${seatRow454(j,!!p.ride)}<div class="stack">')
edit(2188,'walk=at?dist(boardingSpot71(at,1),start)', 'walk=at?dist(boardingSpot71(at,1,true),start)')
edit(2188,'place=boardingSpot71(test,1);','place=boardingSpot71(test,1,true);')
edit(1169,'boardingSpot71({...g.end.here,type:c.type},1)', 'boardingSpot71({...g.end.here,type:c.type},1,true)')
edit(1169,'Object.assign(a,boardingSpot71(c,1))', 'Object.assign(a,boardingSpot71(c,1,true))')
edit(2105,'function boardingSpot71(c,side){', '''function boardingSpot71(c,side,back=rear454(c)){
 if(back){const q=curbSpot454(c,side);if(q)return q}''')
edit(2105,'const dest=boardingSpot71(c,side);','const dest=boardingSpot71(c,side,false);')
edit(2842,' let target=(kind===\'board\'||kind===\'drop\')?boardingSpot71(c,side):freeFoot(sideSpot(c,side)),isWalk=', ''' const rear=!wheel284&&(kind==='board'||kind==='drop')?rear454(c):0;
 const curb=rear&&curbSpot454(c,1);
 if(curb)side=1;
 let target=curb||((kind==='board'||kind==='drop')?boardingSpot71(c,side,rear):freeFoot(sideSpot(c,side))),isWalk=''')
edit(2842,' exchange={kind,c,wheel284,officer,side,target,', ' exchange={kind,c,wheel284,officer,rear454:rear,side,target,')
edit(2842,' c.s=0;c.ai=false;c.returnNav=null;c.doorSide=side;',''' if(rear)exchange.duration=(kind==='board'?1.87:1.78)+(rear===side?0:1.03);
 c.s=0;c.ai=false;c.returnNav=null;c.doorSide=side;''')
edit(2842,"  if(t>=.046&&!e.open130)","  const latch=latch454(e,t);\n  if(latch>=.046&&!e.open130)")
edit(2842,'if(t>=.95&&!e.shut130)', 'if(latch>=.95&&!e.shut130)')
edit(2842,"?swing71(t):cl(Math.min(t*5,(1-t)*5)","?swing71(latch454(e,t)):cl(Math.min(t*5,(1-t)*5)")
edit(2842,"else if(kind==='drop')finishTrip(c)","else if(kind==='drop')finishTrip(c,false,target)")
edit(2425,'function finishTrip(c,skip=false){','function finishTrip(c,skip=false,curb=null){')
edit(2425,'const t=freeFoot(boardingSpot71(c,c.doorSide||1))','const t=freeFoot(curb||boardingSpot71(c,c.doorSide||1))')
edit(2425,'let q=boardingSpot71(c,doorSide(c,1)||1),early=', 'let q=curb||boardingSpot71(c,doorSide(c,1)||1),early=')
edit(3147,'function rear428(c,s){return !!(c.rear428', '''function rear428(c,s){
 if(!watching&&c.doorSide===s&&c.door>.001&&(exchange?.c===c&&exchange.rear454||c.hire71))return true;
 return !!(c.rear428''')
edit(2105,'function sill251(f,e){','''function sill251(f,e){
 const back=e.rear454||(!e.wheel284&&e.c.hire71?1:0);if(back)return sill454(f,e,back);''')
edit(2617,'const {x,z,scale,eye}=entry||sitting62(c,f,s,cz)', 'const {x,z,scale,eye}=entry||anchor454(c,f,s,cz)')
edit(2617,'const rear=cd>2.28&&![4,11,12,17,18,29,40,43].includes(c.type);', 'const rear=rear454(c)||cd>2.28&&![4,11,12,17,18,29,40,43].includes(c.type);')
edit(2105,'const rear=cd>2.28&&![4,11,12,17,18,29,40,43].includes(c.type);', 'const rear=rear454(c)||cd>2.28&&![4,11,12,17,18,29,40,43].includes(c.type);')
edit(2617,' if(rear){\n  const r=cz+cd*.31;', ' if(rear&&rear454(c))bench454(c,w,cz,cd,trim);\n else if(rear){\n  const r=cz+cd*.31;')
edit(2105,' const heel=heelGain(f)*.01*(1-t),height=1.59-.39*t;', ' const heel=heelGain(f)*.01*(1-t),height=1.59-.39*t,back=seat===1?rear454(c):0;')
edit(2105,'ease:1,scale,phone,seat,sill,', 'ease:1,scale,phone,seat,sill,back,')
edit(2105,'depth:cl((cz-.36-hinge71', 'depth:back?cl((rearZ454(glass.cd)-.51)/scale,.41,.63):cl((cz-.36-hinge71')
edit(2617,'if((m.seat===1||beltOn(m.cab275))&&(!m.sill||m.sill.t>.968)){', '''const shoulder=m.back||m.seat;
 if((m.seat===1||beltOn(m.cab275))&&(!m.sill||(m.sill.progress??m.sill.t)>.968)){''')
for word in ['.206','.023','.223']:
 edit(2617,'m.seat*'+word,'shoulder*'+word)
edit(1550,'A picture uses a phone slot', 'On Vylo, choose the left or right back seat before boarding. In a street cab use the rear door on the curb side. A lift from a friend can be up front. A picture uses a phone slot')