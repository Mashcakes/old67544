// Localized, non-graphic recovery data on the existing civilian record.
// Regional pain and long-term mobility are distinct from current HP.
const areas120=['Head','Torso','Left arm','Right arm','Left leg','Right leg'];
const plans120=[['Self-pay',0,0,0],['Harbor Basic',39,38,.62],['Harbor Plus',76,12,.85]];
function readBody120(x={}){
 const parts=areas120.map((_,i)=>{const v=x?.parts?.[i],loss=i>1&&!!v?.loss;return {pain:num(v?.pain,0,0,100),at:num(v?.at,0,0),loss,device:loss&&!!v?.device,adapt:num(v?.adapt,0,0,100),cause:text(v?.cause,'Impact',35)}});
 return {parts,tier:int(x?.tier,0,0,2),until:num(x?.until,0,0),deduct:int(x?.deduct,0,0,38),next:num(x?.next,0,0),claims:arr(x?.claims).filter(e=>e&&e.label).slice(0,8).map(e=>({label:text(e.label,'Visit',42),at:num(e.at,0,0),gross:int(e.gross,0,0,50000),paid:int(e.paid,0,0,50000)}))}
}
const body120=a=>citizen(a).body120??=readBody120();
const worst120=b=>b?Math.max(...b.parts.map(v=>v.pain)):0;
const mobility120=a=>!!recordOf(a)?.body120?.parts.some((v,i)=>i>=4&&v.loss&&!v.device);
function legPain120(a){const b=recordOf(a)?.body120;return b?Math.max(...b.parts.slice(4).map(v=>Math.max(v.pain,v.loss?(100-v.adapt)*.47:0))):0}
function handEffort120(a){const b=recordOf(a)?.body120;return b?b.parts.slice(2,4).reduce((v,l)=>v+Math.max(l.pain,l.loss&&!l.device?100-l.adapt*.64:0)*.004,0):0}
function injury120(a,damage,cause,accident=false,limb=false){
 if(!knownActor(a)||a.dead||damage<2.75||!Number.isFinite(damage)||a===p&&cheats.safe)return;
 const b=body120(a),r=rng(mix69(G.seed,G.day,Math.floor(worldTime*7),Math.floor(damage*3),cause.length,120));
 const candidates=limb?[2,3,4,5,4,5]:accident?[4,5,1,2,3,0,4,5,1]:[0,1,1,2,3,4,5];
 const i=pickSeed(r,candidates),part=b.parts[i];
 part.pain=cl(part.pain*.62+damage*(limb?2.68:accident?2.05:1.51),4,100);part.at=now();part.cause=cause;
 if(accident&&damage>=28){const v=b.parts[i===1?0:1];v.pain=cl(v.pain+damage*.56,0,100);v.cause=cause;v.at=now()}
 // Occasional permanent outcomes are limited to catastrophic accidents.
 if(accident&&G.flags.accidents&&G.flags.biology&&damage>=54&&i>=2&&!b.parts.some(v=>v.loss)&&r()<cl((damage-48)*.0029,0,.22)){
  part.loss=true;part.adapt=5;part.device=false;part.pain=100;
  if(a===p)msg('Mercy General',areas120[i]+' · limb loss. Mobility support, prosthetic fittings and ongoing rehab are available in Health → Body map.')
 }
 if(a===p&&damage>5){hudTimer=0;saveTimer=38}
}
function rehabClock120(a,h,sleep){
 const r=recordOf(a),b=r?.body120;if(!b)return;
 if(b.tier&&b.until<=now()){b.tier=0;b.deduct=0;if(a===p)msg('Harbor Health','Your medical policy has ended. There is no automatic charge. Renew in Health → Medical coverage.')}
 const recovery=(r.care?1.45:.32)*(sleep?2.02:1)*(a.need.water<14?.7:1);
 for(const v of b.parts){
  if(v.pain)v.pain=Math.max(0,v.pain-h*recovery);
  if(v.loss&&!sleep&&v.pain<50)v.adapt=Math.min(100,v.adapt+h*(v.device?.24:.11))
 }
}
function rate120(b,gross){
 const tier=b?.until>now()?b.tier:0,ded=tier?Math.min(b.deduct,gross):0,paid=Math.round((gross-ded)*plans120[tier][3]);
 return {gross120:gross,deduct120:ded,insured120:paid,cost:gross-paid}
}
function claim120(b,m,label){
 b.deduct=Math.max(0,b.deduct-m.deduct120);
 b.claims.unshift({label,at:now(),gross:m.gross120,paid:m.insured120});b.claims.length=Math.min(b.claims.length,8)
}
function coverLink120(r){const b=r.body120;return tile('file','Medical coverage',b?.tier&&b.until>now()?plans120[b.tier][0]+' · renew by '+dayStamp(b.until):'Self-pay · compare individual plans',()=>show('health',{tab:'cover120'}))}
function portal120(r){
 const n=r.body120?.parts.filter(v=>v.pain>.2||v.loss).length||0;
 return `<div class="stack portal120">${tile('body','Body map',n?n+' affected '+(n===1?'area':'areas')+' · review support':'Movement, recovery and rehabilitation',()=>show('health',{tab:'regions'}),n?tag(String(n),''):'')}${coverLink120(r)}</div>`
}
function enroll120(t){
 const [label,cost,ded,share]=plans120[t],b=body120(p);
 confirmBox('Activate '+label+'?',money(cost)+' cash for 7 days. You pay the first '+money(ded)+' of new bills. The plan then pays '+Math.round(share*100)+'%. Existing balances are unchanged. No automatic renewal.',()=>{
  if(b!==recordOf(p)?.body120||b.until>now()||!spend(cost,label))return;
  Object.assign(b,{tier:t,deduct:ded,until:now()+168});saveTimer=38;back();toast('Covered until '+dayStamp(b.until))
 },'Enroll · '+money(cost))
}
function support120(i,device){
 const r=recordOf(p),b=body120(p),v=b.parts[i],label=device?'Prosthetic fitting':'Rehabilitation',h=device?1.24:.64;
 if(!atClinic120()||!v||device&&(!v.loss||v.device||v.pain>32)||!device&&(b.next>now()||!v.loss&&!v.pain))return;
 const price=device?640:33,m=rate120(b,price),data={title:label,category:'service',speaker:'Rehabilitation team',seconds:device?10.4:8.1,parts:device?['Measurements','Fit & balance','Review']:['Intake','Guided movement','Check out'],motions:['notes','speaking','stretch'],lines:device?['Let’s check the measurements.','Tell me how that feels when you move.','We can adjust it at your next visit.']:['How has your '+areas120[i].toLowerCase()+' been?','Take your time. We’ll stop if you need to.','Let’s review your progress next visit.']};
 confirmBox(label+'?',areas120[i]+' · '+durationText(h)+' · estimated patient charge '+money(m.cost)+'. Any unpaid amount goes to your Mercy bill.',()=>{
  if(!atClinic120())return;
  livedStep('notes',label,h,0,closestFixture(['counter','desk']),data,()=>{
   if(r!==recordOf(p)||r.body120!==b||device&&v.device)return;
   const charge=rate120(b,price);claim120(b,charge,label);r.receipts=(r.receipts||0)+charge.cost;r.debt=(r.debt||0)+charge.cost;payHealth(personalId(),charge.cost);
   if(device){v.device=true;v.adapt=Math.max(v.adapt,38)}else{v.pain=Math.max(0,v.pain-16);v.adapt=Math.min(100,v.adapt+19);b.next=now()+6;p.bio.injury=Math.max(0,p.bio.injury-1.48)}
   changeNeed({comfort:8,energy:-4});saveTimer=38;msg('Mercy General',label+' · '+areas120[i]+'. Your share: '+money(charge.cost)+'.');show('health',{tab:'regions',area120:i})
  })
 },'Check in')
}
function atClinic120(){return p.lot==='clinic'&&!inFacility()&&!G.access?.forced&&!p.q.length&&canTravel()&&!p.ride&&!p.armed}
function clinic120(o,r){
 const b=body120(p),active=b.until>now()&&b.tier,coverage=o.tab==='cover120',current=active?plans120[active]:plans120[0];let body='';
 if(coverage){
  body=`<div class="policy120"><small>${ic('care',17)} HARBOR HEALTH</small><strong>${current[0]}</strong><span>${esc(p.f.name)} · ${active?'Until '+dayStamp(b.until):'No active policy'}</span>${active?`<div>${money(b.deduct)} deductible left · ${Math.round(current[3]*100)}% covered after</div>`:''}</div>`;
  if(!active)body+='<div class="stack">'+[1,2].map(k=>{const [n,c,d,s]=plans120[k];return tile('file',n+' · '+money(c),money(d)+' deductible, then '+Math.round(s*100)+'% covered',()=>enroll120(k),tag('7 days'),G.cash<c||p.ward||!!p.q.length)}).join('')+'</div>';
  body+='<p>Individual cover for Mercy visits, billed care, rehabilitation and prostheses. No auto-renewal. Past balances, cosmetic services and retail items are excluded.</p>'
 }else{
  const index=o.area120??b.parts.reduce((x,v,k)=>v.pain+Number(v.loss)*101>b.parts[x].pain+Number(b.parts[x].loss)*101?k:x,1),v=b.parts[index];
  const tone=v=>v.loss?'#adacff':v.pain>=55?'#ff866c':v.pain>.2?'#f2c774':'#66cdb8';
  const condition=v=>v.loss?v.device?'Prosthesis fitted':'Limb loss':v.pain>=55?'Severe':v.pain>=21?'Restricted':v.pain>.2?'Sore':'Clear';
  const shapes=['M50 3a11 12 0 1 0 .01 0','M44 29H56L68 33L64 63L66 88L50 93L34 88L36 63L32 33Z','M71 34Q79 34 80 43L86 65L92 91L85 94L76 67L69 48Z','M29 34Q21 34 20 43L14 65L8 91L15 94L24 67L31 48Z','M52 96L66 91L68 123L67 162L74 169H57L54 126Z','M48 96L34 91L32 123L33 162L26 169H43L46 126Z'];
  body=`<div class="chart120"><svg viewBox="0 0 100 174" aria-label="Front body view">${shapes.map((d,i)=>`<path d="${d}" fill="${tone(b.parts[i])}" opacity="${i===index?1:.56}" stroke="${i===index?'white':'transparent'}" stroke-width="1.65" ${action(()=>{o.area120=i;redraw(true)})}/>`).join('')}</svg><div>${b.parts.map((k,i)=>`<button aria-pressed="${index===i}" ${action(()=>{o.area120=i;redraw(true)})}><b>${areas120[i]}</b><span style="color:${tone(k)}">${condition(k)}</span></button>`).join('')}</div></div><div class="box"><b>${areas120[index]} · ${condition(v)}</b>`;
  if(v.at)body+=`<p>${esc(v.cause)} · ${dayStamp(v.at)}</p>`;
  if(v.pain>.2)body+=bar('Discomfort',v.pain,tone(v))+`<p>${index<2?'Rest and prescribed care improve recovery.':index>=4?'Soreness reduces walking speed and may limit running.':'Everyday hand tasks may take longer.'}</p>`;
  if(v.loss)body+=bar('Adaptation',v.adapt,'#adaafe')+`<p>${v.device?'Fitted support · follow-up available.':v.pain>32?'Continue recovery before your fitting.':index>=4?'Crutches available. A fitting can restore mobility.':'A fitting can assist with everyday tasks.'}</p>`;
  if(v.loss||v.pain>.2){
   body+=atClinic120()?`<div class="actions">${btn(b.next>now()?'Next · '+dayStamp(b.next):'Rehab · '+money(rate120(b,33).cost),()=>support120(index,false),'small',b.next>now())}${v.loss&&!v.device?btn('Fitting · '+money(rate120(b,640).cost),()=>support120(index,true),'small',v.pain>32):''}</div>`:tile('pin','Rehabilitation desk',p.ward?'Available after discharge':'Visit Mercy General for follow-up',()=>openMap('clinic'))
  }else body+='<p>No active restriction in this area.</p>';
  body+='</div>'
 }
 if(coverage){body+='<h3>Claims &amp; visits</h3>'+ (b.claims.map(m=>`<div class="listrow"><div><strong>${esc(m.label)}</strong><p>${dayStamp(m.at)} · ${money(m.gross)} billed · ${money(m.paid)} covered</p></div><b>${money(m.gross-m.paid)}</b></div>`).join('')||'<p>No visits recorded on this statement.</p>')}
 return panel(coverage?'Medical coverage':'Body map',esc(p.f.name)+' · '+money(G.cash),body,btn('Back',back)+btn(coverage?'Medical bills':'Care plan',()=>replace('health',{tab:coverage?'bill':'plan'}),'primary'),'narrow','care')
}
function brace120(a,b,w,leg){
 const at=t=>a.map((n,k)=>mix(n,b[k],t)),size=(leg?.112:.093)*w;
 link(at(.21),at(.695),size,'#dbe2dc',size*.9,8);link(at(.57),at(.65),size,'#7d9a9e',size*.99,8)
}
function device120(a,b,v,w,leg){
 const at=t=>a.map((n,k)=>mix(n,b[k],t));
 link(a,at(.27),.108*w,'#343951',.087*w,9);
 if(!v.device){oval(...at(.27),.086*w,.065,.088*w,'#43475f',7);return false}
 link(at(.235),at(.326),.091*w,'#79bea6',.081*w,9);link(at(.323),b,.044*w,'#919da9',.041*w,8);
 if(!leg)oval(...b,.063,.09,.069,'#445264',8);return true
}