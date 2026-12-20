// The same car, throttle, brake, signals, clock and collision model as on the
// street. Only the class, course stage and vehicle ID need to survive a save.
const syllabus={
 D:['Passenger cars',1,'What does the white line at a stop sign mean?','Stop before the line','Keep rolling if clear',0],
 M:['Motorcycles',20,'Before moving off, which check comes first?','Fasten your helmet','Turn on the radio',0],
 B:['Commercial vans',17,'With a heavier load, what should you allow?','A shorter gap','More stopping room',1],
 P:['Paid passenger trips',9,'Your rider is at a marked crosswalk. Where do you stop?','In the crosswalk','In a legal pickup space',1]
};
const rangePoint=(x,z)=>({x:center(0)+x,z:center(-7)+z});
const roadGates=[[-1,-36,0,'Approach the gate'],[18,-36,1,'Stop before the line'],[32,-35,0,'Signal right and turn'],[32,-20,1,'Park in the blue bay']];
const lessonFor=c=>c&&G?.municipal?.lesson?.id===c.id?G.municipal.lesson:null;
const schoolYard=()=>L.drivingSchool;
function readLesson(g,s){
 if(!s||!licenseTypes.includes(s.kind))return null;
 const c=g.cars.find(v=>v.id===s.id);if(!c||c.removed||c.own||!c.loan||c.type!==syllabus[s.kind][1]||g.people[g.active]?.ride!==c.id)return null;
 return {id:c.id,kind:s.kind,stage:int(s.stage,0,0,3),age:num(s.age,0,0,210),miss:int(s.miss,0,0,3),hold:0,signal:!!s.signal,excess:0}
}
function canTakeCourse(a,k){
 if(k!=='D'&&!qualified('D',a))return 'Active Class D required';
 if((k==='B'||k==='P')&&p.f.age<21)return 'Minimum age 21 in Palmera';
 if(qualified(k,a))return 'Already licensed';if(a.suspended>G.day)return statusLicense(a);
 return ''
}
// Render separately from the generic offer helper: the second appointment
// begins at the school door and continues in a moving loan vehicle.
function drivingCourses(a,offer){
 const site=schoolYard();let html=licensePanel(a)+'<p>Take a short theory lesson, then drive the practice range. File a passing result at the DMV within 14 city days. Palmera rules apply only in this game.</p>';
 for(const k of licenseTypes){
  const title='Class '+k+' · '+syllabus[k][0],reason=canTakeCourse(a,k),written=a.lessons[k]>=G.day,pass=a.passed[k]>=G.day;
  if(qualified(k)){html+=`<div class="listrow"><div>${title}</div>${tag('Licensed','good')}</div>`;continue}
  if(pass){html+=registryLink('motorOffice',title,'Passed · file by day '+a.passed[k],tag('DMV','good'));continue}
  const note=reason||(!inGovernment(site.id)?'Visit the school':G.h+(written?1:.5)>site.hours[1]?'Closing soon':'');
  html+=tile('car',written?'Road test · Class '+k:title,(written?syllabus[k][0]+' · school vehicle':'Theory lesson · 30 min')+(note?' · '+note:' · free'),()=>written?startLesson(k):theoryClass(k),tag(written?'Drive':'Theory',!note?'good':''),!!note||!!p.q.length)
 }
 offer('book','Hazard awareness','Review visibility and stopping distances','study',.75,9,()=>{a.training=G.day+7;skill('drive',.45);G.points=Math.max(0,G.points-1);return 'Training complete'},a.training>G.day?'Available day '+a.training:'');
 return html+registryLink('motorOffice','Palmera DMV','Issue, renew or reinstate a license')
}
function theoryClass(k){
 const a=residentCard(),l=schoolYard();if(!inGovernment(l.id)||canTakeCourse(a,k)||p.q.length||G.h+.5>l.hours[1])return;
 const [name,,question,left,right,correct]=syllabus[k];
 const lesson={category:'service',speaker:'Instructor · Class '+k,title:name,seconds:10,parts:['Meet the instructor','Rules of the road','Review results'],motions:['study','speaking','notes'],detail:question,choice:[left,right],replies:[0,1].map(i=>i===correct?'Correct. Let’s try the range.':'Let’s review that one before driving.')};
 guardTime(.5,()=>livedStep('study','Class '+k+' · Theory',.5,0,closestFixture(['desk','counter']),lesson,()=>{
  if(lesson.answer===correct&&p.lot===l.id){a.lessons[k]=G.day+13;skill('drive',.21);logMemory('Passed Class '+k+' theory.','confident');msg(l.n,'Your Class '+k+' road test is available through day '+a.lessons[k]+'.')}
  else msg(l.n,'Review the class and try again. Correct response: '+(correct?right:left)+'.');saveTimer=39;show('municipal',{id:l.id})
 }))
}
function startLesson(k){
 const a=residentCard(),l=schoolYard();if(G.municipal.lesson||!inGovernment(l.id)||canTakeCourse(a,k)||p.q.length||p.ride||G.task||G.rideJob||G.accident||!(a.lessons[k]>=G.day)||G.h+1>l.hours[1])return toast('Finish your activity and leave an hour before closing.');
 if(k==='M'&&needsCrutches(p))return toast('Resume riding after your mobility restriction ends.');
 guardTime(1,()=>{
  const q=rangePoint(-12,-36),c=makeCar(nextCarId(),syllabus[k][1],q.x,q.z,PI/2,'#f4ba42');
  if(blockedAt(c,q.x,q.z,c.a))return toast('The starting lane is occupied. Move the parked vehicle first.');
  forgetHello();exitLot();c.loan=c.vacant=true;G.cars.push(c);
  G.municipal.lesson={id:c.id,kind:k,stage:0,age:0,hold:0,miss:0,signal:false,excess:0};sitIn(c);show('rangeCard');saveTimer=37
 })
}
function gateAt(s){const [x,z,stop,text]=roadGates[s.stage];return {...rangePoint(x,z),stop,text}}
function courseHint(c){
 const s=lessonFor(c),q=gateAt(s),d=dist(c,q),heading=ad(c.a,angle(c,q));
 const label=s.stage===2&&!s.signal?'Right signal · '+(touchMode()?'Drive controls':keyHint('.')):q.text;
 return 'Class '+s.kind+' · '+(s.stage+1)+'/4 · '+label+' · '+(q.stop&&d<4?'Hold brake':(abs(heading)>.31?(heading<0?'← ':'→ '):'↑ ')+Math.round(d)+'m')
}
V.rangeCard=()=>{
 const c=car(),s=lessonFor(c);if(!s)return V.credentials({});
 const rows=roadGates.map((v,i)=>`<div class="listrow"><div>${i+1}. ${v[3]}</div>${tag(i<s.stage?'Passed':i===s.stage?'Next':'Queued',i===s.stage?'gold':i<s.stage?'good':'')}</div>`).join('');
 return panel('Road test','Class '+s.kind+' · '+CAR[c.type].n,`<div class="course-diagram"><svg viewBox="0 0 320 104"><path stroke="#667386" stroke-width="36" fill="none" d="M15 30h233q30 0 30 32v34"/><path stroke="#ffd399" stroke-width="2" stroke-dasharray="7 5" fill="none" d="M15 30h233q30 0 30 32v34"/>${[[74,30],[172,30],[266,37],[278,85]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="14" fill="${s.stage===i?'#ffab66':s.stage>i?'#8de1b6':'#b7cce3'}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="800">${i+1}</text>`).join('')}</svg></div>${rows}<p>Follow the glowing gates. Stay below ${speedText(24)}, brake at the line and hold still for a second. Signal right before the bend, then stop inside the blue bay. Three faults end the test.</p><div class="note">${touchMode()?'Use the stick and brake. Tap Drive controls to signal right.':keyHint('w')+' accelerate · '+keyHint(' ')+' brake · '+keyHint('d')+' steer right · '+keyHint('.')+' signal right'}</div><p>Faults: ${s.miss}/3 · ${Math.max(0,210-Math.floor(s.age))} seconds remaining</p>`,btn('End test',()=>stopLesson(false,'Test cancelled'))+btn('Drive',closeAll,'primary grow'),'narrow','car')
};
function schoolTick(c,dt){
 const s=lessonFor(c);if(!s)return;s.age+=dt;
 const x=c.x-center(0),z=c.z-center(-7);
 if(s.age>210||G.h>=schoolYard().hours[1]||G.heat||G.accident||c.hp<89||x< -19||x>45||z> -12||z< -46)return stopLesson(false,'The range session ended. Stay inside the marked practice area.');
 const v=abs(c.s),q=gateAt(s),d=dist(c,q);
 s.excess=v>7||!beltOn(c)&&v>1?s.excess+dt:0;
 if(s.excess>1.15){s.excess=0;s.miss++;toast('Fault · check your speed and restraint')}
 if(s.miss>=3)return stopLesson(false,'Three faults · try a fresh run.');
 if(s.stage===2&&blinking(c)===1)s.signal=true;
 const ok=s.stage===3?abs(x-32)<3.1&&abs(z+20)<4&&abs(cos(c.a))>.69:d<(s.stage===2?6.5:4.35);
 if(!ok||q.stop&&v>.32){s.hold=0;return}
 if(s.stage===2&&!s.signal)return;
 s.hold+=dt;if(q.stop&&s.hold<.93)return;
 if(s.stage===3)return stopLesson(true,'Road test passed');
 s.stage++;s.hold=0;Sound.play('action');hudTimer=0;toast(roadGates[s.stage][3],'var(--green)')
}
function stopLesson(pass,reason){
 const c=car(),s=lessonFor(c);if(!s)return;
 const a=residentCard(),k=s.kind;G.municipal.lesson=null;c.s=0;p.ride=0;clearDriving();G.cars=G.cars.filter(v=>v!==c);
 closeAll();Object.assign(p,freeFoot(schoolYard().entry));p.a=camYaw=0;camMode=0;walkTarget=null;hudTimer=0;
 if(pass){a.passed[k]=G.day+13;skill('drive',.48);moodlet('confident','I passed my road test.',4,36);msg(schoolYard().n,'Class '+k+' passed. Take your result to the DMV before day '+(a.passed[k]+1)+'.')}
 advance(.12);saveTimer=39;if(!G.over)show('examReport',{reason,pass,k,miss:s.miss})
}
V.examReport=o=>panel(o.pass?'Test passed':'Practice ended','North Quay · Class '+o.k,`<div class="note"><strong>${o.reason}</strong><p>${o.miss} fault${o.miss===1?'':'s'} · ${o.pass?'Your test is on file for 14 days. Visit the DMV for a driving credential.':'Return to the school counter to try again. There is no retest fee.'}</p></div>`+(o.pass?registryLink('motorOffice','Palmera DMV','Check the paperwork and issue fee'):btn('Enter school',()=>enterLot('drivingSchool'),'fill')),btn('Back to town',closeAll,'primary fill'),'narrow','car');
function drawCourse(){
 const s=lessonFor(car());if(!s)return;const q=gateAt(s),c=q.stop?'#ffad66':'#8cf9c3';
 tr(q.x,q.z);ring(0,.104,0,q.stop?3.24:3.79,.14,c);const y=2.31+sin(worldTime*3)*.13;
 for(let i=0;i<4;i++){const a=worldTime+i*PI/2;link([cos(a)*.81,y+.72,sin(a)*.81],[0,y,0],.083,c,.105,7,1)}tr()
}
