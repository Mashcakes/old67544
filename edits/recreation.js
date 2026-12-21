// The oval reuses a vacant public park block. Its nineteen trees take the
// same random draws as the ordinary park, so later parcels stay in place.
function trackTrees(x,z){let n=-1;return ()=>{n++;return n<11?[x+(n-5)*7.35,z-42.8]:[x+(n%2?43:-43),z-25+Math.floor((n-11)/2)*17]}}
function libertyOval(x,z){
 tr(x,z-11);const cream='#f6ddbf';
 for(let lane=0;lane<=4;lane++){
  const r=lane*1.65+19.4;
  for(const s of [-1,1]){
   if(!lane)flat(0,.029,s*22.7,26,6.6,'#b45e47');flat(0,.038,s*r,26,.116,cream);
   for(let j=0;j<34;j++){
    const a=j*PI/34,b=(j+1)*PI/34,add=(u,R,y)=>pt(s*(13+sin(u)*R),y,cos(u)*R);
    if(!lane)quad(add(a,19.4,.029),add(a,26,.029),add(b,26,.029),add(b,19.4,.029),'#b45e47');
    quad(add(a,r,.039),add(a,r+.12,.039),add(b,r+.12,.039),add(b,r,.039),cream)
   }
  }
 }
 flat(0,.045,22.7,.23,6.6,'#fff2dd');flat(0,.037,31.8,7,11.2,'#b9a989');flat(0,.046,45.4,5,16.5,'#baa888');
 flat(0,.044,0,36,30,'#62945e');for(let u=-3;u<=3;u++)flat(u*5,.05,0,.13,30,'#cbe5ba');
 for(const s of [-1,1]){
  box(0,.07,-16,18,.37,1.1,'#4b6989');box(0,.42,-17,18,.61,1.15,'#eaac6a');propBounds(0,-16.5,18,2.1,1.16);
  box(s*10,.06,28,.27,5.5,.27,'#4a5059');propBounds(s*10,28,.3,.3,5.6);
  box(s*8,.04,30.3,.28,4.6,.28,'#4a5059');propBounds(s*8,30.3,.35,.35,4.62)
 }
 box(0,4.43,30.3,17.9,1.93,.38,'#253653');facadeType(0,5.94,30.55,'LIBERTY TRACK',14,.89,'#fff2da',1);
 box(0,4.38,30.32,17.9,.15,.41,'#ef804d');box(4.1,.04,27,.75,1.16,.68,'#298fa2');box(4.1,1.2,27,.81,.07,.73,'#accacc');box(4.1,1.22,27,.15,.24,.15,'#6c8392');propBounds(4.1,27,.86,.87,1.45);
 tr();streetBench(x+11,z+18,3,.7);streetBench(x+21,z+18,3,.7);tr()
}
function ovalMap(ctx){
 const l=L.libertyTrack;ctx.save();ctx.translate(l.x,l.z-22.7);ctx.beginPath();ctx.moveTo(-13,22.7);ctx.lineTo(13,22.7);ctx.arc(13,0,22.7,PI*.5,-PI*.5,true);ctx.lineTo(-13,-22.7);ctx.arc(-13,0,22.7,-PI*.5,PI*.5,true);ctx.closePath();ctx.strokeStyle='#b96550';ctx.lineWidth=6.6;ctx.stroke();ctx.lineWidth=.36;ctx.strokeStyle='#fee0bc';ctx.stroke();ctx.restore()
}
let laps=null;
const lapLength=52+TAU*22.7;
function trackPoint(m,r=22.7){
 const l=L.libertyTrack;let d=mod(m+13,lapLength),s=1;
 if(d>lapLength/2){d-=lapLength/2;s=-1}
 const t=Math.max(0,d-26)/22.7;
 return {x:l.x+s*(d<26?d-13:13+sin(t)*r),z:l.z-22.7+s*cos(t)*r,a:PI/2+t+(s===1?0:PI)}
}
const lapTarget=r=>trackPoint(lapLength*r.next/12);
function lapGoal(){const q=lapTarget(laps);return {...q,n:'Lap '+Math.min(laps.total,1+Math.floor((laps.next-1)/12))+' / '+laps.total+' · '+laps.seconds.toFixed(1)+'s',label:'Gate '+(mod(laps.next-1,12)+1)+' of 12 · Run through the ring',col:'#6ee5d0'}}
function ovalReady(){return !p.lot&&!p.ride&&serviceOpen(L.libertyTrack)&&canTravel()&&!p.q.length&&!p.armed&&!G.task&&!G.accident&&!deciding()&&dist(p,L.libertyTrack)<9&&fieldReady()}
function startLaps(n,fast=false){
 if(!ovalReady()||laps||![1,2,4].includes(n))return;
 const speed=cl(3.1+p.bio.fitness*.024+p.skills.body*.087-p.bio.load*.006,2.55,6.25),seconds=n*lapLength/speed,h=seconds*opt.timeScale/120;
 if(G.h+h>=22)return toast('The park closes at 22:00. Try a shorter run.');
 guardTime(h,()=>{
  if(!ovalReady())return;closeAll();const pos=trackPoint(0);Object.assign(p,pos);camMode=0;camYaw=pos.a;camPitch=.22;camHold=0;walkTarget=null;
  const r={who:p.id,total:n,next:1,seconds:0,from:now(),fast};
  if(fast){r.seconds=seconds;advance(h);if(p.hp>0&&p.id===r.who&&!p.ward&&!inFacility()&&!G.over)endLaps(r);return}
  laps=r;hudTimer=0;toast('Follow the green rings · walk or run')
 })
}
function endLaps(r){
 laps=null;const b=p.bio,count=r.total,metres=Math.round(lapLength*count),best='oval_'+count+'_'+p.id,prev=G.cool[best],record=!prev||r.seconds<prev;
 if(record)G.cool[best]=r.seconds;
 const effort=lapLength*count/r.seconds<4.1?1:lapLength*count/r.seconds<5.5?2:3;
 if(G.flags.biology){b.load=cl(b.load+count*(r.fast?7:3),0,100);b.fitness=cl(b.fitness+.55*count,0,100);b.sore=cl(b.sore+.39*count,0,12);if(r.fast)b.stamina=cl(b.stamina-9*count,0,100)}
 changeNeed({water:-6*count,hygiene:-4*count,energy:-3*count,fun:15});recordExercise('Liberty Track · '+metres+' m in '+r.seconds.toFixed(1)+'s',Math.max(1/60,now()-r.from),effort);stress(-6);skill('body',.28*count);wish('exercise');
 banner(record?'Personal best':'Finish line',metres+' m · '+r.seconds.toFixed(1)+'s · '+effortNames[effort],2600);saveTimer=38;hudTimer=0
}
function leaveOval(){laps=null;hudTimer=0;toast('Track session ended.')}
function lapTick(dt){
 if(!laps)return;const r=laps,l=L.libertyTrack;
 if(p.lot||p.ride||p.id!==r.who||p.armed||G.heat||p.q.length||inFacility()||G.rideJob||G.accident||G.task||deciding()||dist(p,l)>65||!serviceOpen(l))return leaveOval();
 if(needsCrutches(p)||p.ward||G.flags.biology&&(p.bio.injury>=3||p.bio.load>96)||G.flags.motives&&(p.need.energy<7||p.need.water<7))return leaveOval();
 r.seconds+=dt;
 if(dist(p,lapTarget(r))<4.45){r.next++;Sound.play('move');if(r.next>r.total*12)return endLaps(r);hudTimer=0}
}
function ovalWater(fill){
 const item=fill?refillable():'';if(fill&&!item||!sightHere(L.libertyTrack)||p.q.length)return;
 const name=fill?'Refill sports bottle':'Drink from fountain',kind=fill?'refill':'drink';
 livedStep(kind,name,.04,0,null,{outdoors:true,title:name,parts:['Turn on tap',name,'Turn off tap'],seconds:3.45},()=>{
  if(item&&G.inv[item]){G.inv[item]--;G.inv.sportFull=(G.inv.sportFull||0)+1;toast('Bottle full · 750 mL')}
  else if(!item)changeNeed({water:58,bladder:-8})
 })
}
function trackLink(){return tile('body','Liberty Track','Open-air laps · time trials & water stop',()=>show('oval'))}
V.oval=o=>{
 const l=L.libertyTrack,at=dist(outside(),l)<9&&!p.lot&&!p.ride,n=o.n||1,record=G.cool['oval_'+n+'_'+p.id];
 const note=!at?'Go to the start line on foot.':!serviceOpen(l)?'The track is open 06:00–22:00.':!fieldReady()?'Recover, eat and hydrate first.':!ovalReady()?'Finish your current activity.':'Pass the green rings in order. Rest by walking. The stopwatch keeps running.';
 let html=`<div class="bureau-head" style="--civic:#85d8b2"><small>PALMERA · TRACK &amp; FIELD</small><strong>Liberty Track</strong><p>06:00–22:00 · Free</p></div><div class="actions">${[1,2,4].map(k=>btn(k+' lap'+(k===1?'':'s'),()=>{o.n=k;redraw(true)},'grow '+(n===k?'selected':''))).join('')}</div><div class="stats">${stat('Distance',Math.round(n*lapLength)+' m')}${stat('Best',record?record.toFixed(1)+'s':'—')}${stat('Stamina',Math.round(p.bio.stamina)+'%')}</div><p>${note}</p>`;
 if(!at)html+=tile('map','Find start line','Set a route or take a ride',()=>openMap(l.id));
 else html+=`<div class="actions">${btn('Drink water',()=>ovalWater(false),'grow',!sightHere(l)||!!p.q.length,'water')}${refillable()?btn('Refill bottle',()=>ovalWater(true),'grow',!sightHere(l)||!!p.q.length,'water'):''}</div>`;
 html+=bar('Hydration',p.need.water)+bar('Exertion',p.bio.load,'#e99a69');
 return panel('Track trials',esc(p.f.name)+' · '+clock(G.h),html,btn('Back',back)+btn('Simulate',()=>startLaps(n,true),'grow',!ovalReady())+btn('Run laps',()=>startLaps(n),'primary grow',!ovalReady()),'narrow','body')
};
// Programmed leisure is visible at the venue even with no activity selected.
const outdoorCast=new WeakMap();
function parkEnsemble(){
 let list=outdoorCast.get(G);if(list)return list;
 const r=rng(G.seed^47419);list=Array.from({length:8},(_,i)=>{
  const gender=i%2?'man':'woman';return profile({name:pickSeed(r,firstNames[gender])+' '+pickSeed(r,familyNames),gender,age:Math.floor(r(19,49)),hair:pickSeed(r,[0,2,12,20,22]),height:r(.92,1.045),look:i<4?61:[39,53,60,16][i-4],pal:{shirt:pickSeed(r,['#b25d81','#f7a349','#4585c1','#60be9b']),skin:pickSeed(r,swatches.skin),hair:pickSeed(r,swatches.hair)}})
 });outdoorCast.set(G,list);return list
}
const openSet=()=>G.weather!=='Rain'&&G.h>=17&&G.h<22;
function parkActivity(){
 const l=L.libertyTrack,t=worldTime;
 if(serviceOpen(l)&&dist(l,p)<97&&visible(l,57)){
  const list=parkEnsemble();tr();
  for(let i=0;i<4;i++){
   const u=trackPoint(t*(3.05+i*.48)+48*i+16,20.15+(i>1?4.83:0));if(visible(u,2)&&dist(u,p)>1.05)humanoid(list[i],u.x,u.z,u.a,t*(9+1.28*i),i>1?1:.71,0,1,'',dist(u,p)>27)
  }
  if(laps){const q=lapTarget(laps);tr();ring(q.x,.16,q.z,3.78,.21,'#82f4ca',28);ring(q.x,.17,q.z,4.16,.06,'#82f4ca',28)}
 }
 const h=L.pavilion;if(openSet()&&dist(p,h)<79&&visible(h,22)){
  const list=parkEnsemble();for(let i=0;i<4;i++){
   const x=h.x+(i-1.5)*4.03,z=h.z-11.8-.65*Math.cos(i*3);humanoid(list[4+i],x,z,PI+.18*sin(t+i),t*6.25+i*.71,0,0,1,'dance',false)
  }
 }
}
function watchSet(){
 if(!sightHere(L.pavilion)||!canPlayOutside()||!openSet()||G.h>21.75)return;
 const h=Math.min(.75,22-G.h),title=G.h<19?'Sunset Soul':'The Monarchs';
 guardTime(h,()=>{
  if(!sightHere(L.pavilion))return;
  const live={outdoors:true,concert:true,category:'excursion',speaker:'Monarch Pavilion',title,parts:['Opening song','Live set','Encore'],lines:['Good evening, Palmera!','This one goes out to the Westside.','Thank you for coming!'],seconds:32};
  const last=Sound.names.indexOf(Sound.name());Sound.listen(G.h<19?1:4);live.station=last;
  livedStep('viewArt',title,h,0,null,live,()=>{stress(-9);changeNeed({fun:31,social:12});skill('art',.21);moodlet('happy','Caught '+title+' live.',3,33);banner('Live at Monarch Pavilion',title+' · '+spanLabel(h))})
 })
}
function pavilionLink(){
 const at=sightHere(L.pavilion),on=openSet()&&G.h<=21.75;
 return tile('music','Monarch Pavilion',G.weather==='Rain'?'Outdoor concerts paused for rain':(on?(G.h<19?'Sunset Soul':'The Monarchs')+' on stage':'Live dance showcase · 17:00–22:00')+(at?' · free':' · show on map'),()=>at?watchSet():openMap('pavilion'),at&&on?tag('Watch','good'):'',at&&(!on||!canPlayOutside()))
}
function concertLens(){const q=p.q[0];if(!q?.live?.concert||!q.elapsed)return false;const l=L.pavilion;camera({x:l.x,y:2.12,z:l.z-12.4},.19*sin(q.elapsed*.22),.259,Math.max(14.6,12.5*H/W),1.82);return true}
function grantSigns(){
 const b=hallState();if(!b?.grants.length)return;
 for(const id of b.grants){const l=L[id];if(dist(p,l)>88||!visible(l,16))continue;tr(l.x,l.z-10.4);box(0,0,0,.18,3.34,.18,'#819099');box(0,2.54,0,5.68,1.33,.2,'#1c6b64');facadeType(0,3.43,.12,'FREE PARKING',4.88,.52,'#f8ebc1',1);tr()}
}