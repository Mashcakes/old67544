# Court, booking and sentence activities use the same case record, body,
# action queue and clocks as the existing custody and representation systems.
before(2423,part('booking203.js')+'\n'+part('hearing203.js')+'\n'+part('unit203.js'))
edit(2423,'if(c.id>0&&c.level>0&&state.people[c.key])', '''if(z.intake203)c.intake203=true;
  if(z.contact203)c.contact203=true;
  if(c.stage==='court'){
   c.request203=valid(z.request203,['mitigate','review','service'],'');
   c.step203=int(z.step203,0,0,c.request203?2:1);
   if((c.level>=3||c.prior)&&c.request203==='service'){c.request203='';c.step203=1}
  }
  if(c.id>0&&c.level>0&&state.people[c.key])''')
edit(2423,"if(d?.stage==='prison')return blockPrompts(d);return", "if(d?.stage==='prison')return promptsUnit203(d);if(d?.stage==='holding')return promptsHolding203(d);if(d?.stage==='court')return promptsCourt203(d);return")
edit(2423,"d.stage==='prison'?'Release '+dayStamp(d.until)","d.stage==='prison'?schedule203(d).hint+' · Release '+dayStamp(d.until)")
edit(2423,"if(d.stage==='prison'&&Math.hypot(fw,lr)>.14){", "if(!liveQuestion()&&!p.q[0]?.live?.judge203&&Math.hypot(fw,lr)>.14){")
edit(2423,'if(courtFor(p)!==d)return true;\n trafficTick(dt);',"if(courtFor(p)!==d)return true;staff203(d,dt);\n trafficTick(dt);")
edit(2423,"putInside(d,'benchHall');caseUpdate", "putInside(d,'benchHall');caseUpdate")
edit(2423,"'Your case is ready · E to attend'", "'Your case is ready · Attend hearing'")
edit(2423,"if(!G.over&&inFacility()){saveGame(AUTO,true);show('facility')}", "if(!G.over&&inFacility())saveGame(AUTO,true)")
section(2423,'function attendPlea(option){','function supervisedVisit(d,a){',"function attendPlea(option){const d=courtFor(p);if(d?.stage==='court')hearing203(d,option)}\n")
section(2423,'function finishHearing(d,option){','function transitLabels()', '''function finishHearing(d,option){
 if(d!==courtFor(p)||d.stage!=='court')return;
 closeAll();decideCase(d,option);if(G.over)return;
 if(d.stage==='prison')toast(d.result+' · '+money(d.fee)+' order');
 logMemory('Hearing #'+d.id+' · '+d.result,d.fee?'tense':'calm');saveGame(AUTO,true)
}\n''')
edit(1654,"'Payment request filed');saveTimer=38;show('facility')", "'Payment request filed');saveTimer=38;toast(prison?'Release plan reviewed':d.prep==='record'?'Statement prepared':'Payment request filed')")
edit(1654,"if(v.choice&&!v.ask&&!reply&&!v.lines)return null;", "if(v.judge203)return caption203(q,u,reply);if(v.choice&&!v.ask&&!reply&&!v.lines)return null;")
edit(1654,"function responseActionsLive(){return p.q[0].live.choice.map((s,i)=>[i?'r':'e'", "function responseActionsLive(){return p.q[0].live.choice.map((s,i)=>[i===2?'v':i?'r':'e'")
edit(1654,"const t=", "const t=") if False else None
edit(2423,"if(d)b+=counselDesk(d);", "if(d)b+=counselDesk(d);if(d?.stage==='holding')b+=holdingMenu203(d);if(d?.stage==='prison')b+=supportUnit203(d);")
edit(2423,"<h3>Your hearing</h3><p>You have representation.","<h3>Your hearing</h3>${tile('scales',d.step203?'Resume hearing':'Attend hearing','Appear with '+advocateName(),()=>hearing203(d))}<p>You have representation.")
edit(2423,"'Your escort is taking you to the station. Skip the ride to advance the clock.'", "'Your escort is taking you to the station. You can watch the ride or continue to booking.'")
edit(2423,"d?.stage==='court'?btn('View room',closeAll):btn(stepTitle(d),fastFacility,'primary',false,'clock')", "(d?.stage==='court'?'':btn(stepTitle(d),fastFacility,'',false,'clock'))+btn('Return',closeAll,'primary')")
edit(2423,"const data={category:['plan','class'].includes(k)?'unit':'routine'", "const data={category:['plan','class'].includes(k)?'unit':'routine'")
edit(2423,' livedStep(motion,label,h,0,f,data,()=>{\n  if(courtFor(p)!==d)return;', ''' unitDialogue203(d,k,data,a);
 livedStep(motion,label,h,0,f,data,()=>{
  if(courtFor(p)!==d)return;
  unitAnswer203(k,data);''')
edit(2423,"<p>Move around the unit or choose a program.","<p>${schedule203(d).hint} · Move around the unit or choose a program.")
# A confined walkable area for the person in holding. Use the visitor side
# of the exact same railing when entering from the street in free play.
edit(1854,"if((lot==='station'||lot==='county'&&!(p?.lot===lot&&inFacility()))&&x+r>1.98&&z-r<2.01)return true;", """if(lot==='station'&&p?.lot===lot&&courtFor(p)?.stage==='holding'){
 if(x-r<2.06||z+r>1.9)return true
}else if((lot==='station'||lot==='county'&&!(p?.lot===lot&&inFacility()))&&x+r>1.98&&z-r<2.01)return true;
if(lot==='benchHall'&&abs(x)<3.13+r&&z-r< -2.89)return true;""")
edit(2423,"if(t==='clinic')return wardMesh202();", "if(t==='clinic')return wardMesh202();\n civicRoom203(t);tr();")
edit(2423,"else{for(let i=0;i<22;i++)box(2.02,0,-4.9+i*.32,.064,2.75,.06,'#56677c');box(2.02,2.65,-1.6,.11,.14,7,'#343e52');for(let i=0;i<17;i++)box(2.1+i*.31,0,1.94,.065,2.72,.067,'#58677b');box(4.58,2.61,1.94,5.19,.13,.12,'#333f4e');", """else{const cut=t==='station'&&courtFor(p)?.stage==='holding',side=cut&&CAM.eye[0]<2?.34:2.75,front=cut&&CAM.eye[2]>1.94?.31:2.72;
 for(let i=0;i<22;i++)box(2.02,0,-4.9+i*.32,.064,side,.06,'#56677c');box(2.02,side-.1,-1.6,.11,.14,7,'#343e52');for(let i=0;i<17;i++)box(2.1+i*.31,0,1.94,.065,front,.067,'#58677b');box(4.58,front-.11,1.94,5.19,.13,.12,'#333f4e');""")
edit(2743,'if(cotView202())return;', 'if(cotView202()||benchView203())return;')
edit(2423,'Health shows your treatment plan, pharmacy and medical bills.', 'Health shows your treatment plan, pharmacy and medical bills.</p><p>At Central Station you can move around the cell, talk to intake, meet your advocate, call home and use the bed or sink. Attend your hearing to speak in court. In Harbor Prison, walk up to equipment or join the current activity from the action bar. Use the case file for the written record or an optional time skip.')
