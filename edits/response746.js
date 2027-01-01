// These values are game balance, not pharmacology. The simulation contains
// no real substances, processes, routes or quantities for controlled goods.
const effects746={
 pills:{name:'Pain relief',time:6,c:'#a4e3cd',note:'Temporary pain relief. Injuries still need care.'},
 med:{name:'First aid',time:2,c:'#a6e7d8',note:'Comfort and recovery following treatment.'},
 coffee:{name:'Caffeine',time:4,c:'#f6d798',note:'Temporary alertness.'},
 drift:{name:'Drift',time:4,c:'#92cce0',banned:true,phase:'Slowed down',note:'Slower reactions, reduced energy and a groggy recovery.'},
 daywire:{name:'Daywire',time:3,c:'#ffbb86',banned:true,phase:'Restless',note:'A short burst of alertness, thirst and strain, then a crash.'},
 hushglass:{name:'Hushglass',time:5,c:'#c4bdf5',banned:true,phase:'Disoriented',note:'Unreliable attention, shifting moods and lingering fatigue.'}
};
const sealed746=m=>m?.goods.reduce((n,v,i)=>n+(wares[i]?.effect746?v:0),0)||0;
function read746(v={}){
 const data={active:{},strain:num(v.strain,0,0,100),crash:num(v.crash,0,0,24),care:num(v.care,0,0,168),clash:!!v.clash,history:arr(v.history).filter(h=>own(effects746,h?.key)).slice(0,5).map(h=>({key:h.key,at:num(h.at,0,0,1e8)}))};
 for(const [k,d] of Object.entries(effects746))if(v.active?.[k]>0)data.active[k]=num(v.active[k],0,0,d.time);
 return data
}
const response746=a=>a.bio.response746??=read746();
const active746=(a,k)=>!!a?.bio?.response746?.active?.[k];
const controlled746=q=>q&&Object.keys(q.active).find(k=>effects746[k]?.banned);
const impaired746=(a=p)=>!!(G?.flags.biology&&controlled746(a?.bio?.response746));
function focus746(a){
 const q=a?.bio?.response746;if(!q||!G?.flags.biology)return 0;
 return (q.crash?9:0)+q.strain*.074+(q.clash?14:0)+(q.active.hushglass?24:q.active.drift?16:q.active.daywire?9:0)
}
function intake746(a,k){
 const d=effects746[k];if(!a?.bio||!d)return;
 const r=response746(a);r.active[k]=d.time;r.history.unshift({key:k,at:now()});r.history.length=Math.min(5,r.history.length);
 if(d.banned){
  const strain=r.strain;r.strain=cl(strain+18+(r.crash?16:0),0,100);
  const first=k==='drift'?{comfort:6,energy:-7}:k==='daywire'?{energy:9,water:-9}:{fun:4,social:-9};
  if(G.flags.biology){changeNeed(first,a);stress(k==='drift'?-4:7,a);moodlet(k==='drift'?'calm':k==='daywire'?'tense':'unwell',d.phase+' · '+d.name,d.time,55,a,true)}
 }
 body746(a,0);saveTimer=39;hudTimer=0
}
function body746(a,dt){
 const b=a.bio,r=b?.response746;if(!r||a.dead)return;
 const run=G.flags.biology&&!a.ward&&!a.down&&a.need,k=controlled746(r),v=r.active;
 const clash=!!(k&&(v.pills||bac341(a)>.015||b.gut341>.01||r.crash||r.strain>=56));
 if(run&&clash&&!r.clash){
  moodlet('unwell','An unexpected reaction. I need a break.',5,80,a,true);stress(9,a);
  if(a===p)msg('Health','An adverse reaction is affecting you. Stop driving. Check Health for support or urgent care.')
 }
 r.clash=clash;
 if(r.care)r.care=Math.max(0,r.care-dt);
 if(r.crash){const t=Math.min(r.crash,dt);if(run){b.stamina=cl(b.stamina-3*t,0,100);changeNeed({energy:-2*t},a)}r.crash=Math.max(0,r.crash-dt)}
 if(!k)r.strain=Math.max(0,r.strain-dt*(r.care?1.42:.38));
 for(const key in v){
  const t=Math.min(dt,v[key]);v[key]-=t;
  if(run&&t>0){
   if(key==='med')b.sore=Math.max(0,b.sore-t*.85);
   if(key==='drift'){b.stamina=cl(b.stamina-3.2*t,0,100);changeNeed({energy:-4*t},a)}
   if(key==='daywire'){b.load=cl(b.load+3.7*t,0,100);changeNeed({water:-5*t,comfort:-1.4*t},a)}
   if(key==='hushglass'){b.alert=cl(b.alert-6*t,0,100);stress(t*2.9,a);changeNeed({comfort:-3*t},a)}
   if(key===k&&clash){a.hp=Math.max(1,a.hp-4.4*t);b.ill=cl(b.ill+1.9*t,0,100);b.load=cl(b.load+4*t,0,100)}
  }
  if(v[key]<.00001){
   delete v[key];if(key!==k)continue;
   r.clash=false;r.crash=key==='daywire'?7:key==='hushglass'?4:3;
   if(run){
    moodlet('unwell','Worn out · '+effects746[key].name+' wore off.',r.crash,41,a,true);
    changeNeed({energy:key==='daywire'?-16:-6,comfort:-5},a);
    if(a===p)toast('Recovery · check Health');else if(a.hp<35&&!careOf(a))beginCare(a,false,'illness')
   }
  }
 }
}
function streetSupply746(e,row){
 if(!G.flags.streetLife||!['Illicit sale','Illicit exchange'].includes(e.kind))return -1;
 const list=wares.flatMap((w,i)=>w.effect746&&row[i]>0?[i]:[]);if(!list.length||hash652('supply '+e.id)%4!==0)return -1;
 const i=list[hash652('ward '+e.id)%list.length],b=scene?.event===e?scene.partner:null;
 if(b&&b.f?.age>=21&&!householdKey(personKey(b))&&!b.ward&&!b.dead&&!b.down){
  const r=citizen(b);if(r&&r.stress>49&&r.restraint<.45&&hash652(personKey(b)+G.day)%5===1){
   if(knownActor(b)&&b.id!==G.preg?.parent&&!impaired746(b))intake746(b,wares[i].effect746);
   else if(!b.bio){r.fatigue=cl(r.fatigue+14,0,100);r.stress=cl(r.stress+9,0,100)}
  }
 }
 return i
}
function summary746(a){
 const q=a.bio.response746,k=controlled746(q);return !q?'No recent effects':q.clash?'Adverse reaction':k?effects746[k].phase:q.crash?'Recovering':q.care?'Outreach support':Object.keys(q.active).length?'Active':'No active effects'
}
function status746(a,always=false){
 const q=a.bio.response746;if(!q||!always&&!Object.keys(q.active).length&&!q.strain&&!q.crash&&!q.care)return '';
 const issue=q.clash||q.strain>45,rows=Object.entries(q.active).map(([k,h])=>{
  const d=effects746[k];return `<div class="wave746" style="--tone:${d.c};--value:${100*cl(h/d.time,0,1)}%"><div><b>${d.name}</b><span>${d.banned?d.phase:'Active'}</span></div><i></i></div>`
 }).join('');
 return `<section class="state746"><div><b>Body response</b>${tag(summary746(a),issue?'bad':impaired746(a)?'gold':'good')}</div>${rows}${q.crash?timeFact('Fatigue',Math.ceil(q.crash)+'h left'):''}${q.strain?timeFact('Lingering strain',q.strain>=56?'High':q.strain>=28?'Elevated':'Mild'):''}${q.care?timeFact('Support','Aftercare active'):''}${impaired746(a)?'<p>Judgment and reactions are affected. Avoid driving. '+(q.clash?'Compound effects are affecting your health.':'')+'</p>':''}${q.history.length?'<details><summary>Recent history</summary>'+q.history.map(v=>timeFact(effects746[v.key].name,dayStamp(v.at))).join('')+'</details>':''}</section>`
}
function pharmacy746(){
 const counter=atPharmacy(),store=counter?p.lot:'chemist';
 return `<div class="box"><b>Medicine & first aid</b><p>Ordinary pharmacy items · carried supplies</p>${['med','bandage','pills'].map(k=>`<div class="listrow"><div><b>${ITEMS[k][0]} × ${G.inv[k]||0}</b><small>${ITEMS[k][2]}</small></div><div class="flex">${G.inv[k]?btn('Use',()=>useItem(k),'small',p.down||p.armed||!!p.q.length):''}${btn(counter?'Counter':'Find',()=>counter?show('shop',{id:'clinic',branch:store}):openMap(store),'small',false,counter?'bag':'pin')}</div></div>`).join('')}</div>`
}
function reason746(m,i){
 if(!wares[i]?.effect746||!m||m!==memberFile()||!(m.goods[i]>0))return 'No stock on hand.';
 if(p.f.age<21||p.bio.pregTri||G.preg?.parent===p.id)return 'Unavailable for this resident.';
 if(!G.flags.biology)return 'Enable the body simulation in World first.';
 if(p.ride||p.armed||p.down||p.ward||p.q.length||G.task||G.heat||inFacility()||G.rideJob||exchange||swimming()||surf.rescue||p.hp<36)return 'Unavailable during travel, treatment, work or danger.';
 if(impaired746())return 'An effect is still active.';
 return ''
}
function use746(m,i){
 if(reason746(m,i))return;
 const city=G,who=p,k=wares[i].effect746,label=effects746[k].name;
 confirmBox('Use '+label+'?', 'This is a fictional banned substance. Effects can be unpleasant, impair judgment and linger after the initial reaction. Use one item?',()=>{
  if(p!==who||city!==G||reason746(m,i))return back();
  m.goods[i]--;crewHistory(m,label+' · one less in supplies.');closeAll();intake746(p,k);
  const witnesses=observeCrime(p,1,{odd594:()=>.38});
  if(witnesses.some(v=>v.call))changeHeat(1,'Controlled substance violation',{statements:witnesses,citation:true,charge:82});
  logMemory('Felt different after '+label+'.','tense');toast(label+' · '+summary746(p)+' · Health','var(--gold)')
 },'Use one')
}
V.effects746=o=>{
 const i=o.i,w=wares[i],m=memberFile(),d=effects746[w?.effect746];if(!d||!m)return V.health({});
 const issue=reason746(m,i);
 return panel(d.name,'Supplies · fictional controlled good',`<div class="state746"><div><b>${d.name} × ${m.goods[i]}</b>${tag('Illegal','bad')}</div><p>${d.note} Use can affect work, health and driving. Repeated use can increase strain and trigger an adverse reaction.</p></div>${status746(p,true)}<div class="stack">${outreachLink124()}${tile('care','Health','Review body map and current effects',()=>show('health',{tab:'plan'}))}</div>${issue?'<p>'+esc(issue)+'</p>':''}`,btn('Back',back)+btn('Use one',()=>use746(m,i),'grow',!!issue),'narrow','alert')
};
function support746(){const q=response746(p);q.strain=Math.max(0,q.strain-11);q.care=48;saveTimer=39}
function counsel746(here,busy){
 if(!here||busy)return '';
 return tile('chat','Speak with a counselor','No charge · private check-in',()=>{
  if(!atClinic120()||p.q.length)return;
  const actor=p,lot=p.lot;
  livedStep('notes','Health check-in',.25,0,closestFixture(['counter','desk']),{title:'Outreach',category:'service',speaker:'Counselor',seconds:6,parts:['Check in','Talk in private','Plan a follow-up'],lines:['Thanks for coming in.','We can take our time.','I’ll be here if you want to call.']},()=>{
   if(actor!==p||lot!==p.lot)return;support746();stress(-9);G.cool['outreach_'+p.id]=now()+24;
   msg('Mercy outreach','Your follow-up call is available in Health.');saveTimer=39
  })
 },'',!!p.q.length||!!p.ride||p.armed)
}
function debug746(a,quick){
 return group371('Body response',summary746(a),status746(a,true)+timeFact('Controlled goods',sealed746(memberFile(a)))+action371(quick('Clear effects',()=>{delete a.bio.response746;delete G.cool['pills659_'+a.id]},'water'),btn('Health outreach',()=>show('outreach124'),'small',a!==p,'care')))
}
