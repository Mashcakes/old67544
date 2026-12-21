// The branch stock and a person's actual purse are the only sources of
// property here. The event record links an optional repayment to one loss.
function readLoss52(v){
 if(!v||!v.amount)return null;
 const store=own(L,v.store)?v.store:'',who=civicKeyText(v.who);
 if(!store&&!who)return null;
 return {store,who,name:text(v.name,'Resident',54),amount:int(v.amount,0,0,150),repaid:!!v.repaid,item:own(ITEMS,v.item)?v.item:''}
}
function losses52(l){return G.local.log.filter(e=>e.player===p.id&&e.property52?.amount&&!e.property52.repaid&&(!l||l.id===e.property52.store))}
function repairLink52(l){
 const items=losses52(l);return items.length?tile('heart','Make amends',money(items.reduce((n,e)=>n+e.property52.amount,0))+' in unpaid losses · voluntary repayment',()=>show('repay52',{id:l?.id})):''
}
V.repay52=o=>{
 const list=losses52(L[o.id]);let rows=list.map(e=>{
  const t=e.property52;
  return `<div class="listrow"><div><b>${esc(t.name)}</b><br><small>${esc(t.item?ITEMS[t.item][0]:e.kind)} · ${dayStamp(e.at)}</small></div>${btn('Repay '+money(t.amount),()=>repay52(e),'small',G.cash<t.amount||!!G.heat||!!p.q.length,'heart')}</div>`
 }).join('');
 return panel('Make amends','Cash · '+money(G.cash),'<p>Send the value of the missing property back. This does not cancel a report or restore a relationship automatically.</p>'+ (rows||'<p class="good">All recorded losses repaid.</p>'),btn('Back',back,'grow'),'narrow','heart')
};
function repay52(e){
 if(!losses52().includes(e)||p.q.length||G.heat)return;
 const t=e.property52;
 if(t.who&&(householdKey(t.who)||!recordOf(t.who)&&!actorFor(t.who)))return toast('This recipient cannot receive a payment.');
 if(!spend(t.amount,'Repayment · '+t.name))return;
 if(t.who)civilEarn(t.who,t.amount);
 t.repaid=true;practice51(p,4,.45);recordCase('Repayment',e.kind,money(t.amount)+' to '+t.name);
 moodlet('calm','I paid back what I took.',3,24,p,true);hudTimer=0;saveTimer=38;redraw(true)
}
const pocketGoods52=['soda','water','snack','biscuit','fruit','tea','deodorant','gift','sportBottle'];
const shelfGoods52=l=>shopList(l.template||l.id).filter(k=>pocketGoods52.includes(k));
const isRetail52=l=>!!l?.entry&&['market','cafe','bodega','harbor','pawn','diner'].includes(l.template)&&counterOpen(l)&&shelfGoods52(l).length>0;
const streetReady52=()=>!G.heat&&!scene&&!incoming&&!G.accident&&!G.access?.forced&&!G.task&&!G.surrender&&!p.q.length&&!p.ride&&!inSurf()&&!dialogue&&!p.armed&&!p.ward&&!inFacility();
function quietActor52(a){return scene?.actor===a&&scene.stage==='approach'&&!scene.target&&/Shoplifting|Pickpocket|Wallet theft|Cash theft|Stolen stock|Trespass/.test(scene.kind)}
function localStock52(s,e){
 const l=s.store;if(!/Shoplifting|Stolen stock|Unpaid bill/.test(s.kind)||!l?.template)return false;
 const k=pick(shelfGoods52(l).filter(key=>stock(l.id,key)>0));if(!k)return false;
 const priceNow=price(k,l.id);setStock(l.id,k,stock(l.id,k)-1);
 e.property52={store:l.id,who:'',item:k,name:l.n,amount:priceNow,repaid:false};
 if(e.witnessed&&s.actor)s.actor.memory='The clerk is worried about a missing item.';
 return true
}
function shelfLink52(l){
 if(!isRetail52(l)||!quiet52)return '';
 return tile('bag','Shelf choices','Look at individual items before deciding',()=>show('shelf52',{id:l.id}),'',!streetReady52())
}
V.shelf52=o=>{
 const l=L[o.id];if(!isRetail52(l))return V.reports({tab:'local'});
 const ready=streetReady52()&&quiet52,day=G.cool['storeEvent'+l.id]===G.day;
 const items=shelfGoods52(l).map(k=>{
  const n=stock(l.id,k),space=spaceFor(k);
  return `<div class="listrow"><div><b>${ITEMS[k][0]}</b><br><small>${money(price(k,l.id))} · ${liters(k)} L · ${!n?'Sold out':!space?'Bag full':n+' left'}</small></div>${btn('Examine',()=>lookShelf52(l,k),'small',!n||!space||!ready||day,'eye')}</div>`
 }).join('');
 return panel('Shelf choices',l.n+' · '+(bagLimit()-usedSpace(G.inv))+' L free',repairLink52(l)+`<p>${day?'Staff are taking inventory for the rest of the day.':'Walk over and inspect an item. You can leave it in place or take it without paying. Theft carries legal and social consequences.'}</p>`+items,btn('Back',back)+btn('Shop normally',()=>show('shop',{id:l.template,branch:l.id}),'primary grow',false,'bag'),'narrow','eye')
};
function lookShelf52(l,k){
 if(!streetReady52()||!quiet52||!isRetail52(l)||!shelfGoods52(l).includes(k)||!spaceFor(k)||!stock(l.id,k)||G.cool['storeEvent'+l.id]===G.day)return;
 const water=['water','soda'].includes(k),station=closestFixture(water?['drinks','fridge']:['grocery','produce','shelf'])||closestFixture(['till','counter','drinks','shelf']);
 const d=ITEMS[k][0],v={title:'At the shelf',speaker:l.n,quiet52:true,seconds:5.3,parts:['Look over the shelf','Consider the price','Step back'],motions:['packUp','reading','packUp'],detail:d+' · '+money(price(k,l.id)),choice:['Put it back','Take without paying'],replies:['Leave it here.','I’ll have to live with this.']};
 livedStep('packUp','Examine '+d,.043,0,station,v,()=>{
  if(v.answer!==1||!isRetail52(l)||!stock(l.id,k)||!spaceFor(k)||G.cool['storeEvent'+l.id]===G.day||G.heat)return;
  const value=price(k,l.id);
  setStock(l.id,k,stock(l.id,k)-1);giveItem(k);G.cool['storeEvent'+l.id]=G.day;
  const e=changeHeat(1,'Shoplifting',{place:l.id});
  e.property52={store:l.id,who:'',name:l.n,item:k,amount:value,repaid:false};
  G.rep=cl((G.rep||0)-1,-100,100);stress(4);moodlet('worried','I took something from '+l.n+'.',6,41,p,true);
  for(const a of guests)if(a.role==='Staff'&&e.statements.some(r=>r.name===a.f.name)){a.shout='That wasn’t paid for.';a.react='talk';a.reactUntil=worldTime+2.4}
  saveTimer=38;toast('Unpaid '+d.toLowerCase()+' · '+money(value)+' in losses.','var(--gold)')
 })
}
function passer52(key=''){
 const near=[...people(),...(p.lot?guests:walkers)].filter(a=>{
  if(a===p||sceneLot(a)!==p.lot||!a.f||a.f.age<18||a.role==='Staff'||a.unit||a.id==='vance'||a.atRest||a.field||dist(p,a)>2.24||!availableCivilian(a)||!availableForScene(a))return false;
  const k=personKey(a);if(!k||key&&key!==k||householdKey(k)||knownActor(a)&&isOnDuty(a)||!aware(p,a,p.lot,2.3))return false;
  return !!citizen(a)&&cashOn(k)>0&&!(recordOf(a).grace>now())
 });
 return near.sort((a,b)=>dist(p,a)-dist(p,b))[0]
}
V.near52=o=>{
 const a=passer52(o.key);if(!a)return panel('Street choices','No longer nearby','<p>They’ve moved on.</p>',btn('Back',back,'fill'),'narrow','people');
 const busy=G.cool['pick52_'+p.id]>now();
 return panel('Street choices','On foot · '+(p.lot?L[p.lot].n:district(p.x,p.z)),`<div class="incident-lead">${portrait(a)}<div><b>${esc(a.f.name)}</b><span>${knownActor(a)?'Resident':'Passerby'}</span></div></div><p>Taking someone’s cash can hurt their finances and your relationship. The attempt itself can be reported.</p><div class="stack">${choice('Offer a snack','Share a sandwich from your bag',()=>nearAction52(o.key,true),!G.inv.snack)}${choice('Attempt pickpocketing',busy?'Not ready for another encounter':'May fail · illegal',()=>nearAction52(o.key,false),busy)}</div>`,btn('Walk away',closeAll,'grow'),'narrow','people')
};
function nearAction52(key,share){
 if(!streetReady52()||!quiet52)return;
 const a=passer52(key);if(!a||!share&&G.cool['pick52_'+p.id]>now())return back();
 const v={title:'On the street',quiet52:true,outdoors:!p.lot,seconds:3.9,actor:a,parts:share?['Say hello','Offer a sandwich','Say goodbye']:['Hesitate','Reach out','Step back'],motions:share?['wave','packUp','wave']:['listen','packUp','listen']};
 a.pause=worldTime+4.13;a.motion=0;p.a=angle(p,a);
 livedStep('packUp',share?'Share food':'Pickpocketing',.025,0,null,v,()=>{
  if(!availableForScene(a)||personKey(a)!==key||sceneLot(a)!==p.lot||dist(a,p)>2.4||G.heat||householdKey(key))return toast('They’ve moved on.');
  const known=knownActor(a),r=citizen(a);a.a=angle(a,p);a.reactUntil=worldTime+2.3;a.pause=a.reactUntil;
  if(share){if(!take('snack'))return;
   a.react='wave';a.shout='Thanks, I needed that.';practice51(p,4,.68);
   if(known){changeNeed({food:24},a);changeRel(a,3);moodlet('happy','Someone shared a snack with me.',3,28,a,true)}
   moodlet('happy','Shared lunch with '+shortName(a)+'.',3,25,p,true);toast(a.shout);return
  }
  const success=Math.random()<cl(.37+p.skills.body*.013+(p.headspace.poise-52)*.002,.2,.67);
  const value=success?civilSpend(key,int(rnd(6,26))):0;
  if(value)transact(value,'Cash taken · '+a.f.name);
  const e=changeHeat(1,value?'Pickpocketing':'Attempted theft',{victim:a});e.victimKey=key;
  if(value)e.property52={who:key,store:'',name:a.f.name,item:'',amount:value,repaid:false};
  G.cool['pick52_'+p.id]=now()+3;r.grace=now()+10;r.stress=cl(r.stress+14,0,100);
  a.react='talk';a.shout=value?'My money is missing!':'Hey, back off!';a.memory=a.shout;
  if(known){personalFallout(p,a);moodlet('worried',a.shout,7,51,a,true)}
  G.rep=cl((G.rep||0)-2,-100,100);moodlet('tense','That encounter is still on my mind.',5,42,p,true);
  saveTimer=38;toast(value?money(value)+' taken from '+shortName(a):'Attempt failed · nothing taken.','var(--gold)')
 })
}