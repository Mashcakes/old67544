# Keep the existing river, streets, route graph and saves. Upper and lower
# travel share the same opening, deck height and banks as the scenery.
section(2453,'function inlet119(){','function mapInlet119(',part('channel126.js')+'\n')
section(2453,'function footbridge87(x){','function river87(){',part('viaduct126.js')+'\n')
edit(2453,'if(i>-8)crossing87(road(i),i);if(i===8)inlet119();', '''if(i>-8)crossing126(road(i),false);else spring126(a);
  if(i===8){crossing126(road(9),false,true);inlet126()}''')
edit(2453,'if(bridge){footbridge87(c);','if(bridge){crossing126(c,true);')
edit(2453,'if(!bridge||abs(mid-c)>3.18)propBounds(mid,z,v-x+.04,2*w,1.025)','')
edit(2453,"if(!wood&&abs(mid-c)>3.9){const h=", "if(!wood&&abs(mid-c)>5.44&&mod(x-a,17.43)<7.27){const h=")
edit(2453,'if(r()<.43)flat(mid,.07,', 'if(r()<.43)flat(mid,.072,')
edit(2453,'for(let x=road(-8)+11;x<451;x+=3)', 'for(let x=road(-8)+8;x<458;x+=3)')
edit(2453,'const x=road(9),z=riverZ87(x);\n g.fillStyle=', '''const x=road(9),z=riverZ87(x);
 g.fillStyle='#4baab7';g.beginPath();for(const side of [-1,1])for(let i=0;i<=24;i++){const a=side<0?x-12+i*1.93:x-12+(24-i)*1.93;g.lineTo(a,riverZ87(a)+side*width126(a))}g.fill();
 g.fillStyle=''')
edit(2453,"g.fillRect(x+l*6.67,z-14.7,.17,29.4)","g.fillRect(x+l*6.67,z-14.7,.17,29.4);g.fillStyle='#ffe9bc';g.fillRect(x+7.95,z-14.7,1.85,29.4)")
# Keep the belt's supports on dry land. The signal heads and ramps at
# intersections stay in their original locations.
edit(2435,'const [x,z]=roadPoint(k*SPAN+j,0);tr(x,z,e.a);', 'const [x,z]=roadPoint(k*SPAN+j,0);if(!e.dx&&abs(z-center(0))<14)continue;tr(x,z,e.a);')
edit(2493,'lamp3(xs+8.4,z-23,-PI/2);','lamp3(xs+8.4,z-(j===0&&i>=-7?43:23),-PI/2);')
edit(2508,'SPAN/2-23),z-23,-PI/2);','SPAN/2-23),z-(j===0&&i>=-7?43:23),-PI/2);')
edit(2515,'abs(Z-z)<14?z+(Z<z?-16:16)', 'abs(Z-z)<18?z+(Z<z?-19:19)')
edit(2453,'center(i)-2.34,riverZ87(center(i))-8.23,4.68,16.46','center(i)-2.34,riverZ87(center(i))-14.2,4.68,28.4')
edit(2435,'for(let i=east&&!index?2:0;i<5;i++)','for(let i=east&&!index?5:0;i<5;i++)')
edit(2435,'flat(side*bayOffset(4.5),-.024,bayCenter','if(!east||index)flat(side*bayOffset(4.5),-.024,bayCenter')
edit(2435,'q=toSea(east,mid+offset,lastStreet+bayCenter);', 'q=toSea(east,east&&!i?center(1)-bayOffset(3):mid+offset,lastStreet+bayCenter);')
edit(2179,'if(c.x<streetStart-8){', '''if(!c.ai&&!c.own&&!c.serviceRide&&c.id!==p.ride&&abs(c.x-lastStreet-bayCenter)<.03&&abs(c.z-center(0)+bayOffset(4))<.03){
   const z=center(1)-bayOffset(3);if(!G.cars.some(v=>!v.removed&&v!==c&&abs(v.x-c.x)<2.5&&abs(v.z-z)<5.8))c.z=z
  }
  if(c.x<streetStart-8){''')
edit(2423,"if(sea>=7.29&&sea<10.72)return", "if(abs(c.x-lastStreet)<11.4&&abs(c.z-center(0))<47)return {reason:'Bridge · keep lanes clear'};\n if(sea>=7.29&&sea<10.72)return")
edit(2435,'for(let i=-4;i<=4;i++)flat(east&&!index?-17.45:0,', 'if(!east||index)for(let i=-4;i<=4;i++)flat(0,')
# Sea swell dissipates in the river mouth; no surf line across the outflow.
edit(2435,'if(!visible(q,33))continue;\n  const lo=lap(x)', '''if(!visible(q,33))continue;
  if(!east||abs((x+y)/2-riverZ87(451))>width126(451)){
  const lo=lap(x)''')
