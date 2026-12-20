// Parking is measured in city hours, not animation frames. Saving, taking a
// shift indoors and going to bed all preserve the same vehicle and deadline.
const lotAround=(q,margin=0)=>q&&publicLots.find(l=>abs(l.x-q.x)<l.parking.half+margin&&abs(l.z-q.z)<11+margin);
const lotName=l=>l.n.split(' · ')[0];
const spaceLabel=b=>({access:'Blue · placard only',short:'Green · 30 min',ev:'Electric only',general:'Standard'})[b.zone];
const freeBays=l=>l.parking.stalls.filter(b=>bayOpen(b)).length;
const availableSpaces=l=>freeBays(l)+' of '+l.parking.stalls.length+' spaces available';
const parkingBook=()=>G.municipal.parking;
const atVehicle=c=>c&&!p.lot&&!G.rideJob&&!exchange&&!c.removed&&abs(c.s)<.4&&(car()===c||!car()&&dist(c,p)<5.6);
const permitOn=()=>parkingBook().permit>=G.day;
const hasPlacard=()=>parkingBook().placard>=G.day;
function parkingState(g,v){
 const data={permit:int(v?.permit),placard:int(v?.placard),seq:int(v?.seq),parked:{}};
 for(const c of g.cars){
  const s=v?.parked?.[c.id];if(!s||c.removed||!c.own||dist(s,c)>1.8)continue;
  data.parked[c.id]={x:num(s.x,c.x),z:num(s.z,c.z),start:num(s.start),paid:num(s.paid),ticket:int(s.ticket),last:num(s.last),notice:int(s.notice),driver:g.house.includes(s.driver)?s.driver:g.active}
 }return data
}
function checkCurb(c){
 const l=lotAround(c),r=roadFrame(c),k=CAR[c.type],half=k.w*.5;
 if(l){
  const b=l.parking.stalls.find(t=>abs(c.x-t.x)<1.83&&abs(c.z-t.z)<3.36),v={l,bay:b,rate:l.parking.rate};
  if(!b)return {...v,reason:'Keep the aisle clear'};
  const u=abs(cos(c.a)),w=abs(sin(c.a));
  if(abs(c.x-b.x)+half*u+w*k.l*.5>2.03||abs(c.z-b.z)+k.l*.5*u+w*half>3.66)v.reason='Park inside one space';
  else if(b.zone==='access'&&!hasPlacard())v.reason='Accessible space · placard required';
  else if(b.zone==='ev'&&!electric(c))v.reason='Electric vehicles only';
  else if(b.zone==='short'){v.short=true;v.rate=0}
  return v
 }
 const x=abs(c.x-road(street(c.x))),z=abs(c.z-road(street(c.z))),across=Math.min(x,z),along=Math.max(x,z);
 if(across>11.15||inSalt(c)||onPier(c)||distanceToLot(c,homeLot())<9)return {};
 if(along<11.1)return {reason:'Intersection or crosswalk'};
 const sea=(x<z?c.x:c.z)-lastStreet;
 if(sea>=7.29&&sea<10.72)return {street:true,...(abs(ad(c.a,r.a))>.36||r.offset<0||r.along<7?{reason:'Align with the waterfront bays'}:{})};
 if(across>6.89)return {reason:'Sidewalk'};
 if(along<16.8)return {reason:'Leave the crossing clear'};
 if(across<5.13||abs(r.offset)<5.1)return {reason:'Blocking the traffic lane'};
 if(r.offset<0||abs(ad(c.a,r.a))>.38)return {reason:'Face the direction of traffic'};
 const a=nearbyStripe(c);if(a?.type==='short')return {short:true,street:true};
 const why={fire:'Fire hydrant',bus:'Bus stop',pickup:'Passenger pickup only',load:'Loading only'}[a?.type];
 if(why)return {reason:why};
 if(across+half<6.65)return {reason:'Pull closer to the curb'};
 return {street:true}
}
const paidHour=t=>Math.floor(t/24)*12+cl(mod(t,24)-8,0,12);
const clockAtPaid=t=>Math.floor(t/12)*24+8+mod(t,12);
function parkRecord(c,create=false){
 const book=parkingBook();let s=book.parked[c.id];
 if(s&&(c.removed||!c.own||dist(s,c)>1.8)){delete book.parked[c.id];s=null}
 if(!s&&create&&c.own&&!c.removed){s={x:c.x,z:c.z,start:now(),last:now(),paid:0,ticket:0,notice:0,driver:p.id};book.parked[c.id]=s}
 return s
}
function parkingDue(s,v){
 if(v.reason)return s.start;
 if(v.short)return s.start+.5;
 if(v.rate)return clockAtPaid(Math.max(paidHour(s.start),s.paid,parkingBook().permit*12));
 return Infinity
}
function meterSummary(c,s=parkRecord(c),v=checkCurb(c)){
 if(!s)return '';const end=parkingDue(s,v);
 if(s.ticket)return 'Notice P'+s.ticket+' issued · move the vehicle';
 if(v.reason)return v.reason+' · move before '+clock(end+1/6);
 if(end===Infinity)return 'Free parking';
 if(end<=now())return (v.short?'Time limit reached':'Meter due')+' · '+(v.short?'move':'pay')+' by '+clock(end+1/6);
 return (v.short?'Leave by ':permitOn()?'Permit · through ':'Covered until ')+dayStamp(end)
}
function leftParked(c){
 if(!c.own||G.heat||G.rideJob||G.accident||c.flooded||inFacility()||!G.municipal)return;
 const v=checkCurb(c),s=parkRecord(c,!!(v.l||v.short||v.reason));if(!s)return;
 if(!v.reason&&v.l&&!G.visited.includes(v.l.id))G.visited.push(v.l.id);
 const warning=v.reason||v.rate&&parkingDue(s,v)<=now();
 toast(meterSummary(c,s,v)+(v.rate&&!v.reason?' · Phone → Parking':''),warning?'var(--gold)':'var(--green)');saveTimer=38
}
function parkingClock(data){
 if(!data||watching)return;
 for(const [id,s] of Object.entries(data.parked)){
  const c=G.cars.find(c=>c.id===+id);if(!c||!c.own||c.removed||inOtherUse(c)||dist(c,s)>1.8){delete data.parked[id];continue}
  const t=now(),elapsed=t-s.last;if(elapsed<.025)continue;s.last=t;if(c===car()||abs(c.s)>.35)continue;
  const v=checkCurb(c),due=parkingDue(s,v);if(v.bay?.zone==='ev'&&electric(c)&&!v.reason)c.fuel=cl(c.fuel+Math.max(0,Math.min(elapsed,due-t+elapsed))*18,0,100);
  if(due===Infinity||s.ticket||!G.flags.traffic)continue;
  const title=v.l?lotName(v.l)+(v.bay?' · bay '+v.bay.bay:''):district(c.x,c.z);
  if(!v.reason&&!s.notice&&due>t&&due-t<.27){s.notice=1;msg('Parking & Transit',title+' · '+(v.short?'Move your vehicle':'Extend your meter')+' before '+dayStamp(due)+'.')}
  if(t<due+1/6||v.rate&&!v.reason&&(G.h<8||G.h>=20))continue;
  s.ticket=++data.seq;const reason=v.reason||(v.short?'Over 30 minutes':'Expired meter'),amount=v.bay?.zone==='access'?90:v.reason?46:24;
  const ticket={id:s.ticket,kind:'parking',car:c.id,area:title,officer:'Parking & Transit',at:t,marks:0,reason,verified:true,paidAt:s.paid?clockAtPaid(s.paid):0,entered:s.start,deadline:due};
  G.fines.push({ticket,amount,due:G.day+4,paid:false,late:false,civil:true,name:'Parking · '+reason});recordCase('Parking P'+s.ticket,reason,title+' · '+money(amount));
  msg('Parking & Transit','Parking notice P'+s.ticket+' · '+reason+' at '+title+'. '+money(amount)+' due on day '+(G.day+4)+'. Review under Fines & reports.');saveTimer=38
 }
}
function meterCars(){return G.cars.filter(c=>c.own&&!c.removed&&!inOtherUse(c)&&parkRecord(c))}
function parkingAlerts(){return meterCars().filter(c=>{const s=parkRecord(c);return s&&!s.ticket&&parkingDue(s,checkCurb(c))-now()<.25}).length}
function meterPay(c,h,bank){
 if(!c?.own||c.removed||inOtherUse(c)||abs(c.s)>.35||!bank&&!atVehicle(c))return;
 const v=checkCurb(c);if(!v.l||!v.bay||v.reason||!v.rate||permitOn())return;
 const s=parkRecord(c,atVehicle(c));if(!s||s.ticket||s.paid-paidHour(now())+h>12.001)return;
 const cost=v.rate*h,label='Parking · '+lotName(v.l)+' #'+v.bay.bay;
 if(!(bank?bankChange(-cost,label):spend(cost,label)))return;
 s.paid=Math.max(s.paid,paidHour(now()))+h;s.notice=0;useHands('texting');toast(meterSummary(c,s,v),'var(--green)');msg('Parking & Transit',label+' · '+money(cost)+' · '+meterSummary(c,s,v)+'.');saveTimer=39;redraw(true)
}
function myMeter(c,inside=false){
 const v=checkCurb(c),s=parkRecord(c);if(!s&&(!v.l||!atVehicle(c)))return '';
 const line=s?meterSummary(c,s,v):v.reason||spaceLabel(v.bay)+' · '+(v.rate?money(v.rate)+'/h':'Free');
 let options='';const can=!v.reason&&v.rate&&!permitOn()&&!s?.ticket;
 if(inside&&can){
  const card=G.bank>=v.rate,remote=!atVehicle(c);options+=`<small>08:00–20:00 · paid hours carry over overnight. ${remote?'Remote payments use savings.':'Pay cash here or use savings.'}</small>`;
  for(const h of [1,3,6]){const n=v.rate*h,bank=remote||G.cash<n,more=(s?.paid||0)-paidHour(now());options+=btn('+'+h+' h · '+money(n)+(bank?' bank':''),()=>meterPay(c,h,bank),'small',bank&&(!card||G.bank<n)||more+h>12.001)}
 }
 if(v.bay?.zone==='ev'&&electric(c))options+=`<small>EV charging while parked · ${Math.round(c.fuel)}% · 18% per hour</small>`;
 if(!inside)options+=btn('Parking',()=>show('parking',{id:v.l?.id}),'small',false,'car');
 if(s?.ticket)options+=btn('View notices',()=>show('reports',{tab:'account'}),'small');
 return `<div class="meter-pass"><strong>${CAR[c.type].n} #${c.id}${v.bay?' · space '+v.bay.bay:''}</strong><small>${esc(v.l?lotName(v.l):district(c.x,c.z))}</small><b>${esc(line)}</b><div class="flex">${options}</div></div>`
}
function parkingLegend(){return `<div class="box"><div class="between"><b>Public parking</b>${tag(publicLots.length+' lots')}</div><p>White spaces are standard, green is 30 minutes, blue requires a placard. Teal is for electric vehicles. Select a P to see spaces and directions.</p>${btn('Meters & permits',()=>show('parking'),'small',false,'car')}</div>`}
function parkingGuide(){return `<details class="note park-rules"><summary>Parking rules &amp; curb colors</summary><p>Park parallel on the right, close to the curb. Keep the sidewalk, intersections, bus stops and crossings clear. Leave about 6 m before crossings and 4.6 m around hydrants.</p><p><b style="color:#ff9d98">Red:</b> keep clear. <b>White:</b> passenger pickup or drop-off. <b style="color:#ffd881">Yellow:</b> loading only. <b style="color:#83dbab">Green:</b> 30 min. <b style="color:#80bcff">Blue:</b> placard only. Electric spaces are reserved for EVs.</p><p>Use a meter from 08:00–20:00. Parking staff allow 10 city minutes to pay or move after you leave the vehicle. A weekly pass covers meters, not special restrictions. Notices carry no driving points.</p></details>`}
function parkingAction(c){
 if(G.heat||G.rideJob||G.accident||exchange||p.lot)return null;
 const l=lotAround(c||p,1.8);if(!l)return null;
 return ['e',c&&abs(c.s)>.48?'Stop in the aisle':c&&!checkCurb(c).bay?'Park assist':'Parking & meter',()=>show('parking',{id:l.id})]
}
function parkingNear(l){
 if(l.parking||!l.id||G.rideJob||!l.agency&&!l.sight&&!atWheel())return '';
 const lot=[...publicLots].sort((a,b)=>dist(l,a)-dist(l,b)).find(q=>q.parking.stalls.some(b=>b.zone==='general'&&bayOpen(b)));
 if(!lot)return '';
 return btn('Parking · '+Math.round(dist(l,lot))+' m',()=>show('parking',{id:lot.id,near:l.id}),'small',false,'car')
}
function lotGrid(l,c){
 const count=l.parking.count,stalls=l.parking.stalls;
 const boxes=stalls.map(b=>{const mine=c&&checkCurb(c).bay===b,open=bayOpen(b);return `<span style="--bay:${stallTint[b.zone]}" class="${mine?'here':open?'':'busy'}" title="${spaceLabel(b)}">${mine?'YOU':!open?'×':b.zone==='short'?'30':b.zone==='ev'?'EV':b.zone==='access'?'A':b.bay}</span>`});
 return `<div class="bay-plan" style="--count:${count}">${boxes.slice(0,count).join('')}<small>↔ &nbsp; Center aisle &nbsp; ↔</small>${boxes.slice(count).join('')}</div><small>A · placard &nbsp; 30 · half hour &nbsp; EV · charging &nbsp; × occupied</small>`
}
V.parking=o=>{
 const l=L[o.id]?.parking?L[o.id]:null,c=car(),here=!p.lot&&lotAround(c||p,1.8),v=c&&checkCurb(c),cars=meterCars();
 if(c?.own&&atVehicle(c)&&v.l&&!cars.includes(c))cars.unshift(c);
 let h='';if(l){
  const destination=L[o.near];if(destination)h+=`<p class="note">Nearest lot with a standard space · ${Math.round(dist(destination,l))} m from ${esc(destination.n)}.</p>`;
  h+=`<div class="bureau-head"><small>${district(l.x,l.z)}</small><strong>${lotName(l)}</strong><p>${availableSpaces(l)} · ${l.parking.rate?money(l.parking.rate)+'/h, 08:00–20:00':'Free public parking'}</p>${lotGrid(l,c)}</div>`;
  if(here===l&&c){
   if(!c.own)h+='<p>Assisted parking is available for owned vehicles.</p>';
   else if(!v.bay||v.reason){const ok=canAssistPark(l,c);h+=`<p>${v.bay&&v.reason?esc(v.reason)+'. ':''}Stop in the middle aisle, then let park assist line you up. Brake or steer to cancel.</p><div class="stack">${tile('car',ok||'Park in a standard space','Watch the car pull in · exit with F when parked',()=>beginParkAssist(l,c,'general'),'',!!ok)}${electric(c)?tile('fuel','Park & charge','EV space · charge while parked',()=>beginParkAssist(l,c,'ev'),'',!!ok):''}${tile('clock','Short stay','30 minutes free · no extensions',()=>beginParkAssist(l,c,'short'),'',!!ok)}${hasPlacard()?tile('heart','Accessible space','Use your current placard',()=>beginParkAssist(l,c,'access'),'',!!ok):''}</div>`}
  }else if(!here||here!==l)h+=btn('Set GPS',()=>pinLocation(l),'fill primary',false,'pin');
 }else{
  const count=publicLots.filter(x=>!x.parking.rate).length;
  h+=`<div class="bureau-head"><small>PALMERA PARKING</small><strong>${publicLots.length} public lots</strong><p>${count} free · ${permitOn()?'Weekly pass through day '+parkingBook().permit:'Meter hours 08:00–20:00'}</p></div>`;
  if(here)h+=tile('car','Here · '+lotName(here),availableSpaces(here),()=>show('parking',{id:here.id}));
  else if(c&&abs(c.s)<1.25)h+=`<p class="note">${v.reason?'No parking · '+v.reason:v.short?'30-minute stay':v.street?'Free curb parking':'Off street'}</p>`;
 }
 h+=cars.filter(t=>!l||lotAround(t)===l).map(t=>myMeter(t,true)).join('');
 if(!l)h+=`<div class="stack">${tile('file','Parking & Transit','Passes, placards and citation reviews',()=>show('municipal',{id:'parkingDept'}))}${tile('scales','Notices & receipts','Review outstanding balances',()=>show('reports',{tab:'account'}))}</div>`;
 h+=parkingGuide();if(!l)h+=`<h3>Nearby parking</h3><div class="stack">${[...publicLots].sort((a,b)=>dist(a,outside())-dist(b,outside())).map(a=>tile('pin',lotName(a),Math.round(dist(a,outside()))+' m · '+freeBays(a)+' open · '+(a.parking.rate?money(a.parking.rate)+'/h':'Free'),()=>show('parking',{id:a.id}))).join('')}</div>`;
 return panel('Parking',clock(G.h)+' · '+money(G.cash)+' cash · '+money(G.bank)+' bank',h,btn('Back',back)+btn(l?'All lots':'Parking map',()=>l?show('parking'):mapLayerGo('parking'),'primary',false,'map'),'phone','car')
};
// Park assist follows a swept curve from the aisle to a real, unoccupied bay.
// It never teleports a car, overwrites other car positions or ignores foot traffic.
let parkAssist=null;
function canAssistPark(l,c){
 if(!c?.own||!atWheel()||playerStop()||G.heat||G.accident||G.task?.time||p.q.length||c.fuel<=0||c.hp<=0)return 'Park assist unavailable';
 if(abs(c.s)>.43)return 'Stop the vehicle first';
 if(lotAround(c,1.8)!==l||abs(c.z-l.z)>3.63)return 'Move to the center aisle';return ''
}
function parkingCurve(c,b){
 const from={x:c.x,z:c.z,a:c.a},mid=localPoint(from,0,cl(dist(c,b)*.415,1.3,4.7)),end={x:b.x,z:b.z-Math.sign(b.z-c.z)*5};
 const path=[from];let length=0;
 for(let j=1;j<=64;j++){
  const u=j/64,w=1-u,pt=k=>from[k]*w**3+3*mid[k]*u*w*w+3*end[k]*u*u*w+b[k]*u**3,prev=path.at(-1),q={x:pt('x'),z:pt('z')};q.a=j===64?b.a:angle(prev,q);
  if(abs(ad(prev.a,q.a))>.215||blockedAt(c,q.x,q.z,q.a))return null;
  length+=dist(q,prev);path.push(q)
 }
 return {path,length}
}
function beginParkAssist(l,c,zone){
 if(canAssistPark(l,c)||zone==='access'&&!hasPlacard()||zone==='ev'&&!electric(c))return;
 const list=l.parking.stalls.filter(b=>b.zone===zone&&bayOpen(b,c)).sort((a,b)=>dist(c,a)-dist(c,b));
 for(const b of list){const plan=parkingCurve(c,b);if(!plan)continue;
  const right=(b.x-c.x)*cos(c.a)+(b.z-c.z)*sin(c.a)>0;setTurn(c,right?1:-1);c.s=0;
  parkAssist={...plan,b,c,l,u:0};closeAll();resetKeys();return
 }
 toast(list.length?'No clear path. Line up along the aisle and try again.':'No free spaces of this kind.');
}
function endParkAssist(){const v=parkAssist;if(!v)return;parkAssist=null;v.c.braking=true;v.c.s=0;setTurn(v.c,0);hudTimer=0}
function parkDrive(c,dt,fw,lr){
 const v=parkAssist;if(!v)return false;
 if(v.c!==c||G.heat||G.accident||key[' ']||abs(fw)+abs(lr)>.16){endParkAssist();return false}
 const t=cl(v.u+dt/(2.2+v.length/3.46),0,1),f=64*t*t*(3-2*t),index=Math.min(63,Math.floor(f)),a=v.path[index],b=v.path[index+1],u=f-index;
 const pos={x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),a:a.a+ad(a.a,b.a)*u},d=dist(c,pos);
 if(blockedAt(c,pos.x,pos.z,pos.a)||[...walkers,...people()].some(w=>w!==p&&!w.ride&&!w.lot&&!w.gone&&dist(w,c)<6&&inCarBounds({...pos,type:c.type},w.x,w.z,.38))){endParkAssist();toast('Path blocked · parked maneuver stopped.');return true}
 const old=abs(c.s);Object.assign(c,pos,{s:dt>0?d/dt:0,braking:t>.73});Object.assign(p,pos);energyTick(c,dt,old);c.km=(c.km||0)+d/1000;G.stat.km+=d/1000;v.u=t;
 if(camHold<=0&&opt.autocam)camYaw+=ad(camYaw,c.a)*Math.min(1,dt*4);
 if(t===1){endParkAssist();skill('drive',.033);banner('Parked in bay '+v.b.bay,(v.l.parking.rate&&v.b.zone!=='short'&&!permitOn()?'Y · Pay meter   ':'')+'F · Exit vehicle');hudTimer=0}
 return true
}
