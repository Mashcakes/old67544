// 662 · Force. A shot hurts. Who carries follows the United States in 2026:
// 32.7% of adults own a gun (National Firearms Survey 2026) and a study put
// daily carrying at about 3 million people, so roughly one adult in a hundred
// passing by is armed. Everything else about a reaction comes from the person
// and the moment: temper, nerve, distance, what is pointed at them, who else
// is there. No reaction depends on sex, looks or neighborhood.
const roll662=(a,t)=>{const r=rng(hash652(personKey(a)+t));r();return r()};
const owns662=a=>!!a?.f&&a.f.age>=21&&roll662(a,'own')<.327;
const carries662=a=>!!a?.f&&(a.unit?true:owns662(a)&&roll662(a,'carry')<.035||a.role==='Staff'&&p.lot==='pawn'&&roll662(a,'counter')<.5);
const gunOf662=a=>roll662(a,'kind')<.8?'prism':'halo';
const minor662=a=>!!a?.f&&a.f.age<18;
let foes662=new Map(),shot662=-99,after662=[];
const nerve662=a=>{const v=a.f.personality||[5,5,5,5,5],c=citizen(a);return cl(.5+(v[2]-5)*.05+(c?.temper-.5)*.35-(c?.restraint-.5)*.3,0,1)};
// What somebody does when a weapon is turned on them or they are attacked.
function respond662(a,gun){
 const n=nerve662(a),d=dist(a,p),crowd=[...people(),...(p.lot?guests:walkers)].filter(b=>b!==a&&b!==p&&!b.gone&&!b.down&&sceneLot(b)===p.lot&&dist(b,a)<14).length,r=Math.random();
 if(a.role==='Staff'&&!carries662(a))return r<.9?'comply':'flee';
 if(carries662(a)&&!a.gun662&&r<(gun?d<2.6?.18:.34:.12)+n*.2)return 'draw';
 if(gun)return r<.6-n*.18?'comply':r<.86?d>3.2||n<.4?'flee':'freeze':n>.62&&d<1.9?'fight':'refuse';
 return r<.3-n*.2?'comply':r<.62?'flee':n>.55?'fight':crowd>2?'refuse':'flee'
}
function act662(a,how,gun){
 if(a.seated)a.seated=false;const say=t=>{a.shout=t;a.memory=t};a.a=angle(a,p);
 if(how==='draw'){foes662.set(a,{k:gunOf662(a),next:worldTime+.75+Math.random()*.6,until:worldTime+24,mode:'gun',left:7});say(pick(['Back off! I’m armed!','Drop it!','Get away from me!']))}
 else if(how==='fight'){foes662.set(a,{next:worldTime+.5,until:worldTime+13,mode:'hands'});say(pick(['Get off me!','You picked the wrong person.']))}
 else if(how==='flee'){a.flee=worldTime+9;a.pause=0;a.react='';say(pick(['Help!','Somebody call the police!']))}
 else{a.react='hands';a.reactUntil=worldTime+(how==='freeze'?4:3);a.pause=a.reactUntil;a.motion=0;say(how==='comply'?pick(['Okay, okay. Take it.','Please, just take it.']):how==='refuse'?pick(['No. Leave me alone.','I’m not giving you anything.']):'…')}
}
const busy662=a=>foes662.has(a);
// --- a shot fired by the player. Distance and movement decide whether it
// lands, and a badly hurt person needs an ambulance or dies.
function hit662(k,hit){
 const d=parts548[k],a=hit.a;shot662=worldTime;if(hit.kind==='car')return true;
 const chance=cl(.97-(hit.d/d.reach)*.42-(runAnim>.7?.18:0)-(car()?.14:0)+p.skills.body*.01,.2,.97);
 if(Math.random()>chance){after662.push({a,at:worldTime,how:'near'});return false}
 wound662(a,d.impact*(.75+Math.random()*1.05)*(hit.d>d.reach*.7?.75:1),k,p.id);return true
}
function wound662(a,damage,k,by=''){
 if(a.dead||minor662(a))return;const r=citizen(a),was=a.hp??r?.well??100;a.hp=Math.max(0,was-damage);if(r)r.well=Math.max(1,a.hp);
 a.shot662={k,by,at:now()};if(knownActor(a)){injury120(a,damage,'Gunshot wound');a.bio.injury=Math.max(a.bio.injury,damage*.3)}
 if(a.hp>0&&a.hp>26){after662.push({a,at:worldTime,how:'hurt'});return}
 foes662.delete(a);const fatal=Math.random()<(a.hp<=0?.45:.16);if(fatal)return die662(a,'Gunshot wound',k,by);
 a.hp=Math.max(4,a.hp);if(r)r.well=a.hp;a.down=true;a.motion=0;a.groundUntil=worldTime+90;a.recover=now()+14;a.flavor='Badly hurt';if(a.path)a.path=null;if(r)r.careDue=now()+.02
}
function die662(a,cause,k='',by=''){
 foes662.delete(a);a.hp=0;a.dead=a.down=true;a.motion=0;a.flavor='Deceased';a.path=null;if(Number.isInteger(a.wid))G.casualties[a.wid]={hp:0,fatal:true,until:0};
 if(knownActor(a)){G.house=G.house.filter(id=>id!==a.id);if(G.party)G.party.guests=G.party.guests.filter(id=>id!==a.id)}
 const s=scene661(a,cause,{by,gun:k&&by?by+':'+k:''});if(by===p.id){stress(40);moodlet('sad','I killed someone.',48,90,p,true);G.rep=cl(G.rep-30,-100,100)}
 return s
}
// The people around when a gun goes off, and the person it was aimed at.
function settle662(q,e){
 const s=list661().find(s=>s.key===personKey(q));if(s&&e)s.ev=e.id;
 if(!q.down&&!busy662(q))act662(q,carries662(q)&&!q.gun662&&Math.random()<.45+nerve662(q)*.3?'draw':'flee',true);
 for(const b of [...people(),...(p.lot?guests:walkers)]){
  if(b===p||b===q||b.unit||b.down||b.dead||b.gone||b.ride||b.ward||minor662(b)||sceneLot(b)!==p.lot||dist(b,p)>15||busy662(b)||!carries662(b)||b.gun662)continue;
  // Most armed bystanders leave like everybody else.
  if(Math.random()<.05+nerve662(b)*.13&&aware(b,p,p.lot,15))act662(b,'draw',true)
 }
}
// --- somebody shooting or swinging back
function tick662(dt){
 if(watching||!G||!p)return;
 for(const v of after662.splice(0))if(v.how==='near'&&!v.a.down&&!busy662(v.a)){v.a.flee=worldTime+6;v.a.shout='They’re shooting!'}
 const threat=worldTime-shot662<7&&p.armed&&!G.surrender;
 if(threat&&G.heat)for(const o of G.officers)if(!o.down&&!o.emerging&&!foes662.has(o)&&o.lot===p.lot&&dist(o,p)<30)foes662.set(o,{k:'prism',next:worldTime+.7+Math.random()*.7,until:worldTime+9,mode:'gun',left:12,officer:true});
 for(const [a,f] of foes662){
  const calm=!p.armed||G.surrender,d=dist(a,p),gone=a.down||a.dead||a.gone||a.ride||a.inCustody||sceneLot(a)!==p.lot||p.down||p.ward||inFacility()||G.over;
  if(gone||worldTime>f.until||d>(f.mode==='gun'?34:16)||f.officer&&(!threat||calm)){foes662.delete(a);a.react='';if(!gone&&!f.officer){a.flee=worldTime+7;a.memory='I had to defend myself.'}continue}
  if(f.mode==='gun'&&calm&&!car()){f.held=(f.held||0)+dt;if(f.held>.6){a.react='aim662';a.reactUntil=worldTime+.3;a.pause=worldTime+.3;if(f.held>3){foes662.delete(a);a.shout='Stay back. The police are coming.';a.flee=worldTime+8}continue}}
  a.a+=ad(a.a,angle(a,p))*Math.min(1,dt*9);
  if(f.mode==='hands'){
   if(d>1.05){a.pause=0;walkToward(a,p,dt,3.9,.9);a.pause=worldTime+.12;continue}
   a.motion=0;a.pause=worldTime+.2;if(worldTime<f.next||car())continue;f.next=worldTime+1.15+Math.random()*.6;a.react='reach';a.reactUntil=worldTime+.35;Sound.play('swing');
   if(Math.random()<.62){struck662(4+Math.random()*7,'Fist fight',a)}continue
  }
  a.motion=0;a.pause=worldTime+.25;a.react='aim662';a.reactUntil=worldTime+.3;a.kick662=f.shot;
  if(worldTime<f.next||!(p.lot?aware(a,p,p.lot,30):clearLine(a,p,.08)))continue;
  f.next=worldTime+(f.officer?.95:1.15)+Math.random()*.9;f.shot=worldTime;if(--f.left<0){foes662.delete(a);a.flee=worldTime+7;continue}
  Sound.play('shot548:'+f.k);for(const b of p.lot?guests:walkers)if(b!==a&&!b.down&&!b.gone&&dist(b,a)<22&&!busy662(b))b.flee=worldTime+6;
  const c=car(),chance=cl((f.officer?.6:.5)-d*.014-(runAnim>.7?.16:0)-(c?.18:0),.05,.58);
  if(Math.random()<chance){if(c&&Math.random()<.6)c.hp=cl(c.hp-6,0,100);else struck662(12+Math.random()*18,'Gunshot wound',a)}else if(c)c.hp=cl(c.hp-3,0,100)
 }
}
function struck662(n,cause,a){
 if(cheats.safe)return;p.hp=Math.max(0,p.hp-n);injury120(p,n,cause);p.bio.injury=Math.max(p.bio.injury||0,n*.2);shake=opt.shake?.34:0;stress(cause==='Gunshot wound'?16:6);hudTimer=0;Sound.play('crash');
 if(cause==='Gunshot wound'){toast('You’ve been shot · '+Math.round(p.hp)+'% health','var(--red)');if(p.hp<=0)recordCase('Shooting',a?.f?.name||'Someone','You were wounded')}
}
// --- robbing somebody face to face
function holdup662(a){
 if(!p.armed||a.robbed662>now()||busy662(a)||a.down)return;const k=armedWeapon(),gun=!!parts548[k];a.robbed662=now()+48;p.a=angle(p,a);
 const how=respond662(a,gun),e=changeHeat(gun?3:2,gun?'Armed robbery':'Strong-arm robbery',{victim:a});if(e)e.victimKey=personKey(a);
 if(knownActor(a)){changeRel(a,-34);relation(a.id).tension=Math.min(100,relation(a.id).tension+40)}G.rep=cl((G.rep||0)-6,-100,100);stress(9);hudTimer=0;saveTimer=39;
 act662(a,how,gun);if(how==='comply'||how==='freeze'&&Math.random()<.6)handOver662(a,1.4)
}
function handOver662(a,wait){after663.push({at:worldTime+wait,run:()=>{
 if(a.down||a.dead||a.gone||dist(a,p)>6||sceneLot(a)!==p.lot)return;const w=wallet662(a);if(w){a.react='reach';a.reactUntil=worldTime+.9;toast(shortName(a)+' handed over a wallet · '+money(w.cash)+' inside','var(--gold)')}else toast(shortName(a)+' has nothing on them.');a.flee=worldTime+7
}})}
// A wallet holds what the person really has on them, and they are out of it.
function wallet662(a,at=''){
 const pk=personKey(a),r=citizen(a);if(!r||r.bare662>now())return null;const v=Math.round(cashOn(pk));r.bare662=now()+96;const cash=v?civilSpend(pk,knownActor(a)?Math.min(v,160):v):0;
 return add652({t:'wallet',n:a.f.name,cash,cards:['ID','Bank card'],at:at||me652(live651('pocket:3')?'pocket:3':'pocket:0')})
}
let after663=[];
function due663(){for(const v of after663.splice(0))if(worldTime>=v.at)v.run();else if(v.at-worldTime<30)after663.push(v)}
function target662(){
 if(!p?.armed||p.ride||p.q.length||G.surrender||inFacility()||dialogue||playerStop())return null;const h=nearestAhead(parts548[armedWeapon()]?4.6:2.3);
 return h&&h.kind!=='car'&&!h.a.unit&&!minor662(h.a)&&!(h.a.robbed662>now())&&!busy662(h.a)&&!householdKey(personKey(h.a))?h.a:null
}
function prompt662(rows){const a=target662();if(!a)return;for(let i=rows.length-1;i>=0;i--)if(rows[i][0]==='r')rows.splice(i,1);rows.unshift(['r','Demand '+shortName(a)+'’s wallet',()=>holdup662(a)])}
// --- pickpocketing: the moment matters more than a number
function lift662(a){
 const behind=abs(ad(a.a,angle(a,p)))>1.9,busy=!!a.seated||callerBusy(a)||speakingWith(a)||a.pause>worldTime+5,crowd=[...(p.lot?guests:walkers)].filter(b=>b!==a&&!b.gone&&!b.down&&sceneLot(b)===p.lot&&dist(b,a)<3.6).length,sense=citizen(a)?.sense??.5;
 const v=cl(.3+(behind?.2:-.1)+(busy?.12:0)+Math.min(.12,crowd*.05)+(quiet52?.07:0)+p.skills.body*.012-(sense-.5)*.3-(strain652()?.1:0),.06,.82);
 return {v,notes:[behind?'Behind them':'In front of them',busy?'Distracted':'',crowd?'Crowd around you':''].filter(Boolean)}
}
function caught662(a){const how=respond662(a,false);act662(a,how==='comply'?'refuse':how==='draw'&&Math.random()<.6?'refuse':how,false);if(how==='refuse'||how==='comply')a.shout='Hey! Thief!'}
// --- somebody on the ground. Their things are in their pockets.
function body662(a){
 const pk=personKey(a),at='person:'+pk,s=things652();if(!pk||a.held662===pk)return at;a.held662=pk;if(s.objs.some(o=>o.at===at))return at;
 wallet662(a,at);if(!knownActor(a)||a.dead){add652({t:'junk',k:'phone',at});add652({t:'junk',k:'keys',at})}
 if(carries662(a)&&!a.gun662){a.gun662=true;add652({t:'gun',k:gunOf662(a),found:true,at})}return at
}
function robbed662(m){
 if(!m?.id?.startsWith('person:')){burgle652();return}
 const a=m.a||bodies550().find(a=>'person:'+personKey(a)===m.id);if(!a||a.searched662)return;a.searched662=true;
 changeHeat(1,a.dead?'Theft from the deceased':'Theft of personal belongings',{victim:a.dead?undefined:a});G.rep=cl((G.rep||0)-3,-100,100)
}
function aim662(side,elbow,hand,h){
 const x=.086,y=h-.042,z=-.483;hand[0]=side>0?x:x-.069;hand[1]=side>0?y:y-.025;hand[2]=z;elbow[0]=side*.31;elbow[1]=h-.237;elbow[2]=-.195;if(side<0)return;
 box(x,y+.068,z-.07,.054,.072,.207,'#425260');box(x,y-.007,z,.047,.142,.065,'#252d35')
}