edit(2435,'for(let j=1;j<=span;j++){\n   const a=wave(x,j)', '}\n  for(let j=1;j<=span;j++){\n   const a=wave(x,j)')
edit(2435,'if(a.step<1.3&&b.step<1.3)continue;', 'if(a.step<1.3&&b.step<1.3||east&&abs(x-riverZ87(452))<width126(452)&&a.step<7.55)continue;')
edit(2435,'inletFlow119(time,tide);','')
section(2179,'  tr();const speed=.71+green87().moisture',' for(let i=0;i<parkPins87.length;i++){','  currentMesh126(time);\n }\n')
# Only a player entering from the bank can go below the parapets. Traffic
# stays on the bridge above. No channel-wide colliders in the world grid.
edit(2842,'function moveActor(a,dx,dz,r=.31){', '''function moveActor(a,dx,dz,r=.31){
 if(!a.lot&&!a.ride&&abs(a.z-center(0))<48+abs(dz))return moveBank126(a,dx,dz,r);''')
edit(1049,'a.a=num(cp.a??v.angle,a.a);','a.a=num(cp.a??v.angle,a.a);if(cp.under126&&below126(a.x,a.z))a.under126=true;')
edit(1500,'!p.lot&&!p.ride&&solid(p.x,p.z,.29)', '!p.lot&&!p.ride&&!under126(p)&&solid(p.x,p.z,.29)')
edit(2423,'a===p&&(watching||exchange)||a.unit===c.id','a===p&&(watching||exchange||under126(p))||a.unit===c.id')
edit(2842,'function enterCar(c){','function enterCar(c){\n if(under126(p))return toast(\'Follow the riverwalk back up to the road.\');')
edit(790,'const vehicleDrop=c=>c.showroom?0:c.deck88?-carLevel88(c):cl(seaDistance(c)*.166,0,.96);','const vehicleDrop=c=>c.showroom?0:c.deck88?-carLevel88(c):cl(wheels126(c)*.166,0,.96)-lift126(c.x,c.z);')
edit(790,'c.flooded||seaDistance(c)>.04','c.flooded||wheels126(c)>.04')
edit(790,'function saltStep(c,dt){\n let d=seaDistance(c);', '''function saltStep(c,dt){
 let d=wheels126(c);''')
edit(790,"toast('Salt water stalled the engine. Request recovery or step out.','var(--gold)');logMemory('The '+CAR[c.type].n+' flooded in Palmera Bay.'", "toast('Water stalled the engine. Request recovery or step out.','var(--gold)');logMemory('The '+CAR[c.type].n+' flooded in '+(water126(c)>0?'Río Palma.':'Palmera Bay.')")
edit(790,"flooded?'Tow to the coastal road, drain the engine and repair the vehicle.'", "flooded?'Tow to the nearest dry road, drain the engine and repair the vehicle.'")
edit(790,'spot=parkingSpot(c,toSea(east,Math.min(416,alongCoast(c)),434.65),east?PI:PI/2);if(!spot||seaDistance(spot)>0)', '''spot=water126(c)>0?parkingSpot(c,{x:road(street(c.x))+5.44,z:center(0)+(c.z<riverZ87(c.x)?-42:42)},PI):parkingSpot(c,toSea(east,Math.min(416,alongCoast(c)),434.65),east?PI:PI/2);if(!spot||wheels126(spot)>0)''')
edit(2842,'if((c.flooded||seaDistance({x,z})<.1)', 'if((c.flooded||wheels126({x,z})<.1)')
edit(2617,'if(!c.deck88)return bodyCar88(c,simple);\n const v=slope88(c);','''if(!c.deck88&&!lift126(c.x,c.z))return bodyCar88(c,simple);
 const v=c.deck88?slope88(c):{x:c.x,z:c.z,dx:0,dz:.5*(lift126(c.x,c.z+1)-lift126(c.x,c.z-1))};''')
# Walking, swimming and shore assistance. Pool and offshore rules stay separate.
edit(1826,'const site=poolFor(q);if(!site)return seaDistance(q);','const site=poolFor(q);if(!site)return Math.max(water126(q),seaDistance(q));')
edit(790,'let d=seaDistance(p),b=p.bio;\n if(d<=0)', '''const river=water126(p);let d=Math.max(seaDistance(p),river),b=p.bio;
 if(river>0&&d>0&&seaDistance(p)<6.32&&!surf.rescue){riverStep126(dt,d,b);return}
 if(d>0&&surf.river126&&!surf.rescue){surf.river126=false;surf.bank126=null;surf.position=null;hudTimer=0}
 if(d<=0)''')
edit(790,"recordExercise(surf.kit==='board'?'Surfing'", "recordExercise(surf.river126?'River swim':surf.kit==='board'?'Surfing'")
edit(790,"'Swam in Palmera Bay.'", "surf.river126?'Swam in Río Palma.':'Swam in Palmera Bay.'")
edit(790,'if(swimming())return waterTip86();', '''if(!car()&&water126(p)>0)return help126();
 if(!car()&&under126(p))return 'Río Palma · Underpass · follow the riverwalk';
 if(swimming())return waterTip86();''')
