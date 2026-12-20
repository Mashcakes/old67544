function voiceService132(){
 const v=rack96(),recover=v.voiceAt132>now();
 return tile('music','Voice clinic',recover?'Rest until '+dayStamp(v.voiceAt132):'Speech therapy & register consultation',()=>show('therapy132'),'',recover)
}
V.therapy132=o=>{
 if(!mercy96())return panel('Voice clinic','Mercy General','<p>Appointments take place at the hospital.</p>',btn('Find clinic',()=>openMap('clinic')));
 const v=rack96(),op=o.tab==='register',cost=op?2850:180,h=op?3.5:1,refresh=()=>redraw(true),f=o.draft??=clone(p.f);
 const keys=op?['register109']:['tone109','vibrato109','pitch132','pace132','inflect132'];
 const why=v.voiceAt132>now()?'Resting until '+dayStamp(v.voiceAt132):p.ward||p.hp<80?'Recover before booking a session.':keys.every(k=>p.f[k]===f[k])?'Choose a change to preview.':G.cash<cost?'Not enough cash.':!floorReady(L.clinic,h)?'Finish your current activity first.':'';
 const title=op?'Register procedure':'Voice therapy',rest=op?168:24;
 const content=op?`<p>Discuss a one-step change in vocal range with the specialist. A week of recovery affects your singing control.</p>${select('Target register',f.register109,Object.fromEntries(ranges109.map((v,i)=>[i,v[0]]).filter(([i])=>abs(i-p.f.register109)<=1)),v=>{f.register109=+v;refresh()})}`:`<p>Practice resonance, rhythm and breath control with a speech therapist. Allow a day for vocal rest.</p>${select('Tone',f.tone109,colors109,v=>{f.tone109=+v;refresh()})}${range('Vibrato',f.vibrato109,0,100,1,v=>{f.vibrato109=+v;refresh()})}${speechFields132(f,refresh)}`;
 const body=tabs({therapy:'Therapy',register:'Register'},o.tab||'therapy',k=>{o.tab=k;delete o.draft;redraw()})+`<div class="sheen96">${timeFact('Now',colors109[p.f.tone109]+' · '+ranges109[p.f.register109][0])}${timeFact('Visit',spanLabel(h)+' · '+money(cost))}</div>`+content+`<div class="actions">${op?btn('Hear speech',()=>Sound.preview132(f),'small',false,'play'):''}${btn('Hear singing',()=>Sound.sample109(f),'small',false,'music')}</div><p>${why||'Past recordings will keep their original sound.'}</p>`;
 return panel('Voice clinic','Mercy General · '+money(G.cash),body,btn('Back',back)+btn('Book · '+money(cost),()=>{
  if(keys.every(k=>p.f[k]===f[k]))return toast('Choose a change to preview.');
  if(!mercy96()||v.voiceAt132>now()||p.ward||p.hp<80||G.cash<cost||!floorReady(L.clinic,h))return;
  appointment96(title,h,cost,()=>{
   for(const k of keys)p.f[k]=f[k];v.voiceAt132=now()+rest;changeNeed({comfort:op?-16:-3,energy:op?-19:-6});
   msg('Mercy General','Your voice session is complete. Rest before singing until '+dayStamp(v.voiceAt132)+'.');moodlet('calm','Taking care of my voice.',5,24)
  },'Your speaking voice and new vocal takes may change.',op?['cot','counter']:['counter','cot'])
 },'primary',v.voiceAt132>now()||!!p.ward||p.hp<80||G.cash<cost||!floorReady(L.clinic,h)),'narrow','care')
}