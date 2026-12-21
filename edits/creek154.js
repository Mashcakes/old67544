function creekPage154(){
 const l=L.creek154,g=green87(),near=sightHere(l)&&canPlayOutside(),done=g.yield154===G.day;
 const steward=steward155(),on=steward&&dist(steward,l)<12&&!steward.lot&&!steward.ride&&!unavailable(steward);
 let body=`<div class="trail87"><small>${district(l.x,l.z)} · Río Palma</small><strong>Creek Walk</strong><span>Native sedges slow street runoff before it reaches the bay.</span></div>`;
 if(!near)body+=tile('map','Directions to Creek Walk','On foot from the nearest cross street',()=>openMap(l.id));
 body+=`<div class="box">${bar('Basin level',g.basin154*100,'#72cddf')}${bar('Root cover',g.cover154*100,'#9bd49b')}<p>${g.basin154>.74?'The basin is almost full.':g.basin154<.09?'The ground is drying out.':'Water is soaking into the soil.'} Last runoff filtered: ${Math.round(100*g.trapped154)}% of capacity.</p></div>`;
 const weather=solar85().height<0||G.weather==='Rain';
 body+=tile('water',done?'Bed tended today':'Tend the rain garden',weather?'Return in dry daylight':'25 min · clear the inlet and plant sedges',()=>{
  if(!near||weather||done)return;
  guardTime(25/60,()=>livedStep('garden','Tend the rain garden',25/60,0,null,{outdoors:true,category:'excursion',parts:['Clear litter','Plant sedges','Mulch the bank'],motions:['packUp','garden','garden']},()=>{
   g.yield154=G.day;g.cover154=Math.min(1,g.cover154+.14);g.basin154=Math.max(0,g.basin154-.09);skill('cleaning',.26);changeNeed({energy:-5,fun:7});saveTimer=38;toast('Water can reach the roots again.')
  }))
 },'',!near||done||weather);
 body+=`<h3>Produce exchange</h3><p>Noon – 6 PM · ${on?esc(shortName(steward))+' is tending the stand.':steward?'Waiting for '+esc(shortName(steward))+'.':'Self-service seed library.'}</p>`;
 const closed=G.h<12||G.h>17.83||G.weather==='Rain',shared=g.share154===G.day;
 body+=tile('box',shared?'Exchange complete':'Trade a vegetable',closed?'Closed in rain and outside market hours':`${G.pantry.veg} in pantry · 10 min · ${on?'fruit and a seed packet':'one seed packet'}`,()=>{
  if(closed||shared||!near||!G.pantry.veg)return;
  const live={outdoors:true,category:'excursion',speaker:on?shortName(steward):'Seed library',parts:['Sort produce','Make the swap','Pack seeds'],motions:['packUp',on?'speaking':'notes','packUp']};
  guardTime(1/6,()=>livedStep('packUp','Produce exchange',1/6,0,null,live,()=>{
   if(!G.pantry.veg||g.share154===G.day||!spaceFor('seed'))return toast('Keep room in your bag for seeds.');
   addItem('seed');
   g.share154=G.day;G.pantry.veg--;const together=on&&steward155()===steward&&!steward.lot&&!steward.ride&&dist(steward,l)<12;
   if(together){G.pantry.fruit++;changeRel(steward,2);changeNeed({social:9})}saveTimer=38;toast(together?'A seed packet and fresh fruit for the pantry.':'You swapped a vegetable for seeds.')
  }))
 },'',!near||closed||shared||!G.pantry.veg);
 return panel(l.n,'Community garden',body,btn('Back',back,'fill'),'narrow','water')
}