// Snapshot the simulation at care transitions, not the phone render time.
// These game stats are never used for real-world diagnosis or dosing.
function readChart319(v){
 if(!v||typeof v!=='object')return;
 const a={unit:int(v.unit,0,0,999),report:int(v.report,0,0,3),divert:!!v.divert};
 for(const key of ['dispatched','rx','surgery','rehab'])if(v[key])a[key]=num(v[key],0,0,2400000);
 for(const key of ['pickup','follow'])if(v[key])a[key]=int(v[key],0,0,1e7);
 for(const key of ['field','arrival','release','review']){
  const x=v[key];if(x&&Number.isFinite(x.at))a[key]={at:num(x.at,0,0,2400000),zone:int(x.zone,-1,-1,5),pulse:int(x.pulse,75,40,192),temp:int(x.temp,985,950,1060),pain:int(x.pain,0,0,100),flags:int(x.flags,0,0,31)}
 }
 return a
}
function reading319(a,m){
 const b=a?.bio,n=a?.need,r=recordOf(a),area=r?.body120,zone=area?wardRegion202(a):m.zone220??-1;
 const left=m.total?remaining(m)/m.total:1;
 const hurt=Math.max(b?.injury||0,(m.injury||0)*left),sick=Math.max(b?.ill||0,(m.ill||0)*left),fever=cl(sick/30,0,1);
 const pain=Math.round(cl(Math.max(worst120(area),hurt*2.2),0,100));
 const depleted=G.flags.motives&&n?.water<32,tired=G.flags.motives&&n?.energy<32,stress=cl(((b?.stress||0)-27)/60,0,1);
 const flags=(depleted?1:0)|(tired?2:0)|(sick>0?4:0)|(stress>.55?8:0)|(hurt>1?16:0);
 const health=a?.type===undefined?a?.hp??r?.well:r?.well,fitness=b?.fitness??44;
 const pulse=Math.round(cl(79-fitness*.146+.29*pain+.23*(100-(health??100))+fever*14+stress*15+(depleted?9:0),52,175));
 return {at:now(),zone,pulse,pain,temp:Math.round(984+fever*34+cl((b?.exposure||0)/16,0,5)),flags}
}
function signs319(s){
 if(!s)return '';
 const list=[s.zone>=0&&s.pain>0?areas120[s.zone]+' discomfort':s.flags&16?'Soreness':'',s.flags&4?s.temp>=999?'Chills & fatigue':'Low energy':'',s.flags&1?'Thirst':'',s.flags&2?'Exhaustion':'',s.flags&8?'Distress':''];
 return list.filter(Boolean).join(' · ')||'No symptoms noted'
}
const temp319=s=>G.modern.miles===false?((s.temp/10-32)/1.8).toFixed(1)+'°C':(s.temp/10).toFixed(1)+'°F';
const reports319=['Crew assessment','Discuss pain','Feeling sick','Feeling anxious'];
const supports319=['Observation','Positioning & support','Symptom monitoring','Reassurance'];
function startChart319(v){
 const {q,a}=v,file=q.chart319??={dispatched:now()};file.unit=q.unit316;
 if(q.phase>=2&&!file.field)file.field=reading319(a,makeCarePlan(a,true,q.reason))
}
function report319(v){
 const {q,a}=v,file=q.chart319;
 if(q.phase===1&&!file.field)file.field=reading319(a,makeCarePlan(a,true,q.reason));
 if(q.phase!==2)return;
 const s=file.field;
 if(!file.report)file.report=s?.pain>=32?1:s?.flags&4?2:s?.flags&8?3:0;
 if(knownActor(a)){
  stress(file.report===3?-9:-3,a);
  changeNeed({comfort:file.report===1?10:4,social:file.report===3?6:2},a)
 }
}
function divert319(v){
 const {q}=v;if(myCall201()!==v||v.wait<6||![0,3].includes(q.phase))return;
 const g=q.phase?v.trip:v.inbound,delay=Math.ceil((Math.max(0,g.length-q.at)/9.2+37)/9);
 confirmBox('Request alternate access?',`Dispatch will arrange an alternate approach. Skip the remaining drive, including about ${delay} minutes for the diversion. Your crew and bill won’t change.`,()=>{
  if(myCall201()!==v||v.wait<6)return back();
  closeAll();q.chart319.divert=true;advance(delay/60);
  if(myCall201()===v)step201(v)
 },'Take detour')
}
function meter319(s,label){
 if(!s)return '';
 return `<section class="strip319"><small>${esc(label)} · ${esc(stamp232(s.at))}</small><div><span>Pulse<b>${s.pulse} bpm</b></span><span>Temp<b>${temp319(s)}</b></span><span>Pain<b>${Math.round(s.pain/10)} / 10</b></span></div><p>${esc(signs319(s))}</p></section>`
}
function patient319(v){
 const {q}=v,c=q.chart319;
 const ask=q.phase<3?`<div class="box report319"><b>Tell the paramedic</b><div class="actions">${reports319.slice(1).map((label,i)=>btn(label,()=>{c.report=c.report===i+1?0:i+1;saveTimer=38;redraw(true)},'small'+(c.report===i+1?' selected':''))).join('')}</div><small>${supports319[c.report||0]} during transport</small></div>`:'';
 const detour=v.wait>=6?btn('Request alternate access',()=>divert319(v),'fill',false,'map'):'';
 return detour+meter319(c.field,'Field reading')+ask
}
function summary319(m){
 const file=m.chart319;if(!file)return '';
 const arriving=file.unit?`Mercy EMS · Unit ${file.unit} · ${supports319[file.report||0]}`:'Exam';
 return meter319(file.arrival,arriving)
}
function recovery319(m,a,sl){
 if(m.stay)return 1;
 // At home, waiting for collection, fatigue and exertion slow recovery.
 let factor=m.pack220?.34:1;
 if(m.chart319?.review)factor*=1.08;
 if(!knownActor(a))return factor;
 if(G.flags.motives){
  const n=a.need;
  factor*=1-cl((32-n.food)/160,0,.16)-cl((36-n.water)/161,0,.19)-(!sl?cl((38-n.energy)/211,0,.14):0)
 }
 if(G.flags.biology&&!sl)factor*=1-cl((a.bio.load-54)/215,0,.2);
 return factor
}
// NPC counter and independent ward decisions use the patient's own coverage.
function settle319(r,k,m,price,label){
 const fee=rate120(r.body120,price);if(r.body120)claim120(r.body120,fee,label);
 for(const prop of ['gross120','insured120','deduct120','cost'])m[prop]=(m[prop]||0)+fee[prop];
 r.bill=m;r.receipts=(r.receipts||0)+fee.cost;r.debt=(r.debt||0)+fee.cost;payHealth(k,fee.cost)
}
function counter319(r,k,m){
 const cost=gross220(planItems(m).filter(rxItem220));m.pack220=0;m.filled220=m.progress;
 (m.chart319??={}).rx=now();settle319(r,k,m,cost,'Pharmacy pickup')
}
function decision319(a,m){
 if(!a||!m.chart319||m.chart319.rehab||m.surgery220)return;
 const b=recordOf(a),limb=b?.body120?.parts[m.zone220];if(!limb||limb.loss)return;
 if(householdKey(personKey(a))||limb.pain<82||b.temper<.37){m.chart319.rehab=now();return}
 m.surgery220=true;m.chart319.surgery=now();limb.pain*=.61;
 if(m.stay>0)m.stay+=2;
 settle319(b,personKey(a),m,260,areas120[m.zone220]+' · surgical care')
}
function rehab319(m){
 if(careOf(p)!==m||!m.review220||!onWard202()||m.surgery220||m.chart319?.rehab||p.q.length)return;
 confirmBox('Choose rehabilitation?',`Use your included mobility sessions instead of surgical repair for this visit. Recovery continues after discharge.`,()=>{
  if(careOf(p)!==m||!onWard202()||m.surgery220||m.chart319?.rehab)return;
  (m.chart319??={}).rehab=now();saveTimer=38;stress(-4);back()
 },'Choose rehab')
}
// Only complete a one-off reminder that was explicitly linked on this visit.
function task319(m,kind){
 const id=m.chart319?.[kind];return id&&G.diary227.events.find(e=>e.id===id&&e.task291&&!e.repeat&&e.owner===p.id)
}
function complete319(m,kind){
 const t=task319(m,kind);if(!t||!occurs227(t,t.day))return;
 t.done291.push(t.day);if(t.bell306)clear306(t.bell306);hudTimer=0;saveTimer=38
}
