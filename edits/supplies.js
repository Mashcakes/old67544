// Normal products, individually packed ingredients and sealed personal kits
// all use the existing vehicle and inventory volume rules.
const careGoods={
 cleanser:['Gentle cleanser',11,'Wash your face at a sink · 5 min','face',5,['sink','vanity','stylist'],{hygiene:23,comfort:7}],
 lotion:['Body lotion',13,'Moisturize after a shower · 5 min','groomArm',5,['sink','mirror','vanity','stylist'],{comfort:19}],
 conditioner:['Curl & hair conditioner',14,'Hair care at a shower · 10 min','shower',10,['shower','shower2','stylist'],{comfort:15,hygiene:25}],
 balm:['Aftershave balm',9,'Facial care at a mirror · 4 min','face',4,['mirror','sink','stylist','vanity'],{comfort:14,hygiene:9}],
 deodorant:['Travel deodorant',7,'Freshen up · 2 min','freshen',2,[],{hygiene:16}],
 soak:['Mineral soak',18,'Soak tired feet · 15 min','footRest',15,['sofa','bed','bed2','stylist'],{comfort:28,energy:9}],
 compress:['Warm compress',12,'Rest in a private room · 20 min','heatPack',20,['sofa','bed','bed2'],{comfort:32,energy:8}],
 nails:['Manicure set',16,'Nail care · 12 min','nailCare',12,['desk','table','mirror','stylist','vanity'],{comfort:14,fun:15}]
};
const supplyPacks={
 aid_hygiene:['Hygiene wipes',6,'hygiene',3],aid_personal:['Period care',5,'personal',5],aid_sunblock:['Sun protection',8,'sunblock',4],aid_barrier:['Barrier kit',6,'barrier',2],
 aid_wrap:['Adjustable sports wrap',16,'wrap',1],aid_support:['High-support sports top',16,'support',1],aid_guard:['Athletic guard',16,'guard',1]
};
for(const [k,v] of Object.entries(careGoods))ITEMS[k]=v.slice(0,3);
for(const [k,[label,cost,,n]] of Object.entries(supplyPacks))ITEMS[k]=[label+' · sealed',cost,'Unpack into your personal kit · ×'+n];
for(const [k,label] of Object.entries(foodDefs))ITEMS['ing_'+k]=[label+' portion',k==='fish'?23:8,'Unpack into your pantry at home'];
Object.assign(ITEMS,{
 wrapMeal:['Herb & chickpea wrap',21,'+43 hunger · +8 comfort',{food:43,comfort:8}],
 bowlMeal:['Rice & vegetable bowl',29,'+60 hunger · +10 comfort',{food:60,comfort:10}],
 smoothie:['Mango smoothie',14,'+28 hydration · +18 hunger',{food:18,water:28,fun:4}],
 biscuit:['Oat biscuit',7,'+15 hunger · +6 fun',{food:15,fun:6}]
});
const isSupply=k=>own(supplyPacks,k)||own(careGoods,k)||k.startsWith('ing_');
const shopSite=l=>!!(l?.entry||l?.id==='orchard');
function counterOpen(l){
 if(!shopSite(l)||G.access?.forced||p.ride||!serviceOpen(l)||ownerKey(l))return false;
 return l.entry?l.id===p.lot:!p.lot&&distanceToLot(p,l)<9
}
const atPharmacy=()=>counterOpen(L[p.lot])&&(L[p.lot].template==='clinic'||p.lot==='chemist');
function storeGoods(id,goods){
 const extra=({market:['groceries','fruit','biscuit','deodorant','lotion'],bodega:['biscuit','cleanser','deodorant'],clinic:Object.keys(careGoods),cafe:['smoothie','biscuit','wrapMeal'],diner:['smoothie','wrapMeal','bowlMeal'],orchard:['smoothie'],forecourt:['biscuit','deodorant']})[id]||[];
 return [...new Set([...(goods||[]),...extra])]
}
function openSupplies(k,bag){
 if(bag!==G.inv||!G.inv[k])return;
 if(own(careGoods,k))return useCareGood(k);
 if(k.startsWith('ing_')){
  if(holdsKey(p.lot))return show('cook',{ingredients:[k.slice(4)]});
  if(!atShelf())return openMap(homeId());let id=k.slice(4);if(!own(foodDefs,id))return;
  const n=Math.min(9999-G.pantry[id],G.inv[k]);if(n<1)return toast('Pantry full.');G.pantry[id]+=n;G.inv[k]-=n;toast(foodDefs[id]+' ×'+n+' unpacked.')
 }else{
  const [label,,key,n]=supplyPacks[k],r=recordOf(p);if((r.gear[key]||0)+n>100)return toast('Personal kit full.');
  if(n===1&&r.gear[key])return toast('Already in your kit.');r.gear[key]=(r.gear[key]||0)+n;G.inv[k]--;toast(label+' added to your kit.','var(--green)')
 }
 useHands('packUp');redraw(true);saveTimer=37
}
function itemUseButton(k,use){
 const pantry=k.startsWith('ing_')||['groceries','fish'].includes(k),go=!atShelf()&&(pantry&&!holdsKey(p.lot)||k==='petfood');
 if(k.startsWith('ing_')&&holdsKey(p.lot))return btn('Cook',()=>useItem(k),'small');
 return go?btn('Home',()=>openMap(homeId()),'small',false,'pin'):btn(pantry||own(supplyPacks,k)?'Unpack':'Use',()=>useItem(k),'small',!use)
}
const availablePortions=k=>atShelf()?G.pantry[k]:holdsKey(p.lot)?G.inv['ing_'+k]||0:0;
function unpackInDorm(k){
 const parts=k==='fish'?['fish']:['grain','veg','protein'];
 if(!holdsKey(p.lot)||!take(k))return;
 for(const id of parts)addItem('ing_'+id);
 useHands('packUp');redraw(true);toast('Ingredients are in your bag.');saveTimer=38
}
function pantryShortcut(){
 if(!atShelf()||!Object.keys(foodDefs).some(k=>G.inv['ing_'+k]||G.carry.shelf['ing_'+k]))return '';
 return btn('Unpack portions',()=>{
  if(!atShelf())return;
  const n=unpackPortions(G.inv)+unpackPortions(G.carry.shelf);
  useHands('packUp');saveTimer=38;redraw(true);toast(n?n+' portions moved to the pantry.':'Pantry full.')
 },'small',false,'box')
}
function unpackPortions(bin){
 let count=0;
 for(const id in foodDefs){const k='ing_'+id,n=Math.min(bin[k]||0,9999-G.pantry[id]);if(n>0){G.pantry[id]+=n;bin[k]-=n;count+=n}}
 return count
}
function remotePantry(){return panel('Storage & pantry',homeLot().n,`<div class="note">Your shelves, pantry and furnishings stay at home. Go inside to cook or move items.</div><div class="stack">${tile('home','Find home',homeLot().n,()=>openMap(homeId()))}${shelfLink()}${tile('bag','Order groceries','Collect in store or arrange home delivery',()=>show('orders',{store:'bodega'}))}</div>`,btn('Back',back,'fill'),'narrow','home')}
function kitchenSnack(home){
 for(const k of ['snack','wrapMeal','fruit'])if(G.inv[k]&&take(k))return true;
 if(home){
  const bin=G.carry.shelf;
  for(const k of ['snack','wrapMeal','fruit'])if(bin[k]){bin[k]--;return true}
  if(G.inv.groceries||bin.groceries){(G.inv.groceries?G.inv:bin).groceries--;for(const k of ['grain','veg','protein'])G.pantry[k]++}
  for(const k of ['fruit','veg','dairy','grain','protein'])if(G.pantry[k]>0){G.pantry[k]--;return true}
 }
 toast(home?'Fridge empty · buy groceries or order a delivery.':'Bring a sandwich, wrap or fruit to the dorm.');return false
}
function ingredientCounter(l){return Object.entries(foodDefs).map(([key,label])=>{
 const k='ing_'+key,cost=price(k,l.id),available=stock(l.id,k);
 return `<div class="listrow"><div><b>${label}</b><br><small>1 L · ${G.pantry[key]} at home · ${available} left</small></div>${btn('Buy '+money(cost),()=>{if(!counterOpen(l)||!spaceFor(k)||!stock(l.id,k)||!spend(cost,label))return;setStock(l.id,k,available-1);giveItem(k);redraw(true)},'small',G.cash<cost||!available||!spaceFor(k))}</div>`
}).join('')}
function pharmacyAccess(){
 const at=atPharmacy();
 return `<div class="note"><b>${at?'At the counter · '+L[p.lot].n:'Collect supplies in person'}</b><p>${at?'Purchases go into your personal kit.':'Visit an open clinic or pharmacy. Sealed orders can be collected there or delivered to your home.'}</p>${at?btn('Body care products',()=>show('shop',{id:'clinic',branch:p.lot}),'small',false,'bag'):btn('Find pharmacy',()=>openMap('chemist'),'small',false,'pin')+' '+btn('My orders',()=>show('orders',{tab:'track'}),'small',false,'box')}</div>`
}
