// Events share one calendar with venue hours, city schedules and the player.
const nightSets=[
 ['liveHall','Monday open mic','Acoustic soul','luz','Music',2],['lyric','Swing lesson & social','Big band','grace','Dance',1],['club','Local DJs','House & disco','kai','Music',4],['liveHall','Country two-step','West Yards country','mateo','Dance',1],['club','Friday night lights','After-game dance party','miles','Sports',4],['liveHall','Rivet block party','Live rhythm & blues','robin','Music',2],['lyric','Sunday vinyl swap','Slow jams','nina','Music',3]
];
const collegeNights=[['tide','Porch sessions','Acoustic showcase','mina','Music',1],['cedar','Westgate pep rally','Team colors & campus spirit','dante','Sports',2],['star','Starlight social','Indie dance night','zuri','Dance',3],['bay','The long table','Potluck & community kitchen','theo','Cooking',1],['commons','Union game night','Study break & board games','remy','Games',2]];
const nightKey=f=>'rsvp_'+p.id+'_'+f.id;
const goingTonight=f=>G.cool[nightKey(f)]===f.day;
const eventLive=f=>!!f&&G.day===f.day&&G.h>=f.at&&G.h<f.end;
function nightsOn(day=G.day,publicOnly=true){
 if(!G?.flags?.socialEvents)return [];
 const week=mod(day-1,7),data=[nightSets[week]];
 if((!publicOnly||enrolled())&&[1,3,4,5].includes(week))data.push(collegeNights[mod(Math.floor((day-1)/7)*4+[1,3,4,5].indexOf(week),collegeNights.length)]);
 return data.map(([key,name,genre,host,like,station],i)=>({day,key,id:i?chapterAddress(key):key,name,genre,host,like,station,at:i?19.5:20,end:i||key==='lyric'?23:24,college:!!i}))
}
function partyAt(l){if(!l||!G?.flags?.socialEvents||G.h<19.5||(!l.chapter&&l.template!=='club'&&l!==L.commons))return null;return nightsOn(G.day,false).find(n=>n.id===l.id&&eventLive(n))}
function groupDance(a){if(!a||a.role==='Staff'||a.moving||a.motion>.15||a===p||speakingWith(a))return false;
 const f=partyAt(L[p.lot]);if(f)return !['Cooking','Games'].includes(f.like)&&a.f.personality[1]>=4;
 if(G.party?.guests.includes(a.id)&&p.lot===homeId())return G.party.theme==='music';return L[p.lot]?.template==='club'&&a.f.personality[1]>=4
}
function eveningStop(a,d){
 if(!G.flags.lifeSimSchedules||G.h<17||d.guard||d.id==='vance'||!a.f||a.bio?.ill>3||a.need?.energy<9)return '';
 if(G.flags.socialEvents&&G.h>=19.5){for(const f of nightsOn(G.day,false)){
  if(!eventLive(f)||!openSlot(a,now(),.25)||f.college&&!d.student)continue;
  const roll=mod(d.i*13+G.seed+G.day*7,17),join=roll<2+(a.f.likes.includes(f.like)?4:0)+(a.f.personality[1]>6?2:0);
  if(f.host===d.id||join&&a.bio.battery>=22)return f.id
 }}
 if(!d.student||G.h>22.7||schoolDay()&&G.h<19.5)return '';
 if(mod(G.day-1,7)===1||mod(G.day-1,7)===3||mod(G.day-1,7)===5){const k=({mina:'tide',theo:'bay',dante:'cedar',zuri:'star',remy:'commons'})[a.id];if(k&&chapterMatches(k,a.f))return chapterAddress(k)}return ''
}
function partyFriend(f){const a=G.people[f.host];return a&&!unavailable(a)&&a!==p&&!G.house.includes(a.id)&&!a.ward&&!a.dead&&!a.ride&&!meetingPlace(a)&&!isSceneActor(a)&&!(a.visit>now())?a:null}
function eveningClock(){
 if(!playing||watching||!G.flags.socialEvents||G.h<15||G.h>=23.93||G.over)return;
 const key='events_'+p.id;const slot=G.day*4+(G.h<19.5?0:G.h<20?1:2);if(G.cool[key]===slot)return;G.cool[key]=slot;
 for(const f of nightsOn()){
  const host=partyFriend(f),r=host&&G.rels[[p.id,host.id].sort().join(':')];
  if(!eventLive(f)&&G.h<19.5&&host&&r?.met&&r.trust>=23&&!r.muted&&!r.justFriendsOnly&&!(r.giveSpace>now())&&G.flags.approaches&&p.f.pace!=='quiet'&&!focusOnPhone())msg(host.f.name,'I’m hosting '+f.name+' at '+L[f.id].n+' from '+clock(f.at)+'. If you feel like coming, take a look at After Hours.');
  if(eventLive(f)&&G.h<f.at+.08){if(goingTonight(f))toast(f.name+' has started · '+L[f.id].n);if(p.lot===f.id&&!p.q.length)syncNPCs()}
 }
}
function nightLink(){return G.flags.socialEvents?tile('music','After Hours','Find a party, live music or a social',()=>launchDownload('After Hours')):''}
function nightService(l){
 if(l.id===homeId())return homePartyLinks();if(!G.flags.socialEvents)return '';
 const f=partyAt(l)||nightsOn().find(f=>f.id===l.id&&f.end>G.h);
 return tile('music',f?f.name:'After Hours',f?f.genre+' · '+clock(f.at)+'–'+clock(f.end):'Live music & upcoming nights',()=>show('afterHours',{id:l.id}),eventLive(f)?tag('Live','good'):'')
}
function nightHeader(title,sub,kind=''){
 return `<div class="night-hero ${kind}"><small>${esc(sub)}</small><strong>${esc(title)}</strong><div aria-hidden="true">${Array.from({length:36},(_,i)=>`<i style="--v:${Math.round(40+29*sin(i*.59)+13*sin(i*1.97))}%"></i>`).join('')}</div></div>`
}
function nightCard(f){
 const l=L[f.id],here=p.lot===f.id,live=eventLive(f),book=goingTonight(f),host=partyFriend(f),at=(f.day-1)*24+f.at;
 const together=live&&here&&serviceOpen(l)&&!G.access?.forced;
 let s=`<article class="box night-card" style="--house:${l.col}"><div class="between"><b>${f.name}</b>${tag(live?'Happening now':days[mod(f.day-1,7)],live?'good':'gold')}</div><p>${f.genre}<br><strong>${l.n} · ${clock(f.at)}–${f.end===24?'00:00':clock(f.end)}</strong></p><small>${host&&(!live||host.where===f.id)?'Hosted by '+esc(host.f.name):'Resident hosts'} · ${f.college?'Students':'Open to everyone'} · Free</small>`;
 if(together)s+=`<div class="stack night-do">${eventActions(f)}</div>`;
 else{s+='<div class="actions">'+(here?'':btn('Find venue',()=>openMap(f.id),'primary grow',false,'pin'));
  if(!live){s+=btn(book?'Remove RSVP':'RSVP',()=>{const key=nightKey(f);if(book)delete G.cool[key];else G.cool[key]=f.day;saveTimer=39;redraw(true)},book?'selected':'',false,book?'check':'calendar');if(at>now())s+=btn('Wait',()=>waitForTime(at-now(),{key:'night',label:f.name,l}),'',!canWaitHere(),'clock')}
  s+='</div>'
 }
 return s+'</article>'
}
V.afterHours=o=>{
 const on=G.flags.socialEvents,day=cl(o.day||G.day,G.day,G.day+3),list=nightsOn(day).filter(f=>day!==G.day||G.h<f.end).sort((a,b)=>Number(b.id===o.id||b.id===p.lot)-Number(a.id===o.id||a.id===p.lot));
 const active=partyAt(L[p.lot]);let b=nightHeader('After Hours',days[(G.day-1)%7]+' · '+clock(G.h)+' / Palmera city');
 if(!on)b+='<p>Neighborhood events are off. Enable them in Simulation settings to see the calendar.</p>';
 else b+=tabs(Object.fromEntries([0,1,2,3].map(i=>[G.day+i,i?days[(G.day+i-1)%7].slice(0,3):'Tonight'])),String(day),k=>{o.day=+k;redraw()})+`<div class="stack night-cards">${list.map(nightCard).join('')||'<p>That’s it for tonight. Check the next day for more events.</p>'}</div>`;
 if(active)b+=safetyBrief()+`<div class="actions">${btn('Safety & support',()=>show('support'),'grow',false,'heart')}${btn('Find a ride',()=>openRides('share'),'grow',!!G.heat,'car')}</div>`;
 return panel('After Hours','Day '+day+' · '+money(G.cash),b,btn('Back',back)+btn('Calendar',()=>show('calendar'),'grow',false,'calendar')+btn('Plans',()=>show('plans'),'grow',false,'chat'),'narrow','music')
};
function crowdAt(){return people().filter(a=>a!==p&&a.lot===p.lot&&!unavailable(a)&&!isOnDuty(a)&&!isSceneActor(a)&&!callerBusy(a)&&interestedInTalking(a))}
const nightScenes={
 dance:['Dance with the group','dance','The DJ is taking requests. What’s next?','A crowd favorite','A local artist','Everyone sings the chorus.','A few people recognize the opening bars.','body'],
 mic:['Join the open mic','speaking','Someone asks to join you.','Share the mic','Play a duet','A new voice carries the chorus.','The room claps along.','art'],
 kitchen:['Share a plate','meal','Someone brought an old family recipe.','Ask for the story','Offer to help','It goes back three generations.','The kitchen is a little quieter.','cooking'],
 quiet:['Take a breather','breathe','Someone at the edge of the group looks overwhelmed.','Offer company','Offer space','You talk quietly until they feel ready.','A nod of thanks. They know where to find you.','social'],
 game:['Play a team game','duet','Two guests have never played before.','Start with a demo','Team up','They get it on the second try.','Nobody has to sit out.','logic'],
 care:['Check in with the group','speaking','A guest says someone won’t leave them alone. What do they want?','Ask what would help','Offer the host’s help','They’d like company. You sit together.','They agree. The host makes time to listen.','social']
};
function eventActions(f){
 const first=f.like==='Cooking'?'kitchen':f.like==='Games'?'game':f.like==='Music'?'mic':'dance';
 const options=[first,first==='dance'?'mic':first==='game'?'kitchen':'dance','quiet'];if(G.flags.biasStories&&G.flags.streetLife)options.push('care');
 let s='';for(const k of options){let v=nightScenes[k],h=k==='quiet'||k==='care'?.25:.5,used=G.cool['host_'+f.id+k]===G.day;
  s+=tile(k==='quiet'?'calm':k==='care'?'heart':k==='kitchen'?'food':k==='game'?'people':'music',v[0],used?'Done tonight':G.h+h>f.end?'Wrapping up':spanLabel(h)+' · '+SKILLS[v[7]],()=>nightActivity(f,k,h),used?tag('✓','good'):'',used||!!G.heat||!!p.q.length||G.h+h>f.end||deciding())}
 const friends=crowdAt();if(friends.length)s+=`<h3>At the party</h3><div class="flex">${friends.map(a=>btn(esc(shortName(a)),()=>show('talk',{id:a.id}),'small',false,'chat')).join('')}</div>`;
 return s
}
function nightActivity(f,k,h){
 const home=!!f.home,key='host_'+f.id+k,active=()=>p.lot===f.id&&!G.access?.forced&&G.cool[key]!==G.day&&(home?!!G.party:eventLive(f));
 if(!active()||G.h+h>f.end||p.q.length||deciding())return;
 const [label,motion,detail,one,two,left,right,sk]=nightScenes[k],friend=crowdAt().find(a=>a.id===f.host)||crowdAt()[0];
 const v={title:label,category:'socialNight',speaker:friend?shortName(friend):'Group host',actor:friend,seconds:11,parts:['Join the group',label,'Catch up'],motions:['speaking',motion,motion],detail,choice:[one,two],replies:[left,right]};
 const station=closestFixture(({dance:['disco','stereo'],mic:['stage','piano','speakers'],kitchen:['table','counter'],game:['table','sofa'],quiet:['sofa'],care:['sofa']})[k]);
 guardTime(h,()=>{if(!active())return;if(k==='dance'||k==='mic')Sound.listen(f.station);livedStep(motion,label,h,0,station,v,()=>{
  if(p.lot!==f.id||G.cool[key]===f.day)return;G.cool[key]=f.day;
  const dance=k==='dance',care=k==='quiet'||k==='care';changeNeed({social:care?12:26,fun:care?9:34,food:k==='kitchen'?26:0,water:dance?-8:0,energy:dance?-7:care?4:-2});skill(sk,.22);stress(care?-14:-6);
  if(dance){p.bio.load=cl(p.bio.load+7,0,100);recordExercise('Social dance',h,1)}if(k==='care')G.cool['circle_'+p.id]=now()+2;
  if(home&&G.party){G.party.score+=k==='kitchen'?17:12;G.room.clean=cl(G.room.clean-4,0,100)}
  for(const a of crowdAt().slice(0,6)){
   const r=relation(a.id);if(a!==friend&&!r.met)continue;changeRel(a,a===friend?5:2);changeNeed({social:17,fun:14},a);stress(care?-10:-3,a);if(a===friend)recallMoment(a,label+' · '+f.name)
  }
  moodlet(care?'calm':'happy',v.answer==null?'A little time together.':v.replies[v.answer],4,31);saveTimer=39;banner(label,f.name+' · '+SKILLS[sk])
 })},'night')
}
function inviteOptions(){return people().filter(a=>a!==p&&!G.house.includes(a.id)&&!unavailable(a)&&!isOnDuty(a)&&!isSceneActor(a)&&!callerBusy(a)&&!meetingPlace(a)&&relation(a.id).trust>=20&&interestedInTalking(a)&&a.bio.battery>10).sort((a,b)=>relation(b.id).trust-relation(a.id).trust)}
const partyThemes={supper:'Potluck',music:'Dance party',games:'Game night'};
function restoreSocialNight(g,q){
 if(!q||!Number.isFinite(q.until)||q.until<=(g.day-1)*24+g.h||q.until>(g.day-1)*24+g.h+4.2)return null;
 const list=[...new Set(arr(q.guests))].filter(id=>own(g.people,id)&&!g.house.includes(id)&&!g.people[id].dead).slice(0,5);
 if(!list.length)return null;
 for(let i=0;i<list.length;i++){const a=g.people[list[i]];a.visit=q.until;a.lot=g.property.home;a.where='';if(!isFinite(a.x+a.z)||abs(a.x)>8||abs(a.z)>7)Object.assign(a,{x:i-2,z:2.8})}
 return {theme:valid(q.theme,Object.keys(partyThemes),'supper'),guests:list,score:num(q.score,0,0,500),until:q.until}
}
V.inviteList=o=>{
 const list=inviteOptions(),ids=o.picked,active=ids.filter(id=>list.some(a=>a.id===id));
 const b=nightHeader(partyThemes[o.theme],homeLot().n)+tabs(partyThemes,o.theme,k=>{o.theme=k;redraw()})+'<p>Invite up to five friends with 20 trust. Work, health, boundaries and previous plans affect who can come.</p>'+`<div class="stack">${list.map(a=>{const sel=ids.includes(a.id);return tile('people',esc(a.f.name),esc(a.f.likes.slice(0,2).join(' & ')||'Happy to catch up'),()=>{if(sel)ids.splice(ids.indexOf(a.id),1);else ids.push(a.id);redraw(true)},tag(sel?'Invited':'Invite',sel?'good':''),!sel&&ids.length===5)}).join('')||'<p>No friends are free right now.</p>'}</div>`;
 return panel('Guest list','4 hours · $65 · '+money(G.cash),b,btn('Back',back)+btn('Host · '+active.length+' / 5',()=>hostFriends(active,o.theme),'primary grow',!active.length||G.cash<65||!!p.q.length||!!G.party||p.lot!==homeId()),'narrow','people')
};
function hostFriends(ids,theme){
 guardTime(4,()=>{
  const friends=inviteOptions().filter(a=>ids.includes(a.id));if(p.lot!==homeId()||G.party||!friends.length||p.q.length||!spend(65,'House party'))return;
  const prep=G.room.fs.filter(f=>f.condition>0&&({music:['stereo','speakers','piano'],games:['chess','tv','arcade'],supper:['table','stove','counter']})[theme].includes(f.k)).length;
  G.party={until:now()+4,theme,score:11+friends.length*4+Math.min(3,prep)*3+(G.room.clean>75?4:0),guests:friends.map(a=>a.id)};
  friends.forEach((a,i)=>{Object.assign(a,{lot:homeId(),visit:G.party.until,where:'',seated:false,path:null,target:null,flavor:'Party guest'});Object.assign(a,guestPosition('Visitor',(i-2)*1.73,2,homeId()));a.anchor=coords(a)});
  if(theme==='music')Sound.listen(4);saveTimer=37;closeAll();banner(partyThemes[theme],'Use House party to join the group · four hours')
 })
}
function homePartyLinks(){return G.party?tile('people',partyThemes[G.party.theme]||'House party',G.party.guests.length+' guests · '+spanLabel(Math.max(0,G.party.until-now()))+' together',()=>show('hostNight')):''}
V.hostNight=()=>{
 const h=G.party;if(!h||p.lot!==homeId())return V.house({tab:'home'});
 const f={home:true,day:G.day,id:homeId(),at:0,end:G.h+h.until-now(),name:partyThemes[h.theme],host:h.guests[0],like:h.theme==='supper'?'Cooking':h.theme==='music'?'Dance':'Games',station:4};
 return panel(f.name,spanLabel(h.until-now())+' left · '+h.guests.length+' guests',nightHeader('House party',homeLot().n)+bar('Party score',h.score,'var(--gold)',Math.round(h.score))+`<div class="stack">${eventActions(f)}</div>`,btn('Back',back)+btn('End party',()=>{endParty();closeAll()},'grow'),'narrow','people')
};
