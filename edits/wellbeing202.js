const onWard202=()=>!!(p?.ward&&p.lot==='clinic'&&!detained(p));
const suite202=()=>onWard202()&&!!recordOf(p)?.mind202?.suite;
const walking202=()=>onWard202()&&(suite202()||!!careOf(p)?.walk202);
function readSupport202(v={}){
 return {suite:v.suite===true,visit:num(v.visit,-30,-30,1e8),follow:num(v.follow,0,0,1e8),steps:int(v.steps,0,0,15),focus:int(v.focus,0,0,2),visits:int(v.visits,0,0,1e5),day:int(v.day,0,0,1e6)}
}
const mind202=a=>recordOf(a).mind202??=readSupport202();
const supportNames202=['a quieter routine','staying connected','one manageable goal'];
function supportLink202(blocked){
 const m=recordOf(p)?.mind202;
 return tile('heart','Counseling & wellness',m?.follow?'Follow-up · '+dayStamp(m.follow):'Private check-in or voluntary day visit',()=>show('support202'),'',blocked)
}
V.support202=()=>{
 const onsite=p.lot==='clinic',m=recordOf(p)?.mind202,ready=!m||m.visit<=now()-3;
 const intro=civicHero('heart','Mercy General','Behavioral health','Confidential support · no charge','clinic');
 const body=intro+bar('Stress',p.bio.stress,'#e7b279')+bar('Social energy',p.bio.battery,'#7bd2bd')+(m?.visits?`<p>Last conversation · ${dayStamp(m.visit)}<br>Your focus: ${supportNames202[m.focus]}.${m.follow?'<br>Next check-in: '+dayStamp(m.follow):''}</p>`:'')+`<div class="stack">${tile(onsite?'chat':'phone',onsite?'Talk with a counselor':'Call a counselor',ready?'One-to-one · 30 min':'Available again '+dayStamp(m.visit+3),()=>counsel202(),'',!ready)}${tile('sun','Wellness suite',onsite?'Start a day visit':'Get directions to Mercy General',()=>onsite?enterSuite202():openMap('clinic'))}</div><p>In the suite you can talk, write, take a quiet break or join a group. Stay for as long as you like. Participation is voluntary and separate from hospital treatment.</p>`;
 return panel('Counseling & wellness',esc(p.f.name),body,btn('Back',back,'fill'),'narrow','heart')
};
function furniture202(){
 return suiteFixtures202??=[['sofa',2,1],['sofa',2,4,2],['lamp',1,1],['plant',0,0],['shelf',1,6],['desk',8,0],['lamp',10,0],['plant',10,6],['table',7,4],['easel',8,7,2],['plant',0,6],['divider',6,0,1],['divider',6,1,1],['divider',6,2,1],['rug',2,2],['yoga',4,7]].map(([k,i,j,r=0])=>({k,i,j,r,col:k==='sofa'?'#527774':k==='rug'?'#ad7963':'',upgrade:0,condition:100,prop:''}))
}
let suiteFixtures202;
function enterSuite202(resume=false){
 if(p.lot!=='clinic'||careOf(p)?.stay||detained(p)||p.q.length||p.ride||!resume&&!canTravel())return toast('Finish your current activity before joining the day program.');
 const m=mind202(p);m.suite=p.ward=true;p.seated=false;closeAll();
 if(!resume||indoorBlocked(p.x,p.z,.31))Object.assign(p,door);
 if(m.day!==G.day){m.day=G.day;m.steps=0}
 resetKeys();staffFacility();camMode=3;camZoom=1;camYaw=0;shot95=null;hudTimer=0;saveTimer=38;
 if(!resume)banner('Wellness suite','Mercy General · Choose your own pace',2400)
}
function leaveSuite202(){
 if(!suite202())return;
 const m=mind202(p);m.suite=false;p.q=[];p.seated=p.ward=p.inCare=false;
 closeAll();Object.assign(p,door);p.a=0;resetKeys();populateRoom();hudTimer=0;shot95=null;saveTimer=39;
 toast('Back at Mercy General reception.')
}
function counsel202(d=null){
 const m=mind202(p),last=m.visit,ward=onWard202(),suite=suite202(),cell=!!d,call=!cell&&p.lot!=='clinic';
 if(p.q.length||m.visit>now()-3||!ward&&!cell&&(!canTravel()||p.ride||p.armed)||cell&&(courtFor(p)!==d||d.until<now()+.52))return;
 const low=p.bio.battery<42,prior=m.visits>0;
 const start=prior?'Last time you mentioned '+supportNames202[m.focus]+'. How has that been?':cell?'We have some time before your next appointment. What’s on your mind?':ward&&!suite?'A hospital stay can bring a lot up. Is there anything you want to talk through?':p.bio.stress>61?'It sounds like you’ve been carrying a lot lately. Where would you like to begin?':'We can talk about whatever’s on your mind. There’s no rush.';
 const v={speaker:'Mercy counselor',category:call?'call':cell?'counsel':'service',remote:call,custody:d?.stage==='prison',parts:['Checking in','Talking together','Making a plan'],lines:[start,'I’m listening.','I’ll check in again tomorrow.'],detail:low?'What would feel more manageable today?':'What would you like help making time for?',choice:[low?'Quiet time':'A small goal','Reaching out'],replies:[low?'Let’s set some time aside that’s just yours.':'What’s one thing you could make a little simpler this week?','Who do you feel comfortable spending a little time with?'],seconds:14};
 const f=suite?roomFurniture().find(f=>f.k==='sofa'):null;
 livedStep(f?'lounge198':'duet','Counseling',.5,0,f,v,()=>{
  if(m.visit!==last)return;
  m.visits++;m.visit=now();m.follow=now()+24;m.focus=v.answer?1:low?0:2;
  if(suite)m.steps|=1;
  stress(-12);changeNeed({social:v.answer?14:6,comfort:10});practice51(p,v.answer?2:0,.23);
  moodlet('calm','Made a little time to talk.',3,42);logMemory('Talked about '+supportNames202[m.focus]+'.','calm');saveTimer=38
 })
}
function supportFollow202(){
 for(const a of people()){
  if(a.dead||a.down)continue;
  const rec=recordOf(a),m=rec?.mind202;
  if(m?.follow&&m.follow<=now()){
   m.follow=0;
   if(a===p)msg('Mercy counselor',['How did your quiet time go?','Did you get to spend time with someone you trust?','How did that first small step go?'][m.focus]+' You can check in again through Health → Counseling & wellness.');
   else if(G.flags.autonomy)stress(-3,a)
  }
  if(!rec||a===p||!G.flags.autonomy||!G.flags.biology||a.bio.stress<76||(m?.visit??-30)>now()-24||a.ride||!a.ward&&!detained(a)&&!['clinic','communityCare'].includes(a.where))continue;
  const visit=mind202(a);visit.visit=now();visit.follow=now()+24;visit.focus=a.bio.battery<40?0:1;visit.visits++;
  stress(-9,a);changeNeed({comfort:6,social:4},a);moodlet('calm','Had a chance to talk about it.',3,30,a)
 }
}
function quietActivity202(i){
 if(!suite202()||p.q.length)return;
 const m=mind202(p);if(m.day!==G.day){m.day=G.day;m.steps=0}
 if(!i)return counsel202();
 const group=i===1,note=i===2,bit=1<<i,first=!(m.steps&bit);
 const title=group?'Peer circle':note?'Guided journal':'Quiet time';
 const v={category:group?'service':'solo',speaker:group?'Peer circle':'Mercy counselor',lounge198:note?'journal':group?'talk':'breathe',seconds:group?16:11,parts:group?['Taking a seat','Group check-in','Wrapping up']:note?['Finding a page','Putting it in words','Closing the journal']:['Settle in','Breathe','Take a moment']};
 if(group)Object.assign(v,{lines:['We’re sharing small things we’re looking forward to. Passing is fine.','Take your time.','Thank you for being here.'],choice:['Share a hope','Just listen'],detail:'Would you like a turn?',replies:['I like that. It doesn’t have to be a big thing.','Of course. I’m glad you came.']});
 if(note)v.lines=['What felt difficult today?','What made it easier, even a little?','Is there something you’d like to remember tomorrow?'];
 const f=roomFurniture().find(f=>f.k===(note?'table':'sofa'));
 livedStep('lounge198',title,group?.75:note?.33:.25,0,f,v,()=>{
  m.steps|=bit;stress(first?-6:-2);changeNeed({social:group?10:0,comfort:8});if(first)logMemory(title+' in the wellness suite.','calm');saveTimer=38
 })
}
