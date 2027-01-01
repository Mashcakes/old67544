const speed747=()=>G.inv.roll718?.65:G.inv.orbit730?.8:1;
function toolNote747(){return `<small class="perk747">${ic('tool',14)} ${G.inv.roll718?'Tool roll':'Compact kit'} · ${Math.round(100*(1-speed747()))}% less repair time</small>`}
function spare747(vehicle){
 const c=vehicle||getServiceCar(),actor=p,why=()=>{
  if(!c||!c.own||!civil722(c)||p!==actor||!G.cars.includes(c)||p.ride||!canReachCar(c)||!access700(c))return 'Stand beside a car you own with its keys.';
  if(c.order702||p.q.length||p.armed||G.heat||G.surrender||exchange||inOtherUse(c)||abs(c.s)>.1||inSalt(c)||unsafe289(c)||c.flooded)return 'Wait for the car to be safely parked.';
  if(c.hp<12)return 'Major damage · a workshop or full repair kit is needed.';
  if(c.hp>=99.99)return 'No repairs needed.';
  if(!hasTool718(c))return 'Mechanic’s tool roll needed.';
  return G.inv.parts?'':'Bring a spare part.'
 };
 const issue=why();if(issue)return toast(issue);
 const fix=Math.min(100-c.hp,10+Math.floor(p.skills.mechanic*.6));
 confirmBox('Minor repair?',CAR[c.type].n+' · restore '+Math.ceil(fix)+' condition with one spare part. The tool roll is reusable. Allow 20 minutes.',()=>{
  const reason=why();if(reason)return toast(reason);
  const start=c.hp,lot=p.lot;
  livedStep('garageWork','Minor vehicle repair',1/3,0,null,{category:'solo',seconds:6.9,parts:['Inspect','Fit part','Check condition'],motions:['notes','garageWork','notes'],outdoors:!lot},()=>{
   if(why()||lot!==p.lot||c.hp!==start||!take('parts'))return toast('Repair interrupted · no parts used.');
   repair290(c,fix);skill('mechanic',.24);toast('Minor repair · '+Math.round(c.hp)+'% condition','var(--green)')
  })
 },'Use one part')
}
function restricted747(bench=false){
 const m=memberFile(),key='nova730',got=!!G.inv[key];
 if(!bench)return `<p>${got?'Service tablet on hand.':'Service tablets aren’t sold at meets or retail counters. Crew members can earn access through completed jobs.'}</p>`+(m?btn('Crew workbench',()=>showMarket(null,'bench124'),'small',false,'tool'):'');
 if(!m)return '';
 const me=p,c=crewOf(),cost=ITEMS[key][1];
 const reason=()=>got||G.inv[key]?'Already carrying one':m.completed<2?'Complete two crew jobs':m!==memberFile()||p!==me||!insideOpen(L[c.base])?'Collect at '+L[c.base].n:!spaceFor(key)?'Make space in inventory':purse607()<cost?'Not enough cash':p.armed||G.heat||p.q.length||G.surrender?'Finish your current activity':'';
 const take=()=>{if(reason())return;confirmBox('Collect a service tablet?',c.name+' · '+money(cost)+' from cash. Crew issue for professional skill challenges.',()=>{
  if(reason()||!spend(cost,'Crew issue'))return back();giveItem(key);crewHistory(m,'Collected a service tablet.');saveTimer=39;back();toast('Service tablet · in bag')
 },'Collect')};
 return `<div class="box"><div class="between"><b>Service tablet</b>${tag('Crew issue','gold')}</div><p>${esc(reason()||'Reusable equipment · professional challenges')}</p><div class="flex">${btn('Collect · '+money(cost),take,'small',!!reason(),'tool')}${p.lot!==c.base?navigateButton(L[c.base]):''}</div></div>`
}
const open747=()=>{const l=L[night716()];return G.h>=16&&G.h<Math.min(l.hours[1],20)&&serviceOpen(l)};
const meetZone747=q=>!!(q&&open747()&&dist(q,L[night716()].entry)<51);
const near747=()=>open747()&&(p.lot===night716()&&!G.access?.forced||!p.lot&&dist(p,counter747())<4.4);
const field747=()=>L[night716()].bay701;
function counter747(){const b=field747();return {x:b.x+11.6*b.face,z:b.z+24.6*b.face}}
const valid747=()=>near747()&&!p.armed&&!G.heat&&!G.surrender&&!p.q.length&&!p.down&&!inFacility()&&!exchange;
function booth747(){
 const l=L[night716()],here=near747();
 return tile('tool','Parts swap',!open747()?'Opens at 4 PM · '+l.n:here?'Meet prices · limited stock':'By reception at '+l.n,()=>show('swap747',{}),tag(open747()?'Open':'Today',open747()?'good':''))
}
const table747=['parts','roll718','kit','orbit730'];
function offer747(k){
 const n=hash652('stock '+k+G.day+G.seed),max=k==='parts'?4:k==='kit'?2:1,used=G.cool['swapday747_'+k]===G.day?int(G.cool['swaps747_'+k]):0;
 const left=cl(max-used,0,max),price=Math.round(ITEMS[k][1]*(.67+(n%19)/100));return {price,left}
}
function collect747(k){
 if(!table747.includes(k)||!valid747())return;
 const {price,left}=offer747(k);if(!left||!spaceFor(k)||!spend(price,'Meet · '+ITEMS[k][0]))return;
 giveItem(k);const name='swapday747_'+k,num='swaps747_'+k;G.cool[num]=(G.cool[name]===G.day?G.cool[num]||0:0)+1;G.cool[name]=G.day;
 saveTimer=39;hudTimer=0;Sound.play('cash');redraw(true);toast(ITEMS[k][0]+' · in your bag','var(--green)')
}
V.swap747=()=>{
 const l=L[night716()],at=near747(),open=open747(),rows=table747.map(k=>{
  const [name,price,note]=ITEMS[k],o=offer747(k),room=spaceFor(k);
  return `<section><div>${ic('tool',18)}</div><div><b>${name}</b><p>${note} · ${liters(k)} L</p><small>${o.left} left &nbsp; / &nbsp; ${G.inv[k]||0} carried</small></div><div>${btn(!o.left?'Sold out':!room?'Bag full':money(o.price),()=>collect747(k),'small',!o.left||!room||!valid747()||purse607()<o.price)}<s>${money(price)}</s></div></section>`
 }).join('');
 return panel('Parts swap',nights716[l.id][0]+' · '+money(G.cash),`<section class="swapnote747"><div><b>${esc(l.n)}</b>${tag(open?'Open':'Closed',open?'good':'')}</div><p>4 PM – ${usClock44(Math.min(l.hours[1],20))} · ${at?'Meet table & reception':'Collect at the striped tent or inside reception'}</p></section><div class="swap747">${rows}</div><p>Stock is shared for the night. No entry fee or judging required.</p>`,btn('Back',back)+(at?btn('Inventory',()=>show('bag'),'primary grow',false,'bag'):btn('Set GPS',()=>pinLocation(l),'primary grow',false,'pin')),'narrow','tool')
};
function draw747(){
 if(!open747()||!visible(counter747(),4)||dist(p,counter747())>91)return;
 const pt=counter747(),b=field747();tr(pt.x,pt.z,b.face>0?0:PI);
 const navy='#223947',trim=b.stripe||'#ef9955',cream='#f7e5c2';
 for(const j of [-1,1])for(const i of [-1,1])cylinder(j*1.95,.04,i*.71,.044,2.26,'#b1bdba',6);
 tapered(0,2.25,0,4.34,.52,1.88,1.22,.37,navy);box(0,2.05,0,4.47,.25,1.92,navy);
 for(let i=-5;i<=5;i++)box(i*.395,2.02,0,.389,.09,1.97,i%2?cream:trim);
 for(const s of [-1,1]){
  tr(pt.x,pt.z,s<0?PI:0);facadeType(0,2.17,.973,'PARTS  /  SWAP',3.2,.174,cream,.48)
 }
 box(0,.043,0,3.16,.87,.87,navy);box(0,.907,0,3.35,.07,.92,'#b98a60');
 for(let k=-3;k<=3;k++){const y=1.04+(k%3)*.015;box(.41*k,.976,0,.35,.166,.38,k%2?trim:'#73858a');box(.41*k,y,.202,.22,.062,.024,cream)}tr()
}
