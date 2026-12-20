function onShift159(q=p?.q[0]){return !!(q?.sideJob159||q?.live?.category==='shift'||q?.live?.series||q?.live?.job)}
function cancel159(i){
 if(i===0&&onShift159()){show('timeclock159');return false}
 p.q.splice(i,1);return true
}
function clockPreview159(j,ok){
 if(!ok)return '';
 const role=careers[j.id],pay=role[4]*(1+j.level*.5)*shiftMultiplier(role[1]);
 return `<div class="brief50"><div class="between"><strong>${usClock44(G.h)} – ${usClock44(G.h+4)}</strong>${tag(money(pay/4)+'/h base','good')}</div><p>Clock in at ${esc(L[j.id].n)}. Use <kbd>${keyHint('j')}</kbd> to check hours or leave early.</p></div>`
}
function break159(s){
 const lead=lead50(s.site),who=lead?.lot===p.lot?shortName(lead):'Shift lead';
 const v={category:'shift',break159:true,series:s,title:'Paid break',speaker:who,seconds:5.6,parts:['Get coverage','Paid break','Return to the floor'],motions:['speaking','listen','notes'],detail:p.workbook.load>47?'I’ve got your station. You’ve been doing long days. Take ten.':'I can cover for ten minutes. We saved you a seat.',choice:['Get water and rest','Sit with the crew'],replies:['Catch your breath. I’ve got this.','Grab a chair. You missed a good story.']};
 livedStep('listen','Paid break',1/6,0,null,v,()=>{
  if(!validFloor(s))return;
  s.rest159=v.answer===1?2:1;s.time+=1/6;
  if(s.rest159===1){p.workbook.load=Math.max(0,p.workbook.load-6);changeNeed({water:12,energy:5});stress(-4)}
  else{p.workbook.team=Math.min(100,p.workbook.team+3);changeNeed({social:10,fun:5});stress(-2)}
  floorStep(s)
 })
}
V.timeclock159=()=>{
 const q=p.q[0];if(!onShift159(q))return panel('Time clock','Off duty','',btn('Back',back));
 const live=q.live,s=live?.series,j=live?.job||s?.career,day=s?.day??live?.day??q.day;
 const total=s?.total||q.duration,spent=cl((s?.time||0)+(live?.passed||0),0,total),hours=Math.floor(spent*60+.00001)/60;
 const role=j&&careers[j.id],wage=j?role[4]*(1+j.level*.5)*shiftMultiplier(role[1])/4:0;
 const value=Math.floor(wage*hours),start=now()-spent;
 const text=j&&hours?'You will be paid '+money(value)+' for '+spanLabel(hours)+'. The shift will close without a bonus. Leaving early affects your record.':'Stop this activity without pay?';
 const stop=()=>confirmBox('Clock out early?',text,()=>{
  if(p.q[0]!==q||j&&p.job!==j)return back();
  if(j&&hours&&j.last!==day){
   j.last=day;j.perf=cl(j.perf-(hours<2?9:3),0,100);transact(value,L[j.id].n+' · early departure',true);
   workSlip50(p,'partial159',value,+hours.toFixed(2),0,day);p.workbook.last='Left early. '+spanLabel(hours)+' on the clock.';
   if(p.workbook.slips.length)p.workbook.slips.at(-1).start159=mod(start,24)
  }
  if(s)s.done=true;p.q.shift();walkTarget=null;runAnim=0;closeAll();hudTimer=0;saveTimer=38;toast('Clocked out'+(value?' · +'+money(value):''))
 },'Clock out');
 let body=`<div class="job-letter"><small>${esc(j?role[5][j.level]:q.label)}</small><strong>${usClock44(start)} – ${usClock44(start+total)}</strong><span>${esc(q.label)}${s?.rest159?' · break taken':''}</span></div><div class="box">${bar('Time worked',100*spent/total,'#75dbbb',spanLabel(spent))}<p>${s?.brief?esc(s.brief.focus)+' · '+s.calls.length+'/3 priorities answered. ':''}${hours&&j?money(value)+' base pay earned.':''}</p></div>`;
 body+=btn('Return to work',closeAll,'fill primary',false,'job')+btn('Clock out early',stop,'fill');
 return panel('Time clock',esc(L[p.lot]?.n||q.label),'<div class="stack">'+body+'</div>','','narrow','clock')
};
function saveDuty159(){
 const q=p?.q[0],v=q?.live,s=v?.series,j=v?.job||s?.career;
 if(!j||j!==p.job||j.id!==p.lot||!onShift159(q)||j.last===G.day)return;
 return {id:j.id,day:G.day,who:p.id,style:v.style159,stage:s?.index,choices:s?.calls,team:s?.team,rest:s?.rest159,done:s?.handled113,note:s?.note113,answer:v.answer,progress:q.resume159||q.elapsed/q.total,passed:v.passed}
}
function restoreFloor159(s,d){
 const i=s.index=int(d.stage,0,0,3);s.rest159=i<2?0:int(d.rest,0,0,2);if(i===3&&!s.rest159)s.rest159=1;
 s.time=i+(i===2&&s.rest159?1/6:0);s.team=int(d.team,0,0,i);
 s.calls=arr(d.choices).slice(0,Math.min(2,i)).map(k=>int(k,0,0,1));
 if(i===3){s.handled113=!!d.done;s.note113=text(d.note,'',139);s.tasks[3][3]=(s.handled113?'Ready for handoff. ':'Leave a note for the next team. ')+s.tasks[3][3]}
}
function restoreDuty159(){
 const d=G.duty159;delete G.duty159;
 if(!p.job||p.id!==d.who||d.id!==p.job.id||p.lot!==d.id||G.day!==d.day||p.job.last>=d.day||p.ride||G.heat||p.q.length||inFacility())return;
 if(Number.isInteger(d.stage))floorCareer(p.job,d);
 else if(['normal','hard','learn','network'].includes(d.style))animateShift(d.style,true);else return;
 const q=p.q[0];if(!q?.live)return;
 if(d.answer===0||d.answer===1)q.live.answer=d.answer;
 q.resume159=num(d.progress,0,0,.9999);q.live.passed=num(d.passed,0,0,Math.min(q.duration,now()));hudTimer=0
}