const sets582=z=>!z?0:(z.gear.personal||0)+(z.gear.relay582||0)+(z.gear.night582||0);
const cycleKeys582=['personal','night582','relay582'];
function read582(v={}){
 return {blade:valid(v.blade,['twin582','flex582'],'twin582'),gel:v.gel!==false,
  set:valid(v.set,cycleKeys582,'auto'),used:valid(v.used,cycleKeys582,'personal'),until:num(v.until,0,0,1e8)}
}
function cabinet582(a=p){const r=recordOf(a);return r.care582??=read582()}
const after582=a=>(recordOf(a)?.care582?.until||0)>now();
const active582=a=>a.bio.load>18||a.bio.wet>0||a.f.background==='lifeguard'||a.f.trait==='athlete'||a.f.likes.includes('Sports');
function preferred582(a){
 if(cyclePhase(a).day===2||G.h>20)return 'night582';
 return active582(a)?'relay582':'personal'
}
function set582(a){
 const z=recordOf(a);return [z.care582?.set,preferred582(a),...cycleKeys582].find(k=>z.gear[k]>0)
}
function received582(key){
 if(cycleKeys582.includes(key)&&!linen79(p).manual)useSet79(p)
}
function cycleCard582(covered,short){
 const key=covered?cabinet582().used:set582(p),name=key?packs582[key][0]:'';
 return `<div class="between">${name?`<small>${covered?'In use':'Up next'} · ${name}</small>`:'<small>No sets in kit</small>'}${btn(short?'Choose':'Cycle products',()=>show('shelf582',{tab:'cycle'}),'small')}</div>`
}
function buy582(k){
 if(!own(packs582,k))return;
 const r=recordOf(p),item='aid_'+k,[name,,,amount]=supplyPacks[item];
 if(!atPharmacy())return show('orders',{store:'chemist',pick:item});
 const id=p.lot,n=r.gear[k]||0,cost=price(item,id);
 if(n+amount>100||amount===1&&n)return toast('Check your personal kit.');
 if(!stock(id,item))return toast('Sold out today.');
 if(G.cash<cost||!spend(cost,name))return;
 setStock(id,item,stock(id,item)-1);r.gear[k]=n+amount;received582(k);
 toast(name+' added to your kit.','var(--green)');saveTimer=39;redraw(true)
}
function shelfLink582(){
 return tile('bag','Grooming & cycle products','Razors, clippers, gel and daily sets',()=>show('shelf582'))
}
function choice582(title,key,list){
 const c=cabinet582();return select(title,c[key],list,v=>{c[key]=v;saveTimer=38;redraw(true)})
}
function setGuide582(){
 const phase=cyclePhase(p),choice=preferred582(p),z=recordOf(p);
 const today=!periodToday(p)?'Daily sets stay in your kit until a period day.':`${flow79(phase.day)[0]} flow · ${z.aidDay===G.day?'Covered today':packs582[choice][0]+' suits today’s routine'}.`;
 return `${choice582('First choice','set',{auto:'Match to flow & activity',personal:'Everyday',night582:'Blue Hour',relay582:'Relay Sport'})}<p>${today} Each set includes changes for the day. If your pick runs out, another set can be used.</p>`
}
function recommend582(){
 const f=p.f;
 if(f.growthCare==='trim'||f.beard&&f.growthCare!=='smooth')return ['clip582','Keep some length with a dry trim.'];
 if(f.bodyRate==='fast'||f.calves>65)return ['flex582','One pass for both legs saves a second razor use.'];
 if(f.faceRate==='fast'||f.shadow>53)return ['twin582','Pair the Twin with gel for a close shave.'];
 if(active582(p))return ['clip582','A dry trim fits between training and a shift.'];
 return ['twin582','The Twin is the least expensive way to start.']
}
V.shelf582=o=>{
 const cycle=o.tab==='cycle',z=recordOf(p),shop=atPharmacy(),location=shop?p.lot:'chemist',rec=recommend582();
 let body=tabs({tools:'Grooming',cycle:'Cycle care'},o.tab||'tools',v=>{o.tab=v;redraw()});
 body+=`<div class="shelf582"><div class="lead582">${cycle?setGuide582():`<strong>${packs582[rec[0]][0]}</strong><p>${rec[1]} ${shop?'Counter purchases go straight into your kit.':'Pick up orders and unpack them from your bag.'}</p>`}</div>`;
 for(const k of cycle?cycleKeys582:['twin582','flex582','clip582','gel582']){
  const [name,,type,amount,color,note]=packs582[k],have=z.gear[k]||0,key='aid_'+k,cost=price(key,location);
  const packed=G.inv[key]||0,owned=amount===1&&have,full=owned||have+amount>100,sold=shop&&stock(location,key)<1;
  const action=owned?'In kit':full?'Kit full':sold?'Sold out':(shop?'Buy ':'Order ')+money(cost);
  body+=`<section style="--band:${color}"><div class="pack582 ${k}"><i>${name.split(' ').map(x=>x[0]).join('')}</i></div><div><strong>${name}</strong><small>${type}</small><p>${note}</p><div class="between"><b>${owned?'Reusable':have+(cycle?' sets':' uses')}</b><div>${packed&&!full?btn('Unpack ×'+packed,()=>openSupplies(key,G.inv),'small'):btn(action,()=>buy582(k),'small',full||sold||shop&&cost>G.cash)}</div></div></div></section>`
 }
 body+='</div>';
 return panel('Personal kit',esc(p.f.name)+' · '+(shop?esc(L[p.lot].n)+' · ':'')+money(G.cash),body,btn('Back',back,'grow')+(shop?btn('Pharmacy',()=>show('shop',{id:'clinic',branch:p.lot}),'primary grow',false,'bag'):btn('Find pharmacy',()=>openMap('chemist'),'primary grow',false,'pin')),'narrow','bag')
};
function blade582(part){
 const c=cabinet582(),g=recordOf(p).gear;
 for(const key of [c.blade,c.blade==='twin582'?'flex582':'twin582']){
  const cost=part==='calves'&&key==='twin582'?2:1;
  if(g[key]>=cost)return {key,cost,gel:!!(key==='twin582'&&c.gel&&g.gel582)}
 }
}
function plan582(part,trim){
 const face=part==='shadow',f=p.f,b=trim?recordOf(p).gear.clip582&&{key:'clip582',cost:0,gel:false}:blade582(part);
 if(!b)return null;
 const dense=f[part]>=55||face&&!!f.beard||growth96(p,face)>12,flex=b.key==='flex582';
 return {...b,trim,minutes:(part==='calves'?trim?7:flex?9:12:trim?4:6)+(dense?2:0),comfort:trim?4:flex?8:b.gel?dense?10:8:dense?-3:3}
}
function startGroom(part,trim){
 const a=p,site=p.lot,kind=({shadow:'groomFace',forearms:'groomArm',calves:'groomLeg'})[part];
 if(!kind||a.q.length||a.ride||G.heat||inFacility()||a.f[part]<=(trim?17:0)&&!(part==='shadow'&&a.f.beard))return;
 const v=plan582(part,trim);if(!v)return show('shelf582');
 const f=closestFixture(trim?['vanity','sink','mirror','stylist']:['sink']);
 if(!f)return toast(trim?'Find a mirror or a basin.':'Find a working sink to shave.');
 if(!trim&&fault114(f.k))return toast(fault114(f.k));
 const duration=v.minutes/60,label=(trim?'Trim ':'Shave ')+({shadow:'facial hair',calves:'legs',forearms:'arms'})[part];
 guardTime(duration,()=>{
  if(a!==p||site!==p.lot||a.q.length||!roomFurniture().includes(f)||!stationAvailable(f))return;
  let q;
  perform(kind,label,duration,0,()=>{
   if(a!==p||site!==a.lot||!stationAvailable(f))return;
   const g=recordOf(a).gear;
   if(!g[v.key]||g[v.key]<v.cost||v.gel&&!g.gel582)return toast('Check the supplies in your kit.');
   if(v.cost)g[v.key]-=v.cost;
   if(v.gel)g.gel582--;
   a.f[part]=trim?17:0;if(part==='shadow')a.f.beard=0;
   if(!q.flow331?.clock)advance(duration);
   if(!trim&&part==='shadow')cabinet582(a).until=now()+3;
   changeNeed({comfort:v.comfort},a);
   if(v.comfort>0)moodlet('calm','Took some time for myself.',2,20,a);
   toast(packs582[v.key][0]+(v.cost?' · '+g[v.key]+' uses left':' · trimmed')+(v.gel?' · gel applied':''));saveTimer=39
  },f);
  q=a.q[0];if(!q||q.kind!==kind)return;
  q.trim=trim;q.tool582=v.key;
  if(!trim){q.wet582=true;prime331(q,a,f);if(q.flow331)q.flow331.clock=true}
 })
}
function tool582(key,x,y,z){
 const ink='#263341',col=packs582[key][4],wide=key==='flex582';
 if(key==='clip582'){
  box(x,y-.047,z,.069,.171,.062,ink);box(x,y+.051,z-.032,.053,.046,.012,col);
  box(x,y+.116,z,.08,.026,.052,'#c9d2d9');box(x,y+.003,z-.033,.028,.014,.009,'#90eab2',1)
 }else{
  box(x,y-.061,z,.034,.162,.037,col);box(x,y+.093,z,.044,.026,.039,ink);
  box(x,y+.117,z,wide?.127:.092,.036,.041,col);box(x,y+.127,z+.017,wide?.112:.083,.016,.014,'#e4e0d7')
 }
}
V.groom=()=>{
 const f=p.f,here=closestFixture(['mirror','sink','vanity','stylist']),sink=closestFixture(['sink']),g=recordOf(p).gear,lock=!!(p.q.length||p.ride||G.heat||inFacility());
 const name=v=>v<=.1?'Smooth':v<24?'Light':v<57?'Growing':v<85?'Natural':'Full';
 const option=(g.flex582&&g.twin582?choice582('Use first','blade',{twin582:'Cut Rate Twin',flex582:'Swerve Flex'}):'')+(g.gel582&&g.twin582?toggle('Use shave gel · '+g.gel582+' left',cabinet582().gel,t=>{cabinet582().gel=t;saveTimer=38;redraw(true)}):'');
 const rows=[['shadow','Facial hair'],['forearms','Forearms'],['calves','Legs']].map(([key,label])=>{
  const beard=key==='shadow'&&f.beard,trim=plan582(key,true),shave=plan582(key,false);
  const minutes=shave?packs582[shave.key][0]+' · '+shave.cost+' use'+(shave.cost===1?'':'s')+(shave.gel?' + gel':''):'Razor required';
  return `<div class="box">${bar(label,f[key],'#efae78',beard?['','Mustache','Beard','Goatee'][f.beard]:name(f[key]))}<small>${minutes}</small><div class="actions">${btn(trim?'Trim · '+trim.minutes+' min':'Get clippers',()=>startGroom(key,true),'small grow',lock||!beard&&f[key]<=17||trim&&!here)}${btn(shave?'Shave · '+shave.minutes+' min':'Get razor',()=>startGroom(key,false),'small grow',lock||!beard&&!f[key]||shave&&!sink)}</div></div>`
 }).join('');
 const summary=[g.clip582?'Clippers':'',g.twin582?'Twin ×'+g.twin582:'',g.flex582?'Flex ×'+g.flex582:'',g.gel582?'Gel ×'+g.gel582:''].filter(Boolean).join(' · ');
 const detail=!here?'Find a mirror to trim or a sink to shave.':!sink?'Dry trim only. Shaving needs a sink.':after582(p)?'Aftershave balm gives extra comfort now.':'Use clippers dry or shave at the sink.';
 return panel('Grooming',esc(f.name)+' · '+short227(G.day,true),`${tile('bag','Tools & refills',summary||'Razors, gel and clippers',()=>show('shelf582'))}${option}${headCard241(f,here)}<p>${detail} Body hair is optional and doesn’t affect hygiene.</p><div class="stack growth-list">${rows}</div>${G.flags.biology?growthCard96():'<p>Biology off · growth paused.</p>'}`,btn('Back',back)+(salonOpen96()?btn('Salon services',()=>openLook(40),'primary',false,'spark'):btn('Find a salon',()=>openMap('salon'),'primary',!!G.heat,'pin')),'narrow','shirt')
};
