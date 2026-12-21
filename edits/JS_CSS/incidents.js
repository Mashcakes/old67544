function recordCase(kind,who,result){G.cases.push({kind,who,result,day:G.day});if(G.cases.length>40)G.cases.shift()}
function trafficFine(amount,reason,marks=0){
 let amt=Math.max(1,Math.round(amount));
 G.fines=G.fines.filter(f=>!f.paid);G.fines.push({name:reason,amount:amt,due:G.day+3,paid:false,late:false});
 G.points=cl(G.points+marks,0,120);recordCase('Citation',reason,money(amt)+' · due day '+(G.day+3));
 toast(reason+' · '+money(amt)+' · pay in Parole file (K)','var(--gold)');moodlet('tense','I need to settle that fine.',3,35);G.rep=cl(G.rep-1,-100,100);
}
function payFine(f){if(f.paid)return;let v=Math.min(G.cash,f.amount);if(v>0&&spend(v,f.name)){f.amount-=v;f.paid=f.amount===0;toast(f.paid?'Fine paid.':money(f.amount)+' outstanding.','var(--green)');redraw(true)}}
function settleDay(old){
 let w=G.warrant;
 if(w&&w.level>0&&!G.dayCrime){w.level--;if(!w.level){w.kinds=[];w.identified=false;msg('City','Your warrant has been closed.')}}
 for(let f of G.fines){if(f.paid||f.late||f.due>old)continue;f.late=true;f.amount=Math.ceil(f.amount*1.2);compliance(-2);G.rep=cl(G.rep-2,-100,100);msg('City accounts',f.name+' is overdue. The balance is now '+money(f.amount)+' including a one-time 20% fee. Partial payments accepted.')}
 if(!G.dayCrime&&G.points>0)G.points--;
}
function caseHistory(){return `<details class="note" style="margin:13px 0"><summary style="cursor:pointer"><b>City record · ${G.points} driving points</b></summary><p>Tickets are payable in installments. One driving point expires for each crime-free day. A late balance incurs a single 20% fee.</p>${G.cases.slice(-10).reverse().map(e=>`<div class="listrow"><div><b>${esc(e.kind)} · Day ${e.day}</b><br>${esc(e.who)}<br><small>${esc(e.result)}</small></div></div>`).join('')||'<small>No incidents on record.</small>'}</details>`}
function reportCrash(){
 let e=G.accident;if(!e||e.reported)return;if(car()&&abs(car().s)>1.4){toast('Stop first to report the incident.');return}
 e.reported=true;G.rep=cl(G.rep+2,-100,100);recordCase('Emergency call',e.who,'Stayed and reported the collision');msg('Mercy General','Emergency services have your location. The collision has been reported.');
 if(!e.fatal){compliance(1);toast('Help is on the way. Your report is filed.','var(--green)')}else toast('The fatal collision is under investigation.');G.accident=null;
}
function caseTick(dt){
 let e=G.accident;if(e&&!e.reported){e.timer-=dt;
  if(p.lot||dist(p,e)>20){G.accident=null;changeHeat(2,'Leaving an injury crash');recordCase('Hit and run',e.who,'Left the scene')}
  else if(e.timer<=0){G.accident=null;recordCase('Collision',e.who,'Emergency responders notified by a bystander');toast('Emergency services took over at the scene.')}
 }
 for(let a of people()){
  if(a===p||a.dead)continue;
  if(a.down&&(worldTime>=(a.groundUntil||0)||now()>=a.recover)){
   a.down=false;a.motion=0;a.lot='clinic';a.where='clinic';a.ward=true;a.visit=a.recover;Object.assign(a,freeIndoor(1,0,'clinic'));a.flavor='Recovering at Mercy General';msg('Mercy General',a.f.name+' was admitted after a road accident.');
  }
  if(a.ward&&now()>=a.recover){a.ward=false;a.hp=Math.max(60,a.hp);a.visit=0;a.lot='';a.where='';Object.assign(a,freeFoot(L.clinic));if(G.house.includes(a.id)){a.lot='home';Object.assign(a,freeIndoor(1,1))}msg('Mercy General',a.f.name+' has been discharged.')}
 }
}
function impactPerson(a,c,v){
 if(a.dead||a.down||a.ride||a.lot||a.gone||a===p&&(exchange||jump>.9)||a.lastCollision>worldTime)return;
 if(v<2.65)return;
 let mine=car()===c&&!G.rideJob,damage=cl(Math.round((v**1.65)*.68+v*.5+2),4,150),person=!!a.id&&G.people[a.id]===a;
 a.lastCollision=worldTime+2.2;a.hp=Math.max(0,(a.hp??100)-damage);a.motion=0;
 if(a===p){stress(14);p.bio.injury=Math.max(p.bio.injury||0,damage*.22);shake=opt.shake?.46:0;Sound.play('crash');toast('Struck by a vehicle · −'+damage+' health','var(--red)');moodlet('unwell','Shaken after a road accident.',5,66,p,true);return}
 const fatal=a.hp<=0&&v>=14&&a!==main(),serious=damage>=16||a.hp<50;
 let name=a.f.name; a.flee=worldTime+5;a.dead=fatal;
 if(serious){a.down=true;a.groundUntil=worldTime+10;a.recover=now()+cl(damage*.26,3,30);a.flavor=fatal?'Deceased':'Injured in traffic'}
 if(person){
  if(mine){changeRel(a,-Math.min(65,damage+5));relation(a.id).tension=cl(relation(a.id).tension+20,0,100)}
  if(fatal){G.house=G.house.filter(id=>id!==a.id);G.party&&(G.party.guests=G.party.guests.filter(id=>id!==a.id));msg('City news',name+' died after a traffic collision in '+district(a.x,a.z)+'.');for(let b of people())if(b!==a&&relation(a.id,b.id).trust>20)moodlet('sad','I lost '+name+'.',36,84,b,true)}
  else{a.bio.injury=Math.max(1,damage*.23);moodlet('unwell','Hurt in a traffic collision.',12,72,a,true)}
 }
 if(Number.isInteger(a.wid))G.casualties[a.wid]={hp:a.hp,fatal,until:a.recover||0};
 if(dist(c,outside())<48||mine){recordCase(mine?'Vehicle collision':'Traffic incident',name,fatal?'Fatal injury':serious?'Injured · emergency care':'Minor injury');toast(name+(fatal?' died in a collision.':serious?' is injured.':' was bruised.'),fatal?'var(--red)':'var(--gold)')}
 if(!mine)return;
 Sound.play('crash');shake=opt.shake?.55:0;stress(fatal?45:18);G.rep=cl(G.rep-(fatal?24:serious?9:3),-100,100);moodlet(fatal?'sad':'worried',fatal?'A life lost on the road.':'I hit someone. I hope they’re all right.',fatal?32:6,85,p,true);
 trafficFine((serious?120+damage*3:55)*(G.cover&&c.own?.4:1),'Collision liability',serious?3:1);
 if(serious)G.accident={x:c.x,z:c.z,who:name,fatal,timer:22,reported:false};
 if(fatal)changeHeat(3,'Fatal road collision');else if(a.unit||v>18)changeHeat(2,'Dangerous driving causing injury');
}
function contactPeople(c,persons,v){
 if(!persons)return;
 let d=CAR[c.type],sn=sin(c.a),cs=cos(c.a);
 for(let a of persons){
  if(a.ride||a.lot||a.gone||a.dead||a.down||a===p&&exchange||a.unit===c.id)continue;
  let x=a.x-c.x,z=a.z-c.z;if(abs(x)+abs(z)>d.l+1)continue;
  let f=x*sn-z*cs,r=x*cs+z*sn,fw=d.l/2+.37,side=d.w/2+.345;if(abs(f)>fw||abs(r)>side)continue;
  const atFront=fw-abs(f)<=side-abs(r),sign=v<0?-1:1;
  let speed=abs(v)*(atFront&&Math.sign(f)===sign?1:.46);
  if(atFront)f=(f>=0?1:-1)*(fw+.04);else r=(r>=0?1:-1)*(side+.045);
  impactPerson(a,c,speed);
  if(a.down){r=(r>=0?1:-1)*(side+.73);f+=sign*.59}
  let q=localPoint(c,r,f);if(!solid(q.x,q.z,.3)&&!footCar(q.x,q.z,.295,c))Object.assign(a,q);else Object.assign(a,freeFoot(q));
  if(speed>2.65){c.s*=.67;if(c.ai)c.stopFor=worldTime+5}
 }
}