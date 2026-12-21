// Home districts have long memories, not permanent ownership. Downtown
// retains its original three-way score. Names are fixed by the city map.
function readWards124(raw){
 return syndicates.flatMap((c,i)=>c.districts.map((area,j)=>{
  const saved=arr(raw).find(row=>row?.area===area),prior=syndicates.map((_,k)=>i===k?(j?43:58):k===(i+1)%3?29:18);
  const points=prior.map((n,k)=>int(saved?.points?.[k],n,0,100));
  return {area,prior,points,move:prior.map((_,k)=>int(saved?.move?.[k],0,-100,100)),last:int(saved?.last,0),line:text(saved?.line,j?'New faces at the market.':'Familiar faces on the block.',98)}
 }))
}
function leading124(row){
 const n=row.points,i=n.indexOf(Math.max(...n));
 return n.some((v,j)=>i!==j&&n[i]-v<5)?null:syndicates[i]
}
function contested124(area){return area==='Downtown'||!!G.network.wards124.find(r=>r.area===area)}
function territoryText124(c){const names=G.network.wards124.filter(r=>leading124(r)===c).map(r=>r.area);if(crewTerritory('Downtown')===c)names.push('Downtown');return names.join(' · ')||'No clear lead'}
function stripe124(g,x,z,scale){
 g.save();g.beginPath();g.rect(x,z,SPAN,SPAN);g.clip();g.fillStyle='#ecb5794c';g.fillRect(x,z,SPAN,SPAN);g.strokeStyle='#f7cf98ac';g.lineWidth=2/scale;
 g.beginPath();for(let i=-SPAN;i<SPAN;i+=Math.max(12,10/scale)){g.moveTo(x+i,z);g.lineTo(x+i+SPAN,z+SPAN)}g.stroke();g.restore()
}
function shift124(area,c,n){
 const row=G.network.wards124.find(w=>w.area===area);if(!row||!c)return;
 const idx=crewIndex(c.key),before=leading124(row);
 row.points=row.points.map((v,i)=>cl(v+(i===idx?n:-Math.floor(n*.25)),0,100));
 const after=leading124(row);row.last=G.day;row.line=before===after?c.name+' gained '+n+' influence.':after?after.name+' took the lead.':'No crew has a clear lead.';
 if(before!==after&&memberFile())crewHistory(memberFile(),area+' · '+row.line)
}
function cycle124(s){
 const r=daySeed(G.day,124),m=memberFile();let report='';
 for(const w of s.wards124){
  const was=leading124(w),prev=w.points,guest=Math.floor(r(0,3)),busy=G.flags.streetLife&&r()<.54;
  w.points=prev.map((v,k)=>cl(Math.round(.84*v+.16*w.prior[k]+r(-4,4)+(busy&&guest===k?7:0)),0,100));
  w.move=prev.map((v,i)=>w.points[i]-v);w.last=G.day;
  const owner=leading124(w);
  w.line=was!==owner?owner?owner.name+' took the lead overnight.':'The district is split.':busy?syndicates[guest].name+' were busy overnight.':was?'Quiet night. The usual crowd stayed on.':'Nobody has the upper hand.';
  if(was!==owner&&m){crewHistory(m,w.area+' · '+w.line);if([was?.key,owner?.key].includes(m.key))report=w.area+' · '+w.line}
 }
 if(report)msg(crewOf().name,report+' Check My crew → Turf.');
 if(G.flags.streetLife&&G.day%4===2){const row=pickSeed(r,s.wards124);publish111('Public health','Mercy opens a drop-in desk','Mercy General is offering no-cost outreach after reports of a banned substance called Drift in '+row.area+'. The city has not identified a source.',row.area,'clinic')}
}
function quarters124(m){
 const here=outside(),area=district(here.x,here.z),me=crewIndex(m.key),rows=[...G.network.wards124,{area:'Downtown',points:G.network.district,line:'All three crews compete for Downtown.'}];
 rows.sort((a,b)=>Number(b.area===area)-Number(a.area===area));
 const legend=syndicates.map(c=>`<span style="--ink:${c.col}">${c.name}</span>`).join('');
 const board=rows.map((w,j)=>{
  const c=crewTerritory(w.area),mine=w.points[me],sum=Math.max(1,w.points.reduce((a,b)=>a+b,0));
  const strip=syndicates.map((k,i)=>`<i style="width:${w.points[i]*100/sum}%;background:${k.col}"></i>`).join('');
  return `<details ${!j?'open':''}><summary><div class="between"><b>${w.area}${w.area===area?' · Here':''}</b><small style="color:${c?.col||'#ffd69a'}">${c?.name||'Contested'}</small></div><div class="strip124">${strip}</div></summary><p>${esc(w.line)}</p>${syndicates.map((k,i)=>timeFact(k.name+(i===me?' · You':''),w.points[i]+' pts'+(w.move?.[i]?' ('+(w.move[i]>0?'+':'')+w.move[i]+' overnight)':''))).join('')}</details>`
 }).join('');
 return `<div class="turf124"><nav>${legend}</nav>${board}</div><p>Deals and overnight activity shift influence. A lead under five points leaves a neighborhood contested. Downtown goes to the outright leader. Prices and street encounters reflect local control.</p>`
}
function meetPath124(a,contact){
 let best=Infinity,route=null;
 for(let i=0;i<COLS;i++)for(let j=0;j<ROWS;j++){
  const end={i,j,k:'rug',r:0},q=cellCenter(i,j),d=dist(q,contact);
  if(d<1||d>1.84||indoorBlocked(q.x,q.z,.305)||indoorBlocked(mix(q.x,contact.x,.5),mix(q.z,contact.z,.5),.137))continue;
  const path=roomPath(a,end,end);if(!path)continue;
  const score=path.length*.11+abs(d-1.274)+(path.some(t=>dist(t,contact)<.56)?4:0);
  if(score<best){route=path;best=score}
 }
 return route
}
function handoff124(m,title,detail,ok,finish){
 const who=tradeContact();if(m!==memberFile()||!who||p.q.length||!insideOpen(L[p.lot]))return;
 const v={deal124:true,pos:who,title,speaker:who.name,seconds:6.35,parts:['Meet '+who.name,'Check the offer','Close the meeting'],detail,choice:[ok,'Not today'],replies:['All right. Give me a second.','Okay. Nothing changes hands.']};
 livedStep('duet',title,.08,0,null,v,()=>{
  if(v.answer!==0)return toast('No exchange · your supplies are unchanged.');
  const current=tradeContact();
  if(m!==memberFile()||!current||current.id!==who.id||dist(current,p)>2.1||!insideOpen(L[p.lot])||!finish())toast('Offer expired. Nothing exchanged.')
 })
}
function buyer124(m,d,goods){
 const item=wares[d.item],bonus=goods?wares[bonusItem(d)]:null;
 const price=d.pay-(bonus?Math.round(bonus.baseCost*.56):0);
 handoff124(m,'Meet buyer','I count '+d.count+' × '+item.special+'. '+money(price)+(bonus?' and the '+bonus.special:'')+' as agreed?','Agree',()=>{
  if(!tradeReady(m,d))return false;finishDeal(goods,true);return true
 })
}
function till124(m,site,i,buy,quote){
 const a=wares[i],amt=buy?quote.cost:quote.value,action=buy?'Buy':'Sell';
 handoff124(m,site.stall,a.special+'? '+(buy?'That comes to ':'I can offer ')+money(amt)+'. Still interested?',action+' · '+money(amt),()=>{
  marketClock();const q=quoteGood(m,site,i);
  if(!insideOpen(L[site.shop])||(buy?q.cost!==amt||!q.supply||G.cash<amt||stockTotal(m)>=12:q.value!==amt||!m.goods[i]||q.supply>=12))return false;
  marketTrade(site,i,buy,true);return true
 })
}