// Simulated operating mass in kg, by body family, including a driver.
// Project the equal and opposite impulses onto each car's permitted axis.
function mass385(c){
 const b=CAR[c.type],body=b.body.toLowerCase();
 if(isOpenRide(c))return motorCycle(c)?302:98;
 if(c.type===18)return 10400;if(c.type===11)return 4470;
 return cl(b.l*b.w*178+(/truck|pickup|van|suv|utility|offroad/.test(body)?346:0)+(electric(c)?216:0)+(c.mods?.armor||0)*65,903,3650)
}
function impulse385(c,b,v,n,hit,closing){
 const m=mass385(c),k=b?mass385(b):Infinity,elastic=cl(.21-closing*.006,.055,.2);
 const impulse=closing*(1+elastic)/(1/m+1/k);
 const a=impulse/m,y=impulse/k,other=b?sin(b.a)*hit.nx-cos(b.a)*hit.nz:0;
 const velocity=v+a*n,transfer=b?b.s-y*other:0;
 // A parked body absorbs energy through brakes and tires. Resolve the
 // constrained normal again instead of adding forward energy every frame.
 const fixed=b&&!occupiedCar(b)&&b!==car();
 const u=fixed?velocity*.25:velocity;
 return {a:Math.min(53,a),b:Math.min(53,y),v:u,w:fixed?0:transfer}
}
function rebound385(c,b,h){
 const apply=(c,s)=>{
  c.braking=true;const mine=c===car();
  c.s=!c.hp?0:mine?cl(s,-5.8,CAR[c.type].max):cl(s,0,Math.max(2.8,abs(c.s)));
  if(c.ai)c.stopFor=Math.max(c.stopFor||0,worldTime+2.1);
  if(mine){c.slip=cl((c.slip||0)*.44,-.14,.14);if(c.bag385)c.s=cl(c.s,-1.2,2.5)}
 };
 apply(c,h.v);if(b)apply(b,h.w)
}
function protect385(c,v,hit,other){
 if(!G.flags.accidents||!four295(c)||c.bag385||v<9.4||!hit||G.rideJob||lessonFor(c)||cheats.condition)return false;
 const front=(other?1:-1)*(sin(c.a)*hit.nx-cos(c.a)*hit.nz);
 if(front<.65||front*v<9.3)return false;
 c.bag385=c.hazards=true;c.pop385=worldTime;setTurn(c,0);cruiseOff();
 toast('Airbag deployed · stop and check for injuries.','var(--gold)');return true
}
function injury385(c,v,protectedNow){
 const open=isOpenRide(c),belt=!open&&beltOn(c),x=Math.max(0,v-(open?3.9:belt?7.9:5.4));
 return cl(x*(.4+.035*x)*(open?1.76:belt?1:1.62)*(protectedNow?(belt?.59:.78):1),0,90)
}
function bag385(c,w,l){
 const t=cl((worldTime-(c.pop385??-3)-.12)/.55,0,1);
 oval(-w*.201,1.08-.105*t,-l*.107,.268,.242-t*.158,.215-t*.087,'#e8e0d1',8);
 if(c.panels290?.[0]>=16)for(let j=0;j<4;j++)link([-.24,1.09,-l*.21],[-.24+.21*cos(1.6*j),1.09+.123*sin(1.6*j),-l*.21+.168*sin(1.6*j)],.008,'#d8ebf7')
}
function read385(v,g){
 if(!v||!own(g.people,v.owner)||!Number.isFinite(v.x)||!Number.isFinite(v.z)||!Number.isInteger(v.car)||!v.car)return null;
 const r={owner:v.owner,car:v.car,other:int(v.other),event:int(v.event),at:num(v.at,0,0,(g.day-1)*24+g.h),x:num(v.x,0,WORLD_MIN,OUTER_LIMIT),z:num(v.z,0,WORLD_MIN,OUTER_LIMIT),place:text(v.place,'Palmera',72),name:text(v.name,'Vehicle',54),target:text(v.target,'',52),contact:text(v.contact,'',44),wait:num(v.wait,0,0,80),side:int(v.side,0,0,3),grade:int(v.grade,0,0,2)};
 for(const k of ['driver','checked','exchanged','filed','left','air','belt','open','hurt','help','closed','hazards'])r[k]=v[k]===true;
 const car=g.cars.find(c=>c.id===r.car);if(car&&!r.closed&&r.wait)car.hazards=r.hazards;
 return r
}
const incident385=()=>G.road385?.owner===p.id?G.road385:null;
const car385=id=>id&&G.cars.find(c=>c.id===id&&!c.removed&&!c.stored);
const log385=r=>r.event&&G.local.log.find(e=>e.id===r.event&&e.citation&&(e.player===r.owner&&e.carId===r.car||e.target===r.owner&&e.carId===r.other));
const near385=(r=incident385())=>!!r&&!r.closed&&!p.lot&&r.wait>0&&dist(p,r)<27&&(!car()||car().id===r.car);
const other385=r=>{const c=car385(r.other);return c&&dist(c,r)<22&&dist(c,p)<13&&abs(c.s)<1.5&&(!r.driver||occupiedCar(c))?c:null};
function scene385(c,b,v,prior,hit){
 const old=incident385();if(old&&old.wait>0&&old.car===c.id&&old.other===(b?.id||0)&&now()-old.at<.036&&dist(old,c)<6)return;
 const e=G.local.log.findLast(e=>e.id>prior&&e.citation&&(e.carId===c.id||b&&e.carId===b.id));
 const driver=!!b&&occupiedCar(b)&&b.type!==8&&!b.response&&!b.serviceRide&&!b.booking;
 const z=(c===hit.other?1:-1)*(hit.nx*sin(c.a)-hit.nz*cos(c.a)),x=(c===hit.other?1:-1)*(hit.nx*cos(c.a)+hit.nz*sin(c.a));
 const r=G.road385={...coords(c),owner:p.id,car:c.id,other:b?.id||0,at:now(),place:street286(c)+' · '+district(c.x,c.z),name:vehicleTag(c),target:b?vehicleTag(b):hit.yard372?.name||'',event:e?.id||0,driver,open:isOpenRide(c),belt:beltOn(c),air:!!c.bag385,side:abs(z)>abs(x)?(z>0?0:1):x<0?2:3,grade:v>=13?2:v>=6.4?1:0,wait:driver?73:55};
 r.hazards=!!c.hazards;
 if(driver){
  const a=b.pilot?actorFor(b.pilot):b;
  if(a&&v>5){const load=mass385(c)/mass385(b)*v;if(load>7)hurtCivilian(a,cl((load-7)*1.28,0,51))}
  r.hurt=!!a&&(recordOf(a)?.well??100)<82;
  b.stopFor=worldTime+r.wait;b.hazards=!lightRide(b);b.driverLine=r.hurt?'I need medical help.':'Are you okay? Let’s exchange details.';b.lineUntil=worldTime+7
 }
 for(const a of [...walkers,...people()]){
  if(a===p||a.lot||a.ride||a.gone||a.dead||a.down||a.unit||a.q?.length||a.reactUntil>worldTime||dist(c,a)>10||callerBusy(a)||!clearLine(a,c,.1))continue;
  a.pause=worldTime+1.9;a.react='hands';a.reactUntil=a.pause;a.a=angle(a,c);a.shout=r.grade===2?'Is anyone hurt?':'Watch out!';a.motion=0
 }
 hudTimer=0;saveTimer=38;
 if(!c.bag385)toast('Stop nearby to check the collision scene.')
}
function watch385(dt){
 const r=G.road385;if(!r||r.closed||!r.wait)return;
 const b=car385(r.other),mine=car385(r.car);
 r.wait=Math.max(0,r.wait-dt);if(mine)r.hazards=!!mine.hazards;
 const away=r.owner===p.id&&(p.lot||dist(p,r)>32);
 if(r.driver&&b&&dist(b,r)<23&&b.ai){b.stopFor=Math.max(b.stopFor||0,worldTime+r.wait);if(r.wait>0)b.hazards=!lightRide(b)}
 if(away||!r.wait||now()-r.at>2){
  r.closed=true;
  if(b&&r.driver&&!unsafe289(b)){b.hazards=false;b.stopFor=worldTime+1.8}
  if(away&&!r.exchanged&&!r.filed&&!r.help&&r.other){
   r.left=true;recordCase('Collision',r.place,'Left without exchanging details');
   if(r.driver&&b){const e=log385(r);if(e?.player&&!e.reported&&!e.pending){const s=e.statements.find(s=>callerFor(s)===b&&!s.failed);if(s){s.call=true;queueReport(e)}}}
  }
 }
}
function act385(r,k){
 if(!r||r!==incident385()||!safeHere219()||G.heat||G.accident)return;
 const c=car385(r.car),b=other385(r),ready=near385(r);
 if(k==='filed'){
  if(!phone361()||r.filed||now()-r.at>24)return;
  const e=log385(r);
  if(e&&e.player===p.id){fileImpact219({event:e.id})}
  else if(e&&e.target===p.id&&!e.playerReport&&!e.resolved)priorIncident(e);
  useCharge(handUnit(),.14);useHands('dial',3.4);r.filed=true;
  recordCase('Collision statement',r.place,e?'Added to report #'+e.id:'Property record · no finding of fault');
  msg('Traffic desk',r.place+' · '+(e?'Statement attached to #'+e.id+'.':'Information recorded.')+' This is not an insurance claim.')
 }else if(!ready)return;
 else if(k==='hazards'&&c&&c===car()&&!r.open){r.hazards=c.hazards=!c.hazards;setTurn(c,0)}
 else if(k==='checked'&&!r.checked&&(!r.driver||b)){
  r.checked=true;useHands('talk',2.8);
  if(b&&r.driver){b.lineUntil=worldTime+5;b.driverLine=r.hurt?'I’m hurt. Can you call for help?':'I’m okay. Let’s trade information.'}
 }else if(k==='aid'&&r.hurt&&b&&phone361()&&r.checked){
  const a=b.pilot?actorFor(b.pilot):b;if(!a||recordOf(a)?.rescue201)return;
  dispatch201(a,'injury');if(!recordOf(a)?.rescue201)return toast('No ambulance available. Try again.');
  r.hurt=false;r.help=true;useCharge(handUnit(),.14);useHands('dial',3.2);b.lineUntil=worldTime+5;b.driverLine='Thank you. I’ll wait here.';r.wait=78
 }else if(k==='exchanged'&&r.other&&r.checked&&b&&!r.exchanged){
  r.exchanged=true;r.contact=r.driver?driverOf(b).name:'Contact note left';useHands('notes',3);
  recordCase('Collision details',r.contact,r.target);r.wait=Math.min(r.wait,18)
 }else return;
 saveTimer=38;hudTimer=0;redraw(true)
}
function link385(){const r=incident385();return r?tile('car','Last collision',dayStamp(r.at)+' · '+esc(r.name),()=>show('incident385')):''}
function diagram385(r){
 const color=['#ffc260','#ff9c57','#ff7664'][r.grade];
 const zones=['M21 20Q45 8 69 20','M21 118Q45 129 69 118','M14 40v54','M76 40v54'];
 return `<svg viewBox="0 0 90 140" aria-label="Impact location" role="img"><g fill="#171f2e"><rect x="15" y="28" width="60" height="23" rx="6"/><rect x="15" y="89" width="60" height="23" rx="6"/></g><rect x="20" y="15" width="50" height="107" rx="16" fill="#9cb3cd" stroke="#daeafa" stroke-width="1.7"/><g fill="#2d405a"><path d="M24 39Q45 30 66 39L61 54H29zM29 85H61L65 102Q45 110 25 102Z M24 47L28 58V81L24 92Z M66 47L62 58V81L66 92Z"/></g><path d="M29 21h7m18 0h7" stroke="#fcf8de" stroke-width="4" stroke-linecap="round"/><path d="${zones[r.side]}" stroke="${color}" stroke-linecap="round" stroke-width="8" fill="none"/></svg>`
}
V.incident385=()=>{
 const r=incident385();if(!r)return V.vehicles();
 const here=near385(r),c=car385(r.car),b=other385(r),busy=!safeHere219()||!!G.heat||!!G.accident,e=log385(r),phone=phone361();
 const status=r.filed?'Statement filed':r.left?'Left the scene':r.exchanged?'Details recorded':here?'At the scene':'Incident record';
 let h=`<header class="case385">${diagram385(r)}<div><small>${status.toUpperCase()}</small><strong>${['Front','Rear','Left side','Right side'][r.side]} · ${['Scrape','Impact','Heavy impact'][r.grade]}</strong><span>${esc(r.name)}</span><span>${r.open?'Open vehicle':r.belt?'Belt fastened':'Unbelted'}${r.air?' · Airbag deployed':''}</span></div></header>`;
 if(here){
  if(c===car()&&c&&!r.open)h+=btn('Hazard lights · '+(c.hazards?'On':'Off'),()=>act385(r,'hazards'),'fill '+(c.hazards?'selected':''),busy,'bolt');
  if(!r.checked)h+=btn(r.driver?'Check on the driver':'Check the scene',()=>act385(r,'checked'),'primary fill',busy||r.driver&&!b,'care');
  if(r.checked&&r.driver)h+='<p>'+(r.help?'Ambulance requested.':r.hurt?'The other driver needs help.':'The other driver reports no immediate injuries.')+'</p>';
  if(r.checked&&r.hurt&&b)h+=btn('Call an ambulance',()=>act385(r,'aid'),'primary fill',busy||!phone,'care');
  if(r.other&&!r.exchanged&&!r.help)h+=b?btn(r.driver?'Exchange details':'Leave a contact note',()=>act385(r,'exchanged'),'fill',busy||!r.checked||r.hurt,'file'):'<p>Stop close to the other vehicle to exchange details.</p>';
  if(contact219().self||G.accident)h+=urgentLink219()
 }
 if(r.target)h+=`<div class="box"><b>${esc(r.target)}</b><small style="display:block">${esc(r.contact||(r.other?'No details exchanged':'Property damage'))}</small></div>`;
 if(c?.hp<100)h+=condition290(c);
 if(e)h+=timeFact('Case #'+e.id,esc(e.status));
 if(!r.filed&&now()-r.at<=24)h+=btn('Call traffic desk',()=>confirmBox('File a statement?', 'Share your name, vehicle and location with dispatch. Statements can be considered in an investigation.',()=>{back();act385(r,'filed')},'File statement'),'fill',busy||!phone,'phone');
 h+=`<p>${phone?'Incident statements and repair claims are separate.':'You need a charged phone for calls and claims.'}</p>`;
 if(phone&&c?.own)h+=tile('shield','Harbor Mutual','Phone · Review claims and receipts',()=>open359('claims'));
 if(c?.own&&here)h+=tile('tool','Roadside help','Vehicles · Recovery and repairs',()=>show('vehicles'));
 return panel('Collision scene',dayStamp(r.at)+' · '+esc(r.place),h,btn('Back',back,'fill'),'narrow incident385','car')
}