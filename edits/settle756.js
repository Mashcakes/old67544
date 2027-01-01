// Pending choices exist only between creation and first possession. They are
// not serialized and can't reissue inventory on a load, switch or recovery.
const pending756=new WeakMap();
function prepare756(g,o){
 const a=g.people.me,j=a.job,free=g.mode==='free',k=o.kin666;
 const plan=brief756(a.f,g.seed,j?.id||(free?'college':''),j?.level||0,a.f.background,g.cars[0],k||{record:g.mode},free?o.start756:{path:'rebuild',cover:'minimum'});
 pending756.set(g,{plan,free})
}
function transfer756(g,g2){if(pending756.has(g))pending756.set(g2,pending756.get(g))}
function vehicleCover756(c){const policy=policy358('auto:'+c.id);return policy?' · '+label358(policy):''}
function stockCar756(c,v){
 const closet=G.carry.shelf;
 const store=(k,side='trunk')=>{
  if(c&&v.driver){
   const area=storageFor(c)[side];
   if(smallEnough(k,side)&&usedSpace(area)+liters(k)<=cargoLimit(c,side)){area[k]=(area[k]||0)+1;return}
  }
  closet[k]=(closet[k]||0)+1
 };
 if(v.driver){
  store('med',isOpenRide(c)?'trunk':'glove');store('water',isOpenRide(c)?'cabin':'trunk');
  if(v.work&&!electric(c))store('fuel',isOpenRide(c)?'trunk':'glove');
  if(v.garage||v.skills.mechanic>=3.5)store('parts')
 }else store('bandage');
 if(v.garage&&!G.inv.roll718&&!closet.roll718)store('roll718');
 if(v.skills.cooking>=3){G.pantry.grain+=2;G.pantry.veg+=2;G.pantry.spice++}
 if(v.skills.parenting>=3)closet.bandage=(closet.bandage||0)+2;
 if(v.skills.body>=3&&!G.inv.sportFull)closet.sportFull=(closet.sportFull||0)+1
}
function cover756(c,v){
 if(v.medical&&!medical358())issueHealth358(v.medical,body120(p),'On file');
 const add=(ref,tier,work)=>{if(!tier||policy358(ref))return;const x=asset358(ref);if(x)issuePolicy358(quote358(x,tier===2,work),false,null,'On file')};
 if(c)add('auto:'+c.id,v.motor,v.work);add('home:'+homeId(),v.house,false)
}
function settle756(g,loaded){
 if(!pending756.has(g)&&!loaded&&!p.origin756&&g.mode==='free')prepare756(g,{});
 const pending=pending756.get(g);if(!pending||p.id!=='me'||p.origin756)return;
 pending756.delete(g);const v=pending.plan,c=g.cars.find(c=>c.own&&!c.loan&&!c.stolen);
 p.origin756=readOrigin756(v);Object.assign(p.skills,v.skills);
 const seed=mix69(g.seed,756,31),head=p.headspace;
 head.poise=cl(42+p.f.patience+Math.min(17,v.years*.42)+(seed%11),28,83);
 head.overload=cl(8+(v.path==='rebuild'?14:0)+(g.debt666?6:0)+(seed>>>5)%10,4,45);
 p.bio.stress=cl(head.overload+6,12,55);
 if(p.job){p.workbook.team=cl(18+v.tenure*2+p.f.personality[4]*2,18,83);p.workbook.last=historyLine756(v)+'.'}
 if(pending.free){
  stockCar756(c,v);cover756(c,v);
  const device=G.modern.phones[G.modern.phone];if(device)device.charge=58+seed%41;
  if(v.crew){const org=syndicates.find(q=>q.key===v.crew),contact=orgContact(org);if(contact){const r=relation(contact.id);r.met=true;r.trust=Math.max(r.trust,26);r.respect=Math.max(r.respect,32)}}
  const actors=people().filter(a=>a!==p&&!a.dead&&a.id!=='vance'&&!a.ward&&!a.f.minor&&a.f.age>=18&&Math.abs(a.f.age-p.f.age)<24&&(!a.job||a.job.id!==p.job?.id||a.job.level<=4));
  actors.sort((a,b)=>{const score=a=>a.f.likes.filter(k=>p.f.likes.includes(k)).length+(careers[a.job?.id]?.[1]===v.prior?2:0);return score(b)-score(a)});
  for(const a of actors.slice(0,Math.min(3,Math.floor(v.years/12)+(p.f.personality[1]>7?1:0)))){const r=relation(a.id);r.met=true;r.trust=Math.max(r.trust,22+seed%14);r.daily=Math.max(r.daily,28)}
 }
}
