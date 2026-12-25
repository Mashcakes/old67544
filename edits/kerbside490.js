// Kerbside: a status sheet and a way to call it off. What cancelling costs
// depends on how far the job has got, as it would with a real service.
function cancel490(){
 const v=valet483;if(!v)return;
 const c=v.c;
 if(v.stage==='out'||v.stage==='fix')return fail483('Request cancelled before any work was done.');
 if(v.stage==='load'){
  const back=Math.max(0,v.fee-(v.extra||0));valet483=null;free483(c);
  if(back)bankChange(back,'Refund · Kerbside valet');
  msg('Kerbside','Request cancelled. '+(v.extra?money(v.extra)+' kept for the work already done. ':'')+(back?money(back)+' refunded to savings.':''));
  toast('Kerbside · cancelled','var(--gold)');walkOff483(v);return
 }
 if(v.stage==='drive'){
  v.cancel490=true;v.pin=coords(c);v.g=null;v.at=v.seconds;v.retries=0;
  msg('Kerbside',v.x.f.name+' will pull over at the next legal kerb and lock up. The delivery fee is not refunded once the car is moving.');
  toast('Kerbside · pulling over at the next legal kerb','var(--gold)');return
 }
 done483(false)
}
V.kerbside490=()=>{
 const v=valet483;if(!v)return panel('Kerbside','No request in progress','<p>Order a valet from My vehicles.</p>',btn('Back',back,'fill'),'narrow','car');
 const c=v.c,name=CAR[c.type].n,from=c.stored?homeLot():c,d=Math.round(dist(from,outside()));
 const steps=['out','fix','load','drive','curb','hand'],at=steps.indexOf(v.stage);
 const rows=steps.filter(k=>k!=='fix'||v.work).map(k=>{const i=steps.indexOf(k);return `<div class="listrow"><div><b>${stages483[k]}</b></div>${tag(i<at?'Done':i===at?'Now':'—',i<=at?'good':'')}</div>`}).join('');
 const costs=v.stage==='out'||v.stage==='fix'?'Cancelling now refunds '+money(v.fee)+' in full.':v.stage==='load'?'Cancelling now refunds '+money(Math.max(0,v.fee-(v.extra||0)))+(v.extra?'; '+money(v.extra)+' is kept for work already done.':'.'):v.stage==='drive'?v.cancel490?'Pulling over. The car will be locked at the kerb.':'Cancelling now makes the valet pull over at the next legal kerb. No refund once the car is moving.':'Your car is here.';
 return panel('Kerbside',esc(v.x.f.name)+' · '+esc(name)+' · '+esc(plate62(c)),`<div class="box"><div class="between"><strong>${stages483[v.stage]}</strong>${tag(d+' m from you')}</div><small>${money(v.fee)} paid${v.extra?' · includes '+money(v.extra)+' roadside work':''}</small></div>${rows}<p>${costs}</p>`,
  btn('Back',back,'grow')+(c.stored?'':btn('Show on map',()=>{G.pin={x:c.x,z:c.z,n:name,id:''};closeAll()},'grow',false,'pin'))+(v.stage==='curb'||v.stage==='hand'||v.cancel490?'':btn('Cancel request',()=>confirmBox('Cancel Kerbside?',costs,()=>{cancel490();closeAll()},'Cancel request'),'grow bad')),'narrow','car')
};
