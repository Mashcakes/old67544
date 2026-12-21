// Each answered portion has its own checkpoint. A save during a question
// can repeat that portion, never a conviction, fine or service requirement.
function promptsCourt203(d){
 const a=[['e',d.step203?'Resume hearing':'Attend hearing',()=>hearing203(d)]];
 if(!d.prep)a.push(['r','Meet counsel',()=>meetCounsel(d)]);
 a.push([a.length>1?'v':'r','Case file',()=>show('facility')]);return a
}
const allowService203=d=>d.level<3&&!d.prior;
function hearing203(d,request=''){
 if(!d||d!==courtFor(p)||d.stage!=='court'||p.q.length)return;
 const step=d.step203||0,lawyer=advocateName(),record=G.local.log.find(e=>d.event&&e.id===d.event),statements=record?.statements?.filter(t=>t.filed&&!t.failed).length||0;
 const detail=statements?'The court received '+statements+' filed statement'+(statements===1?'':'s')+'.':d.basis===1?'There’s little in the file tying this allegation to you.':'The court has an incident report from '+d.area+'.';
 const questions={review:'Are you asking me to review the evidence before I rule?',service:'If convicted, can you complete four hours with Public Works?',mitigate:'Are you asking the court for a reduced order?'};
 if(own(questions,request)&&(request!=='service'||allowService203(d))){d.request203=request;d.step203=2;return hearing203(d)}
 const choice=['Review testimony','Mitigation',...(allowService203(d)?['Community service']:[])];
 const acts=[
  ['Case called','Court clerk','Case #'+d.id+'. '+d.name+' · '+d.charge+'.',lawyer,'We can look at the record together before you address the court.', 'Would you like me to read the record?', ['Read the record','Go ahead'],[detail,'All right. We’ll go straight to your statement.']],
  ['Statement','Magistrate',d.prep==='record'?'I have your prepared statement. I’ll hear your request now.':detail,lawyer,'You can challenge the testimony, or ask for a reduced order.'+(allowService203(d)?' Service is also available.':''),'What should I ask the court to consider?',choice,['I request a review of the testimony.','Please take my client’s circumstances into account.','My client offers four hours of community service.']],
  ['Closing','Magistrate',d.request203==='review'?detail:d.request203==='service'?'Service would lower the fine. It doesn’t erase the case.':'I’ll consider your circumstances before imposing any order.',lawyer,d.prep==='relief'?'Your request for extra time to pay is in the file.':'This is your last chance to change the request.',questions[d.request203],['Confirm request','Change request'],['The court has heard your request.','We’ll return to your statement.']]
 ];
 const [label,first,opening,speaker,line,question,options,replies]=acts[step];
 const v={category:'hearing',judge203:true,step203:step,first,opening,line,speaker,title:label,choice:options,detail:question,replies,seconds:12.3,next163:.56,motions:['listen','notes','speaking'],parts:[label,'Consultation','Response']};
 livedStep('notes',label,[.12,.21,.17][step],0,null,v,()=>{
  if(d.stage!=='court'||d!==courtFor(p))return;
  if(step===2&&v.answer===0)return finishHearing(d,d.request203);
  if(step===0){if(!v.answer){stress(-4);d.read203=true}d.step203=1}
  else if(step===1){d.request203=['review','mitigate','service'][v.answer];d.step203=2}
  else{d.step203=1;d.request203=''}
  saveTimer=38;hearing203(d)
 });
 // Use a reachable mark in front of the judges' bench, not the furniture
 // used by visitors requesting a printed docket.
 const q=p.q[0];if(q?.live===v&&step===0){q.path=roomPath(p,{k:'plant',i:5,j:3,r:0},{i:5,j:3})||[];p.a=0}
}
function caption203(q,u,reply){
 const v=q.live,magistrate='Magistrate';
 if(v.ask)return [v.step203===2?magistrate:v.speaker,v.detail,responseActionsLive()];
 if(reply||u>.56)return [v.step203===2?magistrate:v.speaker,v.replies[v.answer]||v.line,[]];
 return u<.26?[v.first,v.opening,[]]:[v.speaker,v.line,[]]
}
function benchView203(){
 if(camMode!==3||!p?.lot||camHold>.01||!opt.cuts145||calm95.matches)return false;
 const d=courtFor(p),q=p.q[0];if(!d)return false;
 if(d.stage==='holding'&&!q?.elapsed){camera({x:3.91,y:.77,z:-.22},camYaw,.62,cl(4.4*H/W+2.49,6.67,12)*camZoom,1.65);return true}
 if(d.stage!=='court'||!q?.elapsed||!q.live?.judge203)return false;
 const v=q.live,u=q.elapsed/q.total,judge=u<.26||v.step203===2&&u>.56;
 if(judge){camera({x:-.08,y:1.46,z:-3.49},-.14,.086,cl(1.57*H/W+1.6,3.24,5.45)*camZoom,1.96);return true}
 camera({x:.554,y:1.12,z:-.75},-2.52,.179,cl(2.7*H/W+2,4.06,7.58)*camZoom,1.84);return true
}
