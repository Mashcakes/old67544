// The shared wardrobe is at home. Contents travel with the wearer; stores and
// trunks keep the folded bag separate from the loose items in their inventory.
const bagFold=k=>({belt:1,tote:2,pack:4,trail:6})[k]||0;
function bagLocations(kit=G.carry){kit.stowed??={};kit.away??={};kit.shipping??={};return kit}
function restoreBagLocations(g,v={}){
 const kit=bagLocations(g.carry),used=new Set([kit.wear]);
 for(const id of g.house){
  const a=v?.away?.[id];if(!a||id===g.active)continue;
  const wear=kit.owned.includes(a.wear)&&!used.has(a.wear)?a.wear:'none',items={};used.add(wear);
  for(const k in ITEMS)if(a.items?.[k]>0)items[k]=int(a.items[k],0,0,9999);
  kit.away[id]={wear,items}
 }
 for(const k of kit.owned){
  if(used.has(k)||k==='none')continue;
  const c=g.cars.find(c=>c.id===v?.stowed?.[k]&&c.own&&(!c.removed||c.stored));
  if(c&&usedSpace(storageFor(c).trunk)+foldedVolume(c,'trunk',kit)+bagFold(k)<=cargoLimit(c,'trunk'))kit.stowed[k]=c.id;
  else if(v?.shipping?.[k])kit.shipping[k]=num(v.shipping[k]);
 }
}
function handOffBag(id){
 const kit=bagLocations(),next=kit.away[id];kit.away[p.id]={wear:kit.wear,items:G.inv};kit.wear=next?.wear||'none';G.inv=next?.items||{};delete kit.away[id]
}
function foldedVolume(c,side='trunk',kit=G.carry){return side!=='trunk'?0:Object.entries(kit?.stowed||{}).reduce((v,[k,id])=>v+(id===c.id?bagFold(k):0),0)}
function storedBag(k){
 const kit=bagLocations();if(k==='none')return 'none';
 if(kit.wear===k)return 'worn';if(!kit.owned.includes(k))return 'shop';if(kit.shipping[k])return 'shipping';
 for(const [id,other] of Object.entries(kit.away))if(other.wear===k)return G.people[id];
 return G.cars.find(c=>c.id===kit.stowed[k]&&c.own&&(!c.removed||c.stored))||'home'
}
function bagTrunk(id){
 if(p.ride)return null;
 const c=id?G.cars.find(c=>c.id===id):nearbyCargo();return canReachCar(c)?c:null
}
function storageBagLink(c=null,allowed=true){
 if(!c&&!atShelf())return '';
 const count=G.carry.owned.filter(k=>storedBag(k)===(c||'home')).length;
 return tile('bag',c?'Bags in trunk':'Home wardrobe',count+' stored · '+(allowed?'Store or retrieve a bag':'View only'),()=>show('packs',{car:c?.id}),tag('Bags'),!allowed)
}
function spillFor(limit){
 let excess=usedSpace(G.inv)-limit;const out={};
 for(const k of Object.keys(G.inv).sort((a,b)=>liters(b)-liters(a))){
  if(excess<=0)break;let count=Math.min(G.inv[k],Math.ceil(excess/liters(k)));if(count>0){out[k]=count;excess-=count*liters(k)}
 }
 return out
}
const itemLine=bin=>Object.entries(bin).filter(v=>v[1]>0).map(([k,n])=>ITEMS[k][0]+(n>1?' ×'+n:'')).join(', ');
function bagRoute(k,c=null,drop=false){
 const kit=bagLocations(),prev=kit.wear,where=storedBag(k);
 if(prev===k||p.ride||p.q.length||inFacility()||exchange||G.surrender)return;
 if(!drop){
  if(c?!canReachCar(c):!atShelf())return;
  if(k!=='none'&&where!==(c||'home'))return
 }else if(k!=='none'||prev==='none')return;
 const spill=spillFor(bagLimit(k)),volume=usedSpace(spill);
 if(c&&usedSpace(storageFor(c).trunk)+foldedVolume(c)-bagFold(k)+bagFold(prev)+volume>cargoLimit(c,'trunk'))return;
 return {spill,prev,volume}
}
function exchangeBag(k,c=null,drop=false){
 const plan=bagRoute(k,c,drop);if(!plan)return;
 const {spill,prev,volume}=plan,loc=c?CAR[c.type].n+' trunk':'home shelves',name=bagTypes[prev].name;
 const run=()=>{
  const again=bagRoute(k,c,drop);if(!again||again.prev!==prev)return back();
  const kit=bagLocations(),bin=drop?null:c?storageFor(c).trunk:kit.shelf;
  for(const [i,n] of Object.entries(again.spill)){G.inv[i]-=n;if(bin)bin[i]=(bin[i]||0)+n}
  if(drop)kit.owned=kit.owned.filter(v=>v!==prev);
  delete kit.stowed[k];delete kit.stowed[prev];if(c&&prev!=='none')kit.stowed[prev]=c.id;
  kit.wear=k;useHands('packUp',1.8);hudTimer=0;saveTimer=38;back();toast(drop?'Bag discarded.':bagTypes[k].name+' · '+bagLimit()+' L')
 };
 const list=volume?itemLine(spill)+'.':'',text=drop?'Permanently lose this bag'+(volume?' and these items: '+list:'; everything fits in your pockets.')+' Dropped gear cannot be recovered.':(prev!=='none'?name+' goes to '+loc+'. ':'')+(volume?'Also store '+volume+' L: '+list:'Nothing else needs to move.');
 confirmBox(drop?'Drop '+name+'?':k==='none'?'Put bag away?':'Wear '+bagTypes[k].name+'?',text,run,drop?'Drop permanently':k==='none'?'Store bag':'Wear bag')
}
function bagShop(){return L[p.lot]?.template==='outfit'&&counterOpen(L[p.lot])}
function purchaseBag(k){
 const b=bagTypes[k];if(!bagShop()||storedBag(k)!=='shop'||!b)return;
 confirmBox('Buy '+b.name+'?',money(b.cost)+' · Includes delivery to your home wardrobe in 45 minutes. Your current bag stays on.',()=>{
  if(bagShop()&&storedBag(k)==='shop'&&spend(b.cost,b.name)){
   const kit=bagLocations();kit.owned.push(k);kit.shipping[k]=now()+.75;saveTimer=39;useHands('packUp');msg('Coast Threads',b.name+' · Arriving at home '+dayStamp(kit.shipping[k])+'.')
  }back()
 },'Buy · '+money(b.cost))
}
V.packs=o=>{
 const kit=bagLocations(),w=kit.wear,atHome=atShelf(),trunk=bagTrunk(o.car),c=trunk&&(!atHome||o.car)?trunk:null,canSwap=!!c||atHome,shop=bagShop();
 let note=c?'At the '+CAR[c.type].n+' trunk. Folded bags count towards trunk capacity.':atHome?'Home wardrobe · extra items move to your shelves.':shop?'Bags ship to your home wardrobe. Change there, or retrieve a bag from a parked car.':'Change at home or beside an owned car with a bag in its trunk. Dropping a bag is permanent.';
 const rows=Object.entries(bagTypes).map(([k,b])=>{
  const place=storedBag(k),worn=k===w,present=place===(c||'home'),prev=w!=='none',where=place==='shipping'?dayStamp(kit.shipping[k]):place==='shop'?money(b.cost):place==='home'?'Home wardrobe':place==='none'?'Clothing pockets':place==='worn'?'Carrying now':place?.f?place.f.name:CAR[place.type].n+' trunk';
  const vol=k==='none'?pocketSize(p.f)+' L':'+'+b.space+' L';let action='';
  if(worn)action=tag('Wearing','good');
  else if(place==='shop')action=shop?btn('Buy · '+money(b.cost),()=>purchaseBag(k),'small',G.cash<b.cost):btn('Store',()=>openMap('outfit'),'small',false,'pin');
  else if(place==='shipping')action=tag('On route','gold');
  else if(canSwap&&(present||k==='none'))action=btn(k==='none'?'Store bag':prev?'Swap':'Wear',()=>exchangeBag(k,c),'small',!bagRoute(k,c));
  else if(place==='home')action=btn('Home',()=>atHome?replace('packs'):openMap(homeId()),'small',false,'home');
  else if(place?.type!==undefined&&!place?.f)action=btn('Trunk',()=>openStorage(place,'trunk'),'small',false,'car');
  return `<div class="carry-choice${worn?' chosen':''}">${bagSymbol(k)}<div><b>${b.name} · ${vol}</b><small>${esc(where)}</small></div>${action}</div>`
 }).join('');
 const extra=c?storageFor(c).trunk:null;
 return panel('Bags & pockets',money(G.cash)+' · '+wardrobe[p.f.look][0],loadMeter(false,false)+`<p>${esc(note)}</p>`+(c?`<div class="note">${cargoLimit(c,'trunk')-usedSpace(extra)-foldedVolume(c)} L free. Folding your bag needs ${bagFold(w)} L, plus any loose items that won’t fit in your pockets.</div>`:'')+`<div class="carry-choices">${rows}</div><div class="actions">${w!=='none'?btn('Drop bag',()=>exchangeBag('none',null,true),'small bad',!bagRoute('none',null,true)):''}${atHome?btn('Shelves',()=>show('shelves'),'small',false,'box'):btn('Find home',()=>openMap(homeId()),'small',false,'home')}${trunk?btn('Trunk',()=>openStorage(trunk,'trunk'),'small',false,'car'):''}</div>`,btn('Back',back,'fill'),'narrow','bag')
};
