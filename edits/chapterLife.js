const chapterRule=k=>k==='commons'?'All students':housesOfWestgate[k]?.[2]==='Sorority'?'Women':'Men';
const chapterMatches=(k,f)=>k==='commons'||(chapterRule(k)==='Women'?f.gender==='woman':f.gender==='man');
const chapterAccess=k=>G.uni?.society.chapter===k||chapterMatches(k,p.f);
function chapterHere(k){
 const candidates=studentList().filter(a=>chapterMatches(k,a.f));
 if(k==='commons')return candidates.filter(a=>!['man','woman'].includes(a.f.gender)||a.f.likes.includes('Volunteering')||a.f.trait==='mentor');
 return candidates.filter((a,i)=>i%2===(k==='star'||k==='bay'?1:0))
}
function availableChapterAction(s,kind,h){
 if(!atUnion()||p.q.length||G.h+h>(L.commons.hours?.[1]||24))return false;
 if(kind==='mixer')return [1,3,5].includes(mod(G.day-1,7))&&G.h>=17&&G.h+h<=21&&s.eventDay!==G.day;
 if(kind==='service')return s.serviceDay!==G.day;if(kind==='study')return s.study!==G.day;
 if(kind==='lead')return !s.lead&&s.service>=3&&G.uni.standing>=55;return ['tour','accept'].includes(kind)
}
function chapterScene(k,kind,motion,label,h,fee,done){
 if(!chapterAccess(k)||!availableChapterAction(G.uni.society,kind,h))return;
 const actor=chapterHere(k).find(a=>a!==p&&!unavailable(a)&&!isOnDuty(a)&&!guarded(a)&&!silenced(a)&&!relation(a.id).muted&&!(relation(a.id).giveSpace>now())&&(!a.lot||a.lot===p.lot));
 const house=housesOfWestgate[k],topic=kind==='tour'||kind==='mixer',name=actor?shortName(actor):'Chapter host';
 const v={category:'chapter',title:label,actor,chapter:k,seconds:9.4,speaker:name+' · '+house[1],parts:['Meet the group',label,'Catch up'],motions:['speaking',motion,kind==='mixer'?'dance':'duet'],lines:['Glad you could make it.',house[3],'See you at the next meeting.']};
 if(topic)Object.assign(v,{detail:'We run projects and study groups. What brings you here?',choice:['Community service','Study partners'],replies:['We could use a hand on our next project.','Come by the study table. We share notes.']});
 if(kind==='mixer')Object.assign(v,{detail:'Some people want music and some need a quieter space. Want to help?',choice:['Host the dance floor','Set up a quiet table'],replies:['I’ll put our playlist on.','I was hoping for a chance to talk.']});
 const station=closestFixture(routineSpots[motion]||[motion]);livedStep(motion,label,h,fee,station,v,()=>{
  if(!enrolled()||p.lot!=='commons'||!chapterAccess(k))return;
  done();if(v.answer===0)skill(house[4],.15);else if(v.answer===1){if(kind==='mixer')stress(-9);else G.uni.prep=cl(G.uni.prep+6,0,100)}
 })
}
