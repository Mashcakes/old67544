# Entry is a threshold operation like the home garage. The booking belongs
# to the original car, never a preview or the drive-in animation.
before(2423,part('intake710.js')+'\n'+part('room710.js'))
unique690(" if(shops646.includes(id)&&!p.lot)return show('reception701',{id});", " if(shops646.includes(id)&&!p.lot&&car())return approach710(car(),id);")
unique690(" if(distanceToLot(p,l)>9){toast('Move closer to the entrance.');return}", " if(distanceToLot(p,l)>9&&!(shops646.includes(id)&&front710(p,id))){toast('Move closer to the entrance.');return}")
unique690(" service:'counter@1,1 tools@0,0 tire@6,0 tire@7,0 bay@7,3 bench@1,5 drinks@10,0',", " service:'tools@0,0 bench@1,0 tire@3,0 counter@4,1 drinks@7,0 toilet@10,0 sink@9,0 wall@8,0,1 wall@8,1,1 door@9,1 wall@10,1',")
unique690(" paint:'bay@1,2 bay@6,2 bench@8,0 tire@3,0 tire@4,0 tire@5,0 tools@0,0 counter@7,6',", " paint:'tire@0,0 bench@1,0 tools@3,0 counter@4,1 shelf@7,0 toilet@10,0 sink@9,0 wall@8,0,1 wall@8,1,1 door@9,1 wall@10,1',")
unique690(' fs=restrooms381(l,fs);finish545(l,fs);',' if(shops646.includes(lot))for(const f of fs)if(f.i>=8&&f.j<2)f.wc381=true;\n fs=restrooms381(l,fs);finish545(l,fs);')
unique690("if(lot==='motorRoom212')return obstacle212(x,z,r);", "if(lot==='motorRoom212')return obstacle212(x,z,r);\nif((lot==='paint'||lot==='service')&&obstacle710(x,z,r,lot))return true;")
unique690('function room3(){\n if(inBay212())return motorRoom212();','function room3(){\n if(inBay212())return motorRoom212();if(inShop710())return room710();')
unique690(' if(inBay212()&&camMode!==1)return camMode===0?followBay212():overview216();',' if(inBay212()&&camMode!==1)return camMode===0?followBay212():overview216();\n if(inShop710()&&camMode!==1)return follow710();')
# Keep the different facades. Shut the walk-in door, too. Only a requested
# handover animates the shutter; its street-side collider stays in place.
unique690(' block(0,4.82,4.2,1,1.14,ink);', ''' block(0,h-.16,2.97,.24,3.16,'#365669');
 for(const s of [-1,1]){box(s*.746,.21,h-.016,1.32,2.69,.077,'#6894a4');box(s*.743,.88,h+.031,1.32,.085,.042,rib);box(s*.16,.94,h+.058,.05,.48,.076,stripe)}
 block(0,4.82,4.2,1,1.14,ink);''')
unique690('function lane701(q){', '''function lane701(q){
 if(q?.bay710){const {id,lane}=q.bay710,l=L[id],b=l.bay701;return {id,l,b,lane,door:b?.doors[lane-1],set:true,x:q.x,z:q.z,dx:0,dy:0}}''')
span695('function tick658(dt){', 'function aperture701(', '''function tick658(dt){
 for(const id of shops646)for(const d of L[id].bay701?.doors||[]){
  if(d!==roll710?.door&&d.open>0)d.open=Math.max(0,d.open-dt*.65);
  d.gate.gap701=0;d.gate.h=4.1
 }
}
''')
unique690('aperture701(d,b,serviceOpen(l))','aperture701(d,b,serviceOpen(l)&&!occupant710(id,b.doors.indexOf(d)+1))')
unique690('open&&k>.48?i?', 'open?i?')
span695('function apron701(c,dt){','function open658(c,tab=', '''function apron701(c,dt){
 const a=front710(c);if(!a||a.z>19||abs(a.dx)>4.5||cos(c.a)*a.b.face*Math.sign(c.s)<.64)return;
 const distance=a.z-a.door.front-CAR[c.type].l*.5;
 const cap=cl((distance-.68)*1.32,0,3.6);
 if(dt&&abs(c.s)>cap)c.s=Math.sign(c.s)*Math.max(cap,abs(c.s)-10*dt);
 if(!dt&&abs(c.s)<4.35)c.s=Math.sign(c.s)*Math.min(cap,abs(c.s));
 if(driving?.speed)cruiseOff()
}
function view701(c){return {c,yaw:PI+Math.sign(c.x)*.78,pitch:H>W?.338:.306,zoom:H>W?1.09:1}}
''')
span695('function prompt658(list){', 'const tabs658=', '''function prompt658(list){return prompts710(list)}
V.reception701=desk710;
function debug701(c,quick){return debug710(c,quick)}
''')
unique690('if(!watching&&!p.lot&&camMode!==1&&camera701(car()||p))return;','')
unique690("const inspection701=['bay658','watch702'].includes(current()?.id)&&!p.lot&&bay658?.c;\nif(inspection701)camera701(inspection701,bay658);", "const inspection701=inspecting710();if(!watching&&(inspection701||rolling710()))lens710(inspection701);")
unique690('draw701();if(!watching&&G.orders702?.length)workers702();','draw701();')
unique690('if(!lens121&&!watching&&((!p.ward||walking202()', 'if(!inspection701&&!rolling710()&&!lens121&&!watching&&((!p.ward||walking202()')
unique690('else if(!watching&&((!p.ward||walking202()', 'else if(!inspection701&&!rolling710()&&!watching&&((!p.ward||walking202()')
unique690('}else if(inBay212()){signs212()}else if(!inFacility()){','}else if(inBay212()){signs212()}else if(!inFacility()&&!inspecting710()&&!rolling710()){\nif(inShop710())labels710();')
unique690('const vehicleDrop=c=>c.showroom?0:', 'const vehicleDrop=c=>c.bay710?-height702(c):c.showroom?0:')
unique690('if(!G||G.over||held191())return;', 'if(!G||G.over||held191())return;\nif(rolling710()){step710(dt);return}')
unique690('function prompts(){','function prompts(){\n if(rolling710())return [];')
unique690('function handleKey(k){', '''function handleKey(k){
 if(rolling710()&&k!=='escape')return;
 if(playing&&!ui.length&&k==='enter'&&!p.lot&&car()&&front710(car()))k='e';''')
