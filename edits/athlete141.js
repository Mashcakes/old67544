// A scouting file survives graduation, transfers, missed appearances and
// completed seasons. Only the active contract owns a playing calendar.
const leagues141=['Development League','Pacific League','National League'];
const positions141={court:['Point guard','Wing defender'],pitch:['Striker','Center back'],flagField:['Receiver','Safety'],diamonds:['Hitter','Infielder'],icePark:['Forward','Defenseman'],stadium:['Quarterback','Linebacker']};
const charges141=[94,205,415],hours141={court:11.5,pitch:10,stadium:12,icePark:14,diamonds:13.5,flagField:11};
const validSport141=id=>leagueIds.includes(id)?id:'';
const contract141=c=>c?.tour&&!c.tour.done?c.tour:null;
const underContract141=()=>!!contract141(G.athletes141?.[p.id]);
const available141=d=>d.varsity||d.tapes>=2;
const role141=d=>d.trust<46?'Reserve':d.trust<72?'Rotation':d.trust<90||d.caps<5?'Starter':'Captain';
const power141=(f,side)=>(f.power||0)+(f.role141===side?.026:0);
function file141(x){
 const field=(k,d=0,max=100000)=>int(x?.[k],d,0,max);
 return {role:field('role',0,1),tapes:field('tapes'),varsity:field('varsity'),last:field('last'),best:field('best',0,100),form:field('form',32,100),trust:field('trust',46,100),drill:field('drill'),
  level:field('level',0,2),season:field('season'),caps:field('caps'),earned:field('earned',0,1e9),titles:field('titles'),missed:field('missed'),tried:field('tried')}
}
function entered141(c,id){return c.files[id]??=file141()}
function readAthlete141(g,key,v){
 const files={},tour=v?.tour,course=g.students?.[key],c={files,id:validSport141(v?.id)||course?.team||'stadium',trial:0,offer:0,tour:null};
 for(const id of leagueIds){
  if(v?.files?.[id]){files[id]=file141(v.files[id]);continue}
  const amateur=g.league.games.filter(a=>a.owner===key&&a.id===id&&(a.mode==='varsity'||a.mode==='pickup'));
  const college=course?.team===id?course.wins+course.losses+course.ties:0;
  if(!amateur.length&&!college)continue;
  files[id]=file141({tapes:new Set(amateur.map(x=>x.day)).size,varsity:Math.max(college,amateur.filter(x=>x.mode==='varsity').length),last:amateur.at(-1)?.day})
 }
 if(tour&&validSport141(tour.id)&&tour.id===c.id&&Number.isInteger(tour.start)&&tour.start>0&&tour.start<=g.day+3){
  const d=entered141(c,c.id),rows=[];
  for(const x of arr(tour.rows).slice(0,7)){
   if(!x||!Array.isArray(x.score)||x.score.length<2)break;
   const points=a=>[0,1].map(i=>int(a?.[i],0,0,500));
   rows.push({score:points(x.score),other:points(x.other),grade:int(x.grade,0,0,100),cash:int(x.cash,0,0,2e4),miss:!!x.miss,tb:int(x.tb,0,-1,1)})
  }
  c.tour={id:c.id,level:int(tour.level,d.level,0,2),start:tour.start,seed:int(tour.seed,1,0,4294967295),bonus:!!tour.bonus,started:!!tour.started,rows,done:!!tour.done&&rows.length>=6||rows.length===7,summary:text(tour.summary,'',166)}
 }else{
  if(Number.isInteger(v?.trial)&&v.trial>=g.day&&v.trial<=g.day+2)c.trial=v.trial;
  if(!c.trial&&Number.isInteger(v?.offer)&&v.offer>=g.day&&v.offer<=g.day+4)c.offer=v.offer
 }
 return c
}
function readAthletes141(g,v){const out={};for(const id of g.house)if(v?.[id])out[id]=readAthlete141(g,id,v[id]);return out}
function athlete141(){return (G.athletes141??={})[p.id]??=readAthlete141(G,p.id)}
function clubName141(id,l){return l===0?leagueDefs[id].teams[0]+' II':leagueDefs[id].teams[0]}
function submit141(c){
 const d=entered141(c,c.id);if(!available141(d)||c.trial||c.offer||c.tour||p.f.age<18)return;
 c.trial=G.day+Number(G.h>=8.5||d.tried===G.day);const h=next141(c);
 msg('Club recruitment',h.title+' at '+L[c.id].n+'. Report on '+dayStamp(h.open)+'. Your evaluation is unpaid.');saveTimer=38;hudTimer=0;redraw();toast('Club trial added to your calendar.')
}
function cancel141(c){
 const leave=!!c.tour,tryout=!!c.trial;
 confirmBox(leave?'Request a release?':tryout?'Withdraw application?':'Decline offer?',leave?'The reserve finishes this season. Your earnings and career record stay with you, but you lose 15 coach trust and must qualify again.':'Your game film stays on file. You can submit a new application later.',()=>{
  const d=entered141(c,c.id);if(leave){d.trust=Math.max(0,d.trust-15);d.tried=G.day}c.tour=null;c.trial=c.offer=0;saveTimer=38;hudTimer=0;back()
 },leave?'Leave club':tryout?'Withdraw':'Decline')
}
function signing141(c,bonus){
 const id=c.id,d=entered141(c,id),u=G.uni;
 if(c.offer<G.day||c.tour||p.f.age<18)return;
 const club=clubName141(id,d.level);
 confirmBox('Sign with '+club+'?',terms141(d.level,bonus)+' Six league dates, plus a possible final. '+(u?.team&&!u.grad?'This releases your Westgate '+sportNames[u.team]+' spot. You remain enrolled. ':'')+'Your day job stays in place.',()=>{
  if(c.offer<G.day||c.tour||c.id!==id)return back();
  if(u?.team&&!u.grad){campusLog(u,'Left the varsity roster to sign with '+club+'.');resetSeason(u);Object.assign(u,{team:'',teamwork:20,form:16,wins:0,ties:0,losses:0,lastGame:''})}
  c.offer=c.trial=0;d.season++;d.trust=cl(d.trust,40,87);
  c.tour={id,level:d.level,bonus,start:G.day+1,seed:mix69(G.seed,141,leagueIds.indexOf(id),G.day,d.season,p.f.name.length)>>>0,rows:[],done:false,started:false,summary:''};
  const h=next141(c);msg(club,'Your first team sheet is up. '+positions141[id][d.role]+' · '+role141(d)+'. Check in at '+L[id].n+' on '+dayStamp(h.open)+'.');
  saveTimer=38;hudTimer=0;logMemory('Signed with '+club+' · '+leagues141[d.level]+'.','excited');back();banner('Contract signed',club+' · '+leagues141[d.level])
 },'Sign contract')
}
function freshOffer141(c){
 if(!c.tour?.done)return;const d=entered141(c,c.id);c.tour=null;
 if(d.trust>=35)c.offer=G.day+3;else d.tried=G.day;
 saveTimer=38;redraw()
}
function terms141(level,bonus){const base=charges141[level];return bonus?money(base*.65)+' per game + '+money(base*.85)+' per win.':money(base)+' for each appearance.'}
function workout141(c){
 const d=entered141(c,c.id),id=c.id;
 if(!canDrill141(c,d))return;
 guardTime(.75,()=>{
  if(!canDrill141(c,d))return;
  const focus=d.role?'defense':'attack';
  livedStep('notes','Club training · '+focus,.75,0,null,{outdoors:true,category:'excursion',seconds:9.4,title:'Skills session',parts:['Warm up','Practice '+focus,'Film review'],motions:['stretch','dance','notes']},()=>{
   if(c.id!==id||d.drill===G.day)return;
   d.drill=G.day;d.form=cl(d.form+10,0,100);d.trust=cl(d.trust+3,0,100);
   if(G.flags.biology){p.bio.load=cl(p.bio.load+12,0,100);p.bio.stamina=cl(p.bio.stamina-12,0,100);p.bio.fitness=cl(p.bio.fitness+1,0,100)}
   skill('body',.28);recordExercise(leagueDefs[id].name+' drills',.75,2);changeNeed({water:-9,energy:-8,hygiene:-11,fun:5});saveTimer=38;
   banner('Training complete','Form '+d.form+' · Coach trust '+d.trust)
  })
 })
}
function canDrill141(c,d){return d.drill!==G.day&&onLeagueSite(c.id)&&serviceOpen(L[c.id])&&!matchCheck(c.id,'practice')&&gamePhase(dayFixture(c.id))!=='live'}
function scout141(m,box){
 const f=m.f,c=athlete141(),d=entered141(c,f.id),pro=f.mode==='pro',trial=f.mode==='trial';
 const win=box.score[0]>box.score[1],tie=box.score[0]===box.score[1],choices=box.plays.filter(x=>x.manual&&!x.kick),right=choices.reduce((n,x)=>n+Number(x.good),0);
 const calls=choices.length?Math.round((right/choices.length-.42)*15)+Math.min(5,choices.length):0;
 const grade=cl(Math.round(22+.245*(f.ready141??readiness())+.16*d.form+.106*p.bio.fitness+(d.varsity?6:0)+Math.min(7,d.tapes*1.8)+(win?17:tie?10:3)+calls+Math.min(4,(m.effort||0)/13)),10,99);
 d.best=Math.max(d.best,grade);let note='',cash=0;
 if(trial){
  if(grade>=55){c.offer=G.day+3;note='The club sent an offer. Reply by the end of Day '+c.offer+'.'}else note='No offer this time. Work on form, then submit another trial.';
  msg('Scouting desk',leagueDefs[f.id].name+' · '+grade+'/100. '+note)
 }else if(pro){
  const t=contract141(c);if(!t||!t.started||t.id!==f.id||f.round141!==t.rows.length)return;
  const r=settle141(c,p.id,f,box.score,grade);cash=r.cash;note=t.summary||role141(d)+' · Coach trust '+d.trust+'. '+(grade>=73?'Strong performance. Keep it up.':'Practice between games to improve form.')
 }else{
  const was=available141(d),fresh=d.last!==f.day;
  if(fresh){d.last=f.day;d.tapes++;d.form=cl(d.form+4,0,100)}
  if(f.mode==='varsity')d.varsity++;
  if(!was&&available141(d))msg('Scouting desk','Your '+leagueDefs[f.id].name+' film qualifies for a club trial. Open Work → Sports to register.');
  note=available141(d)?'Eligible for club trials. Open your scouting file in Sports.':fresh?'Film logged. Complete one more game on another day.':'Only one local game per day goes on your scouting reel.'
 }
 f.report141={note,grade,cash,right,calls:choices.length,id:f.id};saveTimer=38
}
