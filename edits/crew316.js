// Crew identity follows a unit number, not the transient car ID assigned on load.
const vans316=new WeakMap(),gigs316=new WeakMap();
function member316(unit,i){
 const f=seedDriver147({id:unit*3+i+9104,type:0},G.seed);
 if(i===2)return f;
 return {...f,shades:false,look:16,jewel:0,shoes:0,height:cl(f.height,.94,1.053),pal:{...f.pal,shirt:i?'#227f85':'#23526c',accent:'#b6df72',pants:'#182f46',shoes:'#161e2a'}}
}
function staff316(v){
 const {c,q}=v;
 if(!q.unit316){let n=12+mod(Math.round(G.seed+q.x*5+q.z*7)+G.day,32);while([...runs201.values()].some(r=>r.q.unit316===n))n++;q.unit316=n}
 v.crew=[member316(q.unit316,0),member316(q.unit316,1)];c.driver=v.crew[0];vans316.set(c,v)
}
function crewCard316(v){
 const {q,crew}=v;
 return `<div class="box">${timeFact('EMT · driver',esc(crew[0].name))}${timeFact('Paramedic',esc(crew[1].name))}<small>${q.radio?'Patient report sent to Ward 3':q.contact?'Assessment complete · preparing transfer':'Field assessment pending'}</small></div>`
}
function transition316(v){
 if(v.q.phase===1)v.q.contact=true;
 if(v.q.phase===2)v.q.radio=true
}
function stageTime316(v){
 const {q,stop,dock}=v;
 const d=q.phase===4?dist(dock.here,L.clinic.entry):dist(stop.here,q);
 return q.phase===1?3.52+cl(d/2.8,2.7,17):q.phase===2?2.7+cl(d/2,3.2,24):2+cl(d/2,2.82,14)
}
function roll316(v){
 const {c,q}=v,end=q.phase===4?L.clinic.entry:q,anchor=localPoint(c,-.186,-4.16),u=q.age/stageTime316(v),inward=q.phase===2;
 if(!v.roll316||v.roll316.phase!==q.phase){
  const list=footPath(anchor,end)||[],points=[anchor,...list];let len=0;
  if(!list.length||dist(points.at(-1),end)>.14)points.push(coords(end));
  for(let i=1;i<points.length;i++)len+=dist(points[i-1],points[i]);
  v.roll316={points,len,phase:q.phase}
 }
 const {points,len}=v.roll316,t=inward?1-portion(u,.02,.785):portion(u,.188,1);
 if(t<.001){const at=localPoint(c,-.186,-mix(4.16,1.37,easeBody(inward?portion(u,.785,1):1-portion(u,0,.188))));return {...at,a:c.a}}
 let d=t*len;
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],h=dist(a,b);
  if(h>=d||i===points.length-1){
   const k=h?cl(d/h,0,1):1,yaw=inward?angle(b,a):angle(a,b)+PI;
   return {x:mix(a.x,b.x,k),z:mix(a.z,b.z,k),a:c.a+ad(c.a,yaw)*easeBody(t*5)}
  }
  d-=h
 }
 return {...coords(end),a:c.a}
}
function stop316(car,lot,end){
 const v=curb201(car,doorMark76(lot));
 const target=v?.here||lot.entry||lot;
 return {...makeStep(target,(end?'Handoff · ':'Stop for pickup · ')+lot.n,'drive'),id:lot.id}
}
// Contract runs use the actual assigned truck, not a parallel EMS response.
function active316(c){
 if(c.ems201)return vans316.get(c);
 const t=G?.task;
 if(t?.type!=='medical'||t.ride!==c.id||c.engine289)return;
 let v=gigs316.get(t);
 if(!v){
  const n=60+mod(t.serial273+G.seed,28);
  v={c,crew:[p.f,member316(n,1)],a:{f:member316(n,2)},q:{unit316:n},job:true};gigs316.set(t,v)
 }
 const loaded=t.i===t.steps.length-1;
 v.c=c;v.q.phase=loaded?t.hold316?4:3:t.hold316?2:0;
 v.q.age=t.hold316||0;
 return v
}
function shift316(t,c,s,dt){
 const drop=t.i===t.steps.length-1,need=drop?4:6;
 const distance=c?.id===t.ride?dist(c,s):Infinity;
 if(distance>9.4||abs(c.s)>.54){
  if(t.hold316){t.hold316=0;toast('Stop until the transfer is complete.')}
  if(distance<14&&worldTime>(t.ask316||0)){toast('Pull over and stop for '+(drop?'hospital handoff.':'your partner.'));t.ask316=worldTime+5}
  return
 }
 const before=t.hold316||0;t.hold316=before+dt;
 if(!before||Math.floor(before)!==Math.floor(t.hold316))banner(drop?'Ward 3 · Handoff':'Mercy · Loading patient','Keep stopped · '+Math.max(1,Math.ceil(need-t.hold316))+' s',1220);
 if(t.hold316>=need){t.hold316=0;nextStep();if(!drop)toast('Patient secured · Return to Mercy General.')}
}
function handoff316(t){
 const c=G.cars.find(c=>c.id===t.ride),v=c&&active316(c);if(!v)return;
 const a={source:'ems'+t.serial273,f:v.a.f,hp:52,...coords(L.clinic.entry),inCare:true,lot:'',gone:true};
 if(recordOf(a)?.care)return;
 const r=bindCitizen(a);r.face=a.f;r.well=a.hp;
 beginCare(a,true,t.serial273%3?'injury':'illness',false,{unit316:v.q.unit316,radio:true,contact:true});
 logMemory('Transferred '+a.f.name+' to Mercy General with '+v.crew[1].name+'.','confident')
}
