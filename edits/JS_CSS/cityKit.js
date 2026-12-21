// Fictional equipment cards. Effects are simple arcade actions; there are no
// real-world models, injury ballistics, ammunition or component simulations.
const moves={
 fists:{name:'Fists',desc:'Unarmed stance · always available',col:'#f8bd86',icon:'body'},
 spark:{name:'Spark glove',desc:'Blue arcade burst',col:'#78e9df',fee:86,tier:1,icon:'star'},
 prism:{name:'Prism pulse pistol',desc:'Amber pulse effect',col:'#ffa553',fee:365,tier:2,icon:'star'},
 halo:{name:'Halo ray gun',desc:'Twin rings of light',col:'#a6b4ff',fee:540,tier:2,icon:'sun'},
 echo:{name:'Echo glove',desc:'Magenta arcade burst',col:'#f793da',slot:3,icon:'star'},
 ghost:{name:'Ghost ray gun',desc:'Violet pulse effect',col:'#bb90fc',slot:4,icon:'sun'}
};
const regulated=Object.keys(moves).filter(k=>moves[k].tier);
const papers=[null,{name:'Sport license',fee:48,description:'Spark glove · 14 days'},{name:'City weapons license',fee:120,description:'Includes sport gear and both licensed guns · 28 days'}];
function loadLocker(raw={}){
 const v=raw||{},out={tier:int(v.tier,0,0,2),until:num(v.until,0,0,1e8),choice:own(moves,v.choice)?v.choice:'fists',stock:{}};
 for(const k of regulated)out.stock[k]=int(v.stock?.[k],0,0,9999);
 return out
}
const locker=(a=p)=>a.locker??=loadLocker();
const validTier=()=>locker().until>now()?locker().tier:0;
function gearCount(k){
 const m=moves[k];if(!m)return 0;
 return m.tier?locker().stock[k]:m.slot!=null?memberFile()?.goods[m.slot]||0:1
}
function gearAvailable(k){return !!gearCount(k)&&(!moves[k].tier||validTier()>=moves[k].tier)}
function loadoutKey(){const f=locker();if(!gearAvailable(f.choice))f.choice='fists';return f.choice}
function stampGear(k){
 if(!gearAvailable(k))return;
 locker().choice=k;hudTimer=0;Sound.play('move');toast(moves[k].name+' selected.');redraw(true)
}
function licenseBlock(t){
 if(G.heat||detained(p))return 'Resolve your current case first.';
 if(G.fines.some(f=>!f.paid&&f.amount>0))return 'Pay outstanding city fines first.';
 if(p===main()&&!G.parole.free){if(t===2)return 'Available after your release hearing.';if(!G.parole.checks)return 'Check in with your parole officer first.'}
 if(t===2&&G.civic.cases.some(d=>d.key===personalId()&&d.stage==='closed'&&d.time>0&&now()-d.released<120))return 'Five clear days required after a sentence.';
 if(validTier()>t)return 'Included in your city license.';
 if(validTier()===t&&locker().until>now()+48)return 'Renew in the final two days.';
 return ''
}
const deskHere=()=>['station','outpost'].includes(p.lot)&&insideOpen(L[p.lot]);
const retailHere=()=>['pawn','outpost'].includes(p.lot)&&insideOpen(L[p.lot]);
function applyLicense(t){
 const paper=papers[t];if(!paper||licenseBlock(t)||!deskHere()||G.cash<paper.fee)return;
 const renewal=validTier()===t;
 confirmBox(renewal?'Renew license?':'Issue license?',paper.name+' · '+money(paper.fee)+' · '+(t===1?'14':'28')+' days. Registration is personal. Public disorder and assault are still offenses.',()=>{
  if(!deskHere()||licenseBlock(t)||!spend(paper.fee,paper.name))return;
  const f=locker();f.tier=t;f.until=(renewal?f.until:now())+24*(t===1?14:28);recordCase('License',p.f.name,paper.name+' · until '+dayStamp(f.until));
  msg('Palmera registry',p.f.name+' · '+paper.name+' issued until '+dayStamp(f.until)+'.');closeAll();advance(.15);saveGame(AUTO,true);show('gear',{tab:'shop'})
 },(renewal?'Renew':'Apply')+' · '+money(paper.fee))
}
function licensedTrade(k,buy){
 const f=locker(),d=moves[k];if(!retailHere()||!d?.tier)return;
 const cost=Math.round(d.fee*localPrice(p.lot)*(buy?1:.55));
 if(buy){if(validTier()<d.tier||f.stock[k]||!spend(cost,d.name))return;f.stock[k]++;f.choice=k}
 else{if(!f.stock[k])return;f.stock[k]--;transact(cost,'Trade-in · '+d.name);loadoutKey()}
 hudTimer=0;toast(buy?d.name+' added to your kit.':'Trade-in complete.','var(--green)');redraw(true)
}
function equipmentDesk(l){
 const registry=l.id!=='pawn',shop=l.id!=='station';
 return `<div class="stack service-links">${registry?tile('file','Weapons licenses','City registry · individual game permits',()=>show('gear',{tab:'papers'})):''}${shop?tile('star','Licensed equipment','Gear shop · purchase or trade in',()=>show('gear',{tab:'shop'})):''}</div>`
}
function permitView(){
 const t=validTier(),f=locker();
 return `<div class="permit-banner ${t?'':'expired'}">${ic('file',36)}<div><small>PALMERA CITY · LICENSE REGISTRY</small><b>${t?papers[t].name:f.tier?'License expired':'No license'}</b><span>${esc(p.f.name)} · ${t?'Until '+dayStamp(f.until):'Not registered'}</span></div></div>`
}
function kitList(){
 const active=loadoutKey();return `<div class="stack loadout">${Object.entries(moves).filter(([k])=>gearCount(k)).map(([k,d])=>{
  let allowed=gearAvailable(k),current=k===active;
  return `<div class="box ${current?'equipped':''}"><div class="between"><b class="arm-name" style="color:${d.col}">${ic(d.icon,17)}${d.name}</b>${d.slot!=null?tag('Illegal','bad'):d.tier?tag(allowed?'Licensed':'License required',allowed?'good':'gold'):''}</div><p>${d.desc}</p><div class="flex">${btn(current?'Selected':allowed?'Select':'View licenses',()=>allowed?stampGear(k):show('gear',{tab:'papers'}),'small '+(current?'selected':''),current,current?'check':'')}${d.slot!=null?btn('Trade',()=>showMarket(wares[d.slot]),'small'):''}</div></div>`
 }).join('')}</div>`
}
V.gear=o=>{
 const tab=o.tab||'kit',t=validTier(),at=deskHere(),store=retailHere();let b=permitView();
 if(tab==='papers'){
  if(!at)b+=`<p>Apply in person at Central Police Station or Junction Outfitters.</p><div class="stack">${['station','outpost'].map(id=>tile('pin',L[id].n,hoursLabel(L[id]),()=>openMap(id))).join('')}</div>`;
  b+=`<h3>Personal licenses</h3><div class="stack">${[1,2].map(i=>{const paper=papers[i],reason=licenseBlock(i);return `<div class="box"><div class="between"><b>${paper.name}</b>${tag(money(paper.fee),'gold')}</div><p>${paper.description}</p>${reason?`<small>${reason}</small>`:at?btn((t===i?'Renew':'Apply')+' · '+money(paper.fee),()=>applyLicense(i),'small primary',G.cash<paper.fee):tag('Eligible','good')}</div>`}).join('')}</div><p>A license covers ownership in Palmera. It does not excuse assault. The registry can suspend a license after a conviction.</p>`
 }else if(tab==='shop'){
  const loc=store?L[p.lot]:L.outpost;
  b+=store?`<p>In person at ${esc(loc.n)}. Purchases go to your personal kit.</p>`:`<p>Visit either counter in person. Prices below are for Junction Outfitters.</p><div class="stack">${['outpost','pawn'].map(id=>tile('pin',L[id].n,hoursLabel(L[id]),()=>openMap(id))).join('')}</div>`;
  b+=`<h3>Licensed gear</h3><div class="stack loadout">${regulated.map(k=>{const d=moves[k],owned=gearCount(k)>0,fee=Math.round(d.fee*localPrice(loc.id)*(owned?.55:1));return `<div class="box"><b class="arm-name" style="color:${d.col}">${ic(d.icon,17)}${d.name}</b><p>${d.desc} · ${papers[d.tier].name}</p><div class="flex">${btn((owned?'Sell ':'Buy ')+money(fee),()=>licensedTrade(k,!owned),'small '+(owned?'':'primary'),!store||!owned&&(G.cash<fee||t<d.tier))}${t<d.tier?btn('Licenses',()=>{o.tab='papers';redraw()},'small'):owned?tag('Owned','good'):''}</div></div>`}).join('')}</div>`
 }else{
  b+=kitList()+`<p>H toggles combat mode. Middle click makes a gesture without an attack. Drag to turn. Touch controls also have a Gesture button.</p>`;
  if(memberFile())b+=tile('box','Crew supplies','Personal stock · '+stockTotal(memberFile())+' / 12',()=>showMarket(null,'bag'))
 }
 const foot=btn('Back',back)+(tab==='kit'?btn(p.armed?'Holster':'Combat mode',()=>{closeAll();toggleHolster()},'primary',!!G.rideJob||swimming()||!!surf.rescue||G.surrender||!!G.task?.ride||deciding(),'star'):btn('My kit',()=>{o.tab='kit';redraw()},'primary',false,'bag'));
 return panel('Gear & licenses',money(G.cash)+' · '+esc(p.f.name),tabs({kit:'Kit',papers:'Licenses',shop:'Shop'},tab,v=>{o.tab=v;redraw()})+b,foot,'narrow','file')
};
function stockExtra(m,i){
 const c=wares[i],k=c.equip;
 if(k){if(!m.goods[i])return;stampGear(k);show('gear',{});return}
 if(!canUseGood(i))return;
 const consumes=i===6;
 confirmBox(consumes?'Redeem this pass?':'Play a game?',consumes?'Spend an hour at a pop-up concert. This consumes one pass.':'Take a 30 minute break. The console stays in your bag and can still be sold.',()=>{
  if(!canUseGood(i))return;if(consumes)m.goods[i]--;G.cool['extra_'+i+'_'+p.id]=G.day;crewHistory(m,consumes?'Redeemed a bootleg concert pass.':'Played a game on the console.');
  simpleActivity(consumes?'Backstage concert':'Arcade break',0,consumes?1:.5,consumes?{social:22,fun:48,energy:-6}:{fun:23,comfort:9},'happy',consumes?'social':'logic',()=>stress(-7))
 },consumes?'Redeem':'Play')
}
const bonusItem=d=>3+mod(d.buyer+d.slot,wares.length-3);
function rewardOffer(d){
 const good=wares[bonusItem(d)],value=Math.round(good.baseCost*.56);if(value>=d.pay)return '';
 return `<p>Take part of your share in goods instead:</p>`+btn(money(d.pay-value)+' + '+good.special,()=>finishDeal(true),'small fill',false,'box')
}
