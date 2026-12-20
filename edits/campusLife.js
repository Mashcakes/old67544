// University directory and district walking links. A walk costs simulated
// time and stamina; it never admits a visitor into a restricted building.
function campusMinutes(l){return Math.ceil(1+dist(outside(),l)/65)}
function crossCampus(id,quiet=false){
 const dest=L[id];if(!dest?.campus||!inCampusBounds()||!canTravel()||p.ride||G.accident)return false;
 if(p.lot===id)return true;
 const mins=campusMinutes(dest);
 if(p.lot)exitLot();else closeAll();
 advance(mins/60);p.bio.stamina=Math.max(0,p.bio.stamina-mins*.4);p.q=[];walkTarget=null;
 Object.assign(p,freeFoot(dest.entry||dest));p.a=camYaw=dest.v<0?PI:0;G.pin=null;camPitch=.18;camZoom=1;hudTimer=0;
 if(!G.visited.includes(id))G.visited.push(id);
 if(dest.entry&&serviceOpen(dest)){enterLot(id);if(quiet)$('banner').classList.remove('show');return p.lot===id}
 if(dest.entry)show('place',{id});else{syncNPCs(true);toast('Walked to '+dest.n+' · '+mins+' min');show('sports',{id})}
 return false
}
function campusStop(id){return p.lot===id||!p.lot&&distanceToLot(p,L[id])<5}
function residence(l){
 const u=G.uni,rent=dormRates[l.id],active=holdsKey(l.id),other=!!u?.room&&u.room!==l.id&&holdsKey(u.room);
 let subtitle=!u||u.grad&&!active?'Enrolled students only':other?'You already have a room at '+L[u.room].n+'.':active?'Room key valid until Day '+(1+Math.floor(u.until/24))+' at '+clock(u.until)+'.':'A key gives you 24-hour access, a bed, desk and kitchen.';
 return `<div class="residence"><div class="between"><strong>${l.id==='juniper'?'Shared room':'Studio room'}</strong>${tag(money(rent)+' / day','gold')}</div><p>${subtitle}</p>${u&&!u.grad&&!other?btn((active?'Extend':'Book')+' 3 days · '+money(rent*3),()=>rentRoom(l),'fill',!!G.heat||G.cash<rent*3,'home'):!u?btn('Admissions',()=>show('uni',{}),'fill',false,'book'):''}</div>`
}
function rentRoom(l){
 const u=G.uni;if(!u||u.grad||G.heat||!l.dorm||u.room!==l.id&&holdsKey(u.room))return;
 let cost=dormRates[l.id]*3;if(!spend(cost,l.n+' · 3 days'))return;
 u.until=(holdsKey(l.id)?u.until:now())+72;u.room=l.id;
 if(l.id===p.lot)G.access={id:l.id,forced:false,invited:false};
 campusLog(u,'Checked into '+l.n+' through day '+(1+Math.floor(u.until/24))+'.');msg('Residential life',l.n+' · Your room key expires on Day '+(1+Math.floor(u.until/24))+' at '+clock(u.until)+'.');toast('Room booked. Your key is active.','var(--green)');redraw(true)
}
function campusServices(l,inside){
 let opts='',u=G.uni,id=l.id,near=inside||id in sportNames;
 if(l.dorm)opts+=residence(l);
 if(near&&serviceOpen(l)){
  if(l.dorm&&holdsKey(id)){
   opts+=tile('moon','Sleep here','8h · recover energy & stamina',()=>queueFurn(roomFurniture().findIndex(f=>f.k.startsWith('bed'))));
   opts+=tile('food','Make breakfast','$5 · 20 min',()=>simpleActivity('Dorm breakfast',5,.33,{food:50,water:22},'content','cooking',()=>p.bio.nutrition=cl(p.bio.nutrition+14,0,100)));
  }
  if(id==='commons'){
   opts+=tile('food','Dining hall','$8 · hot student meal · 30 min',()=>simpleActivity('Shared lunch',8,.5,{food:73,water:31,social:16},'happy','social',()=>{p.bio.nutrition=cl(p.bio.nutrition+25,0,100);for(let a of activeStudents())changeRel(a,3)}));
   opts+=tile('job','Staff the union','2h · $64 · one shift per day',()=>{u.campusShift=G.day;simpleActivity('Campus shift',0,2,{energy:-12,fun:-3,social:13},'focused','social',()=>pay(64,'Work study'))},'',!u||u.campusShift===G.day||G.h>21.05);
   opts+=tile('people','Student societies','Clubs, friends & projects',()=>show('uni',{tab:'society'}))
  }
  if(id==='fieldhouse'||sportNames[id])opts+=tile('trophy','Westgate Athletics','Practice or play a match',()=>show('sports',{id}));
  if(!sportNames[id]&&id!=='college')opts+=tile('book','Classes & grades','University portal',()=>show('uni',{}));
  if(u&&['stacks','juniper','mariner','labs','arts'].includes(id))opts+=tile('book','Review course notes','1h · increase preparation',studyCourse,'',u.grad||u.prep>96);
  if(id==='stacks')opts+=tile('job','Tutor a student','1h · $52 · requires 12 credits',()=>{G.cool.tutor=G.day;simpleActivity('Peer tutoring',0,1,{energy:-6,social:14},'focused','logic',()=>{pay(52,'Peer tutoring');u.standing=cl(u.standing+3,0,100)})},'',!u||u.credits<12||G.cool.tutor===G.day)
 }
 return `<div class="stack local-services">${opts}${tile('map','Campus directory','Walk to another building',()=>show('campus',{id}))}</div>`
}
function campusMap(selected){
 const group=[['juniper','mariner'],['pitch','court'],['fieldhouse','stacks'],['labs','commons'],['arts','college']];
 let labels=group.map((r,k)=>`${k===3?'<div class="campus-road">College Avenue</div>':''}<div class="campus-row">${r.map(id=>{
  let l=L[id],where=campusStop(id),active=selected===l;
  return `<button ${action(()=>{current().arg.id=id;redraw(true)})} class="plot ${l.dorm?'housing':sportNames[id]?'grounds':''} ${active?'is-here':''}" aria-pressed="${active}">${ic(l.dorm?'home':sportNames[id]||id==='fieldhouse'?'trophy':id==='commons'?'people':'book',16)}<span>${l.short}<small>${where?'You are here':l.dorm?l.n:id==='college'?'Admissions':l.id==='arts'?'Seminars':l.id==='labs'?'Evening classes':l.id==='commons'?'Student dining':sportNames[id]?'Team sports':l.id==='stacks'?'Study & tutor':'Practice'}</small></span></button>`
 }).join('')}</div>`).join('');
 return `<div class="campus-plan"><div class="between"><strong><i>W</i> WESTGATE</strong><small>↑ N</small></div>${labels}</div>`
}
V.campus=o=>{
 let u=G.uni,l=L[o.id]?.campus?L[o.id]:L[p.lot]?.campus?L[p.lot]:L.college,here=campusStop(l.id),walking=inCampusBounds()&&!p.ride;
 let at=people().filter(a=>a!==p&&a.where===l.id&&!a.ward&&!a.down&&!a.ride);
 let actions=here?btn(p.lot===l.id?'Services':sportNames[l.id]?'Athletics':'Visit',()=>sportNames[l.id]?show('sports',{id:l.id}):show('place',{id:l.id}),'primary grow',false,'right'):walking?btn('Walk · '+campusMinutes(l)+' min',()=>crossCampus(l.id),'primary grow',!canTravel()||!!G.accident,'pin'):btn('Travel',()=>openMap(l.id),'primary grow',false,'car');
 return panel('Campus','Westgate University · '+days[mod(G.day-1,7)]+' '+clock(G.h),`<div class="cols campus-directory">${campusMap(l)}<div class="campus-stop"><small>${esc(hoursLabel(l))}</small><h2>${l.n}</h2><p>${l.desc}</p><div class="flex">${actions}${btn('GPS',()=>pinLocation(l),'',false,'pin')}${btn('Map',()=>openMap(l.id),'',false,'map')}</div>${l.dorm?residence(l):''}${at.length?`<hr><h3>Here now</h3><div class="flex">${at.map(a=>btn(esc(a.f.name),()=>show('contact',{id:a.id}),'small')).join('')}</div>`:''}${!l.dorm?`<hr><h3>Weekday classes</h3>${classTimes.map(([k,n,from,to],i)=>choice(n,L[classHalls[i]].short+' · '+clock(from),()=>{o.id=classHalls[i];redraw(true)})).join('')}`:''}</div></div>`,btn('Back',back)+btn('Sports',()=>show('sports',{}),'',false,'trophy')+btn(u?'University':'Enroll',()=>show('uni',{}),'primary',false,'book'),'academic','map')
};
function sportReady(){return readiness()>=33&&p.hp>=55&&p.bio.injury<9&&p.need.energy>22&&p.need.water>15}
function matchDay(){return [0,2,4].includes(mod(G.day-1,7))}
function sportsHere(id){return !p.ride&&(p.lot==='fieldhouse'&&serviceOpen(L[p.lot])||!p.lot&&dist(p,L[id])<16)}
function teamSign(id){let u=G.uni;if(!u||u.grad)return;
 let sign=()=>{if(u.team){u.teamwork=20;u.form=16;u.wins=0;u.ties=0;u.losses=0;u.lastGame=''}u.team=id;campusLog(u,'Joined the '+sportNames[id]+' team.');msg('Coach Rivera','Welcome to Westgate '+sportNames[id]+'. Meet at the fieldhouse or at practice. Match days: Monday, Wednesday, Friday at 15:00.');toast('Welcome to the team!','var(--green)');redraw(true)};
 if(u.team&&u.team!==id)confirmBox('Change teams?','You will leave the '+sportNames[u.team]+' team and reset your season record.',()=>{back();sign()},'Switch');else sign()
}
function nextMatchHours(){for(let d=0;d<=7;d++)if([0,2,4].includes(mod(G.day+d-1,7))&&(d||G.h<15))return d*24+15-G.h;return 0}
function sportSession(id,league=false){
 if(!sportReady()||!sportsHere(id)||!canTravel())return;
 const u=G.uni,team=u?.team===id,ball=id==='court';let condition=readiness(),level=cl((league?5.1:3.8)-(p.skills.body*.13+(condition-55)*.017+(team?u.form*.009:0)),1,5.6),rival=pick(['Northgate','Harbor City','Orchard Hill','Coral Bluffs']);
 startTiming((league?'Westgate vs. '+rival:'Practice')+' · '+sportNames[id],ball?'Time each free throw as the ball leaves your hand.':'Place each penalty kick in the green window.',league?5:3,level,(hits,total)=>{
  if(league)u.played=G.day;
  let friends=studentList().filter(a=>a.f.likes.includes('Sports')||relation(a.id).trust>24).slice(0,3);
  if(team){if(!league)u.trained=G.day;u.form=cl(u.form+4+hits*2,0,100);u.teamwork=cl(u.teamwork+friends.length+hits,0,100);for(let a of friends)changeRel(a,2+hits)}
  const over=p.bio.load>68||p.bio.sore>3;
  if(G.flags.biology){p.bio.load=cl(p.bio.load+(league?36:19),0,100);p.bio.fitness=cl(p.bio.fitness+4,0,100);p.bio.sore+=league?2.65:1.3;if(over&&Math.random()<.21){p.bio.injury+=4;msg('Westgate Athletics','Muscle strain. Rest before returning to practice.')}}
  wish('exercise');skill('body',.42+hits*.1);changeNeed({water:-16,energy:league?-19:-11,hygiene:-21,social:17,fun:14});
  let result='Practice complete',line=hits+'/'+total+' attempts · Fitness +4';
  if(league){let score=hits+Math.round((u.teamwork+u.form)*.011+rnd(.1,.9)),away=Math.floor(rnd(1,6));u[score>away?'wins':score<away?'losses':'ties']++;let win=score>away;
   u.standing=cl(u.standing+(win?7:2),0,100);result=score===away?'Draw':win?'Westgate wins':rival+' wins';line='Westgate '+score+' – '+away+' '+rival;u.lastGame=line;
   if(win&&u.wins%3===0){pay(120,'Athletics grant');msg('Coach Rivera','Three more wins! Your sports grant was approved: $120.')}
  }
  if(team)campusLog(u,result+' · '+line);advance(league?1.5:.75);moodlet(result.endsWith('wins')&&result!=='Westgate wins'?'sad':'energized',line,4,48,p,true);banner(result,line);if(!G.over)show('sports',{id})
 })
}
V.sports=o=>{
 let u=G.uni,id=own(sportNames,o.id)?o.id:u?.team||'court',team=u?.team===id,here=sportsHere(id),canStart=here&&canTravel()&&G.h>=6&&G.h<21.2&&sportReady(),live=matchDay()&&G.h>=15&&G.h<19.5&&u?.played!==G.day;
 let info=`<div class="between"><b>${L[id].n}</b>${tag(here?'On site':Math.round(dist(outside(),L[id]))+' m','gold')}</div><div class="stats">${stat('Readiness',Math.round(readiness())+'%')}${stat('Fitness',Math.round(p.bio.fitness))}${stat('Exertion',Math.round(p.bio.load)+'%')}</div>`;
 let travel=here?'':inCampusBounds()&&!p.ride?btn('Walk to '+L[id].n,()=>crossCampus(id),'fill primary',!canTravel(),'pin'):btn('Find '+L[id].n,()=>openMap(id),'primary fill',false,'map');
 return panel('Athletics','Westgate University · '+days[mod(G.day-1,7)]+' '+clock(G.h),tabs(sportNames,id,x=>{o.id=x;redraw()})+info+travel+`<div class="note sport-note">${!sportReady()?'Not fit to play today. Drink water, rest and let injuries heal.':p.bio.load>68||p.bio.sore>3?'Your muscles need rest. Pushing through may cause a strain.':'Practice from 06:00 to 21:00 at the fieldhouse or on the grounds. Team matches on Mon, Wed and Fri, 15:00–19:30.'}</div><div class="stack">${tile('body',team&&u.trained===G.day?'Practiced today':'Practice · 45 min',id==='court'?'Free throws · 3 rounds':'Penalty kicks · 3 rounds',()=>sportSession(id),'',!canStart||team&&u.trained===G.day)}${!team?tile('people',!u?'Enroll to join the team':'Join '+sportNames[id],u?.grad?'Students only':'Free registration · one team at a time',()=>u?teamSign(id):show('uni',{}),'',!!u?.grad):''}</div>`+(team?`<hr><div class="between"><b>Season record</b>${tag(u.wins+' W · '+u.ties+' D · '+u.losses+' L')}</div>${bar('Teamwork',u.teamwork)}${bar('Form',u.form)}<p>${esc(u.lastGame||'Every third win earns a $120 athletics grant.')}</p>${live?btn('Play match · 90 min',()=>sportSession(id,true),'fill primary',!canStart||u.grad,'trophy'):btn('Wait for match · '+Math.ceil(nextMatchHours())+'h',()=>confirmBox('Wait for next match?','Time passes without resting. Your needs, bills, reporting and classes still apply.',()=>{let h=nextMatchHours();closeAll();advance(h+.001);if(!G.over)show('sports',{id})},'Wait'),'fill',!here||!canTravel()||u.grad,'clock')}`:''),btn('Back',back)+btn('Campus',()=>show('campus',{id}),'',false,'map'),'narrow','trophy')
};