edit(790,'if(surf.rescue)return [];\n return waterKeys86()', '''if(surf.rescue)return [];
 if(water126(p)>0)return riverKeys126();
 return waterKeys86()''')
edit(790,'function directSwim(){','''function directSwim(){
 if(water126(p)>0)return shoreAssist126();''')
edit(790,'walkTarget=toSea(eastSide(p),t,445);','''if(eastSide(p)&&abs(t-riverZ87(445))<16)t=riverZ87(445)+Math.sign(t-riverZ87(445)||1)*16;
 walkTarget=toSea(eastSide(p),t,445);''')
edit(790,'let e=surf.rescue;\n if(surf.fin)', '''let e=surf.rescue;
 if(e?.river126)return bankRescue126(e,dt);
 if(surf.fin)''')
edit(2993,'if(poolFor(p)||swimming()||surf.rescue)', 'if(poolFor(p)||swimming()||surf.rescue||!p.ride&&water126(p)>.08)')
edit(2188,'function visitAt(l){','function visitAt(l){\n delete p.under126;')
edit(2973,"*(surf.kit==='board'?1.31:surf.kit==='tank'?1.08:1)","*(surf.river126?1:surf.kit==='board'?1.31:surf.kit==='tank'?1.08:1)")
edit(2795,"if(sea>0&&surf.kit==='board'&&swimming()&&!poolFor(p))", "if(sea>0&&surf.kit==='board'&&swimming()&&!poolFor(p)&&!surf.river126)")
edit(2795,"surf.rescue?.21:-waterDrop(sea,p.f)","surf.rescue&&!surf.rescue.river126?.21:-waterDrop(sea,p.f)")
edit(2795,"surf.rescue?'seat':swimming()?'swim':'')", "surf.rescue&&!surf.rescue.river126?'seat':swimming()?'swim':'')")
edit(2820,'if(swimming()&&!poolFor(p)&&!surf.rescue)bayGauge86(g);', 'if(surf.river126&&!surf.rescue)riverGauge126(g);else if(swimming()&&!poolFor(p)&&!surf.rescue)bayGauge86(g);')
# Match feet, GPS, viewfinder, road camera and actor labels to that surface.
edit(2554,'y+(x>437&&onPier({x,z})?.163:0),f.height*scale', '''y+(x>437&&onPier({x,z})?.163:0)+(act==='rider'||grade88||swim?0:walkHeight126(x,z,p&&x===p.x&&z===p.z&&under126(p))),f.height*scale''')
edit(2745,'let c=car(),drop=', '''if(!p.lot&&!p.ride&&!exchange&&lowerLens126())return;
let c=car(),rise=p.lot||under126(p)?0:c?lift126(p.x,p.z):walkHeight126(p.x,p.z),drop=''')
edit(2743,'const y=mix(1.21,1.46*p.f.height+heelGain(p.f)*.01,blend)+jump;', 'const y=mix(1.21,1.46*p.f.height+heelGain(p.f)*.01,blend)+jump+(indoor?0:walkHeight126(p.x,p.z));')
edit(2753,'c?.deck88?carLevel88(c):0','c?.deck88?carLevel88(c):rise')
edit(2754,'jump-drop*(c?.deck88?1:.55)','jump-drop*(c?1:.55)+(c?0:rise)')
edit(2755,'*p.f.height+heelGain(p.f)*.01+jump-drop);eyes108','*p.f.height+heelGain(p.f)*.01+jump-drop+rise);eyes108')
edit(2772,'if(f.always||inFrame58(f)&&!cutDeck88(f,c))', 'if(f.always||inFrame58(f)&&!cutDeck88(f,c)&&!cutSpan126(f))')
edit(2778,'y=onPier(l)?.244:.085;', 'y=lift126(l.x,l.z)+(onPier(l)?.244:.085);')
edit(2780,'deck=onPier(target)?.163:0','deck=onPier(target)?.163:lift126(target.x,target.z)')
edit(2787,'tr(x,z,a);polygon([pt(-.23,.1,.26)','tr(x,z,a,lift126(x,z));polygon([pt(-.23,.1,.26)')
edit(2799,'if(speakingWith(q)||q.field', 'if(!p.lot)h+=lift126(q.x,q.z);\nif(speakingWith(q)||q.field')
edit(1580,'(!p.lot&&onPier(p)?.163:0),sway=', '(!p.lot&&onPier(p)?.163:under126(p)?0:lift126(p.x,p.z)),sway=')
edit(1551,'Visit the trail markers on foot, observe seasonal wildlife and restore a bank.', 'Visit the trail markers on foot, observe seasonal wildlife and restore a bank. Enter from the edge, wade through the shallows or swim with the current to the sea. Swim to bank assists you to dry ground. Walk and drive over the road bridges, or follow the low path underneath. In deep water vehicles stall and require a tow.')