// Kerbside valet. "Deliver" used to move the car to the player's feet. Now a
// named valet goes to the car, deals with what stops it being driven, and
// drives it through traffic and signals to a legal kerb near the player,
// then gets out and hands it over. The car is only ever placed by hand where
// the player cannot see it: when it is taken out of home storage.
let valet483=null;const leaving483=[];
const stages483={out:'Valet on the way to it',fix:'Getting it ready',load:'Getting in',drive:'On the road',curb:'Pulling in',hand:'Waiting at the kerb'};
function needs483(c){
 if(inSalt(c)||c.flooded)return ['water'];
 if(c.hp<=12||c.bag385||unsafe289(c))return ['wreck'];
 const out=[];
 if(!footPowered(c)&&c.fuel<=2)out.push('fuel');
 if(four295(c)&&c.rubber295?.some(flat295))out.push('tire');
 return out
}
function quote483(c,fee=20){
 const from=c.stored?entry214(homeLot()):c,d=dist(from,outside()),needs=needs483(c);
 const extra=needs.includes('wreck')?towCost(c):(needs.includes('fuel')?15:0)+(needs.includes('tire')?18:0);
 const base=fee?fee+2*Math.round(d/400):0;
 // The valet's own trip to the car, the work, then the drive at town pace.
 const out=cl(18+d/40,20,55),work=needs.includes('wreck')?45:(needs.includes('fuel')?14:0)+(needs.includes('tire')?22:0);
 return {d,needs,base,extra,total:base+extra,out,work,minutes:Math.max(1,Math.round((out+work+d/7+12)/60))}
}
const label483=(c,free=false)=>valet483?.c===c?'Kerbside · '+stages483[valet483.stage]:free?'Recover · free':'Kerbside valet · '+money(quote483(c).total);
function order483(c,fee){
 if(valet483)return toast(valet483.c===c?'Kerbside · '+stages483[valet483.stage]+' · '+Math.round(dist(c.stored?homeLot():c,outside()))+' m':'Kerbside is already bringing a vehicle.');
 const q=quote483(c,fee),name=CAR[c.type].n;
 if(q.needs[0]==='water')return toast('Use roadside recovery to return it to land.');
 if(!c.stored&&q.d<45)return toast(name+' is '+Math.round(q.d)+' m away.');
 if(G.cash<q.total)return toast('Kerbside quotes '+money(q.total)+'. You have '+money(G.cash)+'.');
 const work=q.needs.includes('wreck')?' It cannot be driven as it is: a mobile mechanic makes it roadworthy first ('+money(q.extra)+').':q.needs.length?' Before driving: '+q.needs.map(k=>k==='fuel'?'a can of fuel ($15)':'flat tire inflated ($18, the leak still needs a shop)').join(' and ')+'.':'';
 const actor=seedDriver147({id:4830+c.id+G.day,type:1},G.seed);
 confirmBox('Kerbside valet?',`${actor.name} goes to your ${name} ${c.stored?'at home':Math.round(q.d)+' m away'}, then drives it through traffic to the nearest legal kerb by you.${work} About ${q.minutes} min. ${q.total?money(q.total)+', refunded if it cannot be delivered.':'No charge.'} Stay near here.`,()=>{
  if(valet483||!G.cars.includes(c)||!c.own||inOtherUse(c)||q.total&&!spend(q.total,'Kerbside valet'))return back();
  c.valet483=true;G.cool.valet483=c.id;
  valet483={c,city:G,stage:'out',seconds:0,at:0,out:q.out,work:q.work,needs:q.needs,fee:q.total,retries:0,moved:0,pin:coords(outside()),
   x:{f:{...actor,look:1,shades:false,pal:{...actor.pal,shirt:'#1f7a5c',pants:'#22262e'}},x:c.x,z:c.z,a:0,ph:0,motion:0,stage:'back',lot:''}};
  closeAll();saveTimer=38;msg('Kerbside',actor.name+' is on the way to your '+name+'. About '+q.minutes+' min.');toast('Kerbside · '+actor.name+' is on the way to it')
 },q.total?'Request · '+money(q.total):'Request')
}
function free483(c){
 delete c.valet483;delete c.driver;c.serviceRide=false;c.vacant=false;c.hazards=false;c.door=0;c.s=0;setTurn(c,0);delete G.cool.valet483;saveTimer=38;hudTimer=0
}
function walkOff483(v){
 if(v.stage==='out'||v.stage==='drive'||v.stage==='load'&&v.seconds-v.at>.6)return;
 const base=L.dealer?entry214(L.dealer):v.x;v.x.stage='back';leaving483.push({x:v.x,to:base,age:0,city:G})
}
function fail483(reason,refund=true){
 const v=valet483;if(!v)return;valet483=null;
 if(G.cars.includes(v.c))free483(v.c);else delete G.cool.valet483;
 if(refund&&v.fee)bankChange(v.fee,'Refund · Kerbside valet');
 msg('Kerbside',reason+(refund&&v.fee?' '+money(v.fee)+' refunded to savings.':''));toast('Kerbside · '+reason,'var(--gold)');walkOff483(v)
}
function done483(handed){
 const v=valet483;valet483=null;free483(v.c);
 const text=handed?v.x.f.name+' hands you the key. '+CAR[v.c.type].n+' is yours.':CAR[v.c.type].n+' is locked at the kerb. The key is in the Kerbside lockbox on the door.';
 msg('Kerbside',text);toast('Kerbside · '+text,'var(--green)');Sound.play('action');walkOff483(v)
}
// Put a car that is in home storage, or boxed in somewhere with no way out,
// on a legal kerb beside where it already is. Never within sight of the player.
function toKerb483(c,pin,home=false){
 if(!p.lot&&dist(p,pin)<60)return false;
 const parked=G.cars.filter(b=>b!==c&&!b.removed&&!b.ai&&!b.response&&!b.pilot&&!b.returnNav),tries=[];
 if(home){
  // The same driveway or kerb the owner's own garage door opens onto.
  const bay=homeLot().apron;if(bay)tries.push(parkingSpot(c,{x:bay.x,z:bay.z,a:bay.a},bay.a)||bay);
  const kerb=curb168(c);if(kerb)tries.push(kerb)
 }
 for(const place of curbArrivals(c,pin,parked).sort((a,b)=>a.walk-b.walk).slice(0,8))tries.push(place.here);
 const was={x:c.x,z:c.z,a:c.a,removed:c.removed,stored:c.stored,s:c.s,ai:c.ai};
 for(const q of tries){
  if(!Number.isFinite(q?.x)||blockedAt(c,q.x,q.z,q.a))continue;
  Object.assign(c,{x:q.x,z:q.z,a:q.a,s:0,ai:false,removed:false,stored:false});
  if(depart61(c,parked).length)return true
 }
 Object.assign(c,was);return false
}
function valetTick483(dt){
 for(let i=leaving483.length-1;i>=0;i--){
  const w=leaving483[i];w.age+=dt;
  if(w.city!==G||w.age>240||dist(p,w.x)>70&&w.age>2||walk356(w.x,w.to,dt))leaving483.splice(i,1)
 }
 let v=valet483;
 if(v&&v.city!==G)v=valet483=null;
 if(!v){
  // A save made while the valet was driving: the same car carries on from where it is.
  const id=G.cool.valet483;if(!id)return;
  const c=G.cars.find(b=>b.id===id&&b.own&&!b.removed);delete G.cool.valet483;if(!c||dist(c,outside())<30)return;
  const actor=seedDriver147({id:4830+c.id+G.day,type:1},G.seed);
  c.valet483=true;G.cool.valet483=c.id;Object.assign(c,{driver:actor,serviceRide:true,vacant:false});
  v=valet483={c,city:G,stage:'drive',seconds:0,at:0,out:0,work:0,needs:[],fee:0,retries:0,moved:0,pin:coords(outside()),x:{f:{...actor,look:1,shades:false,pal:{...actor.pal,shirt:'#1f7a5c',pants:'#22262e'}},x:c.x,z:c.z,a:0,ph:0,motion:0,stage:'back',lot:''}}
 }
 const c=v.c,x=v.x;
 if(!G.cars.includes(c)||c.stolen||inSalt(c)||c.removed&&!c.stored)return fail483('Your vehicle is no longer available.');
 if(car()===c)return v.stage==='drive'?0:done483(true);
 v.seconds+=dt;const age=v.seconds-v.at,side=doorSide(c,1)||1;
 const next=k=>{v.stage=k;v.at=v.seconds;hudTimer=0};
 if(v.stage==='out'){
  if(age<v.out)return;
  if(!c.stored&&!p.lot&&dist(p,c)<40)return fail483('You reached it before the valet did.');
  if(c.stored&&!toKerb483(c,entry214(homeLot()),true))return age>v.out+40?fail483('No free kerb outside your home.'):0;
  Object.assign(x,freeFoot(sideSpot(c,side)),{a:c.a-side*PI/2,motion:0});c.hazards=true;c.vacant=true;
  next(v.work?'fix':'load')
 }else if(v.stage==='fix'){
  if(age<v.work)return;
  if(v.needs.includes('wreck')){motorBill358(c,towCost(c),100,'Kerbside mobile mechanic');reset435(c);Object.assign(c,{hp:100,fuel:Math.max(c.fuel,35),service:Math.max(c.service??100,60)});delete c.bag385}
  if(v.needs.includes('fuel'))c.fuel=Math.max(c.fuel,12);
  if(v.needs.includes('tire'))for(const t of c.rubber295||[])if(flat295(t)){t.air=.86;t.at=now()}
  next('load')
 }else if(v.stage==='load'){
  c.doorSide=side;c.door=swing71(age/1.1);
  if(age>=1.1){Object.assign(c,{door:0,hazards:false,vacant:false,driver:x.f,serviceRide:true,ai:false});v.g=null;next('drive');toast('Kerbside · '+x.f.name+' is driving your '+CAR[c.type].n+' over')}
 }else if(v.stage==='drive'){
  if(!v.g){
   v.g=serviceRoute61(c,v.pin,true);
   if(!v.g){
    if(age>5*(v.retries+1)){
     v.retries++;
     if(v.retries===2&&!v.moved&&toKerb483(c,coords(c)))v.moved=1;
     if(v.retries>5)return fail483('No way through to you. Your '+CAR[c.type].n+' is parked where it was.')
    }
    return
   }
   Object.assign(v.g,{mode:'passenger',limit:busyHour()?39:46})
  }
  const g=v.g;runGuide61(c,dt,g);Object.assign(x,coords(c));
  if(g.at+.002>=g.length){
   c.s=0;c.braking=true;
   if(!halt61(c)||dist(c,outside())>150&&v.retries<5){v.retries++;v.pin=coords(outside());v.g=null;v.at=v.seconds;return}
   c.hazards=true;setTurn(c,0);next('curb')
  }else if(g.wait>12){v.g=null;v.retries++;v.at=v.seconds}
  if(v.seconds>900)return fail483('The drive took too long. Your '+CAR[c.type].n+' is parked where it stopped.')
 }else if(v.stage==='curb'){
  c.doorSide=side;c.door=swing71(age/1.23);
  if(age>=.57&&!c.vacant){c.vacant=true;Object.assign(x,freeFoot(sideSpot(c,side)));x.a=c.a+side*PI/2}
  if(age>=1.23){c.door=0;c.serviceRide=false;next('hand');msg('Kerbside',x.f.name+' has parked your '+CAR[c.type].n+' '+Math.round(dist(c,outside()))+' m from you and is waiting beside it.');toast('Kerbside · Your '+CAR[c.type].n+' is at the kerb','var(--green)');G.pin={x:c.x,z:c.z,n:CAR[c.type].n,id:''}}
 }else if(v.stage==='hand'){
  const near=!p.lot&&dist(p,x)<3.4;if(!p.lot&&dist(p,x)<14)x.a=angle(x,p);
  if(near||age>150)done483(near)
 }
}
function street483(){
 for(const w of leaving483)if(w.city===G&&dist(w.x,p)<68)humanoid(w.x.f,w.x.x,w.x.z,w.x.a,w.x.ph,w.x.motion,0,1,'',false);
 const v=valet483;if(!v||v.city!==G||dist(v.x,p)>68)return;
 const out=v.stage==='fix'||v.stage==='hand'||v.stage==='load'&&v.seconds-v.at<.6||v.stage==='curb'&&v.c.vacant;
 if(out)humanoid(v.x.f,v.x.x,v.x.z,v.x.a,v.x.ph,0,0,1,v.stage==='fix'?'reach':'',false)
}
