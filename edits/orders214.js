// QuickCart uses absolute game hours. A route is derived from the two
// addresses and never copied into the save along with its hundreds of points.
const shop214=()=>G.town.shop214;
function readRoute214(v){
 const a=v.route214;if(!a||!Number.isFinite(a.placed)||!Number.isFinite(v.ready)||a.placed>v.ready)return null;
 const placed=cl(a.placed,0,v.ready),opens=num(a.opens,placed,placed,v.ready),picked=num(a.picked,v.ready,opens,v.ready);
 return {placed,opens,picked,fee:int(a.fee,0,0,1000),tip:int(a.tip,0,0,20),drop:!!(a.drop&&v.paid&&v.delivery),weather:!!a.weather,rush:!!a.rush,notice:!!a.notice,runner:int(a.runner,0,0,11)}
}
function shopState214(data){
 const allowed=id=>typeof id==='string'&&own(L,id)&&shopSite(L[id]);
 const past=arr(data?.past).filter(v=>v&&allowed(v.store)).slice(0,12).map(v=>({id:int(v.id),store:v.store,items:readCart(v.items),at:num(v.at,0,0,1e7),paid:!!v.paid,delivery:!!v.delivery,total:int(v.total,0,0,9999999),rating:int(v.rating,0,0,5),status:valid(v.status,['On shelves','Canceled','Expired','Delivered','Collected'],'Collected')}));
 const store=allowed(data?.store)?data.store:'';
 return {saved:[...new Set(arr(data?.saved).filter(allowed))].slice(0,40),past,store,cart:store?readCart(data.cart):{},delivery:data?.delivery!==false,paid:!!data?.paid,tip:int(data?.tip,0,0,6),drop:!!data?.drop}
}
const menu214=(l,k)=>stands67[l.id]?.slice(4).find(item=>item[1]===k);
const item214=(l,k)=>menu214(l,k)?.[0]||ITEMS[k][0];
const price214=(l,k)=>menu214(l,k)?.[2]??price(k,l.id);
const count214=()=>itemCount(shop214().cart);
const atDoor214=()=>!p.lot&&!p.ride&&dist(p,homeLot().entry||homeLot())<4.75;
const saved214=l=>shop214().saved.includes(l.id);
const couriers214=['Mira','Jay','Rae','Luca','AJ','Bea','Sam','Cam','Liv','Kai','Noé','Dev'];
const entry214=l=>l.entry||l;
const paths214=new Map();
function path214(l){
 const key=l.id+':'+homeId();if(paths214.has(key))return paths214.get(key);
 const from=entry214(l),to=entry214(homeLot()),points=[from,...roadRoute(from,to)];
 if(dist(points.at(-1),to)>.1)points.push(to);
 const runs=[0];for(let i=1;i<points.length;i++)runs.push(runs.at(-1)+dist(points[i-1],points[i]));
 const total=runs.at(-1),path={points,total,runs};if(paths214.size>60)paths214.clear();paths214.set(key,path);return path
}
function checkoutPrice(l,cart,delivery,tip=0){
 const goods=Object.entries(cart).reduce((v,[k,n])=>v+n*price214(l,k),0),meters=delivery?path214(l).total:0;
 const fee=delivery?3+Math.ceil(meters/450):0,extra=delivery?tip:0,weather=delivery&&G.weather==='Rain',rush=delivery&&busyHour();
 const jobs=G.town.orders.filter(v=>v.store===l.id&&v.ready>now()).length;
 const prep=(9+Math.min(12,itemCount(cart)||1)+jobs*3+(l.seq||0)%6)/60;
 const [a,b]=l.hours||[0,24],full=a===b||a===0&&b===24;
 let opens=now();if(!full&&(!serviceOpen(l)||mod(b-G.h,24)<=prep+.0167))opens+=mod(a-G.h,24);
 const picked=opens+prep,road=delivery?(6+Math.ceil(meters/112)+(weather?5:0)+(rush?4:0))/60:0;
 return {opens,picked,weather,rush,goods,fee,tip:extra,total:goods+fee+extra,when:picked+road,meters}
}
const time214=t=>(forDay(t)>G.day?'Tomorrow · ':'')+usClock44(t);
const mins214=t=>Math.max(1,Math.ceil((t-now())*60-.00001))+' min';
const eta214=q=>q.opens>now()+.001?time214(q.when):mins214(q.when);
function remember214(v,status){
 const {store,items,delivery,paid,total,id}=v,s=shop214();
 s.past.unshift({store,items:{...items},delivery,paid,total,id,at:now(),rating:0,status});s.past.length=Math.min(12,s.past.length);hudTimer=0;saveTimer=38
}
function setCart214(l,cart,cb){
 const d=shop214();
 const apply=()=>{d.store=l.id;d.cart=cart;saveTimer=38;cb()};
 if(count214()&&d.store!==l.id){
  return confirmBox('Start a new bag?',`Remove the items from ${L[d.store].n} and start an order with ${l.n}?`,()=>{back();apply()},'Replace bag')
 }
 apply()
}
function adjust214(l,k,by){
 const d=shop214(),cart=d.store===l.id?{...d.cart}:{};
 const n=(cart[k]||0)+by;if(by>0&&(n>stock(l.id,k)||n>9||itemCount(cart)>=18))return toast('Check availability or remove an item.');
 if(n>0)cart[k]=n;else delete cart[k];
 setCart214(l,cart,()=>refresh214())
}
function fresh214(l,cart){
 const clean=readCart(cart);let removed=false;
 for(const [k,n] of Object.entries(clean)){
  const available=orderCatalog(l).includes(k)?Math.min(stock(l.id,k),n):0;
  if(!available)delete clean[k];else clean[k]=available;
  if(available!==n)removed=true
 }
 if(removed)toast('Some items are sold out. Only available items were kept.');return clean
}
function reorder214(o,v){
 const l=L[v.store],cart=fresh214(l,v.items);
 if(!itemCount(cart))return;
 setCart214(l,cart,()=>{shop214().delivery=v.delivery;jump214(o,'basket')})
}
function placeCart(o){
 const s=shop214(),l=L[s.store],cart=readCart(s.cart),count=itemCount(cart),list=G.town.orders;
 if(!l||!count||list.length>=8||!Object.entries(cart).every(([k,n])=>orderCatalog(l).includes(k)&&stock(l.id,k)>=n))return toast('Check quantity, stock and active orders.');
 const q=checkoutPrice(l,cart,s.delivery,s.tip),id=G.town.next+1;
 if(q.total!==o.quote214){redraw();return toast('The total changed. Review it before ordering.')}
 if(s.paid&&!bankChange(-q.total,'Prepaid order #'+id))return toast('Not enough in savings.');
 const runner=mix69(G.seed,id,G.day,214)%12;
 const route214={placed:now(),opens:q.opens,picked:q.picked,fee:q.fee,tip:q.tip,weather:q.weather,rush:q.rush,runner,drop:s.delivery&&s.paid&&s.drop,notice:false};
 G.town.next=id;for(const [k,n] of Object.entries(cart))setStock(l.id,k,stock(l.id,k)-n);
 const v={id,day:G.day,store:l.id,items:cart,total:q.total,delivery:s.delivery,paid:s.paid,ready:q.when,notice:false,route214};list.push(v);
 s.cart={};s.store='';s.tip=0;s.drop=false;saveTimer=39;hudTimer=0;useHands('texting');Sound.play('cash');
 msg('City orders','#'+id+' · '+l.n+' · '+(v.delivery?'To '+shipTo(v).n:'Pickup')+' · '+time214(v.ready)+' · '+money(v.total)+(v.paid?' prepaid.':' due at collection.'));
 jump214(o,'detail',id)
}
function redirect214(){
 for(const v of G.town.orders)if(v.delivery&&!isReady(v)&&v.route214){
  const info=v.route214,minimum=checkoutPrice(L[v.store],{},true);
  v.ready=Math.max(v.ready,Math.max(now(),info.picked)+minimum.when-minimum.picked);
  msg('City orders',`#${v.id} rerouted to ${homeLot().n}. New arrival ${time214(v.ready)}. No extra fee.`)
 }
}
function arrival214(v){
 const a=v.route214;if(!a||!v.delivery)return false;
 if(isReady(v)){
  if(!(v.paid&&a.drop))return false;
  const shelf=G.carry.shelf;for(const [k,n] of Object.entries(v.items))shelf[k]=(shelf[k]||0)+n;
  remember214(v,'Delivered');G.town.orders=G.town.orders.filter(x=>x!==v);
  msg('City orders',`#${v.id} · ${couriers214[a.runner]}: I left your order at ${homeLot().n}. It’s on your home shelves.`);toast('QuickCart · Delivered to your home shelves.','var(--green)');return true
 }
 if(!a.notice&&now()>=a.picked){a.notice=true;msg('City orders',`#${v.id} · ${couriers214[a.runner]} picked up your order from ${L[v.store].n}. Expected at ${time214(v.ready)}.`)}
 return false
}
function phase214(v){
 if(isReady(v))return v.delivery?'At your door':'Ready for pickup';
 const s=v.route214;if(!s)return 'In progress';
 if(now()<s.opens)return 'Scheduled';
 if(v.delivery&&now()>=s.picked)return v.ready-now()<.05?'Arriving now':'On the way';
 return ['diner','cafe'].includes(L[v.store].template)?'Preparing your food':'Packing your order'
}
function pickupKey214(a){
 const here=G.town.orders.find(v=>isReady(v)&&atCollection(v));
 if(here&&(atDoor214()||atShelf()&&dist(p,door)<2.6||!here.delivery))a.push(['r','Collect order #'+here.id,()=>show('orders',{tab:'track',focus214:here.id})])
}
