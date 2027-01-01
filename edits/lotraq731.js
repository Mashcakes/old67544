// LoTraq, the security counters at Palmera Service and Apex Motor Lab.
const sites731=['service','addr245'];
const products731=[
 {bit:1,name:'Chirp',price:145,detail:'Sounds on an access attempt. People nearby are more likely to notice.',icon:'bell'},
 {bit:2,name:'Trail',price:315,detail:'Owner alerts and a last-known location. Speeds recovery after a theft.',icon:'pin'},
 {bit:4,name:'Vault',price:480,detail:'Requires a separate guarded start each time the power is turned off.',icon:'key'}
];
const name731=d=>'LoTraq '+d.name+' · '+parts730[products731.indexOf(d)];
function change731(c,bit,on){
 const m=c.sec730??={};
 if(on){m.fitted=(m.fitted||0)|bit;m.absent=(m.absent||0)&~bit;relock730(c)}
 else{m.absent=(m.absent||0)|bit;m.fitted=(m.fitted||0)&~bit}
 saveTimer=39;hudTimer=0
}
function guardLink731(c=null,access=false){
 if(c&&!civil722(c))return '';
 const here=sites731.includes(p.lot);
 return tile('shield',access?'Inspect protection':'LoTraq · Auto security',access?'Check fitted and built-in systems':here?'Security counter · quotes & installation':'Alarms, tracking & start guards',()=>show('guard731',{id:c?.id,access}))
}
function ping731(c){
 if(!G.cars.includes(c)||!phone361()||!c.own||!tracked722(c))return;
 if(c.bay710)return pinLocation(L[c.bay710.id]);
 if(c.stored)return pinLocation(homeLot());
 if(c.removed)return call163(c)?.hold?show('desk163'):toast('Last position unavailable.');
 G.pin={...coords(c),n:'Trail · '+plate62(c),id:''};closeAll();hudTimer=0;toast('Position received · '+usClock44(G.h))
}
function alert731(c,e){
 if(!c.own)return;
 if(hasGuard730(c,1)){Sound.play('alert');msg('LoTraq','Alarm · '+vehicleTag(c)+' · '+(e.area||district(c.x,c.z)))}
 if(tracked722(c))msg('LoTraq',plate62(c)+' · Movement alert at '+usClock44(G.h)+'. Open My vehicles for the last position. Recovery expected by '+dayStamp(c.takenUntil)+'.')
}
const canInstall731=c=>c?.own&&civil722(c)&&sites731.includes(c.bay710?.id)&&shop647(c)&&!G.access?.forced&&!c.order702;
function quote731(c,d){
 if(hasGuard730(c,d.bit)||!canInstall731(c))return back();
 if(!has652('car',c.id))return show('key700',{c,shop729:true});
 job479(c,{},name731(d),d.price,['guard731',d.bit],d.detail)
}
const touch731=c=>civil722(c)&&G.cars.includes(c)&&!p.armed&&!p.down&&!G.surrender&&!p.q.length&&!exchange&&!c.order702&&!c.pilot&&!c.claim&&(range700(c)||c.stored&&local713(c));
function removal731(c,d){
 const seed=hash652('protection'+c.id+'_'+d.bit),factory=!!(stock730(c)&d.bit),n=Number(factory),steps=[];
 if(d.bit===1)steps.push(stage730('Chime loop',1+n,seed,1,'race'));
 if(d.bit===2)steps.push(stage730('Trail constellation',2+n,seed,2,'echo'),stage730('Beacon rhythm',1+n,seed+8,1,'race'));
 if(d.bit===4)steps.push(stage730('Vault emblems',3,seed,2+n,'echo'),stage730('Vault cadence',3,seed+21,2,'beat'));
 if(factory&&d.bit!==1)steps.push(stage730('Factory seal',2,seed+31,2,'race'));
 return steps
}
function removePanel731(c,d){
 const stages=removal731(c,d),check=()=>touch731(c)&&hasGuard730(c,d.bit),missing=stages.some(s=>missing730(s).length),title=name731(d);
 const run=()=>runSet730(title,stages,check,ok=>{
  if(!ok||!check())return;
  takeOff731(c,d)
 },()=>tamper730(c,title));
 const details=`<p>${c.own?'Removal ends this protection.':'Unauthorized removal is illegal. The owner may be alerted.'} Existing reports and claims stay on file.</p>`;
 const reason=!check()?'<p>Stop beside this vehicle with your hands free.</p>':'';
 return panel(d.name+' · Remove',vehicleTag(c),strip730(stages)+missingLink730(stages)+details+reason+helpLink731(c,d),btn('Back',back)+btn('Begin removal',run,'primary grow',!check()||missing,'tool'),'narrow','shield')
}
function takeOff731(c,d){
 change731(c,d.bit,false);
 if(!c.own){G.stat.crimes++;stress(7);recordCase('Protection removed',vehicleTag(c),d.name+' · unauthorized')}
 closeAll();useHands('packUp');toast(d.name+' removed · '+plate62(c));show('guard731',{id:c.id,access:!c.own})
}
V.guard731=o=>{
 const preferred=G.cars.find(v=>v.id===o.id),other=o.access&&preferred&&!preferred.own;
 const fleet=other?(touch731(preferred)&&studied722(preferred)?[preferred]:[]):G.cars.filter(v=>v.own&&civil722(v)&&(!v.removed||v.stored||v.bay710||v.claim));
 const c=fleet.find(v=>v===preferred)||fleet.find(v=>v===nearLift710()||v===car())||fleet[0];
 if(other&&!c)return panel('Vehicle protection','Out of reach','<p>Return to the stopped vehicle first.</p>',btn('Back',back),'narrow','shield');
 const remove=products731.find(d=>d.bit===o.bit);
 if(c&&remove&&hasGuard730(c,remove.bit))return removePanel731(c,remove);
 const ready=canInstall731(c),factory=c?stock730(c):0,local=sites731.includes(p.lot);
 const controls=fleet.length>1?select('Vehicle',c.id,Object.fromEntries(fleet.map(v=>[v.id,vehicleTag(v)])),v=>{o.id=+v;redraw(true)}):'';
 let body=`<header class="mark731"><span>${ic('shield',24)}</span><div><strong>LO<span>TRAQ</span></strong><small>${ready?'INSTALLATION BAY':other?'PROTECTION CHECK':'AUTO SECURITY'}</small></div><i>${ic('pin',18)}</i></header>`+controls;
 if(c)body+=`<div class="between"><b>${esc(CAR[c.type].n)}</b>${tag(esc(plate62(c)))}</div>`;
 if(c?.own&&tracked722(c))body+=btn('Check last position',()=>ping731(c),'small',!phone361(),'pin');
 body+=`<div class="protection731">`+products731.map((d,i)=>{
  const active=c&&hasGuard730(c,d.bit),built=!!(factory&d.bit);
  const status=active?tag(built?'Built in':'Fitted','good'):tag(built?'Removed':other?'Absent':money(d.price),other?'':'gold');
  const action=o.debug&&c?btn(active?'Disable':'Fit',()=>{if(!c.order702){change731(c,d.bit,!active);redraw(true)}},'small',!!c.order702):active?btn('Review removal',()=>show('guard731',{id:c.id,access:other,bit:d.bit}),'small',!touch731(c),'tool'):!other&&ready?btn('Get estimate',()=>quote731(c,d),'small',false,'file'):'';
  return `<article><div class="between"><b>${ic(d.icon,16)} ${esc(d.name)} <small>· ${parts730[i]}</small></b>${status}</div><p>${esc(d.detail)}</p>${action}</article>`
 }).join('')+'</div>';
 if(!other&&!o.debug){
  if(!ready)body+='<p>Drive your own vehicle into a listed bay during opening hours. Bring the keys. For removal, stand beside the vehicle.</p>';
  if(c?.order702)body+=orderList702(c.bay710?.id);
  body+='<div class="stack">'+sites731.map(id=>tile('pin',names658[id][0],hoursLabel(L[id]),()=>p.lot===id?show('reception701',{id}):openMap(id),tag(p.lot===id?'Here':'Map'))).join('')+'</div>'
 }
 return panel('Vehicle protection',local?names658[p.lot][0]:'LoTraq',body,btn('Back',back,'grow')+btn('Equipment',()=>show('tools718',{tokens:true}),'grow',false,'bag'),'narrow','shield')
};
// The introduction lives in conversation, not a directory or the catalog.
// A leader needs to know you in person and have seen you finish work.
const ref731=c=>'ref731_'+p.id+'_'+c.lead;
function trust731(c,a){
 if(!c||!a||a===p||a.dead||a.ward||a.down||detained(a)||crewOf()!==c)return false;
 const m=memberFile(),r=relation(a.id);
 return m.completed>=2&&m.rep>=30&&r.met&&r.trust>=38&&r.tension<35&&p.f.age>=18
}
function intro731(c,a){
 const valid=()=>trust731(c,a)&&introduced(c,true)&&p.lot===a.lot&&dist(p,a)<3.3&&!G.heat&&!p.armed&&!G.cool[ref731(c)];
 if(!valid())return '';
 return choice('Ask about a private favor','Talk to '+shortName(a)+' alone',()=>{
  if(!valid())return back();
  G.cool[ref731(c)]=G.day;saveTimer=39;direct421(p.id,a,'You’ve come through for us. If you need a car opened or protection taken off, call from beside it. Bring cash and keep the heat off us.');
  closeAll();toast(shortName(a)+' shared a private line.')
 })
}
function helper731(){
 const c=crewOf(),a=c&&orgContact(c);
 return a&&G.cool[ref731(c)]&&trust731(c,a)?a:null
}
function helpLink731(c,d=null){
 const a=helper731();if(!a||!civil722(c))return '';
 const k='favor731_'+p.id,fee=(d?d.price+175:160)+tier722(c)*85,wait=(c.own?25:45)+(d?20:0);
 const valid=()=>helper731()===a&&phone361()&&touch731(c)&&!c.bay710&&!p.lot&&!G.heat&&safeHere219()&&!(G.cool[k]>now())&&(d?hasGuard730(c,d.bit):!access700(c));
 const ask=()=>confirmBox('Call '+shortName(a)+'?',`${d?'Remove '+d.name:'One drive'} · ${money(fee)} cash. Wait ${wait} minutes for the crew. They bring their own pieces. Witnesses and owner alerts still count.`,()=>{
  if(!valid()||cash607()<fee)return back();
  closeAll();advance(wait/60);
  if(G.over||!valid()||!spend(fee,'Private purchase · crew call'))return toast('Call canceled. No charge.');
  G.cool[k]=now()+24;tamper730(c,'Crew call');
  if(d)return takeOff731(c,d);
  unlatch730(c);grant730(c)
 },'Request help');
 const detail=G.cool[k]>now()?'Available '+dayStamp(G.cool[k]):!phone361()?'A working phone is required.':p.lot?'Meet outside, beside the car.':G.heat?'Unavailable during a pursuit.':'Crew visit · '+wait+' min · '+money(fee)+' cash';
 return tile('phone',esc(shortName(a))+' · Private line',detail,ask,'',!valid()||cash607()<fee)
}
