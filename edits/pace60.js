const speeds60=[
 {name:'Relaxed',cap:24,free:1580,skill:132,rate:1.7,load:.14,mood:'calm',line:'A quiet stretch behind the wheel.',note:'Gentle starts and the longest break before fatigue.'},
 {name:'City',cap:40,free:1210,skill:106,rate:2.6,load:.28,mood:'content',line:'Settled into the rhythm of city traffic.',note:'A steady commute, within the local limit.'},
 {name:'Posted',cap:56,free:880,skill:85,rate:3.8,load:.4,mood:'focused',line:'Paying attention to changing speed limits.',note:'Follows the speed limit on each street.'},
 {name:'Rush',cap:72,free:435,skill:47,rate:7,load:.67,mood:'tense',line:'I’m rushing to get there.',note:'Exceeds limits and may cross against a clear light. Slows near patrols. Tickets possible.'},
 {name:'Panic',cap:108,free:135,skill:30,rate:14,load:1.19,mood:'worried',line:'My heart’s racing after that drive.',note:'Ignores lights, signs and limits. High stress and risk of citations.'}
];
const pace60=g=>speeds60.find(q=>g.limit<=q.cap)||speeds60[4];
const freeFocus60=g=>pace60(g).free+pace60(g).skill*Math.floor(cl(p.skills.drive,0,10));
function focusLoad(g,at=g.at){
 if(g.mode!=='focus'||g.kind!=='gps')return 0;
 return Math.min(48,Math.max(0,at-freeFocus60(g))*.001*pace60(g).rate*(1-p.skills.drive*.021))
}
function chargeAttention(g,delta){
 if(g.mode!=='focus'||g.kind!=='gps'||delta<=0)return;
 const t=pace60(g),cost=Math.min(48-g.spent,focusLoad(g)-focusLoad(g,g.at-delta));
 if(g.at>=64&&g.lastPace!==t.name&&cost<=0){g.lastPace=t.name;moodlet(t.mood,t.line,.7,9+t.load*12)}
 if(cost<=0)return;
 g.spent+=cost;if(G.flags.motives)changeNeed({fun:-cost});if(G.flags.biology)stress(cost*t.load);
 const n=1+Math.floor(g.spent/6);
 if(g.lastPace!==t.name||n>g.strain){g.lastPace=t.name;g.strain=n;moodlet(t.mood,t.line,t.load>.6?2.25:1,Math.min(74,11+t.load*19+6*n))}
}
function urgency60(c,g){
 if(g.mode!=='focus'||g.kind!=='gps'||g.at>=g.phase||g.limit<=56)return 0;
 if(g.limit>72)return 2;
 if(G.weather==='Rain'||G.weather==='Haze'||localLimit(c)<=24||crossingGap(c)<35)return 0;
 if(police.some(v=>!v.removed&&dist(c,v)<90)||G.cars.some(v=>v.type===8&&onBeat(v)&&dist(c,v)<90))g.caution=worldTime+3;
 return g.caution>worldTime?0:1
}
function paceTarget60(g,q){
 if(g.urgency===2)return g.limit/3.6;
 const bound=localLimit(q);
 return Math.min(g.limit,g.urgency===1&&bound>24?bound*1.21+2:bound)/3.6
}
function clearJunction60(c,e){
 const x=road(e.i),z=road(e.j);
 if(e.turn<0||crossingGap(c)<36)return false;
 for(const b of G.cars){
  if(b===c||b.removed||abs(b.x-x)>55||abs(b.z-z)>55)continue;
  const dx=x-b.x,dz=z-b.z;
  if(abs(dx)<12&&abs(dz)<12)return false;
  if(b.s>.4&&dx*sin(b.a)-dz*cos(b.a)>0&&Math.hypot(dx,dz)<14+b.s*2.7)return false
 }
 for(const list of [walkers,people()])for(const a of list)if(!a.gone&&!a.lot&&!a.ride&&abs(a.x-x)<15&&abs(a.z-z)<15)return false;
 return true
}