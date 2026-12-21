function booking203(d){
 if(d!==courtFor(p)||d.stage!=='holding'||d.intake203||p.q.length)return;
 const v={category:'service',speaker:'Intake officer',title:'Booking',parts:['Checking in','Intake interview','Your hearing'],lines:['Your hearing is set for '+dayStamp(d.hearing)+'. The court will hear the case then.','Do you need anything right away?','I’ll note that on your intake form.'],detail:'Would you like to speak to someone first?',choice:['Contact my advocate','Ask for support'],replies:['You’ll be able to talk in private before the hearing.','I’ll ask the counselor to check in.'],seconds:12};
 livedStep('duet','Intake interview',Math.min(.17,Math.max(.01,d.until-now()-.04)),0,null,v,()=>{
  if(d.stage!=='holding')return;
  d.intake203=true;saveTimer=38;stress(-3);const support=v.answer===1;
  recordCase('Intake',d.charge,support?'Support requested':'Consultation requested');
  if(d.until>now()+.59){if(support&&mind202(p).visit<=now()-3)counsel202(d);else if(!support&&!d.prep)meetCounsel(d)}
 })
}
const cellActions203={call:['Call home',.32,'peerCall'],food:['Request a meal',.33,'meal'],wash:['Wash up',.15,'sink','sink'],wc:['Restroom',.1,'toilet','toilet'],rest:['Rest on bunk',1.5,'bed','bed']};
function fit203(d,k){
 const [,h]=cellActions203[k];return d.until>now()+Math.min(.16,h)+.05&&(k!=='call'||!d.contact203)&&(G.cool[unitKey(d,'cell'+k)]||0)<=now()
}
function cellAction203(d,k){
 if(d!==courtFor(p)||d.stage!=='holding'||p.q.length||!fit203(d,k))return;
 const [name,h,motion,at]=cellActions203[k],f=at&&roomFurniture().find(t=>t.k===at),span=Math.min(h,d.until-now()-.04),a=k==='call'?prisonContact():null;
 const v={title:name,category:'routine',sleep:k==='rest',seconds:k==='rest'?15:9.2,parts:['Getting ready',name,'Finishing up']};
 if(k==='call')Object.assign(v,{speaker:a?.f.name||'Community support',lines:['I’ve got a minute. Are you all right?','We’ll take it one step at a time.','I’ll keep my phone nearby.'],choice:['Tell them the time','Ask for reassurance'],detail:'When are you going to court?',replies:['I’ve got it down. '+dayStamp(d.hearing)+' at the courthouse.','Okay. I’m right here, just talk.']});
 if(k==='food')Object.assign(v,{speaker:'Intake officer',lines:['I can bring a tray to the cell.','Here you go. There’s water, too.','Set the tray by the door when you’re done.']});
 livedStep(motion,name,span,0,f||null,v,()=>{
  if(courtFor(p)!==d||d.stage!=='holding')return;
  G.cool[unitKey(d,'cell'+k)]=now()+(k==='food'?2.25:k==='wc'||k==='rest'?.08:.5);
  if(k==='call'){
   d.contact203=true;changeNeed({social:22});stress(v.answer?-12:-5);
   if(a&&canSend(a)){changeRel(a,2);if(!v.answer)msg(a.f.name,'I wrote down the time for court. Let me know what happens.')}
  }else if(k==='food')changeNeed({food:31,water:26});else if(k==='wash')changeNeed({hygiene:26,comfort:6});else if(k==='wc')changeNeed({bladder:68,hygiene:4});else{changeNeed({energy:12*span,comfort:8});stress(-3*span)}
  saveTimer=38
 })
}
function promptsHolding203(d){
 const list=[],offer=(title,run)=>list.push([list.length?'r':'e',title,run]);
 const near=nearestFurn(),item=near&&near.d<1.91&&Object.keys(cellActions203).find(k=>cellActions203[k][3]===near.f.k&&fit203(d,k));
 if(!d.intake203&&d.until-now()>.21)offer('Intake interview',()=>booking203(d));
 if(item)offer(cellActions203[item][0],()=>cellAction203(d,item));
 if(!d.prep&&list.length<2&&d.until-now()>.56)offer('Meet counsel',()=>meetCounsel(d));
 for(const k of ['call','food','rest','wash'])if(k!==item&&list.length<2&&fit203(d,k))offer(cellActions203[k][0],()=>cellAction203(d,k));
 list.push([list.length===2?'v':list.length?'r':'e','Case & routine',()=>show('facility')]);return list
}
function supportUnit203(d){
 const next=(recordOf(p)?.mind202?.visit??-30)+3;
 return `<div class="stack">${tile('heart','Talk to a counselor',next>now()?'Available '+dayStamp(next):'Private check-in · 30 min',()=>counsel202(d),'',next>now()||d.until-now()<.56)}</div>`
}
function holdingMenu203(d){
 const intake=d.intake203?'':tile('chat','Intake interview','Speak to the intake officer',()=>booking203(d),'',d.until<=now()+.21);
 return `<h3>In your cell</h3>${supportUnit203(d)}<div class="stack">${intake}${Object.entries(cellActions203).map(([k,[name,h,,at]])=>tile(({call:'phone',food:'food',rest:'moon'})[k]||'water',name,fit203(d,k)?spanLabel(Math.min(h,d.until-now()-.04))+(at?' · Walk over':''):'Unavailable',()=>cellAction203(d,k),'',!fit203(d,k))).join('')}</div>`
}
function staff203(d,dt){
 const a=guests.find(v=>v.role==='Staff');if(!a)return;
 if(d.stage==='court'){a.a=angle(a,p);return}
 const check=d.stage==='holding',visiting=check&&!!p.q[0]?.live?.staff;
 const end=check?{x:1.49,z:visiting?.11:1.91+.69*sin(worldTime*.17)}:{x:1.26,z:-1.56+1.82*sin(worldTime*.166)};
 const t=Math.min(dt*1.39,dist(a,end));a.a=angle(a,t>.01?end:p);a.moving=t>.01?.74:0;a.ph=(a.ph||0)+t*5;
 // Staff walk the public side of the desk, not the detained player's path.
 if(check){a.x=1.51;a.z+=cl(end.z-a.z,-t,t)}else{a.x=1.34;a.z+=cl(end.z-a.z,-t,t)}
}
