// Every branch has one delivery run. The game never rerolls a truck on a
// menu visit. A 24-hour stop carries stock through midnight, unlike hot food.
const dated366=new Set(['rotisserie','salad','chili','turkeySub','riceRoll','pico','panini','burrito','muffin']);
const grocery366=l=>!!l?.retail357?.basket;
const sites366=()=>Object.values(L).filter(grocery366);
const truck366=(l,day,wet=false)=>[5.5,4.25,6.5,7,6,7.5,9,5][l.retail357.key]+(mix69(G.seed,l.seq,day,366)%5)*.25+(wet?1.5:0);
const runs366=()=>G.ship366??={day:G.day,due:{},next:25,counts:{},last:{}};
function read366(g,x){
 if(!x||x.day!==g.day)return null;
 const due={},counts={},last={};
 for(const l of sites366()){
  const id=l.id,t=x.due?.[id];
  if(Number.isFinite(t)&&t>=4&&t<=12)due[id]=t;
  for(const [source,to] of [[x.counts,counts],[x.last,last]]){
   const v=source?.[id];if(!v)continue;
   to[id]={paid:int(v.paid,0,0,5000),miss:int(v.miss,0,0,5000),swaps:int(v.swaps,0,0,5000)}
  }
 }
 return {day:g.day,due,counts,last,next:Math.min(25,...Object.values(due))}
}
function baseStock366(id,k,waiting){
 if(waiting&&dated366.has(k))return 0;
 const rr=rng(G.seed+(L[id]?.seq||0)*217+(G.day-Number(waiting))*77+Object.keys(ITEMS).indexOf(k)*39);
 return Math.max(0,int(rr(4,12))+(id==='market'?3:0)+supply357(L[id],k)-(waiting?3:0))
}
function dawn366(){
 const last=G.ship366?.counts||{},due={},carry={};
 for(const l of sites366())due[l.id]=truck366(l,G.day,['Rain','Storm'].includes(G.weather));
 for(const [key,n] of Object.entries(G.stocks)){
  const [id,k]=key.split(':');if(due[id])carry[key]=dated366.has(k)?0:n
 }
 G.stocks=carry;G.ship366={day:G.day,due,next:Math.min(25,...Object.values(due)),counts:{},last}
}
function unload366(){
 const r=G.ship366;if(!r||G.h<r.next)return;
 const arrived=new Set();r.next=25;
 for(const [id,hour] of Object.entries(r.due)){
  if(hour>G.h+1e-7){r.next=Math.min(r.next,hour);continue}
  arrived.add(id);delete r.due[id]
 }
 for(const [key,left] of Object.entries(G.stocks)){
  const [id,k]=key.split(':');if(arrived.has(id))G.stocks[key]=Math.max(left,baseStock366(id,k,false))
 }
}
function supplyLabel366(l){
 const due=G.ship366?.due[l.id];return due?'Restock due '+usClock44(due):'Next truck ~'+usClock44(truck366(l,G.day+1))+' tomorrow'
}
const lineChange366=l=>{
 const c=operation352(l)?.lock,h=openHour352(l);
 return c&&!c.closed&&G.h>=h&&G.h<h+4?([0,-2,2][c.floor366]||0):0
};
function demand366(l,v){
 if(!grocery366(l))return 1;
 const last=G.ship366?.last[l.id],returning=last?cl(last.paid*.018-last.miss*.044-last.swaps*.009,-.18,.1):0;
 return (1+returning)*(v.floor366===2?1.13:1)
}
function floor366(l,v,segmented){
 if(!grocery366(l))return '';
 const n=G.ship366?.counts[l.id],q=G.ship366?.last[l.id],mode=v.floor366||0;
 return `<h4>Sales floor</h4>${segmented('floor366',['Balanced','Express','Tastings'])}<p>${['Keep all pickup and counter stations open.','Move a team member to express checkout. Pickup waits drop by up to 2 min. Counter capacity falls 14%.','A tasting table draws 13% more requests but adds 2 min to pickup waits.'][mode]}</p>${line352('Local shoppers today',(n?.paid||0)+' served · '+(n?.miss||0)+' missed')}${line352('Yesterday’s substitutes',q?.swaps||0)}<p>Availability affects tomorrow’s foot traffic. Shelf sales belong to the store, not the counter till. ${supplyLabel366(l)}.</p>`
}
// A neighbor pays the local shelf price, not the player's relationship or
// bulk membership discount. The purchase and the memory have a single writer.
function readChoice366(r,x){
 const b=x.shop366;
 if(b&&own(L,b.id)&&grocery366(L[b.id])&&own(ITEMS,b.want))r.shop366={id:b.id,day:int(b.day,0,0,1e6),want:b.want,k:own(ITEMS,b.k)?b.k:'',cost:int(b.cost,0,0,10000)};
 const n=x.read366;if(n&&typeof n.key==='string'&&/^b\d{1,7}$/.test(n.key))r.read366={key:n.key,day:int(n.day,0,0,1e6)}
}
function chooseStore366(v){
 const r=v.r,prior=r.shop366;if(prior?.day===G.day)return prior.id;
 const previous=v.run366;if(previous?.day===G.day&&serviceOpen(L[previous.id]))return previous.id;
 const base=L[v.supply],home=L[v.home],bargain=r.cash<35,avoid=prior&&prior.day>=G.day-3&&!prior.k;
 let id=base.id;
 if(!serviceOpen(base)||avoid||bargain||v.roll%5===2){
  let best=1e7;
  for(const l of sites366()){
   const d=dist(l,home);if(d>Math.max(340,dist(base,home)+38)||!serviceOpen(l))continue;
   const t=l.retail357;
   const diff=d+(bargain?520:80)*(t.price-1)+(avoid&&l.id===prior.id?180:0)+(l.id===base.id?-24:0)+(v.roll%8===t.key?-84:0);
   if(diff<best){best=diff;id=l.id}
  }
 }
 v.run366={day:G.day,id};return id
}
function publicPrice366(l,k){
 const club=l.retail357.key===1&&days357()?.78:1;
 const n=Math.max(1,Math.round(ITEMS[k][1]*G.market*shelfFactor(l.id,k)*localPrice(l.id)/club));
 return promo297(l.id,k)?Math.max(1,n-Math.round(n*.15)):n
}
function buyLocal366(l,r,v){
 const t=l.retail357,seed=mix69(G.seed,G.day,v.roll,366),premium=r.cash>=40,hot=G.weather==='Heatwave';
 const want=hot?'water':v.roll%3===0?t.feature:(v.roll%3===1?t.bonus:t.added[seed%t.added.length]);
 const budget=Math.min(r.cash,premium?30:Math.max(2,Math.floor(r.cash*.44)));
 const options=[...new Set([want,t.feature,t.bonus,...t.added,'groceries','fruit','water'])].filter(k=>stock(l.id,k)>0);
 // The first choice wins when affordable. For substitutes, tight budgets favor
 // price. A tired shopper prioritizes prepared food rather than raw ingredients.
 const score=k=>(k===want?-100:0)+publicPrice366(l,k)*(premium?.3:1)+(r.fatigue>55&&ITEMS[k][3]?.food>18?-6:0)+(deal357(l,k)?-2:0)+mix69(seed,Object.keys(ITEMS).indexOf(k))%7;
 let k=options.filter(k=>publicPrice366(l,k)<=budget).sort((a,b)=>score(a)-score(b))[0]||'';
 const cost=k?publicPrice366(l,k):0,n=runs366().counts[l.id]??={paid:0,miss:0,swaps:0};
 r.shop366={id:l.id,want,k,day:G.day,cost};
 if(!k){n.miss++;r.stress=cl(r.stress+1,0,100);return}
 setStock(l.id,k,stock(l.id,k)-1);r.cash-=cost;n.paid++;if(k!==want)n.swaps++;
 r.stress=cl(r.stress+(queue357(l)>8?1:-1),0,100)
}
function stops366(v,keys,duty){
 const l=L[v.at],all=roomFurniture().filter(f=>f.condition>0),step=(v.visits||0)%3;
 if(grocery366(l)&&(duty||v.aim==='errand')){
  const k=v.r.shop366?.k,names=step===2||duty&&step===0?['till']:k&&ITEMS[k]?.[3]?.water>20?['drinks']:['fruit','appleBag','ing_veg','ing_fruit'].includes(k)?['produce']:['grocery','pack365'];
  const spots=all.filter(f=>names.includes(f.prop));if(spots.length)return spots
 }
 if(l?.retail357?.book365&&v.aim==='leisure'&&step!==2){const shelf=all.filter(f=>f.prop==='leaf365');if(shelf.length)return shelf}
 return all.filter(f=>keys.includes(f.k))
}
function workLine366(l,v){
 if(!v||!l?.retail357)return '';
 if(grocery366(l))return G.ship366?.due[l.id]?'We’re waiting on a truck. The cold case should be full after '+usClock44(G.ship366.due[l.id])+'.':queue357(l)>5?'I’ve been packing pickup bags all morning. I label the cold ones last.':'I face the shelves before the next rush. You can tell what went on sale by the gaps.';
 if(l.retail357.book365)return 'I keep an eye on the book shelf. Someone left a bus transfer halfway through a mystery.';
 const topic={salon:'A regular brought in an old school photo instead of a style reference. We saved the picture for the stylist.',cafe:'On the opening shift we set up the pastry case before the first pot is ready.',diner:'The cook starts my breakfast when my bus pulls up outside.',laundry:'Nobody came back for the tiny red sock. We keep it on the counter.',library:'Returning one book and checking out three. It’s a good problem to have.'};
 return topic[l.template]||''
}
function topics366(a){return a?.local250?[['Grocery tips','local250:shop366'],['Reading anything?','local250:book366']]:[]}
function reply366(a,v,m,finish,end){
 const r=v.r;
 if(m==='book366'||m==='save366'){
  const choices=trades363.map((t,i)=>a.f.likes.includes(t)?i:-1).filter(i=>i>=0);
  const i=choices.length?choices[(v.roll+issue363())%choices.length]:v.roll%10;
  const key=r.read366?.day===G.day&&valid363(r.read366.key)?r.read366.key:id363(issue363(),i),b=edition363(key);
  r.read366={key,day:G.day};saveTimer=38;
  if(m==='save366'){
   const e=entry363(key);if(!e)return finish('The title is “'+b.title+'.”',[end],'Reading',0);
   e.star=true;e.at=now();saveTimer=39;
   return finish('You’ll find “'+b.title+'” in Books, under My books. Let me know what you think.',[end],'Saved for later',0)
  }
  const done=item363(key)?.page===3;
  return finish((done?'You read “'+b.title+'” too? '+(item363(key).stars>=4?'I liked it too. ':'I keep thinking about the ending. '):'I’m reading “'+b.title+'” by '+b.author+'. ')+(done?'Remember the part called “'+b.chapters[1][0]+'”?':b.blurb),[done?['Talk about it','local250:listen']:['Save in Books','local250:save366'],end],'Reading',done?3:1)
 }
 const rec=r.shop366?.day>=G.day-3?r.shop366:null,shop=rec?L[rec.id]:grocery366(L[v.supply])?L[v.supply]:L.market;
 if(m==='pin366'){
  G.pin={...coords(shop.entry),id:shop.id,n:shop.n};saveTimer=38;hudTimer=0;
  return finish('That’s '+location311(shop)+'. '+(serviceOpen(shop)?'It’s open now.':'Check the hours before you go.'),[end],'Marked on GPS',0)
 }
 const line=rec?rec.k?(rec.k!==rec.want?'I had to switch. ':'')+'I paid '+money(rec.cost)+' for '+ITEMS[rec.k][0].split(' · ')[0].toLowerCase()+' at '+shop.n+'.':'I left '+shop.n+' empty-handed. Nothing on my list fit the budget.':shop.n+'. '+(G.ship366?.due[shop.id]?'Wait for the truck around '+usClock44(G.ship366.due[shop.id])+'.':'Check the specials before you fill a basket.');
 return finish(line,[['Show me on GPS','local250:pin366'],end],'Neighborhood shopping',1)
}