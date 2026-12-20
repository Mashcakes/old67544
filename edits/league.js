// All five leagues run on Palmera time. A public game has a stable schedule
// and seed, so a walk past the field, a broadcast and the final agree even
// after a long time skip. Personal matches never affect a ticket.
const leagueDefs={
 court:{name:'Basketball',teams:['Firebirds','Sharks','Railers','Palms'],h:17.5,hours:1.5,periods:4,turns:9,label:'Q',mins:10,area:[14,8],count:5,color:'#ff884b',pace:3.1,options:[['Drive inside','Shoot three'],['Protect paint','Guard arc']]},
 flagField:{name:'Flag football',teams:['Sentinels','Stallions','Ravens','Tritons'],h:16,hours:1.5,periods:4,turns:8,label:'Q',mins:12,area:[38,20],count:5,color:'#72cd9b',pace:3.7,options:[['Run the ball','Deep pass'],['Pull flags','Cover deep']]},
 diamonds:{name:'Baseball',teams:['Pelicans','Stars','Foxes','Bison'],h:18.5,hours:2,periods:9,turns:2,label:'Inning',area:[26,24],count:9,color:'#75b9fb',pace:12.4,options:[['Contact hit','Power swing'],['Play shallow','Guard deep']]},
 pitch:{name:'Soccer',teams:['Bay FC','Mariners','United','City SC'],h:14,hours:1.5,periods:2,turns:10,label:'Half ',mins:45,area:[18,11],count:7,color:'#7cd8c9',pace:4.38,options:[['Through ball','Cross in'],['Press','Mark wide']]},
 icePark:{name:'Hockey',teams:['Owls','Bruisers','Lights','Orcas'],h:19.5,hours:1.25,periods:3,turns:9,label:'P',mins:20,area:[22,11],count:6,color:'#a8bafb',pace:3.51,options:[['Wrist shot','Pass to wing'],['Block shot','Close lane']]}
};
const leagueIds=Object.keys(leagueDefs),fixtureCache=new WeakMap();
function readLeague(g,x){
 const validRow=r=>own(leagueDefs,r?.id)&&g.house.includes(r?.owner)&&r.day>0&&r.day<=g.day+1;
 const games=arr(x?.games).filter(validRow).slice(-18).map(r=>({id:r.id,day:int(r.day),owner:r.owner,mode:valid(r.mode,['practice','varsity','pickup'],'pickup'),score:[0,1].map(i=>int(r.score?.[i],0,0,200)),opponent:text(r.opponent,'Visitors',28)}));
 const tickets=[],seen=new Set();
 for(const t of arr(x?.tickets).slice(-24)){
  if(!validRow(t)||![5,10,20].includes(t.stake)||![0,1].includes(t.pick)||seen.has(t.id+t.day))continue;
  seen.add(t.id+t.day);tickets.push({id:t.id,day:int(t.day),owner:t.owner,pick:t.pick,stake:t.stake,placed:int(t.placed),done:!!t.done,payout:int(t.payout,0,0,40)})
 }
 return {games,tickets,limit:valid(x?.limit,[5,10,20,30],20),limitDay:int(x?.limitDay)}
}
function dayFixture(id,day=G.day){
 let list=fixtureCache.get(G);if(!list){list=new Map();fixtureCache.set(G,list)}
 const code=id+day;if(list.has(code))return list.get(code);
 const d=leagueDefs[id],index=leagueIds.indexOf(id),seed=(G.seed+3343*(index+1)+day*13331)>>>0;
 const j=mod(day-1+index,3),hour=d.h+(mod(day-1,7)>4?-1:0),start=24*(day-1)+hour;
 const f={id,day,hour,start,end:start+d.hours,hours:d.hours,seed,mode:'public',names:[d.teams[0],d.teams[1+j]],power:0,actions:{}};
 if(list.size>60)list.clear();list.set(code,f);return f
}
function ticketFor(f){return G.league.tickets.find(t=>t.day===f.day&&t.id===f.id)}
function settleFixtures(){
 if(!G.league)return;
 for(const t of G.league.tickets){
  if(t.done||t.day>G.day)continue;const f=dayFixture(t.id,t.day);if(now()<f.end-.00001)continue;
  const score=boxScore(f).score,margin=score[t.pick]-score[1-t.pick];
  t.done=true;t.payout=margin>0?t.stake*2:margin===0?t.stake:0;
  if(t.payout)transact(t.payout,'Sportsbook · '+(margin?'return':'refund'));
  msg('Sportsbook',f.names[0]+' '+score[0]+' – '+score[1]+' '+f.names[1]+'. '+(margin>0?money(t.payout)+' returned, including stake.':margin===0?'Draw · '+money(t.payout)+' refunded.':'Your pick lost. No return.'));saveTimer=38
 }
}
function matchRoll(f,i){const r=rng((f.seed^Math.imul(i+75,0x9e3779b1))>>>0);r();r();return r}
function inning(state,play,r,bonus){
 let outs=0,bases=0,runs=0,hits=0;const swings=[],lastHome=play.period===9&&!play.side;
 while(outs<3){
  const power=play.style===1,n=r(),hit=n<cl((power?.209:.283)+bonus,.1,.49),was=bases;
  let label='';if(hit){
   const k=r(),length=k<(power?.27:.075)?4:k<.31?2:k<.35?3:1;
   hits++;label=['','Single','Double','Triple','Home run'][length];
   const end=(bases<<length)|(1<<(length-1));runs+=((end>>3)&1)+((end>>4)&1)+((end>>5)&1)+((end>>6)&1);bases=end&7
  }else if(n>.931){label='Walk';let at=1;while(bases&at)at<<=1;if(at===8)runs++;else bases|=at}
  else{outs++;label=pickSeed(r,['Fly out','Ground out','Strikeout'])}
  if(lastHome&&state.score[0]+runs>state.score[1]){
   if(label!=='Home run')runs=state.score[1]-state.score[0]+1;
   play.walkOff=true
  }
  swings.push({label,outs,bases,hits,runs,was});if(play.walkOff)break
 }
 const b=swings.findLast(v=>v.label==='Home run')||swings.findLast(v=>v.label==='Double'||v.label==='Triple')||swings.find(v=>v.label==='Single')||swings.at(-1);
 Object.assign(play,{points:runs,hit:b.label,bases:b.was,summary:hits+' H · '+runs+' R',text:b.label+' · '+(runs?runs+' run'+(runs===1?'':'s')+' in the half':'Three outs, no runs'),swings});
 if(play.walkOff)play.text='Walk-off · '+swings.at(-1).label;
 state.shots[play.side]+=hits
}
function possession(f,i,s){
 const d=leagueDefs[f.id],r=matchRoll(f,i),inningGame=f.id==='diamonds',football=f.id==='flagField';
 const side=football?s.ball:inningGame?1-i%2:i%2,our=side===0,period=1+Math.floor(i/d.turns),call=f.actions[i];
 const defense=r()<.5?0:1,attack=r()<.5?0:1,style=(our?call?.choice:null)??attack,guard=(!our?call?.choice:null)??defense;
 const good=our?style!==guard:style===guard,manual=call?.choice!=null;
 const fatigue=i/(d.turns*d.periods),edge=(f.power||0)+(manual?(good?.12:.025):0)+(call?.space||0)-(!f.power?0:fatigue*.033);
 const bonus=(our?1:-1)*edge+(style===guard?-.052:.052),n=r();
 const v={i,side,period,style,good,manual,points:0,before:[...s.score],dir:our?1:-1,wide:r()<.5?-1:1,zone:r(-.42,.42)};
 if(football){
  v.at=s.yard;v.down=s.down;const target=s.yard<40?40:80;
  const complete=n<(style?.55:.88)+bonus,pick=!!style&&!complete&&r()<.11;
  const yards=complete?Math.floor(style?r(8,38):r(2,18)):style?0:-Math.floor(r(0,5));
  s.yard=cl(s.yard+yards,0,80);v.to=s.yard;s.shots[side]+=v.to-v.at;
  const td=s.yard>=80,first=s.yard>=target;Object.assign(v,{complete:complete||!style,pick,td,first,target});
  v.points=td?6+Number(r()<.68):0;
  v.text=td?'Touchdown! '+(v.points===7?'Extra point is good':'No conversion'):pick?'Intercepted':!complete&&style?'Incomplete pass':(style?'Catch':'Run')+' · '+(v.to-v.at)+' yd'+(first?' · first down':'');
  v.summary=['','1st','2nd','3rd','4th'][v.down]+' & '+(target-v.at)+' yd';
  if(first)s.down=1;else s.down++;
  if(s.down>4||td||pick){if(s.down>4&&!pick)v.text+=' · turnover';s.ball=1-side;s.yard=td?8:cl(80-s.yard,1,79);s.down=1}
 }else if(inningGame)inning(s,v,r,bonus*.5);
 else{
  const hoops=f.id==='court',ice=f.id==='icePark',lost=r()<cl(.13-bonus*.39,.035,.24),goal=!lost&&n<cl((hoops?style?.356:.58:ice?.182:.146)+bonus*(hoops?1:.56),.04,.9);
  if(!lost)s.shots[side]++;
  v.points=goal?hoops?style?3:2:1:0;v.lost=lost;
  v.text=lost?hoops?'Stolen on the pass':ice?'Puck turned over':'Intercepted in midfield':hoops?goal?(style?'Three from the wing!':'Layup is good'):'Off the rim · defensive rebound':goal?ice?'Goal! Right past the goalie':'Goal! Into the far corner':r()<.6?ice?'Glove save':'Stopped by the keeper':'Wide of the net';
  v.summary=hoops?style?'Outside shot':'Drive to the hoop':ice?style?'Wing pass':'Wrist shot':style?'High cross':'Through ball'
 }
 s.score[side]+=v.points;v.after=[...s.score];return v
}
function boxScore(f){
 if(f.box)return f.box;
 const d=leagueDefs[f.id],s={score:[0,0],shots:[0,0],ball:0,down:1,yard:8,plays:[],splits:[]};
 for(let i=0;i<d.turns*d.periods;i++){
  if(f.id==='diamonds'&&i===17&&s.score[0]>s.score[1]){s.splits[8][0]='–';break}
  const v=possession(f,i,s);s.plays.push(v);if(i%d.turns===0)s.splits.push([0,0]);s.splits.at(-1)[v.side]+=v.points
 }
 return f.box=s
}
const gamePhase=f=>now()<f.start-.00001?'soon':now()>=f.end-.00001?'final':'live';
// Commit tactical calls before a pass leaves the hand or a batter swings.
const callBy=f=>f.id==='diamonds'?.19:.39;
function phaseAt(f,frac){
 const d=leagueDefs[f.id],box=boxScore(f),N=box.plays.length,pos=cl(frac*(f.mode==='public'?N:d.turns*d.periods),0,N-.000001),index=Math.floor(pos),u=pos-index,play=box.plays[index];
 const clockLeft=d.mins*60*(1-mod(pos,d.turns)/d.turns);
 const timer=f.id==='diamonds'?(play.side?'Top ':'Bottom ')+play.period:d.label+play.period+' · '+Math.floor(clockLeft/60)+':'+String(Math.floor(clockLeft%60)).padStart(2,'0');
 if(play.swings){
  const lead=callBy(f),n=cl((u-lead)/(1-lead),0,.999999)*play.swings.length,bat=Math.floor(n),beat=n-bat;
  const pitch=play.swings[bat],last=play.swings[bat-1],scored=beat>=.78?pitch:last,score=[...play.before];
  score[play.side]+=scored?.runs||0;
  const outs=scored?.outs||0,bases=scored?.bases||0;
  return {f,d,box,play,index,u,beat,bat,timer,frac,score,pitch,outs,bases}
 }
 return {f,d,box,play,index,u,beat:u,timer,frac,score:u>=.76?play.after:play.before}
}
function broadcastSlice(f){return phaseAt(f,(now()-f.start)/f.hours)}
function createPersonalGame(id,mode){
 const d=leagueDefs[id],varsity=mode==='varsity',u=G.uni,school=varsity||mode==='practice';
 const names=[school?'Westgate':d.teams[0],school?pickSeed(rng(G.day*673438+G.seed),['Northgate','Harbor City','Coral Bluffs','Orchard Hill']):d.teams[1+mod(G.day,3)]];
 const team=u?.team===id?(u.form+u.teamwork)*.00045+varsityBonus(u)*.033:0;
 const power=cl((readiness()-60)*.0011+p.skills.body*.007+team+p.bio.fitness*.00065-p.bio.load*.0011,-.095,.18);
 return {id,day:G.day,names,hours:mode==='practice'?.75:varsity?1.5:d.hours,mode,power,actions:{},seed:(dayFixture(id).seed^Math.imul(p.id.length+mode.length,15671))>>>0}
}
const liveMatch=()=>p?.q?.[0]?.live?.fixturePlay||null;
const onLeagueSite=id=>!p.ride&&!p.lot&&dist(p,L[id])<(id==='flagField'||id==='diamonds'?35:24);
function matchCheck(id,mode){
 const u=G.uni,d=leagueDefs[id],h=mode==='practice'?.75:mode==='varsity'?1.5:d.hours;
 if(!canTravel()||p.ride||p.q.length||G.accident||scene?.target||p.ward)return 'Finish your current activity first.';
 if(!onLeagueSite(id)&&!(p.lot==='fieldhouse'&&['pitch','court'].includes(id)))return 'Visit '+L[id].n+' on foot.';
 if(mode==='varsity'&&(!varsityEligible(u)||u.team!==id||!matchDay()||G.h<15||G.h>=19.5||u.played===G.day))return 'Team matches: Mon, Wed and Fri, 15:00–19:30.';
 if(mode==='practice'&&u?.team===id&&u.trained===G.day)return 'You already trained today.';
 if(!fieldReady()||!sportReady())return 'Recover, eat and hydrate before playing.';
 if(G.h<(L[id].hours?.[0]||6)||G.h+h>(L[id].hours?.[1]||22)+.001)return 'Not enough time during field hours.';
 return ''
}
function startPersonal(id,mode,fast=false){
 const why=matchCheck(id,mode);if(why)return toast(why);
 const f=createPersonalGame(id,mode);
 guardTime(f.hours,()=>{
  if(matchCheck(id,mode))return;
  if(p.lot==='fieldhouse'){exitLot();visitAt(L[id])}
  if(!onLeagueSite(id))return;
  if(fast){closeAll();advance(f.hours);if(!G.over&&!p.ward&&!detained(p))finishLeague({f,owner:p.id,playing:true,effort:0});return}
  beginLeague(f,true,false)
 },mode==='varsity'?'team':'')
}
function watchLeague(f,repeat=false){
 if(gamePhase(f)!==(repeat?'final':'live')||p.q.length||!canTravel()||p.ride||G.accident||p.ward)return;
 const inPerson=onLeagueSite(f.id);if(!inPerson&&!appOn('GameDay')&&p.lot!=='fieldhouse'&&!atScreen())return launchDownload('GameDay');
 if(!inPerson&&!atScreen()&&handUnit().data.charge<2)return show('controlCenter');
 guardTime(repeat?.5:Math.max(.001,f.end-now()),()=>beginLeague(f,false,repeat))
}
function atScreen(){return !!(p.lot&&[homeId(),'fieldhouse','commons'].includes(p.lot)&&closestFixture(['tv','desk','stage']))}
function beginLeague(f,playing,repeat){
 if(p.q.length||p.ride||!canTravel()||G.accident)return;
 const d=leagueDefs[f.id],start=playing||repeat?0:cl((now()-f.start)/f.hours,0,.9999),len=(1-start)*d.turns*d.periods*d.pace;
 const hours=repeat?.5:f.hours*(1-start);
 const m={f,start,playing,repeat,owner:p.id,track:false,ux:0,uz:0,effort:0,remote:!playing&&!onLeagueSite(f.id)&&!atScreen(),seconds:Math.max(.4,len*(playing?1:.8))};
 const data={category:'match',title:d.name,outdoors:!p.lot,fixturePlay:m,seconds:m.seconds};
 livedStep('notes',d.name+' · '+f.names.join(' vs '),hours,0,null,data,()=>finishLeague(m));
 if(!liveMatch())return;
 m.slice=phaseAt(f,start);m.last=m.slice.index;m.actors=leagueCast(f,playing);hudTimer=0;matchHUD()
}
function matchAdvance(q,dt){
 const v=q.live,m=v.fixturePlay,prior=m.slice;
 // A lead at the end of the top of the ninth ends the game. Don't rescale
 // earlier live calls when a player's strategy changes the final inning.
 if(m.playing&&m.f.id==='diamonds'&&q.elapsed>=q.total*17/18&&boxScore(m.f).plays.length===17)q.elapsed=q.total;
 const frac=q.elapsed/q.total;
 if(!p||m.owner!==p.id||p.ward||G.heat||G.accident||inFacility()||scene?.target||G.over){p.q.shift();hudTimer=0;return}
 if(m.playing&&dt>0&&prior){
  const dx=(key.d||key.arrowright?1:0)-(key.a||key.arrowleft?1:0)+joy.x,dz=(key.s||key.arrowdown?1:0)-(key.w||key.arrowup?1:0)+joy.y;
  if(!prior.pitch&&abs(dx)+abs(dz)>.17){m.ux=cl(m.ux+dx*dt*4.35,-4,4);m.uz=cl(m.uz+dz*dt*4.35,-3.4,3.4);m.effort+=dt}
  if(m.f.id!=='diamonds'&&prior.u<callBy(m.f)&&frac*prior.box.plays.length>=prior.index+callBy(m.f)){
   const call=m.f.actions[prior.index]??={};const aim=prior.play.wide;
   call.space=cl((aim*m.uz+prior.play.dir*m.ux*.45)*.018,-.044,.082);m.f.box=null
  }
 }
 m.slice=phaseAt(m.f,m.start+(1-m.start)*frac);
 if(m.last!==m.slice.index){m.last=m.slice.index;m.ux*=.12;m.uz*=.12;hudTimer=0}
 if(prior&&m.slice.score.some((v,i)=>v>prior.score[i]))Sound.play('move');
 const part=q.duration*frac-(v.passed||0);
 if(part>=.024||frac===1&&part>0){v.passed=q.duration*frac;advance(part);if(m.remote)useCharge(handUnit(),part*5);hudTimer=0}
}
function matchInput(k){
 const m=liveMatch();if(!m||k==='escape'||['1','2','3','4','t'].includes(k))return false;
 const s=m.slice;
 if(k===' '){if(!p.q[0].elapsed)p.q[0].elapsed=.001;skipStep();return true}
 if(k==='x'){p.q.shift();resetKeys();hudTimer=0;matchHUD();toast('Left the game. The city clock keeps running.');return true}
 if(k==='v'||k==='c'){m.track=!m.track;hudTimer=0;return true}
 if(m.playing&&s&&s.u<callBy(m.f)&&(k==='e'||k==='r')){m.f.actions[s.index]={choice:k==='e'?0:1};m.f.box=null;m.slice=phaseAt(m.f,s.frac);hudTimer=0;Sound.play('move')}
 return true
}
function finishLeague(m){
 matchHUD();resetKeys();if(G.over||p.id!==m.owner||p.ward||inFacility())return;
 const f=m.f,d=leagueDefs[f.id],box=boxScore(f),[score,away]=box.score,win=score>away,tie=score===away,u=G.uni,varsity=f.mode==='varsity',line=f.names[0]+' '+score+' – '+away+' '+f.names[1];
 if(m.playing){
  const effort=cl(13+6*f.hours+(m.effort||0)*.13,16,42),tired=p.bio.load>65||p.bio.sore>3;
  if(G.flags.biology){p.bio.load=cl(p.bio.load+effort,0,100);p.bio.stamina=cl(p.bio.stamina-effort,0,100);p.bio.fitness=cl(p.bio.fitness+(tired?1:3),0,100);p.bio.sore+=f.hours*1.3;if(tired&&Math.random()<.18){p.bio.injury+=3;msg('Coach','You strained a muscle. Take some time to rest.')}}
  skill('body',.37+f.hours*.16);wish('exercise');recordExercise(d.name,f.hours,effort>27?3:2);changeNeed({energy:-effort*.67,hygiene:-effort*.82,water:-effort*.81,fun:win?28:17,social:18});
  if(u?.team===f.id&&f.mode!=='pickup'){
   recreationKit();u.form=cl(u.form+(win?9:5),0,100);u.teamwork=cl(u.teamwork+6,0,100);
   if(varsity){u.played=f.day;u[win?'wins':tie?'ties':'losses']++;u.standing=cl(u.standing+(win?7:2),0,100);u.lastGame=line;recordMatch(u,score,away,f.names[1]);if(win&&u.wins%3===0){pay(120,'Athletics grant');msg('Coach Rivera','Athletics grant approved: $120.')}}
   else u.trained=f.day;
   campusLog(u,line);for(const a of studentList())if(a!==p&&!unavailable(a)&&!silenced(a)&&(DEF[a.id].i%2?'pitch':'court')===f.id){changeRel(a,win?5:3);a.bio.load=cl(a.bio.load+14,0,100);recallMoment(a,'Played for Westgate · '+d.name)}
  }
  const list=G.league.games;list.push({id:f.id,owner:p.id,day:f.day,mode:f.mode,score:box.score,opponent:f.names[1]});if(list.length>18)list.shift();
  moodlet(win?'energized':tie?'happy':'tired',line,4,38,p,true)
 }else{changeNeed({fun:(p.f.likes.includes('Sports')?32:17)*(1-m.start),social:m.remote?0:6});stress(-5*(1-m.start))}
 settleFixtures();saveTimer=38;hudTimer=0;show('finalScore',{f})
}