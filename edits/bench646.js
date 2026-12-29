// 646 · One rule for "the car is at the shop". The service desk took a car up
// to 13 m away, or with you still in it, while the gearbox page used the
// street rule: on foot and within 6 m. Same car, same desk, two answers.
const shops646=['paint','service'];
function desk646(c){
 if(!c||c.removed||c.pilot||c.booking||unsafe289(c)||inSalt(c)||G.heat||G.rideJob||p.q.length||inFacility()||abs(c.s)>=.39)return false;
 if(p.ride&&p.ride!==c.id)return false;
 return p.lot?shops646.includes(p.lot)&&dist(outside(),c)<22:shops646.some(id=>dist(p,L[id].entry)<18)&&(p.ride===c.id||dist(p,c)<=13)
}
// Handing over the keys: you get out before anybody lifts the car.
function keys646(c){
 if(car()===c)leaveCar();
 if(!p.ride)return true;
 toast('Step out of the car to hand over the keys.');return false
}
function refuse646(c){
 return !c.own?'Gearbox work needs a car registered to you.':inOtherUse(c)?'Someone else is using this car.':abs(c.s)>=.39?'Stop the car first.':G.heat?'Not while the police are after you.':'Bring the car up to the shop.'
}
// --- Parts by mail, fitted at home. Tessa's price is labor plus parts; here
// you pay for the parts, wait a day, and need the room and the know-how.
const need646={gearbox:[6],tune:[2,4,6],engine:[1,2,5],trans:[3,5,6],brakes:[2,3,5],chassis:[3,4,5],power:[1,3,4],armor:[2,3,5],audio:[1,2,3],spoiler:[1]};
const systems646={gearbox:'Gearbox',tune:'Tuning',engine:'Engine',trans:'Drivetrain',brakes:'Brakes',chassis:'Suspension',power:'Economy',armor:'Body armor',audio:'Audio',spoiler:'Spoiler'};
const shelf646=()=>G.parts646??={seq:0,list:[]};
function read646(raw){
 const seen=new Set(),list=arr(raw?.list).filter(v=>v&&own(need646,v.k)&&Number.isFinite(v.ready)).slice(-40).map(v=>({id:int(v.id,0,0,1e9),car:int(v.car,0,0,1e9),k:v.k,lv:int(v.lv,1,1,need646[v.k].length),back:!!v.back,name:text(v.name,systems646[v.k],80),price:int(v.price,0,0,20000),ready:num(v.ready,0,0,1e8),told:!!v.told})).filter(v=>v.id&&v.car&&!seen.has(v.id)&&seen.add(v.id));
 return {seq:list.reduce((n,v)=>Math.max(n,v.id),int(raw?.seq,0,0,1e9)),list}
}
function offer646(c,k){
 if(!c||isOpenRide(c))return null;
 let lv=1,raw,name,back=false;
 if(k==='gearbox'){
  const kit=kits562[c.type];if(!kit)return null;back=!!fitted562(c);raw=back?Math.round(kit.fee*.24):kit.fee;
  name=back?'Factory gearbox refit · seals and fluid':kit.name+' · '+(kit.box.length-1)+'-speed kit'
 }else{
  lv=levelOf501(c,k)+1;const v=part501(c,k,lv);if(lv>need646[k].length||!v)return null;name=v.name+' · '+v.brand;
  raw=k==='tune'?250+(lv-1)*150:k==='spoiler'?180:['engine','armor','audio'].includes(k)?220+(lv-1)*170:({brakes:110,chassis:145,trans:170,power:165})[k]*lv
 }
 const s=split479(raw);
 return {k,lv,back,name,price:Math.max(1,s.parts),hours:Math.round(cl(s.hours*(1.5-.12*skillTier(p,'mechanic')),.5,6)*10)/10,need:need646[k][lv-1]}
}
const fits646=(c,v)=>{const o=offer646(c,v.k);return !!o&&o.lv===v.lv&&o.back===v.back};
function bench646(c){
 return !!c?.own&&!unsafe289(c)&&!c.flooded&&!inOtherUse(c)&&!G.heat&&!p.ride&&!G.rideJob&&!p.q.length&&!inFacility()&&abs(c.s)<.39&&(garageAccess(c)||!c.removed&&!!homeBay(c)&&(inHome70()||!p.lot&&dist(p,c)<8))
}
function why646(c,v,o){
 return now()<v.ready?'Arrives '+dayStamp(v.ready):!o||!fits646(c,v)?'No longer matches this car. Send it back.':p.skills.mechanic<o.need?'Needs Mechanical '+o.need+' · you have '+p.skills.mechanic.toFixed(1):!bench646(c)?'Needs the car in your home garage or driveway, with you there':''
}
function buy646(c,k){
 const o=offer646(c,k),s=shelf646();if(!o||s.list.some(v=>v.car===c.id&&v.k===k))return;
 if(purse607()<o.price)return toast('That is '+money(o.price)+'. You have '+money(G.cash)+'.');
 confirmBox('Order '+o.name+'?',money(o.price)+' for the parts · delivered to '+homeLot().n+' tomorrow. Fitting takes about '+o.hours+' h at home and Mechanical '+o.need+'. Unused parts can go back for a refund.',()=>{
  if(!c.own||!spend(o.price,'Car parts'))return back();
  s.list.push({id:++s.seq,car:c.id,k,lv:o.lv,back:o.back,name:o.name,price:o.price,ready:G.day*24+10+s.seq%7,told:false});saveTimer=38;back();redraw()
 },'Order · '+money(o.price))
}
function fit646(c,v){
 const s=shelf646(),o=offer646(c,v.k),me=p;if(!s.list.includes(v)||why646(c,v,o))return redraw();
 if(!p.lot)p.a=angle(p,c);
 livedStep('garageWork',v.name.split(' · ')[0],o.hours,0,null,{category:'solo',title:v.name.split(' · ')[0],parts:['Raise the car','Fit the parts','Check and test'],motions:['notes','garageWork','garageWork'],outdoors:!p.lot,seconds:cl(3+o.hours*1.6,4,10)},()=>{
  if(p!==me||!s.list.includes(v)||!G.cars.includes(c)||!c.own||inOtherUse(c)||G.heat||!garageAccess(c)&&(c.removed||!homeBay(c))||!fits646(c,v))return toast('Work stopped. The parts are still on the shelf.');
  s.list.splice(s.list.indexOf(v),1);
  if(v.k==='gearbox')changeBox562(c);else if(v.k==='tune')c.tune=v.lv;else if(v.k==='spoiler')(c.mods??={}).spoiler=true;else if(['engine','armor','audio'].includes(v.k))(c.mods??={})[v.k]=v.lv;else rig(c)[v.k]=v.lv;
  skill('mechanic',.5);saveTimer=38;hudTimer=0;show('bench646',{id:c.id,done:v.name})
 })
}
function return646(v){
 const s=shelf646(),i=s.list.indexOf(v);if(i<0)return;s.list.splice(i,1);transact(v.price,'Car parts · returned');saveTimer=38
}
function mail646(){
 if(!G.parts646)return;
 for(const v of [...G.parts646.list]){
  const c=G.cars.find(c=>c.id===v.car);
  if(!c?.own||c.removed&&!c.stored&&!c.claim&&!call163(c)){return646(v);msg('Car parts',v.name+' · car no longer yours. '+money(v.price)+' refunded.');continue}
  if(!v.told&&now()>=v.ready){v.told=true;msg('Car parts',v.name+' for your '+CAR[c.type].n+' is at home.');toast('Car parts delivered · '+homeLot().n)}
 }
}
const benchLink646=c=>isOpenRide(c)?'':tile('box','Order parts, fit them yourself','Pay for parts only · needs your garage and Mechanical skill',()=>show('bench646',{id:c.id}),(n=>n?tag(n+' on order or in','good'):'')(shelf646().list.filter(v=>v.car===c.id).length));
V.bench646=o=>{
 const c=G.cars.find(v=>v.id===o.id);if(!c?.own)return V.vehicles({});
 const mine=shelf646().list.filter(v=>v.car===c.id);
 const got=mine.map(v=>{const f=offer646(c,v.k),why=why646(c,v,f);return `<div class="listrow"><div><b>${esc(v.name)}</b><br><small>${why?esc(why):'Ready · about '+f.hours+' h'}</small></div><div class="actions">${btn('Return',()=>confirmBox('Send it back?',money(v.price)+' returns to you.',()=>{return646(v);back();redraw()},'Return'),'small')}${btn('Fit',()=>fit646(c,v),'small primary',!!why,'tool')}</div></div>`}).join('');
 const list=Object.keys(need646).filter(k=>!mine.some(v=>v.k===k)).map(k=>offer646(c,k)).filter(Boolean).map(f=>`<div class="listrow"><div><b>${esc(f.name)}</b><br><small>${systems646[f.k]} · Mechanical ${f.need}${p.skills.mechanic<f.need?' (you have '+p.skills.mechanic.toFixed(1)+')':''} · ${f.hours} h</small></div>${btn('Order · '+money(f.price),()=>buy646(c,f.k),'small',purse607()<f.price)}</div>`).join('');
 return panel('Parts for home',CAR[c.type].n+' · '+money(G.cash),`${o.done?`<div class="note">${esc(o.done)} fitted.</div>`:''}<p>You buy the parts and do the work. Tessa Respray charges for labor too, but needs no skill from you.</p>${got?'<h3>Yours</h3>'+got:''}<h3>Order</h3>${list||'<p>Everything available is fitted or on order.</p>'}`,btn('Back',back,'fill'),'narrow','box')
};
