// A call reserves a specific weekly release, not the channel forever.
const callHours55=[9,11,13.5,16.5],callGrace55=.25;
const callStart55=c=>(c.day-1)*24+c.hour;
const slateKey55=(id,day)=>takeKey43(id,0,Math.floor((day-1)/7));
const myCall55=()=>G.studio.calls.find(c=>c.owner===p.id);
const heldRole55=key=>G.studio.calls.find(c=>c.key===key);
const dayWorked55=(g,id,day)=>g.cool['starring_'+id]===day||g.studio?.reel.some(t=>t.owner===id&&t.day===day);
const fee55=()=>49+Math.min(80,screenCount54()*7);
const quote55=()=>money(Math.round(fee55()*(perk('income')?1.2:1)));
function readCalls55(g,raw,reel){
 const calls=[],time=(g.day-1)*24+g.h;
 for(const c of arr(raw).slice(0,8)){
  if(!c||typeof c.owner!=='string'||!g.house.includes(c.owner)||g.people[c.owner]?.dead)continue;
  const {owner,day,hour,key}=c;
  if(![g.day,g.day+1].includes(day)||!callHours55.includes(hour)||time>=callStart55(c)+callGrace55-1e-6)continue;
  if(!channels43.some((_,i)=>key===slateKey55(i,day))||g.cool['starring_'+owner]===day||reel.some(t=>t.key===key||t.owner===owner&&t.day===day))continue;
  if(calls.some(t=>t.owner===owner||t.key===key||t.day===day&&t.hour===hour))continue;
  calls.push({owner,day,hour,key,reminded:!!c.reminded})
 }
 return calls
}
function releaseCall55(c){
 const i=G.studio.calls.indexOf(c);if(i<0)return false;
 G.studio.calls.splice(i,1);saveTimer=38;hudTimer=0;return true
}
function studioClock55(){
 for(let i=G.studio.calls.length-1;i>=0;i--){
  const c=G.studio.calls[i],a=G.people[c.owner],gap=callStart55(c)-now();
  if(!a||a.dead||!G.house.includes(c.owner)){releaseCall55(c);continue}
  const late=gap<=-callGrace55+1e-6;if(!late&&(c.reminded||gap>.5))continue;
  const title=program43(c.key).title,line=late?title+' · Missed call. The role is open again.':title+' · Check in at Founders before '+usClock44(c.hour+callGrace55)+'.';
  if(late)releaseCall55(c);else c.reminded=true;
  msg('Beacon Studios',shortName(a)+', '+line);if(a===p)toast(line,late?'var(--gold)':'var(--green)')
 }
}
function cancelCall55(c){
 if(c!==myCall55())return;
 confirmBox('Cancel call?',program43(c.key).title+' · '+whenDay(c.day)+' at '+usClock44(c.hour)+'. This releases the role and the time slot. There’s no fee.',()=>{
  if(c===myCall55()&&releaseCall55(c))msg('Beacon Studios',shortName(p)+', your call for '+program43(c.key).title+' was canceled.');back()
 },'Release role')
}
function blockedSlot55(f,day,hour){
 if(![G.day,G.day+1].includes(day)||!callHours55.includes(hour)||f.key!==slateKey55(f.id,day))return 'Not available';
 if((day-1)*24+hour<now()-1e-6)return 'Past';
 if(production54(f.key)||heldRole55(f.key))return 'Cast';
 if(myCall55()||dayWorked55(G,p.id,day))return 'Booked';
 if(G.studio.calls.some(t=>t.day===day&&t.hour===hour))return 'Set busy';
 return ''
}
function callConflicts55(day,hour){
 const from=(day-1)*24+hour,to=from+1+callGrace55;
 return dailySlots(day).filter(t=>{
  // A shift is a window to clock in, not a whole-day commitment.
  if(t.key==='shift')return Math.max(now(),t.from)+4>from&&to>t.to&&t.to>=now();
  if(t.key.startsWith('class')||t.key.startsWith('social:')&&t.kind==='social'||['concert','night','fixture','team','buddy'].includes(t.key))return t.from<to&&t.to>from;
  return t.kind==='due'&&t.to>from&&t.to<=to
 }).map(t=>t.label)
}
function book55(f,day,hour){
 if(blockedSlot55(f,day,hour))return redraw();
 const owner=p.id,conflicts=callConflicts55(day,hour);
 const save=()=>{
  if(owner!==p.id||blockedSlot55(f,day,hour))return;
  const c={owner,day,hour,key:f.key,reminded:(day-1)*24+hour-now()<=.5};G.studio.calls.push(c);
  msg('Beacon Studios',shortName(p)+', you’re booked for '+f.title+'. Day '+day+' at '+usClock44(hour)+'. Check in at Founders Film Set before '+usClock44(hour+callGrace55)+'.');
  saveTimer=38;hudTimer=0;
  if(current()?.id==='confirm')back();if(current()?.id==='sheet55')back();
  if(current()?.id==='roles43'){current().arg.day=day;redraw()}else show('roles43',{day})
 };
 if(conflicts.length)return confirmBox('Time conflict','Your call at '+usClock44(hour)+' could overlap: '+conflicts.join(', ')+'. Allow an hour for filming, plus travel.',save,'Book anyway');
 save()
}
function ready55(f,call){
 if(call&&(myCall55()!==call||call.key!==f.key||now()<callStart55(call)-1e-6||now()>=callStart55(call)+callGrace55-1e-6))return 'Check your call time.';
 if(f.key!==slateKey55(f.id,G.day)||production54(f.key)||heldRole55(f.key)&&!call)return 'This role is not available.';
 if(!call&&myCall55()?.day===G.day)return 'You already have a call today.';
 if(dayWorked55(G,p.id,G.day))return 'One speaking role a day. Try tomorrow.';
 if(!serviceOpen(L.backlot)||G.h>17+1e-6)return 'Walk-ins start between 9 AM and 5 PM.';
 if(G.studio.calls.some(c=>c!==call&&callStart55(c)<now()+1&&callStart55(c)+1+callGrace55>now()))return 'The set is reserved. Try a later time.';
 if(!sightHere(L.backlot))return 'Check in on foot at Founders Film Set.';
 if(!canPlayOutside()||p.ride||p.ward||G.surrender||G.over||G.heat||p.hp<=0||scene?.target||deciding())return 'Finish your current activity first.';
 return ''
}
function startShoot55(f,call){
 const owner=p.id,day=G.day;
 if(ready55(f,call))return redraw();
 guardTime(1,()=>{
  if(owner!==p.id||day!==G.day||ready55(f,call))return;
  const payday=fee55(),data=performance55(f);
  livedStep('speaking',f.title,1,0,null,data,()=>{
   if(owner!==p.id||day!==G.day||G.over||p.ward||G.accident||scene?.target||!sightHere(L.backlot)||dayWorked55(G,p.id,day))return;
   const role=fileRole54(f,payday);if(!role)return;
   G.cool['starring_'+owner]=day;skill(data.answer?'social':'art',.43);msg('Beacon TV','Look for your performance in '+f.title+'.');saveTimer=38;show('program43',{key:f.key})
  });
  // Checking in consumes the reservation, not the daily credit. An interrupted
  // shoot can be attempted again without a phantom missed-call notification.
  if(call&&p.q[0]?.live===data)releaseCall55(call)
 },call?'casting':'')
}
function performance55(f){
 return {category:'solo',outdoors:true,seconds:13,title:f.title,parts:['Rehearse','On set','Review take'],motions:['notes','speaking','wave'],speaker:'Director',detail:'The camera moves closer. How do you play it?',choice:['Quietly','With energy'],replies:['Hold that look. Cut!','Great timing! We’ve got it.']}
}