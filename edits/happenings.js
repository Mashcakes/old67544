// The Daily Palm, calendar and the outdoor stage all read this same draw.
// Regenerating a day after loading never changes the available gig.
const localEvents=[
 ['routeEight','Classic car cruise-in','The judges need a hand checking in cars.','A visitor wants a late entry. The judging has started.','Offer a display spot','Put them first','A kid with a camera asks for a picture.','The judges ask for the original order.','notes','mechanic',38,'car'],
 ['tailgate','County food drive','Sort donations and greet the volunteers.','The shelter has run out of fridge space. What should we send?','Fresh milk','Canned goods','The coordinator finds a cooler for the milk.','They have room for everything.','parcel','social',0,'heart'],
 ['backlot','Stand-in needed','A production needs a last-minute stand-in.','The director asks for a matching take. What do you repeat?','My marks and pace','A different exit','Continuity checks out. Print it.','The camera operator adjusts to follow you.','speaking','art',57,'camera'],
 ['pavilion','Busker showcase','Fill in for the guest vocalist.','The drummer starts a different song.','Stop the set','Pick up the new beat','A quick count-in gets the band back together.','Someone in the crowd dances along.','dance','art',31,'music'],
 ['aquatics','Swim meet volunteer','Call out times for the neighborhood swim meet.','Two swimmers finish together.','Ask the second timer','Guess who won','The timers agree. The race is a tie.','A lane judge corrects the result.','notes','logic',24,'water'],
 ['libertyTrack','Charity 5K','The finish-line team needs another pair of hands.','The front runners are done. What about the walkers?','Pack up the stand','Keep serving water','The race director asks for help reopening it.','The last walker waves and smiles.','parcel','body',16,'body'],
 ['artCourt','Mural restoration','Join a neighborhood paint crew.','The old paint has faded. How will you match it?','Test a small patch','Repaint everything','The first swatch dries darker. Good catch.','The crew helps blend the mismatched edge.','sketch','art',32,'star'],
 ['cafe','Lunch rush','A barista has called out. Help run orders.','Two people at the counter have the same name.','Guess from memory','Check the ticket','The customer hands a drink back.','The right order goes to the right table.','parcel','cooking',36,'food']
];
const attendanceKey=()=>'localHelp_'+p.id;
function localStory(day=G.day){
 if(!G?.flags?.socialEvents)return null;
 const r=rng(G.seed^Math.imul(192941,day+97));r();r();let idx=Math.floor(r(0,localEvents.length)),at=[11.5,13,14.5,15][Math.floor(r(0,4))];
 const rain=day===G.day&&G.weather==='Rain';if(rain)idx=7;
 const [id,name,about,detail,a,b,one,two,motion,skillName,fee,icon]=localEvents[idx];
 if(id==='pavilion')at=16;else if(id==='cafe')at=11.5;
 return {day,id,name,about,detail,choice:[a,b],replies:[one,two],motion,skillName,fee,icon,correct:idx%2,at,end:at+2.5,inside:id==='cafe',rain}
}
const atLocal=f=>f.inside?p.lot===f.id:!p.lot&&!p.ride&&dist(p,L[f.id])<13;
function localAt(){const f=localStory();return f&&eventLive(f)&&atLocal(f)&&G.cool[attendanceKey()]!==f.day?f:null}
function localAlerts(){
 if(!playing||watching||!G.flags.socialEvents||!p||G.over)return;
 const k='notice_'+p.id;if(G.cool[k]===G.day||G.h<10)return;
 G.cool[k]=G.day;const f=localStory();if(f&&G.h<f.end-.5&&!focusOnPhone()&&G.day>1)msg('Daily Palm',f.name+' · '+L[f.id].n+' today, '+usClock44(f.at)+'–'+usClock44(f.end)+'. Check your calendar.')
}
function newsHeadline43(run){
 const a=localStory(),e=a&&G.h<a.end?a:localStory(G.day+1);
 return e?tile(e.icon,e.name,(e.day!==G.day?'Tomorrow':eventLive(e)?'Happening now':'Today')+' · '+L[e.id].n+' · '+usClock44(e.at),run,tag('Local','gold')):tile('sun',G.weather+' · '+usTemp44(),'The Daily Palm · City news',run)
}
function townNews43(){
 let b=`<div class="between"><strong>${days[mod(G.day-1,7)]} · ${usClock44(G.h)}</strong>${tag(G.weather+' · '+usTemp44())}</div>`;
 for(const day of [G.day,G.day+1]){
  const f=localStory(day);if(!f)continue;
  b+=`<article class="box"><div class="between"><strong>${f.name}</strong>${tag(day===G.day?eventLive(f)?'Live':G.h>=f.end?'Ended':'Today':'Tomorrow',eventLive(f)?'good':'gold')}</div><p>${f.rain?'Rain change · Indoor shift. ':''}${f.about}</p>${btn(L[f.id].n+' · '+usClock44(f.at),()=>show('happening',{day}),'fill',false,f.icon)}</article>`
 }
 const game=dayFixture('stadium');b+=tile('trophy','Football at Union Stadium',game.names.join(' vs ')+' · '+usClock44(game.hour),()=>show('gameDay',{id:'stadium'}));
 if(G.event&&!G.event.done&&G.flags.socialEvents)b+=tile('people',G.event.n,L[G.event.id].n,()=>openMap(G.event.id));
 for(const e of G.bulletin.slice(0,4))b+=`<div class="box"><strong>${esc(e.headline)}</strong><p>${esc(e.more)}</p></div>`;
 return b+btn('Full city report',()=>show('news'),'fill')
}
V.happening=o=>{
 const f=localStory(o.day||G.day);if(!f)return V.news();
 const l=L[f.id],here=atLocal(f),active=eventLive(f),done=G.cool[attendanceKey()]===f.day,late=f.day<G.day||f.day===G.day&&G.h>f.end-.5,ready=active&&here&&!done&&!late&&!p.q.length&&!G.heat&&!inSurf();
 let h=`<div class="bureau-head" style="--civic:${l.col}"><small>THE DAILY PALM / ${days[mod(f.day-1,7)]}</small><strong>${f.name}</strong><p>${f.about}</p>${tag(usClock44(f.at)+' – '+usClock44(f.end))}</div><div class="stack">`;
 h+=tile('pin',l.n,(here?'On site':district(l.x,l.z))+' · '+(f.inside?'Inside':'Outdoors'),()=>openMap(l.id));
 if(!late&&!active){const from=24*(f.day-1)+f.at;h+=btn('Wait for event',()=>waitForTime(from-now(),{from,key:'happening',label:f.name,l}),'fill',!canWaitHere(),'clock')}
 h+=tile(f.icon,done?'Finished today':late?'Sign-up closed':ready?'Join in':active&&!here?'Visit in person':'Volunteer shift','30 min · '+SKILLS[f.skillName]+' · '+(f.fee?'Up to '+money(f.fee):'Volunteer'),()=>startLocal(f),'',!ready);
 return panel('Local event','Day '+f.day+' · '+usClock44(G.h),h+'</div>',btn('Back',back)+btn('Calendar',()=>show('calendar',{day:f.day}),'grow',false,'calendar'),'narrow','sun')
};
function startLocal(f){
 const key=attendanceKey();if(!eventLive(f)||!atLocal(f)||G.cool[key]===G.day||G.h+.5>f.end||p.q.length)return;
 const v={category:'community',outdoors:!f.inside,deckScene:L[f.id].county&&f.id,parts:['Check in',f.name,'Thank the team'],motions:['speaking',f.motion,'wave'],speaker:'Coordinator',detail:f.detail,choice:f.choice,replies:f.replies,seconds:12.6};
 guardTime(.5,()=>livedStep(f.motion,f.name,.5,0,f.inside?closestFixture(['counter']):null,v,()=>{
  if(!atLocal(f)||G.cool[key]===G.day)return;G.cool[key]=G.day;
  const happy=v.answer===f.correct,amt=Math.round(f.fee*(happy?1:.77));skill(f.skillName,happy?.42:.25);if(amt)pay(amt,f.name);
  if(f.id==='backlot')web43().credits=Math.min(999,web43().credits+1);
  for(const a of people())if(a!==p&&a.where===f.id&&!unavailable(a)&&relation(a.id).met){changeRel(a,happy?5:2);recallMoment(a,f.name)}
  changeNeed({social:18,fun:happy?21:11,energy:-6});moodlet(happy?'confident':'happy',happy?'Good to be part of the team.':'Helped out in town.',4,29);
  banner(f.name,amt?money(amt)+' · '+SKILLS[f.skillName]:'Community service · '+SKILLS[f.skillName]);saveTimer=39
 }),'happening')
}
function countyParties(day){
 const index=mod(day-1,7),weekend=index>=5,football=dayFixture('stadium',day),data=[];
 if(index===4||index===5)data.push({name:'Home game tailgate',at:football.hour-2.5,end:football.hour,id:'tailgate',host:'miles',like:'Cooking',genre:'Cookout and marching band',station:1});
 if((day!==G.day||G.weather!=='Rain')&&[0,2,4,5,6].includes(index)){
  const club=[0,4,6].includes(index);data.push({name:club?'Cabana nights':'Poolside social',at:weekend?14:17.5,end:weekend?18.5:21.5,id:club?'canyonClub':'aquatics',host:club?'june':'kai',like:'Dance',genre:club?'Pool party · Sunset DJ set':'Pool party · Swim and dance',station:club?4:2})
 }
 return data.map(f=>({...f,key:f.id,day,deck:true,college:false}))
}
function deckLive(l){return !!l&&G.flags.socialEvents&&countyParties(G.day).find(f=>f.id===l.id&&eventLive(f))}
function countyStop(a,d){
 const f=localStory(),available=()=>openSlot(a,now(),.25)&&a.bio.battery>14;
 for(const party of countyParties(G.day))if(eventLive(party)&&(d.id===party.host||mod(d.i+G.seed+G.day,5)===0||a.f.likes.includes(party.like)&&mod(d.i+G.day,3)===0)&&available())return party.id;
 if(f&&eventLive(f)&&mod(d.i+G.day,9)===0&&available())return f.id;
 if(gamePhase(dayFixture('stadium'))==='live'&&(d.id==='dante'||a.f.likes.includes('Sports'))&&mod(d.i,2)&&available())return 'stadium';return ''
}
function countyPosition(a,d,w){
 const l=L[w];if(!l?.county)return null;
 if(w==='stadium')return freeFoot({x:l.x+(d.i%2?21.8:-21.8),z:l.z+mod(d.i*17,40)-20});
 const s=TAU*mod(d.i*53,71)/71,r=3.15+d.i%3;return freeFoot({x:l.x+r*cos(s),z:l.z+1.58+r*sin(s)*.81})
}
function deckChoices(f){
 const l=L[f.id];let h='';
 for(const [kind,label,icon] of [['dance','Dance with the crowd','music'],['meal','Share a picnic','food'],['talk','Meet the hosts','chat']]){
  const key='deck_'+p.id+kind+l.id,used=G.cool[key]===G.day;
  h+=tile(icon,label,used?'Done today':kind==='meal'?'30 min · $6':'30 min · Free',()=>deckActivity(f,kind,key),'',used||G.h+.5>f.end||!canPlayOutside()||kind==='meal'&&G.cash<6)
 }
 if(l.pool)h+=btn('Swim a length',()=>startLap(l),'fill',!canPlayOutside()||!fieldReady(),'water');
 return h
}
function deckActivity(f,kind,key){
 const l=L[f.id],dancing=kind==='dance',meal=kind==='meal',cost=meal?6:0,life=dancing?'dance':meal?'eat':'speaking';
 if(!eventLive(f)||G.cool[key]===G.day||!canPlayOutside()||!sightHere(l)||G.h+.5>f.end)return;
 const peopleHere=()=>people().filter(a=>a!==p&&a.where===l.id&&!unavailable(a)&&!guarded(a)&&!silenced(a)&&!relation(a.id).muted&&!(relation(a.id).giveSpace>now()));
 const friend=peopleHere().find(a=>a.id===f.host)||peopleHere()[0],v={outdoors:true,category:'socialNight',title:f.name,parts:['Join the party',f.genre,'Cool off'],speaker:friend?shortName(friend):'Party host',motions:['wave',life,life],seconds:12,detail:dancing?'Request a song for us?':meal?'What should we share?':'How do you know everybody?',choice:dancing?['Something mellow','Dance music']:meal?['Fresh fruit','Sandwiches']:['I’m new','From around town'],replies:dancing?['I could use a slower beat.','Turn it up!']:meal?['Perfect on a hot day.','Save one for me.']:['Let me introduce you.','I thought I knew that face.']};
 v.deckScene=l.id;
 guardTime(.5,()=>{if(dancing)Sound.listen(f.station);livedStep(life,f.name,.5,cost,null,v,()=>{
  if(G.cool[key]===G.day||!sightHere(l)||cost&&!spend(cost,'Picnic'))return;G.cool[key]=G.day;
  changeNeed({social:24,fun:23,food:meal?28:0,water:meal?18:dancing?-6:0,energy:dancing?-7:2});stress(-8);skill(dancing?'body':'social',.27);
  if(dancing){recordExercise(l.pool?'Pool party dance':'Tailgate dance',.5,1);if(G.flags.biology)p.bio.load=cl(p.bio.load+6,0,100)}
  for(const a of peopleHere().slice(0,5)){const r=relation(a.id);r.met=true;changeRel(a,a===friend?7:3);recallMoment(a,f.name)}
  banner(f.name,'Caught up with the crowd');if(friend&&nearby(friend,7)&&!ui.length)show('talk',{id:friend.id,line:'I’m glad you came. Staying a little longer?'})
 })},'night')
}
function countyLinks(l){
 let h='',here=sightHere(l),f=nightsOn().find(v=>v.id===l.id&&G.h<v.end),ready=here&&canPlayOutside();
 if(l===L.stadium){const f=dayFixture('stadium');h+=`<p>Home game · ${usClock44(f.hour)} · Event parking rules ${usClock44(f.hour-1)}–${usClock44(f.hour+f.hours+.5)}.</p>`+tile('people','Westgate Athletics','Varsity football and practice',()=>show('sports',{id:'stadium'}))}
 if(l.pool){
  const pb=G.cool['swimPB_'+p.id];h+=tile('water','Start a length',!openPool(l)?'Pool closed · dry opening hours only':!fieldReady()?'Rest or hydrate first':(pb?'Personal best '+(pb/10).toFixed(1)+' s · ':'')+'Swim the 36 m pool',()=>startLap(l),'',!ready||!openPool(l)||!fieldReady());
  h+=tile('shirt','Swimwear shop','Change by the cabanas · 7 looks',()=>openLook(1),'',!ready||!serviceOpen(l));
  h+=tile('body','Swim log',Math.round(p.bio.swim)+'% swim skill · see recent workouts',()=>show('fitness',{tab:'diary'}))
 }
 if(f)h+=tile('music',f.name,f.genre+' · '+usClock44(f.at),()=>show('afterHours',{id:l.id}),eventLive(f)?tag('Live','good'):'');
 if(l.id==='routeEight')h+=tile('home','Explore county homes','Casitas and bungalows for sale',()=>show('countyHomes'));
 const lot=L[l.lotId];h+=tile('car',lotName(lot),availableSpaces(lot),()=>openMap(lot.id));return h
}
V.countyHomes=o=>{
 const types=['Craftsman bungalow','Mission casita','Porch duplex','Courtyard condos'],id=cl(o.kind||0,0,3),list=parcels.filter(l=>l.countyStyle===types[id]).sort((a,b)=>a.parcel.price-b.parcel.price);
 let b=select('Home style',id,Object.fromEntries(types.map((v,i)=>[i,v])),k=>{o.kind=+k;redraw()})+`<div class="stack">`+list.map(l=>tile('home',l.n,district(l.x,l.z)+' · '+listingStatus(l),()=>show('deed',{id:l.id}))).join('')+'</div>';
 return panel('Porchlight',list.length+' county homes',b,btn('Back',back)+btn('My property',()=>show('property'),'grow'),'narrow','home')
};
function deckCamera(id,u){
 const l=L[id];if(!l||dist(l,p)>10||p.lot)return false;
 camera({x:mix(p.x,l.x,.43),y:.96,z:mix(p.z,l.z,.43)},.31*cos(PI*u),.33,Math.max(9.7,9.2*H/W),1.71);return true
}
function countyActivity(){
 countyBreeze();
 for(const l of [...countyPools(),L.stadium,L.tailgate,L.routeEight]){
  if(dist(p,l)>104||!visible(l,55))continue;
  if(l.pool)poolMotion(l);
  if(l===L.stadium){
   if(!leagueInTown(l.id))stadiumScore({timer:'Q1',score:[0,0]});
   if(gameCurb({x:l.x+57,z:l.z}))for(let k of [-1,1]){tr(l.x+48*k,l.z-13,-k*PI/2);box(0,.06,0,.12,3.7,.12,'#677073');box(0,2.08,0,2.82,1.65,.145,'#fff2d6');facadeType(0,3.17,.092,'15',1.04,.63,'#293a4d',.21);facadeType(0,2.45,.092,'NO PARKING',2.29,.259,'#c54341',.25)}
   tr();continue
  }
  if(!serviceOpen(l))continue;
  const party=!!deckLive(l),c=parkEnsemble();
  if(party||!l.pool){for(let k=0;k<(party?6:3);k++){
   const x=l.x+[-4.3,-1.97,-3.64,2.1,4.28,3.24][k],z=l.z-1.51+sin(k*1.82)*1.83;if(dist(p,{x,z})<1||!visible({x,z},2)||people().some(a=>a.where===l.id&&dist(a,{x,z})<.89))continue;
   const a=c[(k+2)%c.length],f=l.pool?{...a,look:70+k%4,shoes:5}:a;
   humanoid(f,x,z,(k<3?1:-1)*PI*.51,k+worldTime,0,.057,1,party?'dance':k===1?'wave':'talk',dist(p,l)>36)
  }}
 }
 const f=localAt();if(f&&!f.inside){const l=L[f.id];tr(l.x,l.z);ring(0,.097,0,2.16+.092*cos(worldTime*2),.083,'#ffbd65',30,.6);tr()}
}
