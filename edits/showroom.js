// The same model is used for the display, purchase and playable vehicle.
function rideArt(i,color){
 const c=CAR[i],open=i>=20,board=i===24,scoot=i===25,bike=i>=22&&!board&&!scoot,truck=i===4,van=[3,11,12,17,18].includes(i),sport=[10,13,16,19].includes(i),util=[5,6,7].includes(i),small=[1,2,15].includes(i);
 const tire=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${bike?'none':'#121723'}" stroke="#121721" stroke-width="3"/><circle r="${r*.76}" fill="none" stroke="#8693a3" stroke-width="1.3"/>${[0,45,90,135].map(a=>`<path transform="rotate(${a})" d="M0 ${-r*.73} V${r*.73}" stroke="#b0c1d2" stroke-width="${bike?1.1:2.4}"/>`).join('')}<circle r="${r*.32}" fill="#566475"/></g>`;
 let body='';
 if(open){
  body=tire(board?89:68,board?79:scoot?75:65,board?6:scoot?10:19)+tire(board?148:171,board?79:scoot?75:65,board?6:scoot?10:19);
  if(board)body+=`<path d="M60 60Q65 69 80 69H156Q174 69 180 60" stroke="${color}" stroke-width="7" fill="none"/><path d="M60 57Q65 66 80 66H156Q174 66 180 57" stroke="#232737" stroke-width="3" fill="none"/>`;
  else if(scoot)body+=`<path d="M68 75L89 76H141L164 56M171 74L154 16H143" stroke="${color}" stroke-width="6" stroke-linejoin="round" fill="none"/><path d="M144 16H162" stroke="#171c29" stroke-width="5"/>`;
  else if(bike)body+=`<path d="M68 65L98 32L113 65H68L98 32H150L113 65M150 22L171 65M97 32L89 24M150 22L160 17" stroke="${color}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M82 24H102M153 18H163" stroke="#1e2430" stroke-width="5"/><circle cx="113" cy="65" r="7" fill="#2d3847"/>${i===26?'<path d="M120 60L144 39" stroke="#23283b" stroke-width="9"/>':''}`;
  else body+=`<path d="M68 65L112 61L152 31L174 65M145 28L155 23" stroke="#768393" stroke-width="6" fill="none"/><path d="M43 35L92 40L129 27L155 41L137 67L111 73L76 44Z" fill="${color}"/><path d="M61 30L104 34L112 40H79ZM90 54H132L125 71H99Z" fill="#151d2b"/><path d="M103 62H133" stroke="#a6adb2" stroke-width="5"/><path d="M151 22L164 28L169 44L151 40Z" fill="${color}"/>`;
 }else{
  const roof=van?20:sport?35:util?23:truck?22:29,back=small?48:21,end=small?196:216,rear=small?72:58,front=small?166:180,x=van?33:util||small?52:truck?106:76;
  body=`<path d="M${back},72V49L${x-17},47L${x},${roof+4}Q${x+3} ${roof} ${x+9} ${roof}H140L171,48L${end-7} 52L${end} 64L${end-3} 75H${back+8}Z" fill="${color}"/><path d="M${x-10} 48L${x+4} ${roof+5}H138L161 48Z" fill="#283f51"/><path d="M${x-6} 46L${x+7} ${roof+7}H126L96 46Z" fill="#7bb9c8" opacity=".42"/><path d="M111 ${roof}V50" stroke="${color}" stroke-width="4"/><path d="M${back} 59L${end-1} 55" stroke="#fff" opacity=".32" stroke-width="2"/><path d="M${back-1} 57H${back+11}" stroke="#e13f36" stroke-width="5"/><path d="M${end-20} 56H${end-5}" stroke="#fff3bc" stroke-width="5"/><path d="M${back} 73H${end}" stroke="#222738" stroke-width="4"/><path d="M84 53H93M120 53H130" stroke="#222738" stroke-width="2.6"/>${tire(rear,71,14)}${tire(front,71,14)}`
 }
 return `<svg viewBox="0 0 240 98" class="ride-art" aria-hidden="true"><ellipse cx="120" cy="84" rx="${open?73:111}" ry="6" fill="#071120" opacity=".52"/>${body}</svg>`
}
function vehicleStand(f){
 const l=L[p.lot],q=furnPos(f),type=displayType(l,f),size=type>=20?.99:Math.min(.8,3.74/CAR[type].l),col=f.showCol||(f.i<4?'#e5603b':'#5bc2d6');
 tr(q.x,q.z);box(0,.02,0,2.55,.1,3.89,'#38445a');for(const s of [-1,1])box(s*1.225,.122,0,.04,.015,3.84,l.col,.77);
 vehicle({...makeCar(-1,type,q.x,q.z,PI+.23*sin(worldTime*.28),col),showroom:true,displaySize:size},false);tr()
}
function dealerAvailable(l){return l&&serviceOpen(l)&&p.lot===l.id&&!G.heat&&!inFacility()&&!G.task?.time&&!p.q.length}
function buyRide(l,id,col){
 if(!dealerAvailable(l)||!floorStock(l).includes(id))return;
 const d=CAR[id],credit=bikeRebate(id),fee=carValue(id)-credit;
 if(G.cash<fee||G.cars.length>=390)return toast('No purchase made. Check your cash and available fleet space.');
 confirmBox('Buy '+d.n+'?',money(fee)+' · The vehicle will be parked by '+l.n+'. '+(id<22?'Includes the first registration period.':'No plates needed on this ride.'),()=>{
  if(!dealerAvailable(l)||G.cash<fee)return;
  const deal={category:'service',title:'Vehicle pickup',parts:['Confirm finish','Complete paperwork','Collect keys'],lines:[d.body+' · '+money(fee),'The receipt is in your name.','Your ride is outside.']};
  livedStep('notes','Pick up '+d.n,.18,fee,closestFixture(['counter']),deal,()=>{
   if(p.lot!==l.id||G.cash<fee)return;
   const c=makeCar(nextCarId(),id,l.x,l.z,0,col,true),q=deliverySpace(c,l);
   if(!q)return toast('No free space nearby. No payment taken.');
   if(!spend(fee,d.n))return;
   if(credit)G.cool['bikeGrant'+p.id]=2;
   Object.assign(c,q);rig(c).dust=0;storageFor(c).clean=100;G.cars.push(c);if(!lightRide(c))vehicleTerm(c);exitLot();
   G.pin={x:c.x,z:c.z,n:d.n,id:''};banner('Ready to ride',d.n+' · outside on GPS');badge('New wheels');saveTimer=38
  })
 },'Buy & collect')
}
function deliverySpace(c,l){
 const z=road(street(l.z))-l.v*6.04,a=-l.v*PI/2;
 for(const u of [0,6,-6,12,-12,18,-18]){const pos={x:l.x+u,z,a};if(!blockedAt(c,pos.x,z,a)&&!checkCurb({...c,...pos}).reason)return pos}
 return parkingSpot(c,{x:l.x,z:l.z-l.v*5},a)
}
function floorView(l,o,id){
 if(!dealerAvailable(l))return;const f=roomFurniture()[o.stand]||roomFurniture().find(s=>s.prop==='demo');if(!f||f.prop!=='demo')return;
 f.showType=id;f.showCol=o.col;closeAll();camMode=0;camPitch=.24;camZoom=1;camYaw=0;
 const v={category:'solo',title:'Inspect '+CAR[id].n,seconds:6.4,parts:['Approach','Check the finish','Look inside'],lines:[CAR[id].body,CAR[id].n,'Back to the showroom.'],motions:['viewArt','viewArt','notes']};
 livedStep('viewArt',v.title,.04,0,f,v,()=>{if(p.lot===l.id)show('dealer',{...o,id:l.id,selected:id})})
}
V.dealer=o=>{
 const l=L[o.id]?.storefront?.stock?L[o.id]:isSalesLot(L[p.lot])?L[p.lot]:L.dealer,stock=floorStock(l),i=stock.includes(o.selected)?o.selected:stock[0],here=dealerAvailable(l),d=CAR[i],c={type:i},cash=carValue(i)-bikeRebate(i);
 if(!o.col)o.col=paints[1];
 const pick=j=>{o.selected=j;redraw();};
 return panel(l.n,money(G.cash)+' · '+hoursLabel(l),`<div class="auto-show"><div class="ride-focus" style="--body:${o.col}"><div class="between"><small>${d.body}</small>${tag(poweredLabel(c))}</div><strong>${d.n}</strong>${rideArt(i,o.col)}<div class="stats">${stat('Top speed',speedText(d.max*3.6))}${stat('Cargo',cargoLimit(c,'trunk')+' L')}${stat('Price',money(cash),'gold')}</div>${bikeRebate(i)?'<p class="good">Cycle credit applied</p>':''}<h3>Color</h3>${swatch(paints,o.col,v=>{o.col=v;redraw(true)})}<div class="stack">${here?btn('View on showroom floor',()=>floorView(l,o,i),'fill',false,'eye')+btn('Buy · '+money(cash),()=>buyRide(l,i,o.col),'primary fill',cash>G.cash,'key'):btn('Find showroom',()=>openMap(l.id),'fill primary',false,'pin')}</div>${here?'':'<p>Visit the showroom during opening hours to inspect or buy a ride.</p>'}</div><div class="selection-list"><div class="between"><h3>Available · ${stock.length}</h3>${btn('Other dealers',()=>mapLayerGo('motors'),'small',false,'map')}</div><div class="showroom-row">${stock.map(j=>`<button class="floor-model ${j===i?'selected':''}" ${action(()=>pick(j))}>${rideArt(j,j===i?o.col:paints[mod(j*3+1,paints.length)])}<span><b>${CAR[j].n}</b><small>${CAR[j].body}</small></span><strong>${money(carValue(j)-bikeRebate(j))}</strong></button>`).join('')}</div></div></div>`,btn('Back',back)+btn('My vehicles',()=>show('vehicles'),'grow',false,'car'),'','car')
};
function vehicleHeader(){const c=car();return `<div class="stack">${c&&atWheel()?tile(isOpenRide(c)?'cycle':'car','Drive controls',CAR[c.type].n,()=>openDrive(c)):''}${tile('cycle','Dealers & bike shops','Cars, motorcycles, bikes, boards and e-scooters',()=>mapLayerGo('motors'))}${tile('rain','Car washes','Rinse, wax or full detail · drive in',()=>show('wash'))}</div>`}
function fleetBody(c){const data=rig(c);return `<div class="ride-detail">${rideArt(c.type,c.col)}<div><small>${CAR[c.type].body} · ${poweredLabel(c)}</small><p>${Math.round(100-data.dust)}% clean${data.wax>now()?' · waxed':''}</p>${btn('Modifications',()=>show('rideBuild',{id:c.id}),'small',!!c.pilot,'tool')}</div></div>${c.pilot?`<div class="note">Vehicle taken · ${dayStamp(c.takenUntil)} estimated recovery. ${btn('Incident record',()=>show('reports'),'small')}</div>`:''}`}
function customParts(c){
 const board=c.type===24,bicycle=[22,23,26].includes(c.type),two=isOpenRide(c);
 return [['brakes',board?'Grip tape':two?'Wheel brakes':'Performance brakes','Shorter stopping distance',two?18:110],['chassis',board?'Trucks & bushings':two?'Fork & tires':'Suspension','Improved cornering and wet grip',two?29:145],['trans',board?'Wheel bearings':bicycle?'Gear set':two?'Drive kit':'Transmission','Quicker starts & higher top speed',two?38:170],['power',footPowered(c)?board?'Light deck':'Alloy frame':electric(c)?'Battery pack':'Economy tune',footPowered(c)?'Less stamina used per mile':'Improved range per fill',two?35:165]]
}
function atWorkshop(c){return !!c?.own&&!c.pilot&&!inOtherUse(c)&&!G.heat&&!p.ride&&!G.rideJob&&!p.q.length&&!inFacility()&&!inSalt(c)&&abs(c.s)<.39&&(garageAccess(c)||!c.removed&&((p.lot===homeId()||isSalesLot(L[p.lot])||['paint','service'].includes(p.lot))&&dist(outside(),c)<22||!p.lot&&dist(c,p)<6.2))}
function fitPart(c,label,price,commit){
 if(!atWorkshop(c)||G.cash<price)return;
 const v={category:'solo',title:label,parts:['Prepare','Fit parts','Final check'],motions:['notes','garageWork','garageWork'],outdoors:!p.lot,seconds:5.8};
 if(!p.lot)p.a=angle(p,c);
 livedStep('garageWork',label,.33,price,null,v,()=>{if(!c.own||inOtherUse(c)||G.heat||!spend(price,label))return;commit();skill('mechanic',.24);saveTimer=38;show('rideBuild',{id:c.id})})
}
V.rideBuild=o=>{
 const c=G.cars.find(a=>a.id===o.id);if(!c)return V.vehicles();const d=CAR[c.type],data=rig(c),allowed=atWorkshop(c),open=isOpenRide(c);
 const fee=Math.round((100-c.hp+100-c.service)*.75),finish=o.color||c.col,rim=o.rim??data.wheel,price=open?24:96;
 const piece=(k,n,note,amt)=>{const lv=data[k],cost=garagePrice(amt*(lv+1));return tile('tool',n+' · '+lv+'/3',note,()=>{if(lv<3)fitPart(c,n,cost,()=>data[k]=lv+1)},tag(lv>=3?'Max':money(cost),lv>=3?'good':'gold'),!allowed||lv>=3||G.cash<cost)};
 return panel('Modifications',d.n+' · '+money(G.cash),`<div class="ride-detail">${rideArt(c.type,finish)}<div><b>${d.body}</b><p>${poweredLabel(c)} · ${speedText(d.max*3.6*(1+data.trans*.044+c.tune*.082+(c.mods?.engine||0)*.064))} potential</p></div></div>${!allowed?'<div class="note">Stand beside your parked ride or visit your home garage with it in storage.</div>':''}<div class="stack">${customParts(c).map(a=>piece(...a)).join('')}${open?tile('tool','Service & repair',Math.round(c.hp)+'% condition · '+Math.round(c.service)+'% service',()=>fitPart(c,'Service & repair',fee,()=>{c.hp=c.service=100}),tag(money(fee)),!allowed||!fee||G.cash<fee):tile('pin','Full workshop','Engine, tires and bodywork at Tessa Respray',()=>openMap('paint'))}</div><h3>${open?'Frame':'Body'} finish</h3>${swatch(paints,finish,col=>{o.color=col;redraw(true)})}<h3>Wheels</h3>${swatch(colorways,colorways[rim],col=>{o.rim=colorways.indexOf(col);redraw(true)})}${!open?toggle('Twin accent stripes',o.decal??data.decal,v=>{o.decal=v;redraw(true)}):''}${btn('Apply finish · '+money(price),()=>fitPart(c,'Custom finish',price,()=>{c.col=finish;data.wheel=rim;data.decal=o.decal??data.decal}),'fill primary',!allowed||G.cash<price||c.col===finish&&rim===data.wheel&&(o.decal??data.decal)===data.decal)}`,btn('Back',back)+btn('Done',closeAll,'grow'),'narrow',open?'cycle':'car')
};