// Like a live match, a passenger leg has a travel clock. At the default
// day length, twelve seconds on the road use one city minute. Playback
// speed changes neither the in-city ETA nor the time used by a skip.
const cityMinutes105=s=>s*opt.timeScale/24;
const cityClock105=s=>usClock44(now()+cityMinutes105(s)/60);
function duration105(seconds){
 const scale=rate||1,n=Math.ceil(seconds/scale);
 return (n>=60?Math.floor(n/60)+'m '+String(n%60).padStart(2,'0')+'s':n+'s')+' at '+scale+'×'
}
const cruise105=(kind,c)=>kind==='taxi'?10.6:kind==='comfort'?12.2:c?11.8+mod(c.id*29,17)*.086:12.5;
const damp105=()=>G.weather==='Rain'?.73:G.weather==='Haze'?.85:1;
const roadClock105=new WeakMap();
function profile105(g){
 // Read the very same path and caps used by runGuide61. Two metre cells
 // include approach arcs, curved streets, grades and the crawl into a curb.
 let a=roadClock105.get(g);if(a)return a;
 const limits=[],caps=[],probe={idx:1,points:g.points};
 for(let m=0;m<g.length;m+=2){
  const v=roadSample(probe,m+.05);probe.idx=v.idx;limits.push(localLimit(v)/3.6);caps.push(v.cap)
 }
 for(let i=1;i<g.points.length;i++){
  const n=Math.floor(g.points[i-1].s/2);caps[n]=Math.min(caps[n]||30,g.points[i].cap)
 }
 const lights=g.events.map(e=>({event:e,stop:stopAt(e.i,e.j),lit:signalColor(e.i,e.j,e.axis)>=0,ring:!!circle89(e.i,e.j)}));
 a={limits,caps,lights};roadClock105.set(g,a);return a
}
function estimate105(g,c,speed,start=worldTime,fast=false){
 if(!g||!c||g.length<=g.at+.01)return 0;
 const {limits,caps,lights}=profile105(g),wet=damp105(),brake=wet===.73?3.2:4.2,ceiling=Math.min(CAR[c.type].max*.88,speed*(busyHour()&&!fast?.89:1));
 let pos=g.at,t=0,v=abs(c.s||0),n=0,halt=0,signals=0;
 // Integrate forward in short time steps without advancing the city,
 // claiming a crossing, mutating the driver or changing the signal phase.
 while(pos<g.length-.01&&t<1800){
  const k=Math.min(limits.length-1,Math.floor(pos/2));
  let goal=ceiling*wet,gap=g.length-pos;
  for(let i=k;i<Math.min(k+17,limits.length);i++){
   const top=Math.min(limits[i]*wet,caps[i]);if(top<goal)goal=Math.min(goal,Math.sqrt(top*top+2*brake*Math.max(0,2*i-pos)))
  }
  while(n<lights.length&&(lights[n].event.passed||lights[n].event.start+1<pos)){n++;halt=0}
  const control=lights[n];
  if(control&&control.event.stop-pos<=36){
   const {event:e,stop,lit}=control,at=start+t,d=Math.max(0,e.stop-pos),phase=mod(at,7);
   if(d<1.1&&v<.25)halt+=.2;
   const hold=stop?(e.halt||0)+halt<.96:lit&&(mod(Math.floor(at/7)+e.i+e.j,2)!==e.axis||phase>6.2||d<15&&7-phase<Math.min(3,(d+4.2)/Math.max(2.6,v)));
   if(hold)gap=Math.min(gap,d);else if(d<1.1){if(lit)signals++;n++;halt=0}
  }
  goal=Math.min(goal,Math.sqrt(2*brake*gap),gap*2.1+.04);
  v=cl(goal,Math.max(0,v-1.6),v+.612*wet);pos+=Math.min(gap,gap<.024?gap:v*.2);t+=.2
 }
 const left=g.length-g.at,traffic=G.flags.traffic?(busyHour()?.058:.023)*Math.min(190,t):0;
 const stopped=['Traffic','Crosswalk','Yield','Pedestrian','Blocked road','Path blocked'].includes(g.notice)&&abs(c.s)<.45;
 const queue=stopped?Math.min(12,2.4+(g.wait||0)*.86):0;
 return Math.max(1,Math.round(t+traffic+Math.min(3,signals*.23)+(left>5?.48:0)+queue))
}
function seconds105(g,c,speed,fast=false){
 const a=profile105(g),key=[speed,fast,G.weather,busyHour(),g.notice==='Traffic'].join('/');
 if(a.key!==key||a.refresh<=worldTime||g.length-g.at<8&&a.refresh-worldTime<.76){
  a.eta=estimate105(g,c,speed,worldTime,fast);a.refresh=worldTime+.97;a.key=key
 }
 return Math.max(1,Math.ceil(a.eta+Math.min(0,a.refresh-.97-worldTime)))
}
function window105(seconds,spread=0){
 const m=cityMinutes105(seconds),early=Math.max(1,Math.floor(m*.92+.12)),late=Math.max(early+1,Math.ceil(m*1.14+.32+cityMinutes105(spread)));
 return early+'–'+late+' min'
}
function startLeg105(j,g){
 if(j.state==='riding'){
  const part=g.length/Math.max(1,g.length+(j.done105||0));g.left105=j.left105=Math.min(part,j.left105??1);
  j.missing105=g.length;j.quoted105||=g.length;j.done105??=0
 }
}
function remaining105(j){
 const g=ridePaths61.get(j);
 if(!g||j.state!=='riding')return j.left105??1;
 return Math.min(j.left105??1,(g.left105??1)*cl(1-g.at/g.length,0,1))
}