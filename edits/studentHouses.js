// A chapter is independent of a degree, a varsity team or a subject society.
// The Student Union is the common in-world gathering place.
const housesOfWestgate={
 tide:['Α','Alpha Tide','Sorority','Peer mentoring & the arts','art','sketch','#c47482'],
 cedar:['Σ','Sigma Cedar','Fraternity','Recreation & youth service','body','exercise','#4985ab'],
 bay:['Δ','Delta Bay','Service fraternity','Community kitchens & mutual aid','cooking','notes','#41867c'],
 star:['Κ','Kappa Star','Sorority','STEM outreach & scholarships','logic','study','#856ca7']
};
function readChapter(v){const s=v||{};return {chapter:own(housesOfWestgate,s.chapter)?s.chapter:'',visited:arr(s.visited).filter(k=>own(housesOfWestgate,k)).slice(0,4),openDay:int(s.openDay),eventDay:int(s.eventDay),serviceDay:int(s.serviceDay),service:int(s.service,0,0,70),study:int(s.study),dues:int(s.dues),lead:!!s.lead,aid:!!s.aid,season:arr(s.season).slice(-6).map(m=>({day:int(m?.day),team:text(m?.team,'Opponent',28),score:int(m?.score,0,0,25),away:int(m?.away,0,0,25)})),seasons:int(s.seasons),cups:int(s.cups),tactics:int(s.tactics),recovery:int(s.recovery),film:int(s.film)}}
const atUnion=()=>enrolled()&&p.lot==='commons'&&counterOpen(L.commons)&&canTravel();
const chapterHere=k=>studentList().filter(a=>mod(DEF[a.id].i,4)===Object.keys(housesOfWestgate).indexOf(k));
function chapterLink(u,compact=false){
 if(!u||u.grad||!enrolled())return '';const k=u.society?.chapter;
 return `<div class="stack student-link">${tile('people',k?housesOfWestgate[k][1]:'Fraternities & sororities',k?'Your chapter · Student Union':'Open houses, service projects and chapter life',()=>show('chapters'),compact?tag('Westgate','gold'):'')}</div>`
}
function chapterDo(k,kind){
 if(!atUnion())return openMap('commons');const u=G.uni,s=u.society,chapter=housesOfWestgate[k],aid=G.cash+G.bank<180;
 const tasks={tour:['Attend open house','duet',.75,0],accept:['Join '+chapter[1],'notes',.5,aid?0:45],mixer:['Evening social','dance',1,0],service:['Service project',chapter[5],1.5,0],study:['Chapter study table','study',1,0],lead:['Mentor a new member','speaking',1,0]};
 const [label,motion,h,fee]=tasks[kind];
 if(kind==='tour'&&(s.chapter||s.openDay===G.day)||kind==='accept'&&(s.chapter||!s.visited.includes(k))||!['tour','accept'].includes(kind)&&s.chapter!==k)return;
 guardTime(h,()=>perform(motion,label,h,fee,()=>{
  if(G.uni!==u||!atUnion()||fee&&!spend(fee,'Chapter dues'))return;
  if(kind==='tour'){s.openDay=G.day;if(!s.visited.includes(k))s.visited.push(k);msg(chapter[1],'Thanks for coming to the open house. Your invitation is in University → Societies.')}
  if(kind==='accept'){s.chapter=k;s.aid=aid;s.dues=fee;s.service=0;s.lead=false;msg(chapter[1],'Welcome! Socials are Tuesdays, Thursdays and Saturdays, 17:00–21:00. Service and study tables are open daily.')}
  if(kind==='mixer'){s.eventDay=G.day;u.teamwork=cl((u.teamwork||0)+3,0,100);skill('social',.33)}
  if(kind==='service'){s.serviceDay=G.day;s.service++;skill(chapter[4],trait('mentor')?.65:.49);G.rep=cl(G.rep+2,-100,100)}
  if(kind==='study'){s.study=G.day;u.prep=cl(u.prep+19,0,100);skill(u.deptSkill,.28)}
  if(kind==='lead'){s.lead=true;pay(80,'Peer mentor bursary');skill('parenting',.46)}
  const members=chapterHere(k).filter(a=>!unavailable(a)&&!silenced(a)&&!isOnDuty(a)&&!relation(a.id).muted&&!(relation(a.id).giveSpace>now()));
  for(const a of members){changeRel(a,(kind==='tour'?4:7)+(trait('mentor')?2:0));relation(a.id).memories++;moodlet('happy','Connected at '+chapter[1]+'.',4,35,a)}
  u.standing=cl(u.standing+(kind==='service'?8:3),0,100);changeNeed({social:20,fun:kind==='mixer'?36:14,energy:-6});campusLog(u,label+' · '+chapter[1]);advance(h);saveTimer=40;banner(label,chapter[1]+' · '+members.length+' peers')
 }))
}
V.chapters=()=>{
 if(!enrolled())return V.uni({});const u=G.uni,s=u.society,home=s.chapter,here=atUnion(),assisted=G.cash+G.bank<180,live=[1,3,5].includes(mod(G.day-1,7))&&G.h>=17&&G.h<21;
 let html=`<p>Chapter activities meet at the Student Union. All four are open to every student, separate from your academic society and team.</p>`;
 if(!here)html+=tile('pin','Find the Student Union',hoursLabel(L.commons),()=>openMap('commons'));
 if(!home)html+=`<div class="note">Visit one open house a day. Accept one invitation in person. One-time dues are $45, waived if cash and savings together are below $180. No initiation tasks.</div>`;
 for(const [k,[mark,n,type,focus,skillName,,,]] of Object.entries(housesOfWestgate)){
  if(home&&home!==k)continue;
  const visited=s.visited.includes(k),color=housesOfWestgate[k][6],members=chapterHere(k);
  html+=`<div class="box chapter-box" style="--society:${color}"><div class="chapter-title"><i>${mark}</i><div><small>${type}</small><strong>${n}</strong></div>${home?tag(s.lead?'Mentor':'Member','good'):visited?tag('Invited','gold'):''}</div><p>${focus} · ${SKILLS[skillName]}</p><div class="flex">${members.map(a=>btn(esc(shortName(a)),()=>show('contact',{id:a.id}),'small',false,'user')).join('')}</div>`;
  if(!home){
   html+=`<div class="actions">${here?visited?btn('Join · '+(assisted?'Dues waived':'$45'),()=>chapterDo(k,'accept'),'primary fill',!assisted&&G.cash<45):btn(s.openDay===G.day?'Next open house tomorrow':'Attend open house · 45 min',()=>chapterDo(k,'tour'),'fill',s.openDay===G.day):btn('Visit Student Union',()=>openMap('commons'),'small fill',false,'map')}</div>`
  }else{
   html+=`<p>${s.aid?'Dues waived':'Dues paid'} · ${s.service} projects · ${Math.floor(u.standing)} standing</p><div class="stack">${tile('people','Chapter social','Tue, Thu, Sat · 17:00–21:00 · 1h',()=>chapterDo(k,'mixer'),'',!here||!live||s.eventDay===G.day)}${tile('heart','Service project','90 min · '+SKILLS[skillName]+' & standing',()=>chapterDo(k,'service'),'',!here||s.serviceDay===G.day)}${tile('book','Study table','1 hour · major practice & prep',()=>chapterDo(k,'study'),'',!here||s.study===G.day)}${s.lead?tag('Peer mentor · bursary awarded','good'):tile('star','Become a peer mentor','3 projects, 55 standing · $80 grant',()=>chapterDo(k,'lead'),'',!here||s.service<3||u.standing<55)}</div><div class="actions">${btn('Leave chapter',()=>confirmBox('Leave '+n+'?','Your service rank will reset. Dues are not refunded.',()=>{s.chapter='';s.visited=[];s.openDay=G.day;s.lead=false;s.service=0;back()},'Leave'),'small')}</div>`
  }
  html+='</div>'
 }
 return panel('Greek life','Westgate University · '+money(G.cash),html,btn('Back',back)+btn('Calendar',()=>show('calendar'),'primary',false,'calendar'),'narrow','people')
};
function resetSeason(u){Object.assign(u.society,{season:[],film:0,tactics:0,recovery:0})}
const varsityEligible=u=>!!u&&!u.grad&&(!u.grades.length||average(u)>=55||u.prep>=60);
const varsityBonus=u=>u.society.tactics>0?1:0;
function recordMatch(u,score,away,rival){
 const s=u.society;if(s.season.length>=6)s.season=[];s.tactics=0;s.season.push({score,away,team:rival,day:G.day});
 if(s.season.length===6){const wins=s.season.filter(m=>m.score>m.away).length;s.seasons++;if(wins>=4){s.cups++;pay(180,'Westgate Cup');badge('Westgate Cup')}
  const t=wins>=4?'Cup winners · $180 team bonus!':'Season complete · '+wins+' wins. Let’s build on it next term.';msg('Coach Rivera',t);campusLog(u,t)
 }
}
function teamExtra(u,id,kind){
 const s=u.society,film=kind==='film';
 if(!enrolled()||u!==G.uni||u.team!==id||s[kind]===G.day||!sportsHere(id)||!canTravel())return;
 perform(film?'notes':'breathe',film?'Review game footage':'Team recovery',.5,0,()=>{
  if(G.uni!==u||s[kind]===G.day)return;s[kind]=G.day;
  if(film){s.tactics=1;u.teamwork=cl(u.teamwork+6,0,100);skill('logic',.28)}
  else{p.bio.load=Math.max(0,p.bio.load-19);p.bio.sore=Math.max(0,p.bio.sore-2);changeNeed({comfort:16,energy:7})}
  advance(.5);saveTimer=39;toast(film?'Next match · +1 team point':'Recovery complete.','var(--green)')
 })
}
function varsityCard(u,id){
 if(!enrolled())return '';const s=u.society,here=sportsHere(id)&&canTravel(),ok=varsityEligible(u),games=s.season;
 return `<div class="box season-box"><div class="between"><b>Westgate Cup</b>${tag(s.cups+' won','gold')}</div><div class="match-slots">${Array.from({length:6},(_,i)=>{const m=games[i];return `<div class="${!m?'':m.score>m.away?'win':'played'}">${m?m.score+'–'+m.away:'G'+(i+1)}</div>`}).join('')}</div><p>Win four of six matches for a $180 grant. ${s.tactics?'Film review · +1 next match.':''}</p>${ok?'':'<div class="note">Raise your average to 55% or reach 60% prep to return to matches.</div>'}<small>Team sessions · 30 min at the fieldhouse or court</small><div class="actions">${btn('Film review',()=>teamExtra(u,id,'film'),'small grow',!here||s.film===G.day||!!s.tactics,'eye')}${btn('Recovery',()=>teamExtra(u,id,'recovery'),'small grow',!here||s.recovery===G.day,'calm')}</div></div>`
}
