const roomId212='motorRoom212',inBay212=()=>p?.lot===roomId212;
const homeDoor212={x:.0,z:-4.54};
function garageAddress212(){
 const l=homeLot();
 Object.defineProperty(L,roomId212,{configurable:true,value:{id:roomId212,parent67:l.id,n:'Home garage',short:'Garage',entry:l.entry||l,x:l.x,z:l.z,i:l.i,j:l.j,v:l.v,col:'#78b8b3',symbol:'G',kind:'home',template:'garage212',seq:l.seq,hours:[0,24],desc:l.n}})
}
const stored212=c=>!!(c?.stored&&c.own&&!c.claim&&!c.pilot);
const connected212=c=>electric(c)&&G.grid114.plug212===c.id&&stored212(c);
function bays212(){
 const list=G.cars.filter(stored212),id=G.grid114.bay212;
 if(list.length>2){const i=list.findIndex(c=>c.id===id);if(i>1)list.unshift(...list.splice(i,1))}
 return list.slice(0,2).map((c,i)=>({x:i?2.75:-2.75,z:.16,c,w:CAR[c.type].w/2+.08,d:CAR[c.type].l/2+.025}))
}
function gap212(v,q=p){return Math.hypot(Math.max(0,abs(v.x-q.x)-v.w),Math.max(0,abs(v.z-q.z)-v.d))}
function obstacle212(x,z,r){
 return (abs(x)>5.96-r&&z<3.94+r)||(z< -4.25+r&&abs(x)>1.45-r&&abs(x)<5.86+r&&bays212().every(b=>b.x*x<0||b.d<3.9))||bays212().some(b=>gap212(b,{x,z})<r)
}
function nearest212(){return bays212().sort((a,b)=>gap212(a)-gap212(b)).find(b=>gap212(b)<1.65)}
function focusBay212(c){
 if(!stored212(c))return;
 G.grid114.bay212=c.id;
 for(const a of people())if(a.lot===roomId212&&obstacle212(a.x,a.z,.32))Object.assign(a,door)
}
let entering212=false;
function garageDoor212(home=false,park=null,focus=null){
 if(p.q.length||!canTravel()||G.accident||G.access?.forced||home&&!inBay212()&&!atShutter70()||!inHome70()&&!atShutter70()&&!park)return toast('Finish your current activity first.');
 const inside=inHome70(),view=camMode;
 if(park){
  if(car()!==park||!homeBay(park)||!park.own||abs(park.s)>.4||call163(park))return;
  entering212=true;try{storeFromDrive(park)}finally{entering212=false}
  if(!stored212(park)||p.ride)return
 }
 if(p.ride)return;
 const target=home?homeId():roomId212,arrive=home||!inside?door:homeDoor212;
 if(!home&&stored212(focus||park))focusBay212(focus||park);
 doorway157();closeAll();p.lot=target;G.access={id:target,forced:false,invited:false,until:0};
 Object.assign(p,arrive);p.a=home||!inside?0:PI;walkTarget=null;jump=jumpV=0;
 guests=[];residentSteps.clear();syncPerspective();camPitch=.27;camZoom=1;
 populateRoom();syncNPCs(true);hudTimer=renderDelay=0;saveTimer=38;
 if(!G.visited.includes(homeId()))G.visited.push(homeId());
 if(!home&&focus){const bay=bays212().find(b=>b.c===focus);if(bay)Object.assign(p,{x:Math.sign(bay.x)*.97,z:1.39,a:Math.sign(bay.x)*PI/2})}
 // Both doors lead into the room. A fixed north-facing lens used to put
 // the player nose-to-glass on the house side of the garage.
 if(inside||view===1)camMode=view;
 camYaw=p.a;camHold=.85;
 Sound.play('cloth123');if(!home&&!bays212().length)toast('Use Home garage to bring a vehicle home.')
}
function outside212(){
 if(!inBay212()||p.q.length||!canTravel())return;
 const b=homeLot().apron;exitLot();if(!p.lot&&b){Object.assign(p,freeFoot({x:b.x+2.28,z:b.z}));camYaw=p.a=mod(b.a+PI,TAU)}saveTimer=38
}
function garageDoors212(busy){
 const here=inBay212(),h=homeLot(),c=car(),disabled=!!(busy||!canTravel()||G.accident||G.access?.forced||!c&&!inHome70()&&!atShutter70());
 if(c&&(!homeBay(c)||!c.own))return '';
 return `<section class="link212"><small>${ic('home',16)} ${here?'Garage interior':h.apron?'Private driveway':'Shared parking'} · ${G.cars.filter(stored212).length} stored</small><div>${c?btn('Park & enter garage',()=>garageDoor212(false,c),'primary grow',disabled||abs(c.s)>.4,'car'):here?btn('Enter home',()=>garageDoor212(true),'primary grow',disabled,'home')+btn('Exit to street',outside212,'grow',disabled,'pin'):btn('Enter garage',()=>garageDoor212(),'primary grow',disabled,'car')+(!p.lot?btn('Enter home',()=>garageDoor212(true),'grow',disabled,'home'):'')}</div></section>`
}
function bayKeys212(){
 const b=nearest212(),home=dist(p,homeDoor212)<1.87,street=dist(p,door)<1.68;
 const view=()=>show('homeGarage'),inside=()=>garageDoor212(true);
 const list=[home?['e','Enter home',inside]:street?['e','Exit to street',outside212]:b?['e','Inspect '+CAR[b.c.type].n,()=>inspect212(b.c)]:['e','Home garage',view]];
 if(!home)list.push(['r','Enter home',inside]);
 if(b&&!(street||home))list.push(['f',isOpenRide(b.c)?'Ride out':'Drive out',()=>leaveGarage70(b.c,true)]);
 if(street||home||b)list.push(['g','Home garage',view]);
 if(!street&&list.length<4)list.push(['v','Exit to street',outside212]);return list
}
function signs212(){
 if(!p.q.length){
  if(dist(p,homeDoor212)>1.5&&(dist(p,homeDoor212)<5||camMode===3))screenLabel(homeDoor212,.62,'Enter home','#98ead6','',()=>garageDoor212(true),45,true);
  if(dist(p,door)>1.5&&(dist(p,door)<4.1||camMode===3))screenLabel(door,.42,'Street','#ffcf83','',outside212,45,true);
  for(const b of bays212())if(gap212(b)<2||opt.bubbles&&camMode===3)screenLabel(b,CAR[b.c.type].h+.22,CAR[b.c.type].n,'#b9e4ff',connected212(b.c)?chargeLine212(b.c):'Inspect',()=>inspect212(b.c),40,true)
 }
}
function bayTip212(){
 const b=nearest212();if(!b)return 'Garage · '+homeLot().n;
 const c=b.c;return connected212(c)?chargeLine212(c):Math.round(c.hp)+'% condition'+(footPowered(c)?'':' · '+Math.round(c.fuel)+(electric(c)?'% charge':'% fuel'))
}
function benchLink212(c,locked){
 const on=connected212(c);
 return `<div class="bench212">${btn(inBay212()?'Inspect':'Visit bay',()=>inBay212()?inspect212(c):garageDoor212(false,null,c),'small',locked,'tool')}${electric(c)?btn(on?'Unplug':'Plug in',()=>plug212(c),'small',locked||!on&&c.fuel>=99.99,'bolt'):''}${on?`<small>${chargeLine212(c)}</small>`:''}</div>`
}
const kw212=c=>lightRide(c)?.45:7.2;
function chargeLine212(c){return outage114()===1?'Paused · power outage':`Charging · ${Math.floor(c.fuel)}% · ${durationText((100-c.fuel)*tankSize(c)/100/kw212(c)/.91)} to full`}
function plug212(c){
 if(!inHome70()||!stored212(c)||!electric(c)||call163(c)||inOtherUse(c)||p.q.length)return;
 const g=G.grid114,old=G.cars.find(v=>v.id===g.plug212);
 if(connected212(c))g.plug212=0;
 else if(c.fuel>=99.99)return toast('Battery already full.');
 else if(old&&stored212(old))return toast('Unplug the '+CAR[old.type].n+' first.');
 else g.plug212=c.id;
 saveTimer=38;hudTimer=renderDelay=0;Sound.play('click');redraw(true);toast(g.plug212?chargeLine212(c):'Charger disconnected.')
}
function charge212(dt){
 const g=G.grid114,c=G.cars.find(v=>v.id===g.plug212);
 if(!stored212(c)||!electric(c)||c.flooded||inOtherUse(c)||call163(c)){g.plug212=0;return}
 const loss=g.mode===1&&G.flags.rent?Math.max(0,Math.min(now()+dt,g.end)-Math.max(g.start,now())):0;
 const actual=Math.min((100-c.fuel)*.01*tankSize(c)/.91,Math.max(0,dt-loss)*kw212(c));
 if(actual>0){useMeter114(actual);c.fuel=cl(c.fuel+actual*.91*100/tankSize(c),0,100)}
 if(c.fuel>=99.999){c.fuel=100;g.plug212=0;msg('Home garage',CAR[c.type].n+' fully charged. Charging has stopped.');saveTimer=38}
}
function inspect212(c){
 if(!inBay212()||!stored212(c)||inOtherUse(c)||p.q.length)return;
 focusBay212(c);show('inspect212',{id:c.id})
}
function approachBay212(c){
 const b=bays212().find(x=>x.c===c);if(!b||!inBay212()||p.q.length||!canTravel())return;
 // Approach the vehicle from a clear side or end. The aisle and the
 // gaps at each end stay traversable even with two vehicles on display.
 const clear=(a,z)=>{
  const steps=Math.ceil(dist(a,z)*10);
  for(let i=1;i<=steps;i++)if(indoorBlocked(mix(a.x,z.x,i/steps),mix(a.z,z.z,i/steps),.34))return false;
  return true
 };
 const paths=[];
 for(const s of [-1,1]){
  const side={x:b.x+s*(b.w+.69),z:b.z},end={x:b.x,z:b.z+s*(b.d+.71)};
  for(const target of [side,end]){
   for(const steps of [[target],[{x:target.x,z:p.z},target],[{x:p.x,z:target.z},target]]){
    if(steps.every((t,i)=>clear(steps[i-1]||p,t)))paths.push(steps)
   }
  }
 }
 const length=steps=>pathMeters([p,...steps]);
 const path=paths.sort((a,b)=>length(a)-length(b))[0];if(!path)return toast('Move into the center aisle first.');
 closeAll();walkTarget={...path.pop(),inspect212:c.id};
 if(path.length)walkTarget={...path[0],next127:walkTarget};
 camYaw=angle(p,walkTarget);camHold=1.3
}
function atBay212(id){
 const b=bays212().find(x=>x.c.id===id);
 if(inBay212()&&b&&gap212(b)<1.68){camYaw=p.a=angle(p,b);inspect212(b.c)}
}
function upkeep212(c,wash){
 const b=bays212().find(v=>v.c===c);
 if(!b||!inBay212()||call163(c)||!canTravel()||p.q.length||inOtherUse(c))return;
 if(gap212(b)>1.68){closeAll();return toast('Walk up to the vehicle first.')}
 if(!wash&&(!G.inv.parts||connected212(c)))return toast(connected212(c)?'Unplug the charger first.':'Bring a spare part in your bag.');
 const label=wash?'Interior detail':'Routine service';
 p.a=angle(p,b);
 livedStep(wash?'clean':'repair',label,wash?.25:.5,0,null,{category:'solo',title:label,seconds:wash?5.8:8,parts:wash?['Clear the cabin','Clean surfaces','Check the seats']:['Inspect wear','Fit spare part','Final checks'],motions:['reach','repair','notes'],bay212:c.id},()=>{
  if(!stored212(c)||!inBay212()||call163(c))return;
  if(wash){storageFor(c).clean=100;useMeter114(.1,2);changeNeed({hygiene:-3})}
  else{if(!take('parts'))return;c.service=Math.min(100,(c.service??100)+34+skillTier(p,'mechanic')*6);skill('mechanic',.54);changeNeed({hygiene:-5})}
  toast(label+' complete.','var(--green)');saveTimer=38
 })
}
V.inspect212=o=>{
 const c=G.cars.find(c=>c.id===o.id&&stored212(c));if(!c||!inBay212())return V.homeGarage();
 const d=CAR[c.type],ev=electric(c),on=connected212(c),open=isOpenRide(c),clean=storageFor(c).clean,busy=!!call163(c)||inOtherUse(c)||!canTravel()||!!p.q.length;
 const bay=bays212().find(b=>b.c===c),near=bay&&gap212(bay)<=1.68;
 let body=`<div class="vehicle212">${open?rideArt(c.type,c.col):autoSketch(c,'cabin')}</div>`+bar('Condition',c.hp,'var(--green)')+bar('Service life',c.service??100,'var(--gold)')+(open?'':bar('Cabin',clean,'#71cfec'))+timeFact('Odometer',Math.round(c.km||0)+' km');
 if(!footPowered(c))body+=bar(ev?'Battery':'Fuel',c.fuel,'#8adeba',Math.round(c.fuel)+'% · '+(c.fuel*tankSize(c)/100).toFixed(1)+(ev?' kWh':' L'));
 if(ev)body+=`<div class="charger212">${ic('bolt',19)}<div><b>${on?chargeLine212(c):'Home charger · '+kw212(c)+' kW'}</b><small>${G.flags.rent?'Billed to Palm Current':'Home power'} · auto-disconnect on departure</small></div>${btn(on?'Unplug':'Plug in',()=>plug212(c),'small',busy||!on&&c.fuel>=99.99)}</div>`;
 if(!near&&bay)body+=btn('Walk to bay 0'+(bay.x<0?1:2),()=>approachBay212(c),'primary fill',busy,'car');
 body+=`<div class="stack">${tile('bag',open?'Ride storage':'Cabin & trunk','Transfer items',()=>openStorage(c,'trunk'),'',busy)}${!open?tile('spark','Detail the cabin','15 min · restore cleanliness',()=>upkeep212(c,true),'',busy||!near||clean>=100):''}${tile('tool','Routine service',on?'Disconnect charger first':(G.inv.parts||0)+' spare parts in bag · 1 needed · 30 min',()=>upkeep212(c,false),'',busy||!near||on||!G.inv.parts||(c.service??100)>=100)}</div>`;
 if(!G.inv.parts&&(c.service??100)<100)body+=btn('Order spare parts',()=>show('orders',{store:'service',pick:'parts'}),'fill',busy,'bag');
 if(c.hp<100)body+='<p>Service reduces wear. Visit a repair shop for body damage.</p>';
 return panel(d.n,open?d.body:plate62(c),body,btn('Back',back)+departBtn168(c),'narrow','car')
};
