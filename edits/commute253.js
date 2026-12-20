const manifests253=new Map(),seats253=[[-.856,-.656],[.856,.238],[-.856,1.132],[.856,-1.55],[-.862,2.615]];
function readRide253(r,x){
 const valid=t=>typeof t?.key==='string'&&patterns134.some(([k,,,st])=>k.length>1&&k===t.key&&st.includes(t.from)&&st.includes(t.to)&&(t.from!==t.to||t===x.last253&&t.cut254));
 const t=x.trip253,u=x.last253;
 if(typeof x.foot254==='string'&&L[x.foot254]?.entry)r.foot254=x.foot254;
 if(valid(u))r.last253={key:u.key,from:u.from,to:u.to,at:num(u.at),fare:u.fare===6?6:0,until254:num(u.until254,num(u.at)+2,0,num(u.at)+2),cut254:!!u.cut254,late254:num(u.late254,0,0,1e6)};
 if(!valid(t)||!L[t.place]?.entry||L[t.place].parent67||!['walk','wait','ride'].includes(t.phase))return;
 r.trip253={key:t.key,from:t.from,to:t.to,phase:t.phase,place:t.place,since:num(t.since,0,0,1e10)};
 if(t.phase==='ride')Object.assign(r.trip253,{unit:int(t.unit,-1,-1,7),dep:num(t.dep,0,-1e8,1e10),seat:int(t.seat,0,0,seats253.length-1),gate:num(t.gate,6.5,2.4,7),fare:t.fare===6?6:0,alight254:int(t.alight254,0,0,4),delay254:num(t.delay254,0,0,1e8),until254:num(t.until254,0,0,1e9)})
}
// Some people live near a stop and take work on the same line. Choose
// from the same seeded job family on every load; no arbitrary daily moves.
function workplace253(home,q,types,roll,fallback){
 if((roll>>>12)%2)return fallback;
 const start=L[home].entry;let best=298,job=fallback;
 for(const [key] of patterns134){const r=lines134[key];if(r.rail)continue;
  for(const l of r.links){const first=hub134(l.from),end=hub134(l.to),d=dist(first,start);
   if(d>174||dist(first,q)>245)continue;
   const site=near250(end,types,roll>>>6,fallback),dest=L[site].entry,walk=dist(end,dest);
   if(walk<151&&d+walk<best&&dist(start,dest)>Math.max(245,d+walk+123)){best=d+walk;job=site}
  }
 }return job
}
const fare253=r=>ordinance('transit')||r.last253&&now()>=r.last253.at&&now()<r.last253.until254?0:6;
function route253(a,v,q){
 const d=dist(a,q),cash=v.r.cash;if(d<185||cash<fare253(v.r)||v.r.foot254===v.to)return;
 const pace=cl(a.s*walkRate(a.f)*1.26,1.03,1.87),t=sec134();
 let best=d/pace*(G.weather==='Rain'||v.r.fatigue>60?1.39:1.09),pick;
 for(const [key] of patterns134){const line=lines134[key];if(line.rail)continue;
  for(const from of line.stops){const walk=dist(a,hub134(from));if(walk>Math.min(d*.59,211))continue;
   let h=next134(line,from,t+walk/pace+5);
   for(let k=0;k<Math.min(3,line.stops.length-1);k++,h=follow134(h)){
    const to=leg134(h).to,exit=dist(hub134(to),q),duration=arrival134(h)-t;
    if(duration>best)break;
    const cost=duration+exit/pace+(cash<19?42:0);
    if(exit<210&&walk+exit<d*.83&&cost<best){best=cost;pick={key,from,to,place:v.to,phase:'walk',since:t}}
   }
  }
 }return pick
}
function waitSpot253(a,t){return point136(bay134(t.from).q,2.62+a.wid%3*.27,-3.66+(a.wid%5-2)*.38)}
function entrance253(a,v,q){
 let t=v.r.trip253;
 if(t&&t.place!==v.to){unlist253(a);t=null}
 if(v.r.foot254&&v.to!==v.r.foot254)delete v.r.foot254;
 if(!t){t=route253(a,v,q);if(t)v.r.trip253=t}
 return freeFoot(t?waitSpot253(a,t):q)
}
function unlist253(a){
 const v=a.local250;if(!v)return;
 const t=v.onboard;
 if(t){
  const id=token134(t),seats=manifests253.get(id);
  if(seats?.[t.seat]===a){seats[t.seat]=null;if(!seats.some(Boolean))manifests253.delete(id)}
 }
 delete v.waiting;delete v.onboard;delete v.lastHop253;delete v.r.trip253
}
function list253(a,v,t){
 const line=lines134[t.key];t.index=line.links.findIndex(l=>l.from===t.from);
 if(t.index<0||t.unit<0||t.unit>=line.count)return false;
 const id=token134(t),seats=manifests253.get(id)||Array(seats253.length).fill(null);
 if(seats[t.seat])return false;
 let last=t;for(let n=0;n<line.stops.length&&leg134(last).to!==t.to;n++)last=follow134(last);
 if(leg134(last).to!==t.to||departed134(t)>sec134()+8)return false;
 v.r.trip253=v.onboard=t;v.lastHop253=last;delete v.waiting;delete v.r.at250;v.at='';
 seats[t.seat]=a;manifests253.set(id,seats);v.path=a.path=null;paths147.delete(a);crossers.delete(a);
 a.atRest=false;a.gone=true;a.motion=0;a.lot='';return true
}
function restore253(a,v){
 const t=v.r.trip253;
 if(v.at||a.dead||a.inCustody||a.inCare||a.ride)return unlist253(a);
 if(t.phase==='ride'){
  if(!list253(a,v,t))return unlist253(a);
  carry253(a)
 }else if(t.phase==='wait'&&dist(a,hub134(t.from))<8){v.waiting=t;v.path=[];v.to=t.place;v.aim=agenda250(a).aim}
}
function board253(a,v){
 if(v.onboard)return true;
 const t=v.r.trip253,time=sec134(),r=lines134[t.key],fare=fare253(v.r);
 if(dist(a,waitSpot253(a,t))>2.12){v.path=null;return true}
 if(t.phase!=='wait'){v.waiting=t;t.phase='wait';t.since=time}
 if(v.r.cash<fare||time-t.since>r.interval+72){v.r.foot254=v.to;unlist253(a);v.path=null;return true}
 const h=next134(r,t.from,time+2.48),left=departed134(h)-time,b=trafficBody252(h);
 a.motion=0;a.a+=ad(a.a,angle(a,b&&left<14?b:bay134(t.from).q))*Math.min(.85,.32);
 if(left>6.87||left<5.65&&left>3.07||!b||b.index!==h.index||abs(b.dep-h.dep)>.01||b.door<.73||b.speed>.03||dist(a,b)>8.5){
  if(left>9&&mod(time+a.wid,13)<1.5){a.react='texting';a.reactUntil=worldTime+.35}return true
 }
 const seats=manifests253.get(token134(h));
 if(seats?.some(w=>w&&abs(w.local250.onboard.dep-h.dep)<.02&&abs(w.local250.onboard.gate-left)<1.67))return true;
 const seat=seats?seats.findIndex(w=>!w):0;if(seat<0)return true;
 const alight254=seats253.findIndex((_,n)=>!seats?.some(w=>w?.local250?.onboard?.to===t.to&&w.local250.onboard.alight254===n));
 const until254=fare?now()+2:v.r.last253?.until254||0;
 const ticket={...t,...h,gate:left,phase:'ride',fare,seat,alight254,delay254:delay134(h),until254};
 if(list253(a,v,ticket)){v.r.cash-=fare;v.r.fatigue=Math.max(0,v.r.fatigue-2);if(dist(p,b)<13&&!live134())Sound.play('fare135')}
 return true
}
function carry253(a){
 const v=a.local250,t=v.onboard,last=v.lastHop253,r=lines134[t.key],nowS=sec134();
 const cut=link134().out175?.[token134(t)]>nowS,arrived=nowS-arrival134(last)>2.82+t.alight254*.88;
 if(!cut&&!arrived){
  const b=trafficBody252(t)||pos134(onLine134(r,t.unit,nowS));a.x=b.x;a.z=b.z;a.a=b.a;return
 }
 const to=cut?byDistance134(a).find(i=>r.stops.includes(i)):t.to,landing=point136(bay134(to).q,2.75,1.56+(cut?t.seat*.58:0));
 v.r.last253={key:t.key,from:t.from,to,at:now(),fare:t.fare,until254:cut?now()+2:t.until254,cut254:!!cut,late254:Math.max(0,delay134(t)-t.delay254)};
 unlist253(a);v.r.foot254=t.place;v.path=null;v.retry=v.next=v.pause=0;
 Object.assign(a,freeFoot(landing),{gone:false,a:bay134(to).q.a+PI/2,motion:.48,pause:worldTime+.19});markArrival(a)
}
function rideLine253(v,r){
 const t=v?.waiting;
 if(t){const h=next134(lines134[t.key],t.from,sec134()+2.48),left=departed134(h)-sec134();
  return left<8?'That’s my bus. I’d better get on!':hold252(h)?'Looks like the '+h.key+' is held up. I might just walk.':'The '+h.key+' should get here in '+(left<60?'less than a minute.':'a couple of minutes.')+' I get off at '+place134(t.to)+'.'
 }
 const u=r.last253;if(!u)return 'I usually walk unless I’m running late.';
 const ride='The '+u.key+' from '+place134(u.from)+' to '+place134(u.to);
 if(u.cut254)return 'I got on the '+u.key+' at '+place134(u.from)+'. They took it out of service at '+place134(u.to)+', so I walked the rest.';
 if(u.late254>=12)return ride+' was slow today. I was watching the clock the whole way.';
 if(!u.fare)return ride+' worked out well. '+(ordinance('transit')?'No fare today.':'My transfer was still good.');
 return ride+' was fine. '+(v&&v.at===v.work?'It drops me close to work.':r.fatigue>58?'I was glad to sit down.':'I’d take it again.')
}
