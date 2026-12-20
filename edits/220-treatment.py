before(2423,part('recovery220.js'))
edit(2423,'  pauseCitizen(a,\'care\');Object.assign(a,{...coords(q),down:true,', '''  if(!resume)r.well=cl(a.hp||1,1,100);
  pauseCitizen(a,'care');Object.assign(a,{...coords(q),down:true,''')
edit(2423,'if(c.rescue201)a.rescue201=', 'if(c.triage220)a.triage220=num(c.triage220,0,0,1e8);\n  if(c.rescue201)a.rescue201=')
edit(2423,'if(v.ambulance201)m.ambulance201=true;m.total=', 'readVisit220(m,v);if(v.ambulance201)m.ambulance201=true;m.total=')
edit(2423,'const q=freeFoot(a);Object.assign(a,q);a.idleUntil=0;', 'const q=spread220(a);Object.assign(a,q);a.idleUntil=0;')
edit(2423,'const k=personKey(a),r=citizen(a);if(!r)return;\n let m=makeCarePlan', '''const k=personKey(a),r=citizen(a);if(!r)return;
 if(a===p&&!transfer&&!emergency&&!legacy&&!a.down&&reason!=='postpartum'&&!detained(a)&&!clinic220())return;
 let m=makeCarePlan''')
edit(2423,"a===p?'Mercy telehealth':'Community clinic'", "'Community clinic'")
edit(2423,"aid:grade>=2&&['injury','combined'].includes(kind)", "aid:grade>=2&&['injury','combined'].includes(kind)&&(legPain120(a)>=16||!r.body120&&a!==p)")
edit(2423,'if(m.aid)list.push([\'Crutches · loan\'', "if(m.surgery220)list.push(['Surgical care',1,260]);\n if(m.aid||m.loan220)list.push(['Crutches · loan'")
edit(2423,' if(!legacy&&(me||r.body120))claim120', ' admit220(a,m,r,legacy);\n if(!legacy&&(me||r.body120))claim120')
edit(2423,"(r.care?' Your supplies are managed automatically.':'')", "(m.pack220?' Collect your order in person after '+dayStamp(m.pack220)+'.':m.stay?' The ward team will manage care.':'')")
edit(2423,"(r.care?'Course started':'Visit complete')", "(m.pack220?'Pharmacy order sent':r.care?'Course started':'Visit complete')")
edit(2423,"Book a consultation from Health or visit Mercy General.","Call the nurse line from Health or visit a clinic for an exam.")
edit(2423,"const recovery=(r.care?1.45:.32)","const recovery=(r.care?.pack220?.45:r.care?1.45:.32)")
edit(2423,'const delta=dt*(sl?1.28:1),previous=m.progress;', '''if(m.pack220&&now()>=m.pack220&&!m.alert220&&me){m.alert220=true;msg('Mercy pharmacy','Your prescription is ready. '+(m.loan220?'Visit a clinic for collection and fitting.':'Collect at any open pharmacy or clinic.')+' Open Health → Care.')}
  const delta=dt*(sl?1.28:1)*(m.pack220?.34:1),previous=m.progress;''')
