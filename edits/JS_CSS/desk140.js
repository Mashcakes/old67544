function link128(school=false){
 const b=teamBook140(school),c=booking128(b),t=trial140(b);
 const line=school&&!enrolled()?b.alum140?'Alumni record · view your referral':'Cheerleading · current Westgate students only':c?c.title+' · '+dayStamp(c.at):t?'Audition · '+dayStamp(t.at):b.offer140?'Your coach sent a roster offer':b.signed?'Cheerleading · training, calls & record':school?'Varsity cheerleading · Fieldhouse auditions':'Adult cheerleading · open auditions at Iron Tide';
 return tile(school?'book':'star',squadName140(b),line,()=>open140(school),tag(school&&!enrolled()?'Students':b.signed?'Roster':b.offer140?'Offer':t?'Booked':'Tryouts',b.signed||t?'good':'gold'))
}
V.cheer140=()=>panel('Cheerleading','Recruitment & team notices',`<div class="notice140"><h3>City squad</h3>${link128()}<p>Paid appearances, competitions and coaching. Ages 18+. Apply through Palmera Pulse on PalmeraNet or visit Iron Tide Gym.</p><h3>College squad</h3>${link128(true)}<p>Student assignments, community outreach and the Varsity Cup. Look for Westgate Spirit in Student Union or on Westgate.edu.</p></div>`,btn('Back',back,'grow')+btn('Calendar',()=>show('calendar'),'grow',false,'calendar'),'narrow','star');
function closedWest140(b){
 return panel('Westgate Spirit','Student programs',`<div class="box"><b>${b.alum140?'Westgate alumni':'Enrollment required'}</b><p>${b.alum140?'Your place ended at graduation. Your coach referred you to Palmera Pulse, where your training counts toward auditions.':'Only active Westgate University students can apply, rehearse and perform for this squad.'}</p></div>`+(b.alum140?log128(b):btn(G.uni?.grad?'View academic record':'Westgate admissions',()=>show('uni'),'primary fill',false,'book'))+'<h3>Open to the community</h3>'+link128(),btn('Back',back,'grow'),'narrow spirit128','book')
}
function chantBoard140(b,c){
 const score=phaseAt(c.f,.5).score,show=c.at-now()<=.5001;
 return `<div class="chant140"><b>${show?esc(c.f.names[0])+' '+score[0]+' – '+score[1]+' '+esc(c.f.names[1]):'Sideline call'}</b><p>${show?'Halftime · '+['trailing','tied','leading'][readCrowd140(score)]+'. ':'Check the halftime score at call time. '}Rally when behind, Echo when level or Victory when ahead. Your choice sets the third eight-count.</p>${tabs(Object.fromEntries(chants140.map((v,i)=>[i,v.name])),String(b.chant140),x=>{b.chant140=+x;saveTimer=38;redraw(true)})}</div>`
}
function recruitBoard140(b,o){
 const loc=hall140(b),name=L[loc].n,school=b.school140,hold=hold140(b),at=trainingFloor128()===loc;
 if(b.signed)return (hold?`<div class="note">${hold}</div>`:'')+(!b.roster140?`<div class="box"><b>Alternate roster</b><p>Meet the team inside ${name}. Score 50 in your first rehearsal to take a call.</p></div>`:'');
 const body=(title,info,actions='')=>`<article class="next128 recruit140"><small>${coach140(b)} · ${name}</small><b>${title}</b><p>${info}</p>${actions}</article>`;
 const release=btn(b.offer140?'Decline':'Cancel audition',()=>release140(b),'small');
 if(hold)return body('Registration on hold',hold,b.trial140||b.offer140?release:school?btn('Student portal',()=>show('uni'),'small'):btn('Squad notices',()=>show('cheer140'),'small'));
 if(b.offer140)return body('You made the cut',floors128[b.role]+' · '+(school?'Student service, unpaid. Maintain academic eligibility.':'Paid appearance fees start at $68. Rehearsals are unpaid.')+' Reply by the end of Day '+b.offer140+'.',`<div class="actions">${btn('Accept roster spot',()=>accept140(b),'primary grow')}${release}</div>`);
 const t=trial140(b);
 if(t){
  const why=reason128('try'),later=now()<t.at-.00001;
  const go=later?btn('Wait for audition',()=>{const slot=dailySlots(t.day).find(v=>v.key==='trial140');if(slot)waitForTime(slot.from-now(),slot)},'grow',!canWaitHere(),'clock'):btn('Start audition',()=>start128('try'),'primary grow',!!why,'play');
  return body(days[mod(t.day-1,7)]+' · '+dayStamp(t.at),floors128[b.role]+' · '+cut140(b)+' points to qualify. Check in by '+usClock44(t.h+.25)+'. '+(!at?'Enter '+name+' before starting.':why||'You’re at the mat.'),(at?'':trip128(loc))+`<div class="actions">${go}${release}</div>`)
 }
 if(!b.learned)return body('Open auditions',`${school?'Enrolled students · unpaid varsity squad':'Adults 18+ · paid game appearances'}. Score 50 in the guided video below, then choose a position and reserve an in-person evaluation.`);
 const dates=dates140(b),slot=dates.find(t=>t.day===o.trialDay)||dates[0];
 return body('Apply for a roster spot',`One 30-minute evaluation · ${cut140(b)} points to qualify. ${school?'Student ID verified.':'No fee to audition.'}`,select('Preferred position',b.role,floors128,v=>{b.role=+v;redraw(true)})+`<div class="dates140">${dates.map(t=>`<button aria-pressed="${t.day===slot.day}" ${action(()=>{o.trialDay=t.day;redraw(true)})}><small>${days[mod(t.day-1,7)].slice(0,3)} · D${t.day}</small><b>${usClock44(t.h)}</b></button>`).join('')}</div>`+btn('Register for audition',()=>register140(b,slot),'primary fill',!slot,'calendar'))
}
function releaseBoard140(b){return b.signed?'<hr>'+btn('Leave '+squadName140(b),()=>release140(b),'bad fill'):''}