unique690('function prepareFleet(){','function prepareFleet(){\n roll710=null;bay658=null;')
unique690('function savedCar147(c){\n const v={id:c.id,type:c.type,','function savedCar147(c){\n const v={...(c.bay710?{bay710:c.bay710}:{}),id:c.id,type:c.type,')
unique690('let active=G.cars.filter(c=>c.order702||','let active=G.cars.filter(c=>c.bay710||c.order702||')
unique690('if(!g.cars.length)g.cars=initialCars(g.seed);','if(!g.cars.length)g.cars=initialCars(g.seed);restore710(g,raw);')
unique690('c.own&&!isOpenRide(c)&&(!c.removed||c.stored);','c.own&&!isOpenRide(c)&&(!c.removed||c.stored||c.bay710);')
unique690('const inOtherUse=c=>!!(c.order702||c.booking||','const inOtherUse=c=>!!(c.bay710&&!here710(c)||c.order702||c.booking||')
unique690('function desk646(c){\n if(!c||c.removed||','function desk646(c){\n if(!c||!here710(c)||')
unique690('const b=lane701(c);return !!b?.set&&serviceOpen(b.l)&&!p.lot&&(p.ride===c.id||dist(p,c)<=13)', 'return serviceOpen(L[p.lot])&&!p.ride&&dist(p,c)<=13')
unique690('G.cars.filter(shop647).sort((a,b)=>dist(a,outside())-dist(b,outside()))','G.cars.filter(shop647).sort((a,b)=>dist(a,p)-dist(b,p))')
unique690("'Drive through an open shutter and stop between the painted lines.'", "'Stop at a workshop door during opening hours and choose Enter with car.'")
unique690("'Bring a car up to the shop first.'", "'Enter a workshop with a car first.'")
unique690('const watch=!p.ride&&!p.lot&&dist(c,p)<15', 'const watch=!p.ride&&here710(c)&&dist(c,p)<15')
unique690('view701(c),work:true,yaw:c.a+PI+.68','view701(c),work:true,yaw:PI-Math.sign(c.x)*.94')
unique690('if(p.lot||!G.orders702?.length)return null;', 'if(!inShop710()||!G.orders702?.length)return null;')
unique690('if(!c)continue;const d=dist(c,p);if(d<radius)', 'if(!here710(c))continue;const d=dist(c,p);if(d<radius)')
unique690('!p.q.length&&!p.lot&&!G.task?.time&&dist(p,c)<15;', '!p.q.length&&here710(c)&&!G.task?.time&&dist(p,c)<15;')
unique690('if(!c||!visible(c,7)||dist(c,p)>68)continue;', 'if(!here710(c)||!visible(c,7)||dist(c,p)>68)continue;')
unique690('if(p.id===j.owner&&(phone361()||!p.lot&&dist(c,p)<20))', 'if(p.id===j.owner&&(phone361()||here710(c)))')
unique690('c.order702=j;(G.orders702??=[]).push(j);','c.order702=j;(G.orders702??=[]).push(j);')
unique690("btn('Get in',()=>{closeAll();enterCar(c)},'primary grow',dist(c,p)>5.1||p.lot||p.ride,'car')", "btn('Drive out',()=>depart710(c),'primary grow',!here710(c)||p.ride,'car')")
unique690('const time=Math.max(0,j.end-now());closeAll();bay658=null;resetKeys();advance(time);clock702();', '''const time=Math.max(0,j.end-now());closeAll();bay658=null;resetKeys();advance(time);clock702();
 if(here710(c)&&serviceOpen(L[p.lot])){if(G.access)delete G.access.grace;populateRoom()}''')
unique690('let active=list.filter(c=>!c.stored),stored=list.filter(c=>c.stored);','let active=list.filter(c=>!c.stored),stored=list.filter(c=>c.stored);')
unique690('${orderList702()}${link385()}', '${orderList702()}${cards710()}${link385()}')
unique690('function enterCar(c){\n if(c?.order702)return openOrder702(c);','function enterCar(c){\n if(c?.order702)return openOrder702(c);if(c?.bay710)return depart710(c);')
unique690('function range700(c){return !!(G.cars.includes(c)', 'function range700(c){if(c?.bay710)return here710(c)&&!c.order702&&!p.ride&&!p.q.length&&!exchange&&dist(c,p)<5.2;return !!(G.cars.includes(c)')
unique690('if(c?.removed&&!c.stored)return toast(\'Check the tow desk', "if(c?.bay710)return show('reception701',{id:c.bay710.id});\nif(c?.removed&&!c.stored)return toast('Check the tow desk")
unique690('if(!c?.own||c.removed&&!c.stored&&!c.claim&&!call163(c)){return646', 'if(!c?.own||c.removed&&!c.bay710&&!c.stored&&!c.claim&&!call163(c)){return646')
unique690('vehicle car modifications upgrades shop bay garage doors', 'vehicle car modifications upgrades service respray interior handover shop bay garage doors')