edit(2423,"const dispensed=(m,count,at=m.progress)=>at>=m.total?count:Math.min(count-1,Math.floor(count*at/m.total+.5));", "const dispensed=(m,count,at=m.progress)=>m.pack220?0:at>=m.total?count:cl(Math.floor(count*(at-(m.filled220||0))/Math.max(.001,m.total-(m.filled220||0))+.5),0,count-1);")
edit(2423,"m.round202=i+1;", "m.round202=i+1;if(i===3&&m.loan220)m.aid=true;")
edit(2423,"[m.aid?'Mobility session'", "[m.aid||m.loan220?'Mobility session'")
edit(2423,"const old=m.walk202;m.walk202=stand;", "if(stand&&m.loan220&&!m.aid)return toast('Complete your mobility session before getting up.');\n const old=m.walk202;m.walk202=stand;")
edit(2423,"['v',m.walk202?'Return to bed':'Get up',()=>rise202(!m.walk202)]", "['v',m.loan220&&!m.aid?'Rest in bed':m.walk202?'Return to bed':'Get up',m.loan220&&!m.aid?bedRest202:()=>rise202(!m.walk202)]")
edit(2423,'if(was&&!m.stay&&!detained(k)){resumeCitizen', 'if(was&&!m.stay&&!detained(k)){if(m.loan220)m.aid=true;resumeCitizen')
edit(2423,"msg('Mercy General','Course complete. Remaining supplies cleared'", "msg('Mercy General',m.pack220?'Recovery complete. Uncollected order canceled.':'Course complete. Remaining supplies cleared'")
edit(2423,"toast('Treatment complete · supplies cleared'", "toast(m.pack220?'Recovery complete':'Treatment complete · supplies cleared'")
edit(2423,'const careTitle=m=>careNames[m.kind][m.grade-1];', "const careTitle=m=>m.kind==='injury'&&m.grade===2&&m.zone220>=0?areas120[m.zone220]+' injury':careNames[m.kind][m.grade-1];")
edit(2423,'const treatmentLabel=m=>careTitle(m)+', "const treatmentLabel=m=>m.pack220?(now()<m.pack220?'Pharmacy · ready '+dayStamp(m.pack220):'Prescription ready · collect in person'):careTitle(m)+")
edit(2423,'function costBreakdown(m){return planItems(m).map', 'function costBreakdown(m){return chargeable220(m).map')
edit(2423,'function medicalProgress(m){return civicHero', 'function medicalProgress(m){if(m.pack220)return pending220(m);return civicHero')
edit(2423,"(m.aid?'Crutches issued':'Treatment active')", "(m.aid?'Crutches issued':m.loan220?'Fitting scheduled':'Treatment active')")
edit(2423,"timeFact(label,gear?'In use':", "timeFact(label,gear?m.aid?'In use':'Fitting scheduled':")
section(2423,'function seekCare(){\n if(!canTravel()', 'function restInCare(hours)', '')
edit(2423,"</div>`+medicalProgress(m);", "</div>`+wardExtra220(m)+medicalProgress(m);")
edit(2423,"const list=[...activeMedical].filter(k=>careOf(k)?.stay", "const visitor=p.q[0]?.live?.guest220,priority=k=>k===personalId()?2:k===visitor?1:0;\n const list=[...activeMedical].filter(k=>careOf(k)?.stay")
edit(2423,"sort((a,b)=>Number(b===personalId())-Number(a===personalId()));", "sort((a,b)=>priority(b)-priority(a));")
edit(2423,"m?'Visiting after discharge · '+durationText(m.stay):'Recovering','clinic'),btn('Back',back)","m?'Ward 3 · '+durationText(m.stay):'Recovering','clinic')+visitBtn220(a),btn('Back',back)")
section(2423,"  b+=(m?medicalProgress(m):civicHero('care','Mercy General',quote.kind", '+`<div class="stats">${stat(\'Health\'', '  b+=(m?medicalProgress(m):intake220(quote,r,blocked))')
section(2423,"  else b+=`<div class=\"stack\">${tile('care',quote.kind",'  if(r.debt)b+=billingLink();', '  b+=visits220();\n')
edit(2423,'Your treatment continues between visits.', 'The nurse line records symptoms only. Walk into a clinic for an exam. Collect an outpatient prescription at a staffed pharmacy, or return to a clinic for mobility fitting. Ward teams handle inpatient supplies. Visits are from 10 AM to 8 PM at Mercy General.')
edit(2134,"add('bag','Pharmacy'", "if(careOf(p)?.pack220)add('bag','Collect prescription',treatmentLabel(careOf(p)),()=>show('health',{tab:'plan'}));add('bag','Pharmacy'")
section(1654,'function consultationScene(quote){','function conversationScene(q,a,meeting)', '''function consultationScene(quote,h){
 if(!clinic220()||!access220()||careOf(p))return;
 const site=p.lot,data={category:'service',title:'In-person exam',speaker:L[site].n,parts:['Check in','Examination','Next steps'],motions:['notes','speaking','notes'],seconds:9.5,
  detail:'What would you like to go over before we finish?',choice:['My symptoms','Review costs'],replies:['I’ll add our findings to your chart.','We’ll send an itemized bill to your account.']};
 if(quote.stay){delete data.choice;data.lines=['The ward team is expecting you.','Let’s check your details.','Your room is ready.']}
 livedStep('notes','In-person exam',h,0,closestFixture(['counter','desk','chart']),data,()=>{
  if(G.over||careOf(p)||p.lot!==site||!clinic220())return;
  const check=makeCarePlan(p);
  if(check.stay!==quote.stay||check.cost>quote.cost){toast('Your symptoms have changed. Review the updated visit.');return show('health',{tab:'plan'})}
  beginCare(p);if(data.answer===0)stress(-5);saveGame(AUTO,true);
  if(!G.over&&!inFacility())show('health',{tab:data.answer===1?'bill':'plan'})
 })
}
''')
edit(286,'</style>', '''#panel .packet220{display:grid;gap:7px;margin:10px 0;background:linear-gradient(112deg,#1c333d,#192533);border:1px solid #83e5db42;border-radius:14px;padding:16px}#panel .packet220>small{font-size:10.5px;font-weight:780;color:#85dac5;letter-spacing:1.24px}#panel .packet220>b{font-size:17px}#panel .packet220 p{margin:0;font-size:12.5px}#panel .packet220 .btn{min-height:40px;margin-top:4px}
</style>''')
