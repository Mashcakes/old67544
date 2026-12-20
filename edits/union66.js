// The project, host and other houses' results are stable for a given week.
// Player contributions are saved on the individual student's record.
const sessions66={
 grove:['The lunch broadcast','Put a four-minute piece on Westgate Radio before the next class.','speaking','music',
  ['A varsity transfer is all over the group chat. Our guest is on the team. What goes on air?','Read the rumor','Ask for a statement','That was an April Fools post. We’ll need to correct it.','Their captain just sent a statement. Good call.',1],
  ['We have a minute left. The cafeteria staff want to talk about closing early.','Hand over the mic','Talk over them','That’s the first time the cooks have been on our show.','Listeners still want to know about dinner.',0],
  ['The mic picked up a private conversation after the interview.','Leave it in','Cut the tape','We don’t have permission. I’ll edit that out.','Clean ending. We have a show.',1]],
 summit:['The $40 challenge','Turn a small chapter budget into a scholarship fundraiser.','notes','money',
  ['We have $40 and no idea how many people are coming.','Take preorders','Buy 100 cups','We have a count and money for supplies.','We have a lot of empty cups.',0],
  ['Smoothies cost $2 to make. We need $1 for the venue and $2 for the fund per drink. Price?','$4','$5','That leaves the fund short a dollar.','That covers every cost.',1],
  ['A sponsor wants a photo with everyone. One volunteer declines.','Invite volunteers only','Insist on the photo','Plenty of people volunteered. We got the shot.','We’ll leave them out of it.',0]],
 tide:['Studio on the steps','Build a pop-up gallery with first-year artists.','sketch','star',
  ['A student brings a whole wall of work. There are five artists waiting.','Give them the wall','One piece each','We need to make room for the others.','We have a little of everything now.',1],
  ['A visitor can’t read the labels. The print is tiny.','Add audio notes','Move the labels up','The artists can narrate their own work!','Still tiny. Let’s rewrite them.',0],
  ['The newest artist missed the opening. There’s time for one more talk.','Repeat the keynote','Invite the newcomer','We’ve already heard the keynote.','That story about their grandma was beautiful.',1]],
 cedar:['Game day crew','Set up the intramural finals and meet the Westgate bench.','exercise','trophy',
  ['Two teams have one court and both want a full warm-up.','Split the court','Give it to the hosts','They’re both warming up on time.','The visitors are still cold.',0],
  ['It’s getting hot in the gym. Our break got squeezed.','Skip water','Shorten the intro','We’re taking the break anyway.','Players get their break. We’re on time.',1],
  ['A new volunteer is nervous about keeping score.','Pair them up','Send them home','They caught a missed basket!','We could have used another set of eyes.',0]],
 bay:['The campus cookout','Run the community kitchen before the lunch rush.','stir','food',
  ['The kitchen has enough rice for 30 bowls and 40 guests.','Cook a second batch','Hope it’s enough','The second pot is almost ready.','Ten people are still waiting.',0],
  ['Our volunteer has never handled a food allergy request.','Guess the ingredients','Check every label','Let’s have the kitchen lead handle it.','Now we can offer a separate safe meal.',1],
  ['We have extra unopened pantry goods.','Check with the pantry','Throw them out','The pantry can pick them up today.','The pantry could have used those.',0]],
 commons:['Borrow a neighbor','Open a campus lending library for tools and everyday supplies.','parcel','bag',
  ['Three roommates want to borrow the same fan.','Pick a favorite','Book time slots','The other two are upset.','Everybody gets a turn.',1],
  ['The only contact sheet is taped to the front desk.','Keep it private','Post a copy','Good. The sign-out book can stay behind the desk.','That shows everyone’s phone numbers.',0],
  ['Someone returned a lamp with a loose cord.','Put it back','Mark for repair','Let’s take that one out of circulation.','Repairs can check it before it goes back.',1]],
 star:['The paper bridge','Coach a science club through a tabletop engineering challenge.','desk','tool',
  ['We need a fair test for two bridge shapes.','Use the same paper','Double one sheet','One variable at a time. Perfect.','Now we don’t know which change mattered.',0],
  ['One bridge bends at the center. What should the group try?','Remove the supports','Fold in ridges','Less support means more bending.','That stiffened the span.',1],
  ['The second test held half the weight of the first.','Keep only the best','Report both tests','The second result matters too.','We can explain the spread in the report.',1]]
};
function readUnion66(v){
 const values={};for(const k of Object.keys(sessions66))values[k]=int(v?.scores?.[k],0,0,120);
 return {week:int(v?.week,0,0,999999),scores:values,last:int(v?.last),grade:int(v?.grade,0,0,3),scout:int(v?.scout),wins:int(v?.wins),result:text(v?.result,'',102)}
}
const term66=day=>Math.floor((day-1)/7);
function unionDay66(day=G.day){
 const row=mod(day-1,7),week=term66(day),k=Object.keys(sessions66)[mod(G.seed+row+week*3,7)],h=housesOfWestgate[k],v=sessions66[k];
 return {day,k,name:v[0],house:h,role:v,from:11.25,until:12+35/60}
}
function scores66(u,day=G.day){
 const w=term66(day),days=mod(day-1,7)+1;
 return Object.keys(sessions66).map((k,i)=>{
  const r=rng((G.seed^Math.imul(w+27,78419)^Math.imul(i+2,914791))>>>0);r();let total=0;
  for(let j=0;j<days;j++)total+=Math.floor(r(0,6));
  const earned=w===u.union.week?u.union.scores[k]:0;
  return {k,earned,total:total+earned,h:housesOfWestgate[k]}
 }).sort((a,b)=>b.total-a.total||b.earned-a.earned||a.k.localeCompare(b.k))
}
function resolveCup66(a,u){
 const s=u.union,week=term66(G.day);if(!s||s.week===week)return;
 if(s.week===week-1&&Object.values(s.scores).some(Boolean)){
  const lead=scores66(u,G.day-1)[0],mine=lead.k===u.society.chapter&&lead.earned>0;
  s.result=lead.h[1]+' won Week '+week+' with '+lead.total+' points.';
  if(mine){s.wins++;u.standing=cl(u.standing+5,0,100);s.result+=' +5 standing.';moodlet('confident','We won the Interhouse Cup!',14,48,a,true)}
  campusLog(u,s.result);msg('Student Union',a.f.name+' · '+s.result)
 }
 s.week=week;for(const k in s.scores)s.scores[k]=0
}
function housePoints66(u,k,n){if(!u?.union||!own(sessions66,k))return;resolveCup66(p,u);u.union.scores[k]=Math.min(120,u.union.scores[k]+n)}
function unionTile66(cup=false){
 if(!enrolled())return '';const x=unionDay66(),s=G.uni.union,finished=s.last===G.day;
 return `<div class="stack student-link">${tile(cup?'trophy':'people',cup?'Interhouse Cup':'Union hour · '+x.name,cup?'Projects, chapter standings & varsity points':finished?'Completed · '+s.grade+'/3 decisions':x.house[1]+' · 11:15 AM at the Union',()=>show('union66'),tag(finished?'Results':'Week '+(term66(G.day)+1),finished?'good':'gold'))}</div>`
}
function joinReady66(f){return enrolled()&&p.lot==='commons'&&counterOpen(L.commons)&&!p.q.length&&!p.ride&&canTravel()&&!G.access?.forced&&!deciding()&&G.day===f.day&&G.h>=f.from&&G.h<=f.until-.5&&G.uni.union.last!==G.day}
V.union66=o=>{
 if(!enrolled())return V.uni({});const day=cl(o.day||G.day,G.day,G.day+6),u=G.uni,f=unionDay66(day),s=u.union,k=u.society.chapter||f.k,done=s.last===day,here=p.lot==='commons',at=(day-1)*24+f.from,late=day===G.day&&G.h>f.until-.5;
 const rank=scores66(u),extra=rank.find(x=>x.k===k);
 let b=`<section class="cup66" style="--ink:${f.house[6]}"><b>${f.house[0]}</b><div><small>${f.house[1]} · ${days[mod(day-1,7)]}</small><strong>${f.name}</strong><span>${f.role[1]}</span></div></section>`;
 b+=`<div class="between"><b>Student Union</b>${tag(done?s.grade+'/3':late?'Closed':day===G.day&&now()>=at?'Live':'Day '+day,done?'good':'gold')}</div><p>Arrive 11:15 AM–12:05 PM · 30 min · Open to all students. Earn up to 4 points for ${housesOfWestgate[k][1]}. A perfect round boosts today’s varsity match.</p>`;
 if(!done&&!late){b+='<div class="actions">'+(here?btn('Join table',()=>runUnion66(f),'primary grow',!joinReady66(f),'people'):btn('Find the Union',()=>openMap('commons'),'primary grow',false,'pin'))+(at>now()?btn('Wait',()=>waitForTime(at-now(),{from:at,key:'union66',label:f.name,l:L.commons}),'',!canWaitHere(),'clock'):'')+'</div>'}
 if(done)b+='<div class="note">'+(s.scout===G.day?'Perfect round · varsity preparation active.':'Project complete. See you at the next table.')+'</div>';
 b+=`<div class="actions">${btn('Today',()=>{o.day=G.day;redraw(true)},'small',day===G.day)}${btn('Next project',()=>{o.day=day+1;redraw(true)},'small grow',day>=G.day+6,'right')}</div><hr><div class="between"><h3>Interhouse Cup · Week ${term66(G.day)+1}</h3>${tag(s.wins+' wins')}</div>`;
 b+=`<div class="ladder66">`+rank.map((v,i)=>`<div class="${v.k===u.society.chapter?'mine':''}" style="--team:${v.h[6]}"><small>${i+1}</small><b>${v.h[0]}</b><span>${v.h[1]}${v.k===u.society.chapter?' · You':''}</span><i><em style="width:${100*v.total/Math.max(1,rank[0].total)}%"></em></i><strong>${v.total}</strong></div>`).join('')+`</div><p>Projects, chapter study, mixers, service and varsity games all count. The standings close Sunday night. ${extra.earned?'You added '+extra.earned+' for '+extra.h[1]+'.':''}</p>`;
 if(s.result)b+=`<div class="note">${esc(s.result)}</div>`;
 return panel('Union hour','Westgate · Day '+G.day+' · '+usClock44(G.h),b,btn('Back',back)+btn('Greek life',()=>show('chapters'),'grow',false,'people')+btn('Athletics',()=>show('sports'),'grow',false,'trophy'),'narrow','book')
};
function runUnion66(f){
 if(!joinReady66(f))return;
 const u=G.uni,s=u.union,ch=u.society.chapter||f.k,cast=activeStudents().filter(a=>a!==p&&!unavailable(a)&&!isOnDuty(a)&&interestedInTalking(a)&&!isSceneActor(a)),actor=cast.find(x=>chapterHere(f.k).includes(x))||cast[0];
 const v={actor,category:'chapter',union66:true,turn:0,shared:0,decisions:[],title:f.name,speaker:(actor?shortName(actor):'Host')+' · '+f.house[1],parts:['Open the table',f.name,'Share results'],motions:['speaking',f.role[2],'notes'],seconds:24,chaptersLive:f.role.slice(4).map(a=>[a[0],a.slice(1,3),a.slice(3,5),a[5]])};
 guardTime(.5,()=>{if(!joinReady66(f))return;livedStep('speaking',f.name,.5,0,closestFixture(['seat','bar','counter']),v,()=>{
  if(!enrolled()||u!==G.uni||p.lot!=='commons'||s.last===G.day||G.day!==f.day)return;
  const n=v.decisions.filter((ans,i)=>ans===v.chaptersLive[i][3]).length; s.last=G.day;s.grade=n;if(n===3)s.scout=G.day;
  housePoints66(u,ch,n+1);u.prep=cl(u.prep+2+n*3,0,100);u.standing=cl(u.standing+n,0,100);u.teamwork=cl(u.teamwork+n*2,0,100);
  skill(f.house[4],.15+.12*n);changeNeed({social:17,fun:6+n*3,energy:-4});
  if(actor&&actor.lot===p.lot&&interestedInTalking(actor)&&!unavailable(actor)){changeRel(actor,2+n);recallMoment(actor,'Union hour · '+f.name)}
  const note=f.name+' · '+n+'/3 · '+housesOfWestgate[ch][1]+' +'+(n+1);campusLog(u,note);moodlet(n>1?'confident':'focused','Contributed to '+f.name+'.',4,33,p,true);banner('Union hour',note);saveTimer=38
 })},'union66')
}
const ice66=[
 ['Our singer missed the bus. How should we open?','Start a singalong','Ask the DJ','Everybody knows this one!','That bass line is doing all the work.'],
 ['We’ve got a bunch of first-timers. How do we break the ice?','Team trivia','Swap playlists','Let’s mix the teams.','I’ve never heard that track before.'],
 ['It’s a surprise birthday. What’s our cue?','Change the music','Bring out dessert','Wait for the chorus… now!','Somebody get a picture.'],
 ['They gave us one last song. What do we end on?','A slow song','One more anthem','Good way to cool off.','I thought I was done dancing. Apparently not!']
];
function socials66(data,day,publicOnly){
 const r=rng((G.seed+Math.imul(day,592949))>>>0);r();r();const out=data.map(([key,name,genre,host,like,station],i)=>({day,key,id:i?chapterAddress(key):key,name,genre,host,like,station,at:i?19.5:20,end:i||key==='lyric'?23:24,college:!!i,ice:pickSeed(r,ice66)}));
 if(r()<.57){const extra=pickSeed(r,[['club','Birthday takeover','Birthday dance party','luz','Dance',4],['lyric','Meet the neighbors','Bring a favorite record','robin','Music',8],['liveHall','Garage band lottery','Local bands swap singers','rory','Music',6]].filter(x=>x[0]!==out[0].id));
  const [id,name,genre,first,like,station]=extra,host=[first,'cass','nolan','nina'].find(k=>out.every(o=>o.host!==k));out.push({day,key:id,id,name,genre,host,like,station,at:20.5,end:23,college:false,ice:name==='Birthday takeover'?ice66[2]:pickSeed(r,ice66)})
 }
 return out
}
function pools66(data,day){
 const r=rng((G.seed^Math.imul(day,739417))>>>0);r();r();
 if((day!==G.day||G.weather!=='Rain')&&!data.some(x=>L[x.id].pool)&&r()<.55)data.push({id:pickSeed(r,['canyonClub','aquatics']),at:17,end:21,host:'grace',like:'Sports',station:3});
 for(const f of data){if(!L[f.id].pool)continue;
  const [n,desc,like,station,ice]=pickSeed(r,[['Float & vinyl','Bring a record','Music',8,1],['Sunset relay','Swim club social','Sports',2,3],['Cabana birthday','Birthday cookout','Cooking',7,2],['Poolside sessions','Neighborhood open mic','Music',1,0],['Neon splash','Poolside DJ set','Dance',4,3]]);
  Object.assign(f,{name:n,genre:'Pool party · '+desc,station,like,ice:ice66[ice]})
 }
 return data
}
function hostDuty66(a,d){
 if(watching||!G.flags.socialEvents||!G.flags.lifeSimSchedules||!G.flags.autonomy||G.h<14||a.bio.ill>2||a.need.energy<12||!openSlot(a,now(),.1))return '';
 const f=nightsOn(G.day,false).find(x=>x.host===a.id&&eventLive(x));return f?.id||''
}