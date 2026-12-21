function readLinen79(v){
 const pieces={};for(const [k,t] of Object.entries(v?.pieces||{})){
  if(!/^\d{1,2}$/.test(k)||!wardrobe[k]||!t)continue;
  pieces[k]={use:num(t.use,0,0,96),spot:!!t.spot,treated:!!t.spot&&!!t.treated,until:num(t.until,0,0,1e8)}
 }
 return {pieces,manual:!!v?.manual,exposure:num(v?.exposure,0,0,6),day:int(v?.day),alert:int(v?.alert)}
}
const linen79=a=>a.linen79??=readLinen79(),washPiece79=(a,k)=>a?.linen79?.pieces[k];
function fabricMark79(f,hip,wide,skirt){
 const a=faceActors.get(f);if(!a||a.f.look!==f.look||!washPiece79(a,f.look)?.spot)return;
 const shade=blend(f.pal.pants,'#823533',.74);oval(-.058*wide,hip+.024,skirt?.187:.145,.052*wide,.036,.009,shade,7);oval(-.031*wide,hip+.057,skirt?.182:.145,.029,.029,.008,shade,6)
}
function useSet79(a){
 const z=recordOf(a);if(!periodToday(a)||!z||z.aidDay===G.day)return false;
 if(!a.ward&&!detained(a)){if(!(z.gear.personal>0))return false;z.gear.personal--}
 z.aidDay=G.day;linen79(a).exposure=0;changeNeed({hygiene:8,comfort:12},a);saveTimer=38;return true
}
const flow79=day=>day===2?['Heavy',1.5]:day<=3?['Moderate',2.25]:['Light',3.5];
function linenClock79(dt){
 if(watching||dt<=0)return;
 for(const k of G.house){
  const a=G.people[k];if(!a||a.dead||a.down)continue;
  const z=recordOf(a),v=linen79(a),item=v.pieces[a.f.look]??={use:0};
  if(v.day!==G.day){v.day=G.day;v.exposure=0}
  if(G.flags.motives&&!a.ward&&!detained(a)){
   const was=item.use;item.use=Math.min(96,item.use+dt*(1+cl(a.bio.wet,0,100)*.006));
   if(was<24&&item.use>=24&&a===p)toast('This outfit could use a wash.');
   if(was>=24||item.spot)changeNeed({comfort:-.6*dt},a)
  }
  if(!z||!periodToday(a)||z.aidDay===G.day){v.exposure=0;continue}
  if((!v.manual||a.ward||detained(a))&&useSet79(a))continue;
  const [flow,delay]=flow79(cyclePhase(a).day);
  if(z.absence!==G.day){z.absence=G.day;changeNeed({comfort:-5},a);if(a===p)msg('Self-care',z.gear.personal?'Manual care · Use a daily set under Health → Self-care.':'Out of period care sets. Pick up a free pack at Mercy General or order from Supplies.')}
  v.exposure=Math.min(delay,v.exposure+dt);
  if(v.exposure+1e-6<delay||item.spot)continue;
  item.spot=true;item.treated=false;v.exposure=0;changeNeed({hygiene:-8,comfort:-7},a);
  if(a===p&&v.alert!==G.day){v.alert=G.day;toast('Outfit stained · check Self-care');msg('Self-care',flow+' flow · Your '+wardrobe[a.f.look][0]+' needs a wash. Change into a spare and pre-treat at a sink or use a deep clean.')}
 }
}
function apply79(){
 const z=recordOf(p);if(!periodToday(p)||!z.gear.personal||z.aidDay===G.day||p.q.length||p.ride||G.heat)return;
 const f=closestFixture(['toilet','sink']);if(!f&&(!p.lot||p.lot!==homeId()&&!hasAccess(L[p.lot])))return toast('Go indoors for privacy.');
 const a=p;perform('ready','Period care',.08333,0,()=>{if(a!==p||!useSet79(a))return;advance(5/60);toast('Care set used · covered for today.','var(--green)')},f)
}
function periodBox79(short=false){
 if(!p.f.cycle||!G.flags.biology)return '';
 const z=recordOf(p),v=linen79(p),phase=cyclePhase(p),today=periodToday(p),[flow]=flow79(phase.day),covered=z.aidDay===G.day,n=z.gear.personal||0;
 if(phase.stage===-1)return '<div class="note">Monthly rhythm paused.</div>';
 const state=!today?phase.phase:covered?'Covered today':n?'Needs care':'No sets left';
 const status=!today?'A daily set is used only during period days.':covered?'Your daily set covers changes through midnight.':n?'Use one daily set indoors before your clothes are affected.':'Unprotected clothes may stain. Get a free pack at Mercy General.';
 return `<section class="box cycle79"><div class="between"><strong>${today?flow+' flow':'Cycle'} · Day ${phase.day}</strong>${tag(state,covered||!today?'good':'gold')}</div><div class="month79" aria-label="Cycle day ${phase.day} of 28">${Array.from({length:28},(_,i)=>`<i class="${i<5?'period ':''}${i===phase.day-1?'today':''}"></i>`).join('')}</div><p>${n} daily set${n===1?'':'s'} left · ${status}</p>${short?'':toggle('Use a set automatically',!v.manual,u=>{v.manual=!u;if(u)useSet79(p);saveTimer=38;redraw(true)})}<div class="actions">${today&&!covered&&n?btn('Use daily set',apply79,'primary grow',!p.lot||!!p.ride||!!p.q.length||!!G.heat,'heart'):''}${!short?btn('Supplies',()=>show('health',{tab:'kit'}),'small grow',false,'bag'):''}${today&&!n&&!atPharmacy()?btn('Find Mercy',()=>openMap('clinic'),'small grow',false,'map'):''}</div></section>`
}
const worn79=t=>!!(t&&(t.spot||t.use>=8));
function pieceLabel79(t){return t?.until>now()?'Dry in '+spanLabel(t.until-now()):t?.treated?'Treated · wash next':t?.spot?'Stained':t?.use>=24?'Needs a wash':t?.use>=8?'Worn':'Fresh'}
function laundryLink79(){
 const n=Object.values(linen79(p).pieces).filter(worn79).length;
 return tile('shirt','Outfits & laundry',pieceLabel79(washPiece79(p,p.f.look))+' · '+n+' to wash',()=>show('linen79'))
}
function dailyWear79(){return periodBox79()+laundryLink79()}
function fabricNotice79(k){const t=washPiece79(p,k);if(!worn79(t)&&!(t?.until>now()))return '';return `<div class="note"><b>${esc(wardrobe[k][0])}</b> · ${pieceLabel79(t)} ${btn('Laundry',()=>show('linen79',{pick:[k]}),'small')}</div>`}
function machine79(o){if(!p.lot)return null;const f=roomFurniture()[o.machine];return f?.k==='washer'&&f.condition>0?f:closestFixture(['washer'])}
const cycles79={soak:['Pre-treat','At a sink · loosens stains before a normal wash.',8,0],wash:['Wash & dry','Ready to wear. Pre-treat stains first.',40,10],deep:['Deep clean','Soak, wash and dry. Removes untreated stains.',60,12],line:['Cold wash','Air dry for 2 hours. Change out of the load first.',25,5],dry:['Tumble dry','Finish air-drying outfits immediately.',15,3]};
function washInfo79(o,mode,ids){
 const [title,desc,time,base]=cycles79[mode],machine=machine79(o),sink=closestFixture(['sink']),f=mode==='soak'?sink:machine;
 const any=ids.map(k=>washPiece79(p,k)||{}),untreated=any.some(x=>x.spot&&!x.treated),wet=any.filter(x=>x.until>now()).length;
 const detergent=mode==='deep'&&G.inv.detergent>0,atShop=L[p.lot]?.template==='laundry',cost=(atShop?base:0)+(mode==='deep'&&!detergent?3:0);
 const h=Math.max(5,time-(f?.upgrade||0)*3)/60;
 const issue=!ids.length?'Select an outfit':!f?mode==='soak'?'Needs a sink':'Needs a washer':ids.length>4?'Up to 4 at once':mode==='soak'&&!untreated?'No untreated stains':mode==='dry'&&wet!==ids.length?'Select drying items only':mode!=='dry'&&wet?'Finish drying first':mode==='line'&&ids.includes(p.f.look)?'Change clothes first':untreated&&mode!=='deep'&&mode!=='soak'?'Pre-treat stains first':G.cash<cost?'Not enough cash':G.access?.forced||inFacility()||p.q.length||p.ride||G.heat?'Finish current activity':atShop&&!floorReady(L[p.lot],h)?'Not enough time before closing':'';
 return {mode,title,desc,cost,detergent,h,f,issue}
}
function wash79(o,mode,ids){
 if(!ids.every(k=>ownPieces().look.includes(k)))return;
 const {h,cost,detergent,f,title,issue}=washInfo79(o,mode,ids);if(issue)return toast(issue);
 const a=p,labels=ids.map(k=>wardrobe[k][0]);
 guardTime(h,()=>perform(mode==='soak'?'sink':'washer',title+' · '+(ids.length===1?labels[0]:ids.length+' outfits'),h,cost,()=>{
  if(p!==a||detergent&&!G.inv.detergent||cost&&!spend(cost,'Laundry · '+title))return;
  if(detergent)take('detergent');advance(h);
  const v=linen79(a);
  for(const k of ids){const t=v.pieces[k];if(mode==='soak'){if(t?.spot)t.treated=true;continue}
   if(mode==='line')v.pieces[k]={use:0,until:now()+2};else delete v.pieces[k]
  }
  if(!f.prop)f.condition=Math.max(0,f.condition-1);skill('cleaning',mode==='soak'?.13:.38);
  if(ids.includes(a.f.look)&&mode!=='soak'){changeNeed({hygiene:38,comfort:16});moodlet('confident','Freshly washed clothes.',4,34)}
  if(p.lot===homeId()&&mode!=='soak')G.room.clean=cl(G.room.clean+6,0,100);
  saveTimer=38;toast(mode==='line'?'On the line · dry in two hours':mode==='soak'?'Stain treated · wash next':'Laundry ready','var(--green)')
 },f))
}
V.linen79=o=>{
 const all=ownPieces().look.slice().sort((a,b)=>Number(b===p.f.look)-Number(a===p.f.look)||Number(worn79(washPiece79(p,b)))-Number(worn79(washPiece79(p,a))));
 const ids=o.pick??=all.filter(k=>worn79(washPiece79(p,k))).slice(0,4);if(!o.started&&!ids.length)ids.push(p.f.look);o.started=true;
 const machine=machine79(o),sink=closestFixture(['sink']),dry=ids.some(k=>washPiece79(p,k)?.until>now()),mark=ids.some(k=>washPiece79(p,k)?.spot&&!washPiece79(p,k)?.treated);
 const choices=all.map(k=>{const t=washPiece79(p,k),i=ids.indexOf(k);return `<button aria-pressed="${i>=0}" class="piece79" ${action(()=>{if(i>=0)ids.splice(i,1);else if(ids.length<4)ids.push(k);else return toast('Four outfits fit in one load.');redraw(true)})}><i>${ic(i<0?'shirt':'check',18)}</i><span>${esc(wardrobe[k][0])}${p.f.look===k?'<small>Wearing</small>':''}</span><b>${pieceLabel79(t)}</b></button>`}).join('');
 const rows=(dry?['dry']:mark?['soak','deep']:['wash','line','deep']).map(k=>{const x=washInfo79(o,k,ids);if(!x.f)return '';return tile(k==='soak'?'water':'rain',x.title+' · '+Math.round(x.h*60)+' min',x.issue||x.desc+(x.detergent?' Uses one detergent.':''),()=>wash79(o,k,ids),tag(x.cost?money(x.cost):'Free',x.issue?'':'good'),!!x.issue)}).join('');
 const b=`<div class="between"><h3>Load · ${ids.length} / 4</h3>${btn(ids.length?'Clear':'Worn only',()=>{o.pick=ids.length?[]:all.filter(k=>worn79(washPiece79(p,k))).slice(0,4);redraw(true)},'small')}</div><div class="basket79">${choices}</div>${mark?'<p>Use a sink before a normal wash, or choose Deep clean. Detergent from your bag saves $3.</p>':''}${periodToday(p)&&recordOf(p).aidDay!==G.day?btn('No daily set in use · Self-care',()=>show('health',{tab:'daily'}),'fill small',false,'heart'):''}<div class="stack">${rows}${!machine?tile('pin','Find a laundromat','Use a home washer or visit '+L.laundry.n,()=>openMap('laundry')):''}${!sink&&mark?'<p>Visit a working sink to pre-treat a stain.</p>':''}</div>`;
 return panel('Outfits & laundry',esc(p.f.name)+' · '+(machine?L[p.lot].n:'Wardrobe')+' · '+money(G.cash),b,btn('Back',back)+btn('Change outfit',()=>openLook(),'grow',p.ride||!!p.q.length||inFacility(),'shirt'),'narrow','shirt')
}