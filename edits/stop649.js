// 649 · A traffic stop is driven and talked through. There is no "drive off"
// button: press the accelerator and the car rolls. The officer shouts first;
// stop again within a car length or two and the stop goes on, without the
// leniency. Keep going and it is a pursuit. A key still held from pulling
// over does nothing until it has been let go once.
const phases649=['papers','check','receipt','ask341','field341','breath341'];
function pedal649(s,dt,fw){
 const on=abs(fw)>.1;s.push649=on;
 if(s.roll649)return true;
 if(!on){s.free649=true;s.press649=0;return false}
 if(!s.free649)return false;
 s.press649=(s.press649||0)+dt;if(s.press649<.22)return false;
 s.roll649={...coords(s.driver),still:0};s.driver.braking=false;
 toast(s.o?'Officer: “Stop the car! Stop!”':'Officer: “Stay where you are! Stop the car!”','var(--red)');Sound.play('alert');stress(5);
 return true
}
function roll649(s,dt){
 const r=s.roll649,c=s.driver;if(!r)return false;
 if(dist(r,c)>9||abs(c.s)>5.5){flee338(s,'Fleeing a traffic stop',3);return true}
 r.still=abs(c.s)<.25&&!s.push649?r.still+dt:0;
 if(r.still>.7){
  s.roll649=null;s.free649=false;s.strict649=true;c.s=0;
  if(s.o&&s.phase!=='wait')stopPhase(s,'approach');
  toast('Officer: “Do not move this car again until I say so.”','var(--gold)')
 }
 return true
}
const speech649={
 papers:s=>(s.strict649?'“That was a bad idea. ':'“'+(G.h<12?'Good morning. ':G.h<18?'Good afternoon. ':'Good evening. '))+(s.event.kind==='Excess speed'?'I stopped you for speeding':stopWords649(s))+'. License, registration and proof of insurance, please.”',
 check:()=>'“Thank you. Stay in the car, I’ll be right back.”',
 receipt:s=>'“'+(s.warning&&!s.fix?'I’m letting you go with a warning. ':'Here is your paperwork. ')+(s.notice||'')+'”'
};
function stopWords649(s){
 const e=s.event,k=e.kind;if(k==='Excess speed'&&s.speed&&s.limit)return 'You were doing '+speedText(s.speed)+' in a '+speedText(s.limit)+' zone';
 return stopReason547(s)||'I stopped you for this: '+(faults296[k]?.[0]||k).toLowerCase()
}
// What you say, then what the officer answers. Words change nothing about the
// charge, except where the drink-driving questions already did.
const mine649={'Hand over documents':'Here you go.','Accept warning':'Understood. Thank you.','Receive citation':'Okay.','Answer honestly':'I’ll be straight with you.','Say no':'No, nothing.','Decline to answer':'I’d rather not answer that.','Take the tests':'All right.','Decline the tests':'No, I won’t do those.','Give a sample':'Okay.','Refuse':'I refuse.'};
const asks649={
 why:['Ask why','Why did you stop me?',s=>'“'+stopWords649(s)+'. You can explain it in court if you disagree. I still need your documents.”'],
 quiet:['Decline questions','I’d rather not answer questions.',()=>'“That’s your right. I still need your license, registration and insurance.”'],
 long:['Ask how long','How long will this take?',()=>'“A few minutes. I’m checking your record now.”'],
 court:['Ask about court','Can I fight this?',s=>s.warning&&!s.fix?'“There’s nothing to fight. It’s a warning.”':'“Yes. Taking the paper isn’t admitting anything. The courthouse date is on it.”']
};
const log649=(s,me,t)=>{(s.talk649??=[]).push({me,t});s.talk649=s.talk649.slice(-4);hudTimer=0};
function ask649(s,key,k){const [label,line,answer]=asks649[k];return (s.asked649??={})[k]?null:[key,label,()=>{s.asked649[k]=true;log649(s,true,line);log649(s,false,answer(s))}]}
const voiced649=(s,rows)=>rows.map(a=>!a||a[0]==='f'||!mine649[a[1]]?a:[a[0],a[1],()=>{log649(s,true,mine649[a[1]]);a[2]()}]).filter(Boolean);
function talk649(s){
 const el=$('dialogue'),on=!!(s?.mine&&s.o&&!dialogue&&!ui.length&&!s.roll649&&phases649.includes(s.phase)&&car()===s.driver);
 if(!on){if(el.dataset.stop649){delete el.dataset.stop649;if(!dialogue){el.hidden=true;el.replaceChildren();$('hud').classList.remove('in-dialogue')}}return false}
 if(s.said649!==s.phase){s.said649=s.phase;const line=(speech649[s.phase]||lines341[s.phase])?.(s);if(line)log649(s,false,line)}
 const rows=stopActions(s),talk=s.talk649||[],key=JSON.stringify([s.event.id,talk,rows.map(a=>a[1])]);
 if(el.dataset.stop649===key&&!el.hidden)return true;
 el.dataset.stop649=key;el.hidden=false;$('hud').classList.add('in-dialogue');
 el.innerHTML=`<header>${portrait(s.o)}<div><strong>${esc(s.event.reviewer||s.o.f.name)}</strong><small>${ic('shield',12)} <span>Traffic stop · ${esc(s.event.area||district(p.x,p.z))}</span></small></div></header><div class="lines649" role="log" aria-live="polite">${talk.slice(-3).map(l=>`<p class="${l.me?'me649':''}"><small>${l.me?'You':'Officer'}</small>${esc(l.t)}</p>`).join('')}</div><footer>${rows.map(([k,n])=>`<button data-stop="${k}"><kbd>${keyHint(k)}</kbd><span>${esc(n)}</span></button>`).join('')}</footer>`;
 for(const b of el.querySelectorAll('[data-stop]'))b.onclick=e=>{e.stopPropagation();Sound.init();handleKey(b.dataset.stop);hudTimer=0};
 return true
}
// A unit that passes you, or is passed, turns round in the road instead of
// driving round the block: brake, full lock, and back up if it does not fit.
function uturn649(c,target,dt,d){
 let u=c.uturn649;
 const end=wait=>{c.uturn649=null;c.next649=worldTime+wait;plans384.delete(c);c.after384=0;c.nav=null;c.reconsider=0;c.wait627=c.spot630=null;c.blocked=0};
 if(!u){
  if(!c.pursuit||c.response||c.deck88||target.deck88||G.surrender||c.duty!=='respond'||d<13||c.next649>worldTime&&c.next649-worldTime<9||c.back627>worldTime)return false;
  const off=abs(ad(c.a,angle(c,target)));if(off<2.05)return false;
  const r=roadFrame(c),side=d*sin(off);if(side>16&&d>130||abs(ad(c.a,r.a))>.7)return false;
  u=c.uturn649={to:r.a+PI,side:r.offset>=0?-1:1,until:worldTime+9,back:0,tries:0};plans384.delete(c)
 }
 if(u.until<worldTime||c.duty!=='respond'||c.deck88||d<6.5){end(3);return false}
 const left=ad(c.a,u.to);if(abs(left)<.24){c.s=Math.max(c.s,6);end(2.5);return false}
 c.braking=c.s>7;c.hazards=false;
 if([...walkers,...people()].some(a=>!a.gone&&!a.lot&&!a.ride&&dist(a,localPoint(c,0,2.6))<2.3)){c.s=Math.max(0,c.s-13*dt);return true}
 const clear=(v,da)=>{const x=c.x+sin(c.a+da)*v,z=c.z-cos(c.a+da)*v;return !blockedAt(c,x,z,c.a+da)&&!hitsCoach136(c,x,z,c.a+da)};
 if(u.back>worldTime){
  const v=dt*3,da=u.side*dt*.62;c.s=0;
  if(clear(-v,da))moveVehicle(c,-sin(c.a)*v,cos(c.a)*v,da);else u.back=0;
  return true
 }
 c.s+=cl(7-c.s,-13*dt,6.6*dt);
 const v=c.s*dt,da=c.s>9?0:u.side*Math.min(abs(left),v/5.5);
 if(clear(v,da))moveVehicle(c,sin(c.a+da)*v,-cos(c.a+da)*v,da);
 else{c.s=0;u.back=worldTime+1.15;if(++u.tries>4)end(5)}
 return true
}
// Sight lost is not memory lost. For a few seconds after the last clear look,
// units drive toward where that heading and speed would put you, not to the
// spot itself. It is a guess: turn off the road and it is wrong.
let last649=null;
function guess649(c,target){
 const v=car();
 if(freshContact()&&v&&!p.lot)last649={x:v.x,z:v.z,a:v.a,s:abs(v.s),at:worldTime,city:G,deck:!!v.deck88,when:G.local.trail?.when,told:now()};
 else{
  // A call gives a place and a direction of travel, as a witness would.
  const t=G.local.trail;if(t?.wheels627&&!t.lot&&Number.isFinite(t.heading627)&&(last649?.city!==G||t.when!==last649.when&&t.when>=(last649.told??0)))last649={x:t.x,z:t.z,a:t.heading627,s:12,at:worldTime,city:G,deck:!!t.deck88,when:t.when,told:t.when}
 }
 const l=last649;if(!l||l.city!==G||freshContact()||c.response||G.surrender||c.deck88||l.deck||l.s<5)return null;
 const age=worldTime-l.at;if(age<0||age>11)return null;
 const n=Math.min(230,age*(l.s+1)),q=streetAccess({x:l.x+sin(l.a)*n,z:l.z-cos(l.a)*n});
 return seaDistance(q)>0||q.x<road(EDGE)||q.z<road(EDGE)||q.x>road(9)||q.z>road(9)?null:coords(q)
}
// The described car, on the described road, going the described way.
function expect649(c){
 const l=last649;if(!l||l.city!==G||!c)return false;const age=worldTime-l.at;
 if(age<0||age>11||abs(ad(c.a,l.a))>.6)return false;
 const n=age*(l.s+1);return dist(c,{x:l.x+sin(l.a)*n,z:l.z-cos(l.a)*n})<45
}
