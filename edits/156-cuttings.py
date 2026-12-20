# A single tray for the whole household, serialized with the existing garden.
# Only finished jobs touch the plant or the meter; ordinary watering is unchanged.
edit(1889," let html=['bike','weights','yoga'].includes(f.k)?trainingLink(f.k):'';", " let html=['bike','weights','yoga'].includes(f.k)?trainingLink(f.k):'';if(p.lot===homeId()&&['plant','garden'].includes(f.k))html+=tray156(f);")
after(947,'''function tray156(f){
 const g=green87(),t=g.roots154,ready=t&&t<=now(),weak=G.grid114.green<44,issue=fault114(f.k);
 const name=ready?'Pack rooted cutting':t?'Cutting is rooting':'Propagate a cutting';
 const note=t?ready?'10 min · makes one packet for a garden bed':'Ready '+dayStamp(t):weak?'Water your plants first.':'15 min · 1 L water · roots in 2 days';
 return tile('water',name,issue||note,()=>{
  if(f.condition<=0||p.lot!==homeId()||p.q.length||issue||g.roots154!==t||(!t?weak:!ready))return;
  const h=ready?1/6:.25;
  guardTime(h,()=>livedStep('garden',name,h,0,f,{tray156:true,category:'solo',parts:ready?['Lift roots','Wrap cutting','Label packet']:['Prepare a jar','Trim a stem','Set in water'],motions:['garden','garden','notes']},()=>{
   if(fault114(f.k)||g.roots154!==t)return;
   if(ready){if(!spaceFor('seed'))return toast('Make space in your bag. The cutting is safe.');addItem('seed');g.roots154=0;toast('Ready to plant in a garden bed.')}
   else{useMeter114(0,1);g.roots154=now()+48;G.grid114.green=Math.max(0,G.grid114.green-12);toast('Check the roots in two days.')}
   skill('cleaning',.17);saveTimer=38
  }))
 },'',!!(f.condition<=0||p.q.length||issue||(!t?weak:!ready)))+btn('Find produce exchange',()=>show('place',{id:'creek154'}),'fill small',false,'pin')
}''')
edit(1889,"q.option!=='upgrade')usage114(q)","q.option!=='upgrade'&&!q.live?.tray156)usage114(q)")