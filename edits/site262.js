function checkSite262(id,quote,final=false){
 if(!address262().includes(id))return 'The property has changed.';
 if(p.lot!==id)return 'Visit this floor to start work.';
 if(!hasAccess(L[id])||G.access?.forced||G.heat||p.down||p.ward||G.rideJob||p.ride||G.accident||G.party||inFacility())return 'Finish your current visit or activity first.';
 if(!final&&p.q.length)return 'Finish or cancel the current activity.';
 if(quote.total>G.cash)return 'You need '+money(quote.total-G.cash)+' more in cash.';
 if(quote.crew&&!final){
  if(quote.mins>660)return 'Split this order into smaller jobs of 11 hours or less.';
  if(G.h<8||G.h+quote.mins/60>19)return 'The crew must start and finish between '+usClock44(8)+' and '+usClock44(19)+'.'
 }
 if(quote.licensed&&outage114())return 'Wait for utilities to be restored before installation.';
 if(G.house.some(who=>{const load=load184(G.people[who]);return load&&(load.place===id||quote.utility&&load.home)}))return 'Unload the washer before renovating.';
 for(const q of residentSteps.values())if(q.where===id&&q.station)return 'Wait for the other resident to finish using this room.';
 return ''
}
function review262(id,hire){
 const base=survey262(id),sheet=G.property.sheets262?.[id];
 if(sheet&&base.stamp!==sheet.base)return {error:'The floor or storage has changed. Discard this outdated drawing to start from the current room.'};
 const plan=plan262(base,sheet?.ops||[]);if(plan.error)return plan;
 const access=access262(plan),quote=quote262(plan,hire),windows=glazing263(id,plan.fs);
 return {base,sheet,plan,quote,access,windows,issue:access.why||(!quote.items.length?'No changes yet.':checkSite262(id,quote))}
}
function startSite262(id,hire){
 const state=review262(id,hire),owner=p;
 if(state.error||state.issue)return toast(state.error||state.issue);
 const {quote:b,sheet}=state,price=b.total,job=JSON.stringify(sheet),h=b.mins/60;
 const name=b.crew?'Bayline Interiors':'Home project',label=(1+(L[id].level246||0))+'F · '+name;
 const text=(b.permit?'Includes '+money(b.permit)+' for approval and inspection. ':'')+'Allow '+spanLabel(h)+'. Payment and room changes happen at handover. Stopping keeps the drawing, but not the time spent.';
 confirmBox(b.crew?'Book Bayline Interiors?':'Begin the project?',text,()=>{back();guardTime(h,()=>{
  if(owner!==p||checkSite262(id,b)||job!==JSON.stringify(G.property.sheets262?.[id]))return toast('Review the drawing before starting.');
  // Approach the job using the existing room. A new wall can occupy a
  // space currently enclosed by pieces that are being taken out first.
  const site=[b.target,...b.out,...b.touched].find(f=>roomPath(p,f))||{k:'plant',i:5,j:6,r:0};
  const pos=furnPos(site),data={site262:site,crew262:b.crew,pos,title:name,category:'solo',seconds:cl(5.7+h*1.31,6,16),parts:[b.out.length?'Clear the work area':'Measure and mark',b.utility?'Connect services':b.structural?'Frame and fit':'Fit and finish','Inspect the room'],motions:['notes','packUp','notes']};
  data.cells263=[...b.mark];data.finish263=b.finish263;
  const demo=b.out.filter(f=>fixed262(f.k));data.frames263=[];
  for(const f of new Set(b.touched))if(fixed262(f.k)&&!demo.includes(f)){
   const old=state.base.fs[f.origin262];if(old&&tile262(old)===tile262(f)&&old.r===f.r)continue;
   if(old)demo.push(old);data.frames263.push(f)
  }
  if(demo.length){data.demolition263=demo;data.parts[1]=data.frames263.length?'Remove and refit':'Take down partitions'}
  livedStep('packUp',label,h,price,null,data,()=>{
   if(p!==owner||G.over||job!==JSON.stringify(G.property.sheets262?.[id]))return;
   const base=survey262(id);if(base.stamp!==sheet.base)return toast('The room changed. Your drawing was not installed.');
   const plan=plan262(base,sheet.ops);if(plan.error)return toast(plan.error);
   const q=quote262(plan,hire),reason=access262(plan).why||checkSite262(id,q,true);
   if(reason||q.total!==price)return toast(reason||'The estimate has changed.');
   if(price&&!spend(price,label))return;
   // Reuse physical references (including notes, paper IDs and appliance
   // settings). No new purchases until the signed-off order is affordable.
   const all=base.fs.concat(base.stock),materialize=({origin262,...f})=>origin262==null?f:Object.assign(all[origin262],f);
   const fs=plan.fs.map(materialize),stock=plan.stock.map(f=>{
    // A finish applied in a draft is not free paint on a stored item.
    const t=all[f.origin262];delete t.i;delete t.j;t.r=0;return t
   }),room={fs,stock,wall:plan.wall,tiles:plan.tiles};
   if(id===homeId())Object.assign(G.room,room);
   else{
    (G.property.fitted262??={})[id]=room;if(G.property.fixtures246)delete G.property.fixtures246[id];delete publicRooms[id]
   }
   delete G.property.sheets262[id];buildUndo=[];buildRedo=[];
   for(const a of [...people(),...guests])if((a.lot===id||guests.includes(a))&&indoorBlocked(a.x,a.z,.28,id))Object.assign(a,spacedPoint(freeIndoor(a.x,a.z,id),id,a));
   const receipts=G.property.receipts262??=[];receipts.unshift({id,day:G.day,cash:price,mins:b.mins,crew:b.crew,permit:!!b.permit,changes:b.items.length});receipts.length=Math.min(receipts.length,8);
   G.room.clean=cl(G.room.clean-(b.crew?1:cl(2+h*2,2,15)),0,100);
   if(!b.crew){skill('mechanic',.08+h*.25);changeNeed({energy:-h*6,hygiene:-h*4})}else skill('logic',.08);
   Sound.play('place221');saveTimer=41;hudTimer=0;
   msg(name,homeLot().n+' · '+label.split(' · ')[0]+' · '+b.items.length+(b.items.length===1?' change':' changes')+' completed. '+(b.permit?'Inspection passed. ':'')+(price?money(price)+' paid.':'No balance due.'));
   banner(label,'Complete · '+money(price)+' · '+spanLabel(h))
  })
 })},b.crew?'Book · '+money(price):'Start · '+money(price))
}
function worksite262(q){
 if(!q.elapsed||q.where!==p.lot)return;
 const v=q.live,u=cl(q.elapsed/q.total,0,1),pt=v.pos;
 markSite263(v,u);
 const spot=(a,r)=>!indoorBlocked(a.x,a.z,r)&&dist(a,p)>.85&&![...people(),...guests].some(w=>w!==p&&!w.gone&&(w.lot===p.lot||w.role)&&dist(w,a)<.72);
 if(v.crew262){
  if(!v.fitter){
   const model=extra136(1+G.seed%34);v.fitter={...model,look:8,pal:{...model.pal,shirt:'#df8341',pants:'#42536a'}};
   for(const n of [11,-11,-1,1,12,-12,10,-10]){const c=tile262(v.site262)+n;if(!validCell262(c))continue;
    const x=cellCenter(c%11,c/11|0);if(dist(x,pt)<3.1&&spot(x,.33)&&!v.frames263.some(f=>tile262(f)===c)){v.stand=x;break}
   }
  }
  if(v.stand&&spot(v.stand,.32))humanoid(v.fitter,v.stand.x,v.stand.z,angle(v.stand,pt),worldTime*3.1,0,0,1,u<.23||u>.83?'notes':'bench124',true)
 }
 if(v.frames263.length)return frameSite263(v,u);
 if(!spot(pt,.29)||fixed262(v.site262.k))return;
 tr(pt.x,pt.z,v.site262.r*PI/2);
 flat(0,.034,0,1.13,1.08,'#866952');
 for(const s of [-1,1])flat(0,.041,s*.51,1.14,.046,'#f5b943');
 box(.08,.049,0,.68,.25,.361,'#303b4b');box(.08,.3,0,.696,.082,.368,'#d98036');box(.08,.39,0,.29,.052,.051,'#1d2935');
 for(const s of [-1,1])box(.08+s*.21,.259,.183,.053,.092,.02,'#cfced2');
 tr()
}