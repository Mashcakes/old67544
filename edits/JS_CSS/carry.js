// The same liter values are used for purchases, household supplies and cars.
const bagTypes={none:{name:'Pockets only',space:0,cost:0},belt:{name:'Fanny pack',space:4,cost:24},tote:{name:'Handbag',space:11,cost:49},pack:{name:'Backpack',space:28,cost:78},trail:{name:'Trail backpack',space:44,cost:129}};
function pocketSize(f){
 const k=f.look;
 if([30,31,32,5,9,12,13,27,36].includes(k))return 1;
 if([15,17,25,39,40,41].includes(k))return 7;
 if([0,2,3,6,8,14,20,21,23,34,38].includes(k))return 5;
 return 3
}
function readCarry(v={}){
 const wear=own(bagTypes,v?.wear)?v.wear:'pack',owned=[...new Set(['none',wear,...arr(v?.owned).filter(k=>own(bagTypes,k))])];
 const shelf={};for(const k in ITEMS){const n=int(v?.shelf?.[k],0,0,1e8);if(n)shelf[k]=n}
 return {wear,owned,shelf}
}
const bagLimit=(wear=G.carry.wear,f=p.f)=>pocketSize(f)+bagTypes[wear].space;
const spaceFor=k=>cl(Math.floor((bagLimit()-usedSpace(G.inv))/liters(k)),0,9999-(G.inv[k]||0));
const atShelf=()=>p.lot===homeId();
function giveItem(k,n=1){
 const take=n>0?Math.min(spaceFor(k),n):n;
 G.inv[k]=Math.max(0,(G.inv[k]||0)+take);
 if(take<n){
  const bin=G.carry.shelf;bin[k]=(bin[k]||0)+n-take;
  const line='Bag full · '+ITEMS[k][0]+' × '+(n-take)+' sent to your home shelves.';
  toast(line,'var(--gold)');msg(homeLot().n,line)
 }
 return take
}
function stowAtHome(k,out,all=false){
 if(!atShelf())return;
 const bin=G.carry.shelf,src=out?bin:G.inv,dest=out?G.inv:bin;
 const n=Math.min(src[k]||0,all?Infinity:1,out?spaceFor(k):Infinity);
 if(!n)return;src[k]-=n;dest[k]=(dest[k]||0)+n;hudTimer=0;saveTimer=36;redraw(true)
}
function lighten(limit){
 if(!atShelf())return;
 const bin=G.carry.shelf;
 for(const k of Object.keys(G.inv).sort((a,b)=>liters(b)-liters(a))){
  const n=Math.min(G.inv[k],Math.ceil((usedSpace(G.inv)-limit)/liters(k)));if(n<=0)continue;
  G.inv[k]-=n;bin[k]=(bin[k]||0)+n
 }
 toast('Extra items moved to your home shelves.')
}
function bagSymbol(k){
 const art={none:'M7 7h26v19L20 34 7 26zM7 13h26',belt:'M2 14h36M6 14l4 14 10 3 10-3 4-14M12 19h16M25 19v4',tote:'M6 14h28l3 18H3zM13 17V9c0-8 14-8 14 0v8M7 20l13 4 13-4M19 22h2v4h-2z',pack:'M6 33V15Q6 6 20 6t14 9v18H6zM16 6V3h8v3M11 32v-9h18v9M11 17h18M25 17v3',trail:'M7 34V9h26v25zM6 6h28v9H6zM4 21h3v10H4zM33 21h3v10h-3zM13 13v8M27 13v8M12 26h16'};
 return `<svg aria-hidden="true" viewBox="0 0 40 38" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${art[k]}"/></svg>`
}
function loadMeter(compact=false,button=true){
 const k=G.carry.wear,b=bagTypes[k],limit=bagLimit(),used=usedSpace(G.inv),free=limit-used;
 return `<div class="bag-load${compact?' compact':''}">${bagSymbol(k)}<div><div class="between"><b>${b.name}</b><strong class="${free<=0?'gold':''}">${used} / ${limit} L</strong></div>${meter(cl(used/limit*100,0,100),free<=0?'var(--gold)':'var(--green)')}<small>${free<0?(-free)+' L over capacity · store, sell or use items':(compact?'':pocketSize(p.f)+' L pockets + '+b.space+' L bag · ')+free+' L free'}</small></div>${button?btn('Bags',()=>show('packs'),'small',false,'bag'):''}</div>`
}
function shelfLink(){const n=itemCount(G.carry.shelf);return tile('box','Home shelves',n+' stored · '+(atShelf()?'Pack or put away items':homeLot().n),()=>show('shelves'))}
function wardrobeSpace(f){
 const pocket=pocketSize(f),base=`${pocket} L of pocket space`;
 if(current()?.id==='create')return base+'.';
 const limit=bagLimit(G.carry.wear,f),short=usedSpace(G.inv)-limit;
 return base+` · ${limit} L total.`+(short>0?` <b class="gold">${atShelf()?'Extra items will go on your shelves.':'Need '+short+' L more. Store items or change bags first.'}</b>`:'')
}
function equipBag(k){
 const kit=G.carry,want=bagLimit(k),b=bagTypes[k],more=usedSpace(G.inv)>want;
 if(more&&!atShelf())return;
 if(!kit.owned.includes(k)){if(!spend(b.cost,b.name))return;kit.owned.push(k)}
 kit.wear=k;if(more)lighten(want);saveTimer=36;hudTimer=0;redraw(true)
}
V.packs=()=>{
 const kit=G.carry;
 return panel('Bags & pockets',money(G.cash)+' · '+wardrobe[p.f.look][0],loadMeter(false,false)+`<p>Wear one bag at a time. Clothes add pocket space. Purchase a bag here or at a clothing store.</p><div class="carry-choices">`+Object.entries(bagTypes).map(([k,b])=>{
  const active=kit.wear===k,have=kit.owned.includes(k),limit=bagLimit(k),short=usedSpace(G.inv)-limit;
  let hint=short>0&&!active?atShelf()?'Extras go on your shelves':'Free '+short+' L to wear':(b.space?'+'+b.space+' L · ':'')+limit+' L total';
  return `<div class="carry-choice${active?' chosen':''}">${bagSymbol(k)}<div><b>${b.name}</b><small>${hint}</small></div>${active?tag('Wearing','good'):btn(have?k==='none'?'Remove':'Wear':'Buy · '+money(b.cost),()=>equipBag(k),'small',short>0&&!atShelf()||!have&&G.cash<b.cost)}</div>`
 }).join('')+'</div>'+shelfLink(),btn('Back',back,'fill'),'narrow','bag')
};
V.shelves=()=>{
 const here=atShelf(),bin=G.carry.shelf;
 const rows=(bag,out)=>Object.keys(ITEMS).filter(k=>bag[k]>0).map(k=>{
  const n=bag[k],max=out?Math.min(n,spaceFor(k)):n;
  return `<div class="listrow"><div><b>${ITEMS[k][0]} × ${n}</b><br><small>${liters(k)*n} L${!max?' · Bag full':''}</small></div>${here?`<div class="flex">${btn(out?'Take':'Store',()=>stowAtHome(k,out),'small',!max)}${max>1?btn(max===n?'All':'×'+max,()=>stowAtHome(k,out,true),'small'):''}</div>`:''}</div>`
 }).join('')||'<p>Nothing here.</p>';
 return panel('Home shelves',homeLot().n,loadMeter(true)+(here?'':'<p>Go inside your home to transfer items.</p>'+btn('Find home',()=>openMap(homeId()),'fill',false,'map'))+'<h3>On the shelves</h3>'+rows(bin,true)+(here?'<hr><h3>Carried supplies</h3>'+rows(G.inv,false):''),btn('Back',back,'fill'),'narrow','box')
};
