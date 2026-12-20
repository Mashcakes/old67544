const plumbing331=f=>wet329(f)&&f.k!=='washer';
// Duration and litres are simulation values. Keep the ordinary action and
// the selected cycle on the same queue, including any change of clothes.
const cycles331={
 shower:[
  {mode:'full',title:'Full',seconds:6.74,volume:54},
  {mode:'quick',title:'Quick',name:'Quick rinse',minutes:6,seconds:4.62,volume:19,effects:{hygiene:54,comfort:5}},
  {mode:'hair',title:'Hair care',name:'Wash & condition',minutes:28,seconds:8.1,volume:65,item:'conditioner',effects:{hygiene:105,comfort:32,fun:7}}
 ],
 shower2:[
  {mode:'bubble',title:'Bubbles',seconds:8.2,volume:108},
  {mode:'soak',title:'Plain',name:'Short soak',minutes:24,seconds:6.78,volume:74,effects:{hygiene:72,comfort:42,fun:9}},
  {mode:'salt',title:'Mineral',name:'Mineral bath',minutes:36,seconds:8.08,volume:91,item:'soak',effects:{hygiene:95,comfort:82,fun:16}}
 ]
};
function cycle331(f,o){
 const d=FURN[f.k],choices=cycles331[f.k],v=choices.find(t=>t.mode===o?.cycle330)||choices[0];
 return {...v,name:v.name||d[4],effects:v.effects||d[6],hours:v.minutes?v.minutes/60:d[5]}
}
const volume331=(f,v)=>v*(1-(f.upgrade||0)*.105);
const warm331=()=>G.grid114.hot331??112;
function supply331(){
 const n=Math.floor(warm331()+.0001);
 return n+' / 112 L'+(n>=112?'':outage114()===1?' · Power off':' · Full in '+Math.ceil((112-warm331())*.625)+' min')
}
function fanState331(){
 const t=(G.grid114.vent331||0)-now();
 return t<=0?'Off':outage114()===1?'Power off':'On · '+Math.ceil(t*60)+' min'
}
function heat331(g,h,lost){
 const water=Math.min(112-warm331(),96*(h-lost));
 if(water>0){g.hot331=warm331()+water;useMeter114(.03*water)}
 if(!(g.vent331>now()))return;
 const stop=Math.min(now()+h,g.vent331),down=g.mode===1&&G.flags.rent?Math.max(0,Math.min(stop,g.end)-Math.max(now(),g.start)):0;
 const on=stop-now()-down,air=air182();
 if(on>0){useMeter114(.043*on);air.rh=mix(air.rh,Math.min(air.rh,47),1-Math.exp(-2.74*on))}
}
function prime331(q,a,f){
 if(q.live||q.touch315||['repair','upgrade'].includes(q.option))return;
 const k=q.kind,cycle=q.option==='use'&&bath123(k)?cycle331(f,q.extra):null;
 const windows=taps330(k,cycle?.mode);if(!windows.length)return;
 const nominal=cycle?.volume||({toilet:5,shower:42,shower2:84,sink:2.2,teeth:.72,face:1.35,ready:2.8,drink:.37,refill:.75,clean331:3.4})[k];
 if(!nominal)return;
 const clock=a===p&&['use','wash','clean331'].includes(q.option)&&!q.annex;
 const volume=['drink','refill'].includes(k)?nominal:volume331(f,nominal);
 q.flow331={cycle,windows,clock,volume,stamp:stamp315(f),home:!q.annex&&residing246(q.where),
  hot:q.extra?.cool331?0:bath123(k)?1:['face','sink','ready','clean331'].includes(k)?.46:0,paid:0,warm:0,u:0}
}
function problem331(q){
 const f=q.station,v=q.flow331;
 if(f.condition<=0||stamp315(f)!==v.stamp)return 'That fixture is no longer available.';
 if(v.cycle?.item&&!G.inv[v.cycle.item])return 'Bring '+careGoods[v.cycle.item][0].toLowerCase()+' in your bag.';
 if(v.home&&outage114()===2&&v.paid<v.volume-.0001)return fault114(f.k)||'Low water pressure.';
 return ''
}
function fraction331(v,u){
 let duration=0,passed=0;
 for(const [from,to] of v.windows){duration+=to-from;passed+=cl(u-from,0,to-from)}
 return cl(passed/duration,0,1)
}
function meter331(q,a){
 const v=q.flow331,goal=cl(q.elapsed/q.total,0,1),clock=v.clock&&q.duration>0;
 // Split a fast finish at utility changes and midnight. A normal replay
 // can visit the same timestamp twice but cannot pay for it twice.
 while(goal>v.u+1e-8){
  const g=G.grid114;
  let u=goal;
  if(clock){
   let step=Math.min(1/120,24-G.h);
   if(g.mode&&G.flags.rent)for(const t of [g.start,g.end])if(t>now()+.000001)step=Math.min(step,t-now());
   u=Math.min(goal,v.u+Math.max(.000002,step)/q.duration)
  }
  const h=(u-v.u)*q.duration,litres=Math.max(0,v.volume*fraction331(v,u)-v.paid);
  if(litres>0){
   if(v.home&&outage114()===2)return fault114(q.station.k)||'Low water pressure.';
   const warm=Math.min(litres*v.hot,v.home?warm331():Infinity);
   v.paid+=litres;v.warm+=warm;
   if(v.home){
    g.hot331=Math.max(0,warm331()-warm);useMeter114(0,litres);
    if(warm>0&&bath123(q.kind)){
     const air=air182();air.rh=cl(air.rh+warm*(q.kind==='shower'?.164:.077),15,96);air.room=cl(air.room+.003*warm,5,43)
    }
   }
  }
  v.u=u;
  if(clock&&h>1e-6){advance(h);if(G.over||a.q[0]!==q)return ''}
 }
 return ''
}
function outcome331(q,base){
 const v=q.flow331,c=v?.cycle;if(!c)return base;
 const warmth=v.warm/Math.max(.01,v.paid),summer=(v.home?air182().room:tempNow())>=27;
 return {...c.effects,comfort:Math.round(c.effects.comfort*mix(summer?.88:.25,1,warmth))}
}
function finish331(q){
 const v=q.flow331,c=v.cycle,bath=q.kind==='shower2',warm=v.warm>v.paid*.69;
 if(c.item)take(c.item);
 if(c.item==='soak')p.bio.sore=Math.max(0,p.bio.sore-2.8);
 const relief=bath?c.mode==='soak'?11:24:c.item?9:c.mode==='quick'?2:5;
 stress(-relief*(warm?1:.6));
 if(!warm&&v.hot)moodlet('tired','The hot water ran out.',1,17);
 else if(bath||c.item)moodlet('calm',c.item==='conditioner'?'Freshly washed hair.':'A quiet soak.',bath?4:2,bath?42:25);
 if(c.item)G.cool['care_'+c.item+'_'+p.id]=G.day
}
function phase331(q,u){
 const v=q.flow331,c=v?.cycle,deep=q.kind==='shower2';
 if(u<.094)return deep&&u>=.047?'Fill bath':'Set clothes aside';
 if(u<.187)return deep?'Step into bath':'Step into shower';
 if(u>.921)return 'Get dressed';if(u>.839)return 'Dry off';
 if(u>.778)return deep?'Drain & step out':'Turn off shower';
 if(v?.hot&&v.paid>v.warm+1)return 'Water turning cool';
 if(deep)return u<.253?'Fill bath':c?.mode==='salt'?'Mineral soak':'Soak';
 return u<.401?c?.mode==='quick'?'Wet down':'Wash hair':u<.59?c?.item?'Condition hair':'Lather up':'Rinse'
}
