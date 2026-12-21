// Palmera Pulse is the adult community squad. Public scores and live
// timings come from GameDay. An appearance never edits the game result.
const sites128=['fieldhouse','court','gym','stadium','pitch'];
const jobs128={learn:'Guided practice',train:'Squad rehearsal',try:'Open tryout',court:'Courtside set',stadium:'Halftime show',meet:'Coastal Cup',clinic:'Coach a clinic'};
const hours128={learn:.2,train:.75,try:.5,court:1/6,stadium:1/6,meet:.75,clinic:.75};
const floors128=['Pom line','Base','Back spot','Flyer'],ranks128=['Open training','Squad member','Section lead','Captain'];
const units128=[['Sunburst','Pom motions and a jump'],['Crossfade','Diagonals and quick changes'],['Skyline','One supported group feature']];
const crew128=[['Maya Ortiz','Timing','I’ll count us in. Listen for the downbeat.',0],['Jules Kim','Technique','Watch the angles. We want clean lines all across the floor.',1],['Kai Bell','Teamwork','Look for my cue when we change formation.',2],['Tess Avery','Energy','If you can hear the crowd, they can hear us.',3],['Sam Vega','Teamwork','We can always take the grounded version.',2]];
const careerKeys128=Object.keys(jobs128),eventKeys128=careerKeys128.slice(3);
function squadDefaults128(v,day){
 const bounded=(k,d=0,max=100)=>int(v?.[k],d,0,max),dayField=k=>bounded(k,0,day),book=v?.book;
 return {signed:!!v?.signed,cleared:!!v?.signed&&!!v?.cleared,learned:!!v?.learned,role:bounded('role',0,3),partner:bounded('partner',0,4),uniform:bounded('uniform',0,2),set:bounded('set',0,2),coach:v?.coach!==false,step:!!v?.step,
  technique:bounded('technique',18),sync:bounded('sync',26),appeal:bounded('appeal',22),bond:crew128.map((_,i)=>int(v?.bond?.[i],8,0,100)),
  reps:bounded('reps',0,100000),shows:bounded('shows',0,100000),podiums:bounded('podiums',0,10000),clinics:bounded('clinics',0,10000),earned:bounded('earned',0,1e8),best:bounded('best'),lastTry:dayField('lastTry'),lastCall:dayField('lastCall'),lastLearn:dayField('lastLearn'),lastTrain:dayField('lastTrain'),lastWarm:num(v?.lastWarm,0,0,day*24+5),missed:bounded('missed',0,1e5),
  book:book&&eventKeys128.includes(book.kind)&&Number.isInteger(book.day)&&book.day>=day&&book.day<=day+7&&book.day>dayField('lastCall')&&v?.signed?{day:book.day,kind:book.kind}:null,
  log:arr(v?.log).filter(t=>t&&careerKeys128.includes(t.kind)).slice(0,14).map(t=>({day:int(t.day,day,1,day),kind:t.kind,score:int(t.score,0,0,100),chain:int(t.chain,0,0,40),cash:int(t.cash,0,0,2e4),role:int(t.role,0,0,3),rank:int(t.rank,0,0,6),set:int(t.set,0,0,2),note:text(t.note,'',72)}))}
}
function readSquads128(g,raw){
 const result={};for(const id of Object.keys(g.people))if(raw&&own(raw,id))result[id]=squadDefaults128(raw[id],g.day);return result
}
const book128=(a=p)=>(G.spirit128??={})[a.id]??=squadDefaults128(null,G.day);
const rank128=b=>!b.signed?0:b.shows>=4&&b.podiums&&b.sync>=72?3:b.shows>=2&&b.sync>=55?2:1;
const next128=b=>!b.learned?'Score 50 in practice to unlock a tryout.':!b.signed?'Score 68 at an open tryout to join the squad.':rank128(b)===1?'Lead: complete 2 shows and reach 55% team sync.':rank128(b)===2?'Captain: 4 shows, 72% team sync and a Cup podium.':'Captain · lead the floor and coach paid clinics.';
const live128=()=>p?.q?.[0]?.live?.pulse128||null;
function trainingFloor128(){
 if(p.ride)return '';
 if(p.lot)return ['gym','fieldhouse'].includes(p.lot)?p.lot:'';
 return sites128.find(id=>['gym','fieldhouse'].includes(id)?dist(p,L[id].entry)<7.5:onLeagueSite(id))||''
}
function call128(day,kind){
 const f=kind==='court'||kind==='stadium'?dayFixture(kind,day):null,site=f?kind:'fieldhouse',hour=f?f.hour+f.hours*.5:kind==='meet'?14:11;
 return {day,kind,site,hour,f,at:24*(day-1)+hour,title:jobs128[kind],note:f?f.names.join(' vs '):kind==='meet'?'Six squads · judged final':'Community class · lead the counts'}
}
function week128(day){const k=mod(day-1,7);return ['court','stadium',...(k===5?['meet']:k===2||k===6?['clinic']:[])].map(id=>call128(day,id)).sort((a,b)=>a.hour-b.hour)}
const booking128=b=>b.book?call128(b.book.day,b.book.kind):null;
const same128=(c,b)=>!!c&&b.book?.day===c.day&&b.book.kind===c.kind;
const warm128=b=>b.lastWarm>now();
function fee128(b,k){return ({court:68,stadium:105,clinic:148}[k]||0)+(eventKeys128.includes(k)&&k!=='meet'?[0,0,24,55][rank128(b)]:0)}
function unlocked128(b,id){
 if(!b.signed)return 'Make the squad first.';
 if(id==='clinic'&&rank128(b)<2)return 'Opens at section lead.';
 if(id==='meet'&&!b.shows)return 'Finish one paid show first.';
 return ''
}
function callsClock128(){
 for(const id in G.spirit128){const b=G.spirit128[id];if(!b.book)continue;
  const c=booking128(b);if(now()<=c.at+.05)continue;
  b.book=null;b.missed++;b.sync=Math.max(0,b.sync-6);
  if(G.house.includes(id))msg('Coach Ellis',G.people[id].f.name+' missed '+c.title+'. An alternate stepped in. Book another day to rebuild team sync.')
 }
}
function bookCall128(c){
 const b=book128();if(b.book||b.lastCall===c.day||unlocked128(b,c.kind)||now()>c.at+.05||c.day-G.day>6)return;
 b.book={day:c.day,kind:c.kind};saveTimer=38;hudTimer=0;
 msg('Palmera Pulse',c.title+' · '+dayStamp(c.at)+'. Check in at '+L[c.site].n+' up to 30 min early. Bring water.');
 current().arg.page='floor';redraw();toast('Added to your calendar.')
}
function cancelCall128(c){
 const b=book128();if(!same128(c,b))return;
 const late=c.at-now()<1;
 confirmBox('Release your spot?',late?'Less than an hour left. Team sync will drop by 3.':'Your alternate can cover with no penalty.',()=>{
  if(same128(c,b)){b.book=null;if(late)b.sync=Math.max(0,b.sync-3);saveTimer=38;hudTimer=0}back()
 },'Release spot')
}
function onSite128(c){return !p.ride&&(c.site==='fieldhouse'?trainingFloor128()==='fieldhouse':!p.lot&&onLeagueSite(c.site))}
function rest128(kind){
 if(!canTravel()||p.q.length||p.ride||p.ward||G.accident||scene?.target||G.surrender||G.over||jump||jumpV||p.armed)return 'Finish your current activity first.';
 if(p.f.age<18)return 'Adult squad · ages 18 and up.';
 if(needsCrutches(p)||p.hp<55||p.bio.injury>5||p.bio.ill>3||p.bio.load>86||p.bio.stamina<14||readiness()<29)return 'Rest and let injuries heal before training.';
 if(G.flags.motives&&(p.need.water<16||p.need.energy<21))return 'Drink water and rest before training.';
 if(G.h+hours128[kind]>=24)return 'Start tomorrow to finish before midnight.';
 return ''
}
function reason128(kind){
 const b=book128(),why=rest128(kind);if(why)return why;
 if(kind==='learn')return '';
 if(eventKeys128.includes(kind)){
  const c=booking128(b);if(!c||kind!==c.kind||b.lastCall===c.day)return 'Reserve this call first.';
  return unlocked128(b,kind)||(!onSite128(c)?'Meet at '+L[c.site].n+'.':now()<c.at-.50001?'Check-in opens '+dayStamp(c.at-.5)+'.':now()>c.at+.05?'Call closed.':'')
 }
 if(kind==='try'){
  if(b.signed)return 'Already on the team.';
  if(!b.learned)return 'Score 50 in practice first.';
  if(b.lastTry===G.day)return 'Next audition tomorrow.'
 }
 if(kind==='train'&&b.lastTrain===G.day)return 'Squad rehearsal complete today.';
 const floor=trainingFloor128();if(!floor)return 'Meet at a training site.';
 if(G.h<(kind==='try'?8:6)||G.h+hours128[kind]>22)return kind==='try'?'Auditions run from 08:00 to 22:00.':'Rehearsals run from 06:00 to 22:00.';
 return ''
}
function wait128(c){
 const h=c.at-.5-now();if(!same128(c,book128())||c.day!==G.day||h<=0||!onSite128(c)||!canWaitHere())return;
 guardTime(h,()=>{closeAll();advance(h);if(!G.over&&!inFacility()&&same128(c,book128()))show('spirit128')},'cheer128')
}
// One venue check and one commitment. A reload in a live paid set can
// never create an extra payout; an unfinished booking isn't transferable.
function start128(kind){
 const issue=reason128(kind);if(issue)return toast(issue);
 const b=book128(),c=eventKeys128.includes(kind)?booking128(b):null;
 const h=hours128[kind];
 guardTime(h+(c?Math.max(0,c.at-now()):0),()=>{
  if(reason128(kind))return;
  if(c&&now()<c.at)advance(c.at-now());
  if(G.over||reason128(kind)||c&&!same128(c,b))return;
  const m=plan128(b,kind,c);resetKeys();
  const data={title:jobs128[kind],category:'match',outdoors:!p.lot,pulse128:m,seconds:(4+8*m.phrases.length+1.6)/m.bps};
  livedStep('notes',jobs128[kind],h,0,null,data,()=>finish128(m));
  if(live128()!==m)return;
  if(c){b.book=null;b.lastCall=G.day}
  if(kind==='try')b.lastTry=G.day;
  saveTimer=38;hudTimer=0;hud128();Sound.play('pulse128:0')
 },c?'cheer128':'')
}
function grade128(m){
 const b=book128(),total=m.notes.length,effort=m.hits/total,hit=Math.round(100*m.points/total);
 const precision=Math.round(cl(hit*.78+effort*(7+.128*b.technique+(m.warm?6:0)+.053*m.readiness),0,100));
 const form=Math.round(cl(56*effort+22*m.best/total+effort*(.154*b.sync+.057*b.bond[m.partner]+(m.raised?8:0)),0,100));
 const score=Math.round(hit*.55+precision*.25+form*.2);
 return {score,hit,precision,form}
}
function finish128(m){
 hud128();resetKeys();hudTimer=0;
 if(m.finished||G.over||m.owner!==p.id||p.ward||G.heat||inFacility())return;
 m.finished=true;
 const b=book128(),before=rank128(b),kind=m.kind,c=m.call,grade=grade128(m),{score}=grade,h=hours128[kind],partner=crew128[m.partner];
 const first=kind!=='learn'||b.lastLearn!==G.day,worked=score>=50,pass=score>=68,perfect=m.best===m.notes.length;
 const gain=worked&&first,impact=kind==='learn'?4:kind==='train'?13:kind==='meet'?19:11,load=Math.round(impact*(m.grounded?.66:1)*(m.warm?.86:1));
 let cash=0,rank=0,note='',extra='',rivals=[];
 if(G.flags.biology){const f=p.bio;f.load=cl(f.load+load,0,100);f.stamina=cl(f.stamina-load,0,100);f.fitness=cl(f.fitness+(gain?.88:0),0,100);f.sore=cl(f.sore+h*(m.warm?.52:.97),0,24)}
 changeNeed({fun:worked?10:1,water:-load*.71,energy:-load*.55,hygiene:-load*.64,social:kind==='learn'?0:6});
 recordExercise('Cheer · '+jobs128[kind],h,load>11?3:1);
 if(worked){b.learned=true;b.lastWarm=now()+3;wish('exercise')}
 if(gain){
  b.technique=cl(b.technique+(kind==='learn'?5:8)+(partner[3]===1?2:0),0,100);
  b.sync=cl(b.sync+(kind==='learn'?2:7)+Number(perfect)*2+(partner[3]===2?2:0),0,100);
  b.appeal=cl(b.appeal+(c?9:3)+(partner[3]===3?2:0),0,100);
  b.bond[m.partner]=cl(b.bond[m.partner]+(c?11:7),0,100);
  skill('body',kind==='learn'?.09:.27);skill(c?'social':'art',.15);
 }
 if(kind==='learn'){if(worked)b.lastLearn=G.day;note=worked?first?'Warm for 3 hours':'Warm-up refreshed':'Try the count again'}
 if(kind==='train'){
  b.lastTrain=G.day;if(worked)b.reps++;
  if(m.raised&&pass){b.cleared=true;note='Group feature cleared'}else note=m.lift?'Feature needs another run':worked?'Rehearsal complete':'Review the counts';
 }
 if(kind==='try'){
  b.signed=pass;note=pass?'Welcome to Palmera Pulse':'Audition · not selected';
  if(pass){msg('Coach Ellis','You made the squad. Pick your position, rehearse with a partner and reserve your first courtside or halftime call.');logMemory('Made the Palmera Pulse cheer squad.','excited')}
  else extra='Try again tomorrow. The roster cutoff is 68.'
 }
 if(c){
  if(kind==='meet'){
   const r=rng(mix69(G.seed,G.day,128));rivals=['Harbor Elite','Laurel All Stars','Vista Stars','Sun Coast','Metro Cheer'].map(n=>[n,Math.round(r(61,94))]);rivals.push(['Palmera Pulse',score]);rivals.sort((a,b)=>b[1]-a[1]);rank=rivals.findIndex(t=>t[0]==='Palmera Pulse')+1;
   note='Coastal Cup · '+['','1st','2nd','3rd','4th','5th','6th'][rank]+' place';
   if(rank<=3){b.podiums++;cash=pay([0,420,260,155][rank],'Coastal Cup prize');publish111('Sports','Pulse on the podium','Palmera Pulse took '+['','first','second','third'][rank]+' place at the Coastal Cup with '+score+' points at Westgate Fieldhouse.','Cheerleading',c.site)}
  }else if(worked){
   const bonus=score>=88?Math.round(12+b.appeal*.16):0;
   cash=pay(m.fee+bonus,'Cheer · '+c.title);
   if(kind==='clinic')b.clinics++;else b.shows++;
   note=kind==='clinic'?'Clinic led':bonus?'Crowd bonus · '+money(bonus):'Appearance complete';
   if(enrolled()){G.uni.standing=cl(G.uni.standing+2,0,100);campusLog(G.uni,c.title+' · '+score+' points')}
   if(bonus&&kind==='stadium')publish111('Sports','Union Stadium in sync','Palmera Pulse led the crowd at halftime of '+c.note+' with '+units128[m.set][0]+'.','Halftime',c.site)
  }else{note='Alternate finished the set';extra='No appearance fee below 50. Book another date.';b.sync=cl(b.sync-4,0,100)}
 }
 if(rank128(b)>before&&before){extra='Promoted to '+ranks128[rank128(b)]+'.';msg('Coach Ellis',extra+' Your next appearance will pay the new rate.')}
 if(worked)moodlet(perfect?'confident':'energized',note+'.',3,33,p,true);
 b.earned+=cash;b.best=Math.max(score,b.best);
 const row={day:m.day,kind,score,chain:m.best,cash,role:m.role,rank,set:m.set,note};b.log.unshift(row);b.log.length=Math.min(14,b.log.length);
 saveTimer=38;Sound.play(pass?'win':'action');show('review128',{m,grade,row,extra,rivals})
}