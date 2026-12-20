// Weekly Palmera elections. The development fund is separate from both the
// household wallet and the existing community services budget.
const cityPolicy={
 transit:['Free city buses','Bus fares are covered this term. Taxi discounts still require a pass.','Travel'],
 housing:['Utility credit','Save up to $12 each night on household bills.','Nature'],
 trade:['Main Street grants','Local shops earn an extra 12% of base income.','Cooking']
};
const grantLots={trackLot:'Track meets',iceParkLot:'Hockey nights',yardsPark:'Farmers market',junctionPark:'Arts district'};
const pollEnd=day=>Math.ceil(day/7)*7;
function readCouncil(g,x={}){
 const end=pollEnd(g.day),same=x?.end===end,roster=g.people;
 const official=id=>typeof id==='string'&&own(roster,id)&&!roster[id].dead?id:'';
 const record=(value,max=8)=>arr(value).slice(0,max).map(d=>({id:official(d?.id),name:text(d?.name,'Resident',48),count:int(d?.count,0,0,999),policy:valid(d?.policy,Object.keys(cityPolicy),'transit')}));
 const voter={},runner=same&&g.house.includes(x.runner)?official(x.runner):'';
 if(same)for(const id of g.house)if(official(x.votes?.[id]))voter[id]=x.votes[id];
 return {end,mayor:official(x?.mayor),result:record(x?.result),policy:valid(x?.policy,Object.keys(cityPolicy),''),
  runner,pledge:runner?valid(x.pledge,Object.keys(cityPolicy),'transit'):'',votes:voter,
  talked:runner?[...new Set(arr(x.talked).map(official).filter(Boolean))].slice(0,64):[],
  canvass:runner?int(x.canvass,0,0,5):0,rallied:runner?int(x.rallied):0,desk:int(x?.desk),
  fund:int(x?.fund,0,0,1200),grants:[...new Set(arr(x?.grants).filter(k=>own(grantLots,k)))].slice(0,2),since:int(x?.since)}
}
const hallState=()=>G?.municipal?.ballot;
const ordinance=k=>hallState()?.policy===k;
const cityFare=()=>G.pass>G.day||ordinance('transit');
const meterRate=l=>hallState()?.grants.includes(l.id)?0:l.parking.rate;
const runningForMayor=()=>!!p&&hallState()?.runner===p.id;
const pollsOpen=()=>G.day>=hallState().end-2;
function cityCandidates(){
 const b=hallState(),slate=[],seen=new Set(G.house);
 for(const [policy,ids] of [['transit',['eli','mateo','remy']],['housing',['ivy','grace','nina']],['trade',['june','ray','tessa']]]){
  const a=ids.map(k=>G.people[k]).find(v=>v&&!seen.has(v.id)&&!v.dead&&!detained(v)&&v.f.age>=21);if(!a)continue;
  seen.add(a.id);slate.push({id:a.id,name:a.f.name,policy,count:0})
 }
 if(b.runner&&G.house.includes(b.runner)&&!G.people[b.runner].dead)slate.push({id:b.runner,name:G.people[b.runner].f.name,policy:b.pledge,count:0});
 return slate
}
function grantsReady(b){return !!b.policy&&b.fund>=480&&b.grants.length<2}
function allocateGrant(b,id){if(!grantsReady(b)||!own(grantLots,id)||b.grants.includes(id))return false;b.fund-=480;b.grants.push(id);return true}
function closeElection(){
 const b=hallState(),slate=cityCandidates(),day=G.day;
 if(day<=b.end)return;
 const tally=rng(G.seed^Math.imul(b.end,1868657));tally();
 for(const a of people()){
  if(a.dead||a.f.age<18||!slate.length)continue;
  let vote;
  if(G.house.includes(a.id))vote=slate.find(c=>c.id===b.votes[a.id]);
  else{
   if(tally()>.83&&!b.talked.includes(a.id))continue;
   const pref=DEF[a.id]?.student||a.f.likes.includes('Travel')?'transit':a.purse<45||a.f.likes.includes('Nature')?'housing':'trade';
   let best=-Infinity;
   for(const c of slate){
    const self=c.id===b.runner,rapport=G.rels[[a.id,c.id].sort().join(':')]?.trust||0;
    const n=tally()+Number(c.policy===pref)*.2+Number(c.id===a.id)*.72+cl(rapport/240,-.17,.29)+(self?-.16+.069*b.canvass+cl(G.rep*.003,-.32,.21)+Number(b.talked.includes(a.id))*.46:0);
    if(n>best){vote=c;best=n}
   }
  }
  if(vote)vote.count++
 }
 // A tied vote goes to a public draw, seeded like the fixtures.
 const winner=pickSeed(tally,slate.filter(a=>a.count===Math.max(...slate.map(x=>x.count))));
 const next=readCouncil(G,{end:pollEnd(day),mayor:winner?.id,policy:winner?.policy,result:slate,grants:[],since:day,fund:960});
 G.municipal.ballot=next;
 if(!winner)return;
 const won=winner.id===b.runner;
 if(!won){const ids=Object.keys(grantLots);for(let i=0;i<2;i++)allocateGrant(next,ids.splice(Math.floor(tally(0,ids.length)),1)[0])}
 msg('City Clerk',winner.name+' elected mayor with '+winner.count+' votes. '+cityPolicy[winner.policy][0]+' in effect through day '+next.end+'. '+(won?'Report to City Hall to set the district budget.':'Free parking: '+next.grants.map(id=>L[id].n).join(' and ')+'.'));
 if(won){badge('Elected mayor');moodlet('confident','Elected to serve Palmera',12,62,G.people[winner.id],true)}
 saveTimer=38
}
function electionsLink(){
 const b=hallState(),note=p.id===b.mayor?'Mayor’s office · '+money(b.fund)+' remaining':b.votes[p.id]?'Ballot recorded · results Monday':pollsOpen()?'Polls open through Sunday at 18:00':runningForMayor()?'Your campaign · '+b.talked.length+' conversations':'File to run through Thursday · vote Fri–Sun';
 return tile('file','City elections & planning',note,()=>show('ballot',{tab:p.id===b.mayor?'office':'poll'}))
}
const eligibleVoter=()=>p.f.age>=18&&residentCard().card&&residentCard().address===homeId();
function canDiscussCity(d){return d.known&&!d.phone&&!d.busy&&d.r.met&&!d.r.muted&&d.r.giveSpace<=now()&&runningForMayor()&&!G.house.includes(d.a.id)&&!hallState().talked.includes(d.a.id)}
function neighborhoodReply(d){
 const b=hallState(),a=d.a;if(!canDiscussCity(d))return 'Let’s catch up after the election.';
 b.talked.push(a.id);saveTimer=38;recallMoment(a,'Talked about '+cityPolicy[b.pledge][0].toLowerCase());
 if(d.r.trust<10)return 'I’ll read the ballot myself. Thanks for taking the time to talk.';
 if(DEF[a.id]?.student&&b.pledge!=='transit')return 'That sounds good, but getting to class every day is what really adds up for me.';
 return {housing:'The utility bill was rough this month. I’ll tell my neighbors.',transit:'My sister takes the bus every day. She’d love that.',trade:'I know a few shop owners who could really use that help.'}[b.pledge]
}
function clerkAction(kind,key){
 const b=hallState(),a=residentCard(),office=kind==='office',vote=kind==='vote',run=kind==='file',grant=kind==='grant';
 if(!inGovernment('civicHall')||p.q.length||!eligibleVoter())return toast('Visit City Hall with your current resident ID.');
 const candidate=vote&&cityCandidates().find(c=>c.id===key);
 if(vote&&(!pollsOpen()||b.votes[p.id]||!candidate)||run&&(pollsOpen()||b.runner||p.f.age<21||!own(cityPolicy,key))||office&&(p.id!==b.mayor||b.desk===G.day)||grant&&(b.mayor!==p.id||!grantsReady(b)||b.grants.includes(key)))return;
 if(kind==='rally'&&(!runningForMayor()||G.day===b.rallied||b.canvass>=5))return;
 const title=office?'Mayor’s office hours':vote?'Cast ballot':run?'File candidacy':grant?'District hearing':'Public forum',h=office?1:vote?.15:run?.33:grant?.5:.75;
 if(G.h+h>18)return toast('The clerk closes at 18:00. Allow '+spanLabel(h)+'.');
 const event={title,category:'service',speaker:office?'Constituent':'City Clerk',seconds:vote?5.8:10,parts:['Meet the clerk',title,'Sign the register'],motions:['speaking',vote?'notes':'duet','notes']};
 if(vote||run)event.lines=vote?['Check the names on your ballot.',candidate.name+' · '+cityPolicy[candidate.policy][0],'Thanks for voting.']:['I’ve checked your address.','Your platform: '+cityPolicy[key][0]+'.','Good luck at the polls.'];
 else Object.assign(event,office?{detail:'The queue is getting long. Can someone hear my request?',choice:['Hold a group session','Schedule a follow-up'],replies:['My neighbors came, too. Thank you.','I can make it back this afternoon.']}:grant?{detail:'The meters will be covered for this term. How do we spread the word?',choice:['Talk to local shops','Notify commuters'],replies:['The shop owners will put up a notice.','The bus drivers will let riders know.']}:{detail:'How will your proposal help people who live here?',choice:['Hear their stories','Walk through costs'],replies:['Thanks for giving us a voice.','I’m glad you came prepared.']});
 guardTime(h,()=>livedStep('notes',title,h,0,closestFixture(['desk','counter']),event,()=>{
  if(hallState()!==b||p.lot!=='civicHall')return;
  let note='';
  if(vote){b.votes[p.id]=key;a.voted=G.day;note='Ballot recorded. Results Monday.'}
  else if(run){b.runner=p.id;b.pledge=key;note='Visit forums and talk to residents in town.'}
  else if(grant){if(allocateGrant(b,key))note='Meters covered at '+L[key].n+' through day '+b.end}
  else if(office){b.desk=G.day;note='Constituent requests handled · '+money(pay(132,'Mayor’s office hours'));skill(event.answer?'logic':'social',.41);G.rep=cl(G.rep+2,-100,100)}
  else{b.rallied=G.day;b.canvass++;note='Public forums · '+b.canvass+' / 5';skill(event.answer?'logic':'social',.23);G.rep=cl(G.rep+1,-100,100)}
  saveTimer=38;msg('Palmera City Hall',note);show('ballot',{tab:office||grant?'office':'poll',note})
 }))
}
V.ballot=o=>{
 const b=hallState(),a=residentCard(),tab=o.tab||'poll',here=inGovernment('civicHall'),available=eligibleVoter()&&here&&!p.q.length,mayor=p.id===b.mayor,policy=cityPolicy[b.policy],slate=cityCandidates();
 let html=`<div class="bureau-head" style="--civic:#91bdea"><small>PALMERA · DAY ${G.day} OF ${b.end}</small><strong>${b.mayor?'Mayor '+esc(G.people[b.mayor].f.name):'City Council'}</strong><p>${policy?policy[0]+' · '+policy[1]:'Election week · City Hall 08:00–18:00'}</p></div>`+tabs({poll:'Election',office:'City planning',last:'Results'},tab,n=>{o.tab=n;o.note='';redraw()});
 if(o.note)html+=`<p class="green">${esc(o.note)}</p>`;
 if(tab==='last'){
  const total=b.result.reduce((n,v)=>n+v.count,0);html+=`<h3>${b.since?'Day '+b.since+' · '+total+' ballots':'No results yet'}</h3>`;
  for(const c of [...b.result].sort((x,y)=>y.count-x.count))html+=bar(esc(c.name),c.count/Math.max(1,total)*100,c.id===b.mayor?'#83dfbc':'#89addf',c.count+' votes');
  html+='<p>Residents weigh their priorities, relationships and campaign conversations. Each eligible resident has one vote. Ties go to a draw. Results arrive on Monday.</p>'
 }else{
  if(!eligibleVoter())html+=registryLink('civicHall','Update resident ID','Current address required · age 18+');
  else if(!here)html+=tile('pin','Go to City Hall','In-person service · daily 08:00–18:00',()=>openMap('civicHall'));
  if(tab==='poll'){
   html+=`<h3>${b.votes[p.id]?'Ballot submitted':pollsOpen()?'Choose a mayor':'Vote Friday to Sunday'}</h3><p>File Monday–Thursday. Voting closes Sunday at 18:00. The winner’s policy runs for seven days.</p>`;
   for(const c of slate){const picked=b.votes[p.id]===c.id;html+=`<div class="box"><div class="between"><b>${esc(c.name)}</b>${tag(picked?'Your vote':c.id===b.runner?'Candidate':cityPolicy[c.policy][0],picked?'good':'')}</div><p>${cityPolicy[c.policy][1]}</p>${!b.votes[p.id]&&pollsOpen()?btn('Vote for '+esc(c.name),()=>confirmBox('Submit ballot?',esc(c.name)+' · '+cityPolicy[c.policy][0]+'. Your vote is final.',()=>clerkAction('vote',c.id),'Submit vote'),'fill',!available):''}</div>`}
   if(runningForMayor())html+=`<h3>Your campaign</h3>`+bar('Forums · '+b.canvass+' / 5',b.canvass*20)+`<p>${b.talked.length} conversations. Ask residents about the election via Topics while talking in town.</p>`+btn(b.rallied===G.day?'Forum complete today':'Speak at a forum · 45m',()=>clerkAction('rally'),'fill primary',!available||b.rallied===G.day||b.canvass>=5);
   else if(!pollsOpen()&&!b.runner){o.key??='transit';html+='<h3>Run for mayor</h3>'+select('Platform',o.key,Object.fromEntries(Object.entries(cityPolicy).map(([k,x])=>[k,x[0]])),k=>{o.key=k;redraw(true)})+'<p>'+cityPolicy[o.key][1]+'</p>'+btn(p.f.age<21?'Candidate age · 21+':'File candidacy · 20m',()=>clerkAction('file',o.key),'fill primary',!available||p.f.age<21)}
  }else{
   html+=`<h3>Neighborhood access</h3><p>Each mayor can fund two local lots per term. The city covers general parking until Sunday night. Marked space rules still apply.</p>`+bar('Meter relief budget',100*b.fund/960,'#8ad9d4',money(b.fund));
   for(const [id,n] of Object.entries(grantLots)){
    const funded=b.grants.includes(id),can=mayor&&!funded&&grantsReady(b);
    html+=tile(can?'money':'pin',n,lotName(L[id])+' · '+(funded?'Meters covered':'Standard meters'),()=>can?clerkAction('grant',id):openMap(id),tag(funded?'Funded':can?'$480':'Map',funded?'good':''),can&&!available)
   }
   if(mayor)html+='<h3>Your duties</h3>'+tile('job','Mayor’s office hours',b.desk===G.day?'Completed today':'Hear requests · 1 hour · $132',()=>clerkAction('office'),'',!available||b.desk===G.day)
  }
 }
 return panel('City elections & planning',days[mod(G.day-1,7)]+' · '+clock(G.h),html,btn('Back',back)+btn('City Hall',()=>show('municipal',{id:'civicHall'}),'grow',false,'file'),'narrow','file')
};