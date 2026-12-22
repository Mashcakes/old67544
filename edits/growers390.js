// Compact growing cycles run on city days, never wall-clock or the render loop.
const rowNames390=['A','B','C'],crop390=['Salad greens','Radishes','Snap peas'],days390=[3,4,5];
const field390=i=>({x:L.orchard.x+(i===1?3.14:-3.14),z:L.orchard.z-14-i*7});
const stand390=i=>({x:L.orchard.x+(i===1?1.41:-1.41),z:field390(i).z});
function read390(g,x){
 const rows=rowNames390.map((_,i)=>{
  const a=x?.rows?.[i];if(!a||!Number.isInteger(a.sown)||a.sown<1||a.sown>g.day)return null;
  return {sown:a.sown,wet:int(a.wet,56,0,100),age:int(a.age,0,0,days390[i]+3),dry:int(a.dry,0,0,3),mulch:!!a.mulch,water:int(a.water,0,0,g.day)}
 });
 return {rows,day:g.day,sold:int(x?.sold),earned:int(x?.earned),last:int(x?.last,0,0,g.day)}
}
const grow390=()=>G.farm390??=read390(G);
const dead390=(v,i)=>v.dry>=3||v.age>days390[i]+2;
const ready390=(v,i)=>v.age>=days390[i]&&!dead390(v,i);
function status390(v,i){
 if(!v)return 'Open soil';if(dead390(v,i))return v.dry>=3?'Wilted':'Overripe';
 if(ready390(v,i))return v.age===days390[i]+2?'Pick today':'Ready to pick';
 return v.wet<28?'Needs water':!v.age?'Sown':v.age===1?'Sprouting':'Growing'
}
function dawn390(){
 const g=G.farm390;if(!g||g.day===G.day)return;
 g.day=G.day;const notes=[],rain=G.weather==='Rain',hot=outdoor182().temp>29;
 g.rows.forEach((v,i)=>{
  if(!v||dead390(v,i))return;
  const was=ready390(v,i);
  if(rain)v.wet=Math.min(100,v.wet+54);
  if(was||v.wet>=28){v.age++;v.dry=0}else v.dry++;
  v.wet=Math.max(0,v.wet-(hot?36:27)+(v.mulch?9:0));
  if(!was&&ready390(v,i)||dead390(v,i)||v.dry===1)notes.push(crop390[i]+' · '+status390(v,i))
 });
 if(notes.length)msg('Orchard growers',notes.join('. ')+'. Visit the rows behind the farm stand.')
}
const at390=()=>!p.lot&&!p.ride&&!G.heat&&!p.ward&&!p.down&&!G.rideJob&&!G.task?.time&&!inFacility()&&dist(p,L.orchard)<38;
function fieldOffer390(){
 if(!at390())return null;
 for(let i=0;i<3;i++)if(dist(p,field390(i))<4.5)return ['r','Row '+rowNames390[i]+' · '+crop390[i],()=>show('field390',{i})];
 return null
}
const fieldLink390=l=>l!==L.orchard?'':tile('seed','Growers’ rows','Plant, water & harvest · behind the stand',()=>at390()?show('field390'):openMap('orchard'));
const tasks390={sow:['Sow seeds',24,'Loosen soil','Sow in rows','Cover seeds'],drink:['Water',12,'Inspect the line','Open the valve','Water the roots'],mulch:['Add compost',15,'Redeem voucher','Spread compost','Rake the bed'],pick:['Pack a case',30,'Check the crop','Pick produce','Seal the case'],clear:['Clear row',15,'Remove stalks','Rake the soil','Clear the bed']};
function reason390(i,k,v){
 if(!at390()||p.q.length||p.armed||G.surrender)return 'Visit the rows on foot after finishing your activity.';
 if(v!==grow390().rows[i])return 'Check this row again.';
 if(G.h<7||G.h+tasks390[k][1]/60>=18||closed297(L.orchard,G.day))return 'Field hours · 7 AM to 6 PM on open days.';
 if(!v)return k!=='sow'?'Choose a crop first.':G.inv.seed?'':'Buy a seed packet at the stand.';
 const lost=dead390(v,i),ready=ready390(v,i);
 if(k==='clear'&&lost)return '';
 if(k==='pick'&&ready)return spaceFor('case390')?'':'Free 4 L in your bag.';
 if(lost||ready)return 'Check the crop again.';
 if(k==='mulch'&&!v.mulch)return trash373().compost?'':'Requires a Public Works compost voucher.';
 if(k==='drink')return hold372(L.orchard)?'Irrigation offline · utility repairs.':v.water===G.day?'Watered today.':v.wet>75?'Soil is wet.':'';
 return 'Choose another field task.'
}
function approach390(i,k,v){
 const owner=p,why=reason390(i,k,v);if(why)return toast(why);
 guardTime(tasks390[k][1]/60,()=>{
  if(p!==owner||reason390(i,k,v))return;
  const job={i,k,v,owner},goal=stand390(i);
  if(dist(p,goal)<.39)return start390(job);
  const path=footPath(p,goal);if(!path||dist(path.at(-1)||p,goal)>.4)return toast('Use the gravel aisle behind the stand.');
  // The A* path is dense. Keep the bend around the stalls, not 50 camera turns.
  const route=[];for(let n=0;n<path.length;){let last=n;while(last+1<path.length&&footSegment(route.at(-1)||p,path[last+1],'',.44))last++;route.push(path[last]);n=last+1}
  route[route.length-1]={...goal,row390:job};closeAll();resetKeys();
  walkTarget=route.reduceRight((next127,t)=>({...t,next127,hike127:true}),null);
  camYaw=angle(p,walkTarget);camHold=1.6;toast('Walking to row '+rowNames390[i]+' · move to cancel')
 })
}
function start390({i,k,v,owner}){
 const here=()=>p===owner&&dist(p,stand390(i))<.48;
 if(!here())return;
 const why=reason390(i,k,v);if(why)return toast(why);
 const [label,minutes,...parts]=tasks390[k],pos=field390(i),day=G.day;
 p.a=angle(p,pos);camYaw=p.a+.62;camHold=7;
 livedStep('tidyPark',label+' · Row '+rowNames390[i],minutes/60,0,null,{category:'excursion',pos,plant259:true,seconds:5.5,outdoors:true,parts,motions:k==='pick'?['tidyPark','tidyPark','packUp']:undefined},()=>{
  const g=grow390();if(!here()||g.rows[i]!==v||G.heat||G.day!==day||G.h>=18||closed297(L.orchard,G.day))return;
  if(k==='sow'&&!v){if(!take('seed'))return;g.rows[i]={sown:day,wet:56,age:0,dry:0,water:0,mulch:false}}
  else if(k==='drink'){if(hold372(L.orchard))return toast('Water service interrupted.');v.wet=98;v.water=day;v.dry=0}
  else if(k==='mulch'){const t=trash373();if(!t.compost||v.mulch)return;t.compost--;v.mulch=true}
  else if(k==='pick'&&ready390(v,i)){if(!spaceFor('case390'))return toast('Free 4 L in your bag.');g.rows[i]=null;giveItem('case390');toast('One sealed produce case in your bag.')}
  else if(k==='clear'&&dead390(v,i))g.rows[i]=null;else return;
  changeNeed({energy:-4,hygiene:-3});skill('body',.09);saveTimer=39;
  show('field390',{i})
 })
}
const offer390=()=>Math.round((22+Math.max(0,3-Math.floor(dock374().cold/20))*2)*supply91('ing_veg'));
function sell390(){
 const actor=p,d=dock374(),price=offer390(),ok=()=>p===actor&&dockSite374(L.cannery)&&d===G.freight374&&d.cold<220&&G.inv.case390>0&&!G.heat;
 if(!ok()||p.q.length||G.h+.17>=L.cannery.hours[1])return;
 guardTime(1/6,()=>{if(!ok())return;
  livedStep('packUp','Deliver produce',1/6,0,closestFixture(['counter','table']),{category:'service',speaker:'Receiving lead',parts:['Check seal','Weigh case','Print receipt'],motions:['packUp','packUp','notes'],seconds:4.8},()=>{
   if(!ok()||!take('case390'))return toast('Delivery declined. No produce taken.');
   const g=grow390();g.sold++;g.last=G.day;g.earned+=price;d.cold++;transact(price,'BayCrate · produce sale',true);saveTimer=39;show('dock374',{id:'cannery'})
  })
 })
}
function receive390(){
 const count=G.inv.case390||0,full=dock374().cold>=220;
 return `<div class="notice390"><b>Local growers</b><small>${count} sealed in bag · ${full?'Cold room full':money(offer390())+' per case'}${G.farm390?.sold?' · '+money(G.farm390.earned)+' earned':''}</small>${count?btn('Sell one case · 10 min',sell390,'primary fill',full||G.h+.17>=L.cannery.hours[1]||!!p.q.length,'box'):btn('Find Orchard Farm Stand',()=>openMap('orchard'),'fill small',false,'pin')}</div>`
}
V.field390=o=>{
 if(!at390())return panel('Growers’ rows','Orchard Hill','<p>Walk up to the farm stand on foot.</p>',btn('Back',back)+btn('Find farm',()=>openMap('orchard'),'primary'),'narrow','seed');
 const g=grow390(),i=o.i??0,v=g.rows[i],time=usClock44(G.h),on=G.inv.case390||0;
 const tabs=g.rows.map((a,n)=>`<button ${action(()=>{o.i=n;redraw()})} aria-pressed="${n===i}"><strong>${rowNames390[n]}</strong><b>${crop390[n]}</b><small>${status390(a,n)}</small></button>`).join('');
 const task=k=>{const issue=reason390(i,k,v),[label,min]=tasks390[k];return btn(label+' · '+min+' min',()=>approach390(i,k,v),(k==='mulch'?'':'primary ')+'fill',!!issue,k==='drink'?'water':k==='pick'?'box':'seed')+(issue?`<small>${issue}</small>`:'')};
 const title=crop390[i],age=days390[i],ready=v&&ready390(v,i);
 const left=ready?age+2-v.age:0;
 const info=!v?`<p>Plant one seed packet. Allow ${age} growing days and keep the soil moist. Dry days can delay the harvest.</p>`:dead390(v,i)?'<p>The crop was lost. Clear this row before planting again.</p>':ready?`<p>${!left?'Last day to pick.':left===1?'Pick by tomorrow.':'Pick within two days.'} One sealed case needs 4 L of bag space.</p>`:`${bar('Moisture',v.wet,'#79c9fd',v.wet+'%')}<p>${v.age} of ${age} growing days · ${v.mulch?'Compost slows drying.':'Rain waters the bed. Compost keeps it damp longer.'}</p>`;
 const actions=!v?task('sow')+(dist(p,L.orchard)<9&&serviceOpen(L.orchard)?btn('Buy seeds',()=>show('shop',{id:'orchard',branch:'orchard'}),'small fill',false,'bag'):''):dead390(v,i)?task('clear'):ready?task('pick'):task('drink')+(v.mulch?'':task('mulch'));
 const body=`<div class="field390"><div class="head390">${ic('seed',27)}<div><strong>Orchard Hill</strong><small>${short227(G.day)} · ${time} · ${G.weather}</small></div></div><nav>${tabs}</nav><article><b>Row ${rowNames390[i]} · ${title}</b>${info}${actions}</article><div class="notice390"><b>Farm to freight</b><small>${G.inv.seed||0} seed packet${G.inv.seed===1?'':'s'} · ${on} case${on===1?'':'s'} in bag</small><p>Sell sealed cases to BayCrate at Cannery Freight or unpack them at home. Today’s offer: ${money(offer390())}.</p>${btn('Find Cannery Freight',()=>openMap('cannery'),'small fill',false,'pin')}</div></div>`;
 return panel('Growers’ rows','Field hours · 7 AM – 6 PM',body,btn('Back',back,'fill'),'narrow','seed')
};
function debug390(o,{quick}){
 const g=grow390();return group371('Grower account',`${g.sold} cases sold · ${money(g.earned)} received. Inventory changes use Items.`,pack371(dock374(),[['cold','Cold room · cases',220]])+pack371(trash373(),[['compost','Compost vouchers',6]]))+
 g.rows.map((v,i)=>group371(rowNames390[i]+' · '+crop390[i],status390(v,i),v?pack371(v,[['age','Growing days',days390[i]+3],['wet','Moisture'],['dry','Dry days',3]])+action371(quick('Ready to pick',()=>Object.assign(v,{age:days390[i],dry:0}),'check'),quick('Wilt',()=>v.dry=3,'sun')):quick('Plant test row',()=>g.rows[i]={age:0,wet:57,dry:0,water:0,sown:G.day,mulch:false},'seed'))).join('')
}