// Seconds on the street clock, just like the other moving vehicles. On
// board we use the passenger clock, not the much faster idle-life clock.
const patterns134=[
 ['B1','Civic loop','#65deb2',[1,2,9,8,5,4,3]],
 ['B2','West local','#f6bf60',[8,12,16,18,20,22,14,5]],
 ['B3','North local','#cd9dff',[4,6,11,10,13,15,17,21,19]],
 ['B4','Bay loop','#fa907b',[3,7,6,1]],
 ['A','Liberty','#61c7ff',[21,17,10,4,1,2,9]],
 ['C','Crosstown','#ff9460',[22,18,12,8,1,3,7]],
 ['L','Laurel','#abdc72',[19,13,11,6,4,8]]
];
const hub134=i=>L['bus'+i],place134=i=>hub134(i).n.split('·').at(-1).trim();
const hubId134=l=>l?.id?.startsWith('bus')?Number(l.id.slice(3)):0;
const platform134=i=>patterns134.some(([code,,,stops])=>code.length===1&&stops.includes(i));
const lines134={},stations134=Array.from({length:22},(_,i)=>i+1);
const byDistance134=q=>stations134.slice().sort((i,j)=>dist(q,hub134(i))-dist(q,hub134(j)));
const link134=()=>G.link134;
const sec134=()=>link134().time;
const pass134=()=>cityFare()||ledger134().transfer>now();
const ledger134=()=>link134().accounts[p.id]??=account134();
const live134=()=>G?.link134?.session;
const lineName134=(r,i)=>r.rail?place134(r.stops.at(-1)):r.name+' · '+place134(r.links[i]?.to||r.stops[0]);
function clock134(t){return usClock44(now()+cityMinutes105(Math.max(0,t-sec134()))/60)}
function away134(s){const n=Math.max(0,Math.ceil(s));return n<60?n+'s':Math.floor(n/60)+'m '+String(n%60).padStart(2,'0')+'s'}
function account134(v){
 const history=arr(v?.history).filter(t=>hub134(t?.to)&&hub134(t.from)).slice(0,10).map(t=>({from:+t.from,to:+t.to,at:num(t.at,0,0),fare:int(t.fare,0,0,6),route:text(t.route,'Transit',32)}));
 return {transfer:num(v?.transfer,0,0,1e8),rides:int(v?.rides,0,0,1e7),history}
}
function readLink134(g,x){
 const accounts={},late={};for(const id of g.house)accounts[id]=account134(x?.accounts?.[id]);
 for(const [k,v] of Object.entries(x?.late||{}))if(/^B[1-4]:[0-8]$/.test(k))late[k]=num(v,0,0,7200);
 const book={accounts,late,time:num(x?.time,(g.day*487+g.seed%613),0,1e10),session:null};
 return book
}
// The curb side is fixed by the existing shelter and tactile pad. A bus
// rejoins its directional lane before reaching the next crosswalk.
function bay134(i){
 const l=hub134(i),north=l.z>center(l.j),edge=roadLeg(l.i+Number(north),l.j+Number(north),north?3:1);
 const t=alongLeg(edge,l)-1.79;
 return {edge,t,q:lanePoint(edge,t,6.04)}
}
function corridor134(from,to){
 const a=bay134(from),b=bay134(to),u=lanePoint(a.edge,a.t+19.5),v=lanePoint(b.edge,b.t-20.4);
 const entry={edge:a.edge,t:a.t+19.5,cost:20,path:[a.q,...guideCurve(a.q,u,7)]};
 const exit={edge:b.edge,t:b.t-20.4,cost:21,path:[v,...guideCurve(v,b.q,6)]};
 const model={type:12,cityBus134:true};
 const g=assembleGuide(model,connectRoads(model,[entry],[exit]));
 // Sample once. Limit acceleration and corner speed in both directions.
 // Put a full stop before a crossing, not in the intersection itself.
 const times=[0],velocity=[0],s=[0];
 for(let x=1.65;x<g.length;x+=1.65)s.push(x);
 for(const e of g.events){if(stopAt(e.i,e.j))s.push(e.stop)}
 s.sort((a,b)=>a-b);s.push(g.length);
 let old=roadSample(g,0);
 for(let i=1;i<s.length;i++){
  const q=roadSample(g,s[i]),distance=s[i]-s[i-1],turn=abs(ad(old.a,q.a))/Math.max(.05,distance);
  const v=g.events.some(e=>e.stop===s[i])?0:Math.min(12.75,q.cap,Math.sqrt(2.15/Math.max(.01,turn)));
  velocity.push(Math.min(v,Math.sqrt(velocity[i-1]**2+distance*3.61)));old=q
 }
 velocity[s.length-1]=0;
 for(let i=s.length-2;i>0;i--)velocity[i]=Math.min(velocity[i],Math.sqrt(velocity[i+1]**2+(s[i+1]-s[i])*4.24));
 for(let i=1;i<s.length;i++)times.push(times[i-1]+2*(s[i]-s[i-1])/Math.max(.1,velocity[i-1]+velocity[i])+(i<s.length-1&&velocity[i]===0?1.24:0));
 return {from,to,path:g,s,velocity,times,length:g.length,seconds:times.at(-1)}
}
function subway134(from,to){
 const length=Math.max(228,dist(hub134(from),hub134(to))*1.08),acc=1.46,top=Math.min(19,Math.sqrt(length*acc)),ramp=top/acc;
 return {from,to,length,acc,top,ramp,seconds:length/top+ramp}
}
function initLines134(){
 if(lines134.B1)return;
 for(const [id,name,color,sequence] of patterns134){
  const rail=id.length===1;
  for(const reverse of rail?[false,true]:[false]){
   const key=id+(reverse?'r':''),stops=reverse?sequence.slice().reverse():sequence,links=[],dwell=rail?11:9;
   let elapsed=0;
   for(let i=0;i<stops.length-Number(rail);i++){
    const from=stops[i],to=stops[(i+1)%stops.length];
    const l=rail?subway134(from,to):corridor134(from,to);l.start=elapsed;l.index=i;links.push(l);elapsed+=l.seconds+dwell
   }
   const loop=elapsed+(rail?24:0),count=cl(Math.round(loop/(rail?94:128)),2,7),interval=loop/count;
   lines134[key]={key,id,name,color,stops,links,rail,reverse,dwell,loop,count,interval,offset:7.79+Object.keys(lines134).length*11.17}
  }
 }
}
const service134=i=>Object.values(lines134).filter(r=>r.links.some(v=>v.from===i));
const token134=h=>h.key+':'+h.unit;
const delay134=h=>link134().late[token134(h)]||0;
const leg134=h=>lines134[h.key].links[h.index];
const departed134=h=>h.dep+delay134(h);
const arrival134=h=>departed134(h)+leg134(h).seconds;
function next134(r,id,t=sec134()){
 const l=r.links.find(k=>k.from===id);if(!l)return null;
 let best=null,when=Infinity;
 for(let unit=0;unit<r.count;unit++){
  const base=r.offset+unit*r.interval+l.start,late=link134().late[r.key+':'+unit]||0;
  const dep=base+Math.ceil((t-base-late-.00001)/r.loop)*r.loop;
  if(dep+late<when){when=dep+late;best={key:r.key,unit,index:l.index,dep}}
 }return best
}
function follow134(h){
 const r=lines134[h.key],i=h.index+1;if(r.rail&&i===r.links.length)return null;
 return {...h,index:i%r.links.length,dep:h.dep+leg134(h).seconds+r.dwell}
}
// Time-dependent routing. Staying in the same seat incurs the actual
// station dwell. A transfer always needs a walk to the other platform.
function plan134(from,to,mode='all',t=sec134(),first=''){
 if(from===to||!hub134(from)||!hub134(to))return null;
 const open=[{id:from,at:t,hops:[]}],best=new Map();let winner=null;
 while(open.length){
  open.sort((a,b)=>b.at-a.at);const node=open.pop();
  if(node.at>=(winner?.at??Infinity))continue;
  if(node.id===to){winner=node;continue}
  const prev=node.hops.at(-1);
  for(const r of service134(node.id)){
   if(prev?.key===r.key||first&&!prev&&first!==r.key||mode==='rail'&&!r.rail||mode==='bus'&&r.rail)continue;
   const wait=!prev?2.23:r.rail===lines134[prev.key].rail?12:18;
   let h=next134(r,node.id,node.at+wait);const hops=node.hops.slice();
   for(let k=0;h&&k<r.stops.length-1;k++,h=follow134(h)){
    const l=leg134(h),id=l.to;if(id===node.id||id===from)break;
    const at=arrival134(h),key=id+'/'+r.key;hops.push(h);
    if((best.get(key)??Infinity)<=at)continue;
    best.set(key,at);open.push({id,at,hops:hops.slice()})
   }
  }
 }
 return winner?.hops||null
}
function group134(hops){
 const groups=[];
 for(let i=0;i<hops.length;i++){
  const h=hops[i],l=leg134(h),last=groups.at(-1);
  if(!last||last.key!==h.key)groups.push({...h,from:l.from,to:l.to,list:[l.to],start:i,arrive:arrival134(h)});
  else{last.to=l.to;last.list.push(l.to);last.arrive=arrival134(h)}
 }return groups
}
function readHops134(x,time){
 const hops=[];if(!Array.isArray(x)||x.length>26)return null;
 for(const h of x){
  if(!h||!own(lines134,h.key))return null;
  const r=lines134[h.key],l=r.links[h.index];
  if(!l||!Number.isInteger(h.index)||!Number.isInteger(h.unit)||h.unit<0||h.unit>=r.count||!Number.isFinite(h.dep)||abs(h.dep-time)>12000||hops.length&&leg134(hops.at(-1)).to!==l.from)return null;
  hops.push({key:h.key,unit:h.unit,index:h.index,dep:h.dep})
 }return hops.length?hops:null
}
function glide134(l,sec){
 if(sec<=0)return {metres:0,speed:0};if(sec>=l.seconds)return {metres:l.length,speed:0};
 if(!l.path){const t=Math.min(sec,l.seconds-sec),v=Math.min(l.top,t*l.acc),x=t<l.ramp?.5*l.acc*t*t:(t-.5*l.ramp)*v;return {metres:sec*2>l.seconds?l.length-x:x,speed:v}}
 let a=0,b=l.times.length-1;while(b-a>1){const m=(a+b)>>1;if(l.times[m]<sec)a=m;else b=m}
 const u=(sec-l.times[a])/(l.times[b]-l.times[a]);return {metres:mix(l.s[a],l.s[b],u),speed:mix(l.velocity[a],l.velocity[b],u)}
}
function pos134(h,time=sec134()){
 const r=lines134[h.key],l=leg134(h),age=time-departed134(h),state=glide134(l,age);
 const q=l.path?roadSample(l.path,state.metres):{...coords(hub134(l.from))};
 if(!l.path){const b=hub134(l.to),t=state.metres/l.length;q.a=angle(q,b);q.x=mix(q.x,b.x,t);q.z=mix(q.z,b.z,t)}
 const door=age<0?easeBody(portion(age,-r.dwell+.51,-r.dwell+1.59))*(1-easeBody(portion(age,-1.554,-.24))):easeBody(portion(age-l.seconds,.41,1.46));
 return {...h,...q,...state,age,door}
}
function onLine134(r,unit,t){
 const start=r.offset+r.interval*unit,offset=mod(t-start-(link134().late[r.key+':'+unit]||0),r.loop);
 const l=r.links.find(l=>offset<l.start+l.seconds+r.dwell);if(!l)return null;
 const h={key:r.key,unit,index:l.index,dep:t-offset+l.start-(link134().late[r.key+':'+unit]||0)};
 return offset>=l.start+l.seconds?follow134(h)||h:h
}