const rivals369=[['Northgate','Harbor City','Coral Bluffs','Orchard Hill'],['Bay State','Pacific Tech','Canyon State','Rainier'],['Hudson','Lakefront','Gulf Coast','Great Plains']];
const rank369=id=>G.athletes141?.[p.id]?.files[id]?.college369||0;
const varsity369=id=>['Conference','Regional','National'][rank369(id)];
function season369(u,wins){
 if(!u.team||u!==G.uni)return;
 const d=entered141(athlete141(),u.team),old=d.college369;
 d.college369=cl(old+(wins>=4?1:wins<2?-1:0),0,2);
 if(old!==d.college369)msg('Coach Rivera',(old<d.college369?'Moving up to ':'Reassigned to ')+varsity369(u.team)+' varsity. Your new schedule starts next match day.')
}
const session369=id=>{const d=G.athletes141?.[p.id]?.files[id];return d?.drill&&G.day>=d.drill&&G.day-d.drill<=2?d.focus369:0};
function contract369(c){
 const t=c.tour,team=clubName141(t.id,t.level),league=leagues141[t.level],base=charges141[t.level];
 const terms=terms141(t.level,t.bonus)+' Six league dates plus a possible final. The winner of the final earns an extra '+money(Math.round(1.5*base))+'. Captains earn '+money(Math.round(.1*base))+' extra per appearance. Reserves cover missed dates without pay. Early release costs 15 coach trust. Check the team sheet in GameDay.';
 write358('athlete',p.id,league+' · '+leagueDefs[t.id].name,team,t.bonus?Math.round(base*.65):base,terms,0,onLeagueSite(t.id)?'paper':'GameDay')
}
const trainers369=['M. Porter','A. Santos','R. Miles','Jo Glass','E. Voss','S. Blake'];
const mentor369=id=>'Coach '+(G.uni?.team===id?'Rivera':trainers369[leagueIds.indexOf(id)]);
function drill369(id,defense){
 return ({
  court:[['Pick & roll','Set the screen. Wait until the defender turns.','Attack the space or find the rolling center.'],['Closeouts','Stay low and take two quick steps.','Contest with a high hand. Don’t give up the baseline.']],
  pitch:[['First touch','Check your shoulder before the pass.','Receive across your body and play the open wing.'],['Compact shape','Close the space between the lines.','Show them outside and cover the cutback.']],
  stadium:[['Pocket reads','Read the safety before the snap.','Step up in the pocket. Check down if the seam closes.'],['Gap control','Watch the guard, not the ball.','Keep your outside shoulder free.']],
  flagField:[['Route breaks','Sell the deep route off the line.','Plant and cut toward the sideline.'],['Flag pulls','Stay square. Follow the hips.','Close with short steps, then reach for the flag.']],
  diamonds:[['Line drives','Track the pitch from release.','Stay through the ball and drive it up the middle.'],['Double plays','Get low before the bounce.','Field it out front and turn the pivot at second.']],
  icePark:[['Wrist shots','Shift your weight and keep your head up.','Change the angle before you release it.'],['Backchecking','Recover on the inside lane.','Keep the blade down and take away the pass.']]
 })[id][Number(defense)]
}
function restore369(c){
 const id=c.id,d=entered141(c,id),actor=p;
 const ok=()=>p===actor&&c.id===id&&d.drill!==G.day&&onLeagueSite(id)&&serviceOpen(L[id])&&canTravel()&&!p.q.length&&!careOf(p)&&gamePhase(dayFixture(id))!=='live';
 if(!ok())return;
 guardTime(.5,()=>{if(ok())livedStep('stretch','Team recovery',.5,0,null,{outdoors:true,category:'excursion',seconds:6,title:'Recovery session',speaker:mentor369(id),parts:['Walk it off','Mobility','Check in'],motions:['stretch','breathe','notes']},()=>{
  if(actor!==p||d.drill===G.day)return;
  d.drill=G.day;d.focus369=0;d.trust=cl(d.trust+1,0,100);
  if(G.flags.biology){p.bio.load=Math.max(0,p.bio.load-15);p.bio.sore=Math.max(0,p.bio.sore-1.5)}
  stress(-6);recordExercise(leagueDefs[id].name+' recovery',.5,1);saveTimer=39;banner('Recovery complete','Rest before the next session.')
 })})
}
function sourceOf369(f,playing){
 if(playing)return 'Court';if(onLeagueSite(f.id))return 'Venue';
 if(workspace83())return 'Computer';
 if(rights172(f)||ui.some(q=>q.arg?.hand369))return 'Phone';
 return screen369()||atScreen()?'TV':'Phone'
}
function call369(m,s){
 const {play:v,f}=s,id=f.id,side=v.offense??v.side,team=f.names[side],tv=!m.playing&&m.source369!=='Venue';
 const pts=s.pitch?s.pitch.end?s.pitch.runs:0:v.points,highlight=!!(s.done&&pts),key=s.index+(s.pitchNo||0);
 const attack=side===0;
 const short=s.pitch?s.pitch.label:v.text,ref=id==='diamonds'?'Umpire':id==='stadium'?'Referee':'Official';
 let who=tv?key%2?'Jo Park':'Ellis Reed':'Arena PA',line='';
 if(s.done){
  if(highlight){
   const scoring=f.names[v.side],a=s.score[v.side]-s.score[1-v.side],lead=a>0&&a<=pts?'take the lead':!a?'tie the game':a>0?'extend the lead':'close the gap';
   line=tv?`${scoring} ${lead}! ${s.score[0]} to ${s.score[1]}.`:`${scoring}, ${pts} ${id==='diamonds'?'run':id==='pitch'||id==='icePark'?'goal':'point'}${pts===1?'':'s'}. ${s.score.join(' – ')}.`
  }else if(v.pick||v.lost){line=tv?`${f.names[1-side]} read that one. Change of possession.`:'Turnover. '+f.names[1-side]+' ball.';if(!tv)who=ref}
  else{line=tv?team+' · '+short:short;who=tv?who:ref}
 }else if(m.playing){
  who=f.mode==='varsity'||f.mode==='practice'?'Coach Rivera':'Coach '+trainers369[leagueIds.indexOf(id)];
  const lesson=drill369(id,!attack);
  line=v.kick?attack?'Watch the snap. Hold the line.':'Stay onside and watch for a fake.':lesson[1+key%2]
 }else if(s.pitch)line=`${team} batting. ${s.count}, ${s.outs} out.`;
 else if(v.snap75)line=(tv?`${team} line up. `:'')+v.summary.replace('yd','yards').replace(' & ',' and ');
 else if(tv){
  const behind=s.score[side]<s.score[1-side],close=Math.abs(s.score[0]-s.score[1])<=3;
  const clock={court:'Look for a screen at the top of the key.',pitch:'Can they get in behind the back line?',icePark:'The defense is trying to close the gap.'};
  line=behind&&v.period===s.d.periods?team+' need a quick score here.':key%3===1&&close?'Very little between these two sides.':key%3===2&&clock[id]?clock[id]:team+' on the attack. '+v.summary+'.'
 }else line=team+' possession. '+v.summary+'.';
 return {tv,highlight,who,line,slot:[id,s.index,s.pitchNo||0,s.done?'end':'start'].join(':')}
}
function caption369(m,s){
 const c=call369(m,s),source=m.playing?'Sideline':m.source369==='Venue'?'Live PA':m.source369==='TV'?'Palm Sports TV':m.source369==='Computer'?'Palm Sports Web':'GameDay';
 return `<aside class="call369${c.highlight?' hot369':''}"><strong>${esc(source)} · ${esc(c.who)}</strong><span>${esc(c.line)}</span></aside>`
}
function review369(f,b){
 const plays=b.plays,completed=plays.filter(t=>t.manual&&!t.kick),good=completed.filter(t=>t.good).length;
 const pivot=plays.reduce((best,t)=>t.points>best.points?t:best,plays[0]),source=f.mode==='public'?'Palm Sports · recap':f.mode==='varsity'?'Coach Rivera · '+f.tier369:mentor369(f.id);
 const note=completed.length?good+' of '+completed.length+' tactical reads worked. '+drill369(f.id,good*2<completed.length)[2]:pivot.points?f.names[pivot.side]+' · '+pivot.text+' · '+pivot.after.join(' – '):'Final whistle · '+b.score.join(' – ');
 return `<div class="recap369"><small>${esc(source)}</small><p>${esc(note)}</p></div>`
}
// The officials and staff are a visual crew, not additional residents, opponents or payroll.
const staff369=new WeakMap();
function sideline369(s,cast){
 const id=s.f.id,grid=id==='stadium'||id==='flagField',base=id==='diamonds',ice=id==='icePark',basket=id==='court',l=L[id];
 const [w,h]=s.d.area,v=s.play,side=v.offense??v.side;
 let crew=staff369.get(cast);
 if(!crew){crew=[0,1,2].map(i=>{const face=cast[i===1?1:0][i+1];return {...face,age:i===2?39:46,look:61,shades:false,pal:{...face.pal,shirt:i===2?(grid?'#efeee2':base?'#161f2a':'#ffcf46'):(i?'#225f99':'#ab3f34'),pants:'#253141'}}});staff369.set(cast,crew)}
 const ball=s.positions?.ball||worldField(id,0,0),along=grid?ball.z-l.z:ball.x-l.x;
 const margin=grid?(id==='stadium'?20.45:22.1):ice?13.35:basket?9.24:12.14;
 for(let i=0;i<3;i++){
  const judge=i===2,sign=i===0?-1:1,home=side===i,score=s.done&&v.points,signal=judge&&s.done,call=!judge&&home&&!s.done&&s.u<.26;
  let a;
  if(base)a=worldField(id,judge?.63:sign*15.26,judge?15.31:1.78,.062);
  else if(judge)a=worldField(id,cl(along*.65,-w+2,w-2),grid?margin-.91:ice?-10.4:basket?-8.55:11.55,ice?.085:.066);
  else a=worldField(id,sign*(w*.31+sin(s.elapsed*.31)*.81),grid?sign*margin:ice?margin:-margin,ice?.09:.064);
  if(glReady&&!inPlay68(a))continue;
  const yaw=angle(a,ball),pose=signal?(score?'hands':'giving'):call?'talk':!judge&&score&&home?'wave':'';
  humanoid(crew[i],a.x,a.z,yaw,s.elapsed*(judge?5.1:2.76),signal||base?0:judge?.49:.14,a.y,1,pose,true);
  tr(a.x,a.z,yaw,a.y);const scale=crew[i].height||1;
  if(judge&&grid)for(const x of [-.16,0,.16])for(const z of [-.161,.161])box(x,.94*scale,z,.064,.415*scale,.036,'#181e2b');
  if(!judge){box(.34,.885*scale,-.179,.18,.235,.038,'#d2a07a');box(.34,.91*scale,-.204,.143,.19,.012,'#fff6d8')}
  if(judge){oval(0,1.774*scale,-.023,.185,.071,.19,base?'#1d2027':'#e6e8e6',8);box(0,1.747*scale,-.207,.263,.038,.156,'#242939')}
 }
 tr()
}