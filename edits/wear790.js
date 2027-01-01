function soil183(a,item,h,sleep,layers){
 const wet=cl(a.bio.wet,0,100)*.01,fit=a.base706?0:fitCost110(a);
 const active=a===p&&a.q?.[0]?.kind,work=cl((a.bio.load-22)/60,0,1)+(a===p&&runAnim>.72?.57:0)+(['exercise','weights','bike','dance','yoga'].includes(active)?.65:0);
 const pace=sleep?.27:1+work*.74+wet*.5+Math.max(0,54-a.need.hygiene)*.007;
 const exposure=sleep?.33:1.33+work*1.36+wet*1.64+Math.max(0,60-a.need.hygiene)*.023;
 let dirty=0,marked=false,notice=false;
 function wear(id,t,odor,contact){
  if(t.busy184)return;
  const was=t.use||0;
  t.use=Math.min(96,was+h*pace*contact);
  t.odor183=cl((t.odor183||0)+h*odor*exposure*contact,0,100);
  if(was<24&&t.use>=24)notice=true;
  if(Math.floor(t.use/8)>Math.floor(was/8)&&!(a===p&&cheats.wear218))wearDown97(a,1+Number(fit>1),id);
  dirty=Math.max(dirty,soilLevel183(t));marked||=!!t.spot
 }
 if(item)wear(worn96(a),item,layer182(a,worn96(a)).odor,1);
 if(layers)for(const q of Object.values(layers)){
  const v=cuts727[q.k],id=careID790(q),t=linen79(a).pieces[id]??={use:0};
  const factor=(contact790[v.slot]||1)*(1+.36*(moisture790(a,q)*.01-wet));
  wear(id,t,fibers182[v.fiber][3],factor*(v.slot==='top'&&layers.baseTop?.81:1))
 }
 // Dirtier inner layers matter, but putting on a coat shouldn't multiply
 // the wearer's hygiene penalty by the number of clothes in the stack.
 if(notice&&a===p)toast('Your clothes could use a wash.');
