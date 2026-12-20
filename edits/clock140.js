function callsClock128(){
 for(const roster of [G.spirit128,G.west140])for(const id in roster){
  const b=roster[id];if(!b.signed&&!b.trial140&&!b.offer140&&!b.book)continue;
  if(b.school140&&(!G.students[id]||G.students[id].grad)){endWest140(id);continue}
  if(b.trial140&&now()>(trial140(b)?.close??0)){
   b.trial140=0;if(G.house.includes(id))msg(coach140(b),'We missed '+G.people[id].f.name+' at auditions. Register for another date.')
  }
  if(b.offer140&&G.day>b.offer140){b.offer140=0;msg(coach140(b),'The roster deadline passed. A new audition is required.')}
  if(!b.book)continue;
  const c=booking128(b);if(now()<=c.at+.05)continue;
  b.book=null;b.missed++;b.sync=Math.max(0,b.sync-6);
  if(G.house.includes(id))msg(coach140(b),G.people[id].f.name+' missed '+c.title+'. An alternate stepped in. Book another day to rebuild team sync.')
 }
}
function addSpirit140(day,add){
 for(const b of [G.spirit128?.[p.id],G.west140?.[p.id]])if(b){
  if(b.trial140===day){const t=trial140(b);if(t)add('trial140',squadName140(b)+' audition','star',t.h,t.h+.25,L[t.site].n+' · '+floors128[b.role],()=>open140(b.school140),t.site,'due')}
  if(b.book?.day===day){const c=booking128(b);add('cheer128',(b.school140?'Spirit':'Pulse')+' · '+c.title,'trophy',c.hour-.5,c.hour+.05,L[c.site].n+' · set at '+usClock44(c.hour),()=>open140(b.school140,'calls'),c.site,'due')}
 }
}
function notice140(){
 const b=pending140();if(b&&onSite128(booking128(b))&&b.book.day===G.day)return ['b','Cheer check-in',()=>open140(b.school140)];
 const floor=trainingFloor128();if(floor)return ['b',floor==='gym'?'Palmera Pulse':'Student programs',()=>open140(floor==='fieldhouse')];
 return null
}
