// Reserving an order reduces real branch stock. Collection checks the current
// location, opening hours, free space and payment a second time.
const orderStores=['diner','cafe','bistro','fieldCafe','bodega','market','saltMarket','harbor','orchard','growers','chemist','clinic','junctionCare','studio','lens','shelter','laundry','service'];
function orderCatalog(l){
 const type=l.desk==='chemist'?'clinic':l.desk==='garden'?'orchard':l.template;
 const extra=type==='clinic'?Object.keys(supplyPacks):['market','bodega','harbor'].includes(type)?Object.keys(foodDefs).map(k=>'ing_'+k):[];
 return [...new Set([...shopList(type),...extra])]
}
function readCart(items){const cart={};let left=18;for(const k of Object.keys(ITEMS)){const n=int(items?.[k],0,0,Math.min(left,9));if(n){cart[k]=n;left-=n}}return cart}
function readOrders(data){return arr(data).filter(v=>v&&own(L,v.store)&&shopSite(L[v.store])).slice(-8).map(v=>({id:int(v.id),store:v.store,items:readCart(v.items),delivery:!!v.delivery,paid:!!v.paid,notice:!!v.notice,ready:num(v.ready),day:int(v.day),total:int(v.total,0,0,9999999)})).filter(v=>v.total&&itemCount(v.items))}
const isReady=v=>now()+.000001>=v.ready;
const atCollection=v=>v.delivery?atShelf():counterOpen(L[v.store]);
const shipTo=v=>v.delivery?homeLot():L[v.store];
function orderEta(l,delivery){
 const nowOpen=serviceOpen(l),h=l.hours||[0,24];let delay=nowOpen?0:mod(h[0]-G.h,24),prep=delivery?.5:.25;
 if(nowOpen&&h[1]!==h[0]&&mod(h[1]-G.h,24)<prep)delay=mod(h[0]-G.h,24);
 return now()+delay+prep+(delivery?cl(dist(l,homeLot())/1600,.15,1.6):0)
}
function checkoutPrice(l,cart,delivery){
 const goods=Object.entries(cart).reduce((v,[k,n])=>v+n*price(k,l.id),0),fee=delivery?6+Math.round(dist(homeLot(),l)/220):0;
 return {goods,fee,total:goods+fee,when:orderEta(l,delivery)}
}
function remoteShop(l){
 if(!l)return panel('Shop','Palmera',btn('Find shops',()=>mapLayerGo('supply'),'fill'),btn('Back',back),'phone','bag');
 return panel(esc(l.n),hoursLabel(l),`<p>Visit this branch during opening hours to buy, use or sell supplies.</p><div class="stack">${tile('pin','Find store',district(l.x,l.z),()=>openMap(l.id))}${orderCatalog(l).length?tile('bag','Order ahead','Reserve for pickup or home delivery',()=>show('orders',{store:l.id})):''}</div>`,btn('Back',back,'fill'),'phone','bag')
}
function placeCart(o){
 const l=L[o.store],cart=readCart(o.cart),count=itemCount(cart),list=G.town.orders;
 if(!l||!count||list.length>=8||!Object.entries(cart).every(([k,n])=>orderCatalog(l).includes(k)&&stock(l.id,k)>=n))return toast('Check the quantity and stock, then try again.');
 const {total,when}=checkoutPrice(l,cart,o.delivery);if(o.paid&&G.bank<total)return toast('Not enough in savings.');
 const id=++G.town.next;if(o.paid)bankChange(-total,'Prepaid order #'+id);
 for(const [k,n] of Object.entries(cart))setStock(l.id,k,stock(l.id,k)-n);
 const order={id,day:G.day,store:l.id,items:cart,total,delivery:!!o.delivery,paid:!!o.paid,ready:when,notice:false};list.push(order);
 o.cart={};o.tab='track';msg('City orders','#'+id+' · '+shipTo(order).n+' · '+dayStamp(when)+' · '+money(total)+(o.paid?' prepaid.':' due at collection.'));saveTimer=39;useHands('texting');redraw();toast('Order reserved · '+dayStamp(when),'var(--green)')
}
function releaseOrder(v){
 if(!G.town.orders.includes(v))return;
 if(v.paid)bankChange(v.total,'Refund · order #'+v.id);
 if(v.day===G.day)for(const [k,n] of Object.entries(v.items))setStock(v.store,k,stock(v.store,k)+n);
 G.town.orders=G.town.orders.filter(q=>q!==v);saveTimer=38
}
function collectOrder(v,shelf=false){
 if(!G.town.orders.includes(v)||!isReady(v)||!atCollection(v)||(shelf&&(!v.delivery||!atShelf())))return;
 if(!shelf&&usedSpace(v.items)+usedSpace(G.inv)>bagLimit())return toast('Make room before collecting.');
 if(!v.paid&&!spend(v.total,'Order #'+v.id+' · '+L[v.store].n))return;
 const dest=shelf?G.carry.shelf:G.inv;
 for(const [k,n] of Object.entries(v.items))dest[k]=(dest[k]||0)+n;
 G.town.orders=G.town.orders.filter(q=>q!==v);useHands('packUp');saveTimer=39;toast(shelf?'Order placed on home shelves.':'Order collected.','var(--green)');redraw(true)
}
function fulfillmentTick(){
 const town=G.town;if(!town)return;
 for(const v of town.orders){
  if(v.ready+24<=now()){releaseOrder(v);msg('City orders','#'+v.id+' expired. '+(v.paid?'Payment returned to savings.':'Reservation released.'))}
  else if(!v.notice&&isReady(v)){v.notice=true;const t='#'+v.id+' ready at '+shipTo(v).n+'. Collect by '+dayStamp(v.ready+24)+'.';msg('City orders',t);toast(t,'var(--green)')}
 }
 if(G.carry.shipping)for(const [k,t] of Object.entries(G.carry.shipping))if(now()>=t){delete G.carry.shipping[k];msg('Coast Threads',bagTypes[k].name+' delivered to your home wardrobe.');toast('Bag delivered · '+homeLot().n)}
 checkReplies()
}
function collectionLink(){
 const list=G.town.orders.filter(v=>isReady(v)&&atCollection(v));if(!list.length)return '';
 return tile('box','Collect orders',list.length+' ready here',()=>show('orders',{tab:'track'}),tag('Ready','good'))
}
function orderTracking(v){
 const l=shipTo(v),ready=isReady(v),here=atCollection(v),fits=usedSpace(v.items)+usedSpace(G.inv)<=bagLimit(),poor=!v.paid&&G.cash<v.total;
 const collect=ready&&here;
 return `<section class="order-receipt"><div class="between"><b>#${v.id} · ${esc(L[v.store].n)}</b>${tag(ready?'Ready':'In progress',ready?'good':'gold')}</div><p>${esc(itemLine(v.items))}</p>${timeFact(v.delivery?'Home delivery':'Pickup',l.n)}${timeFact(ready?'Collect by':'Ready',dayStamp(v.ready+(ready?24:0)))}${timeFact(v.paid?'Paid from savings':'Due on collection',money(v.total))}<small>${usedSpace(v.items)} L · ${!ready?'Held for 24h once ready.':poor?'Bring cash to collect.':here?fits?'Ready to collect here.':'No room in bag.':v.delivery?'Go inside your home.':hoursLabel(l)}</small><div class="actions">${collect?btn('Collect',()=>collectOrder(v),'primary small grow',!fits||poor,'bag')+(v.delivery?btn('To shelves',()=>collectOrder(v,true),'small',poor,'box'):''):btn('Find '+(v.delivery?'home':'store'),()=>openMap(l.id),'small grow',false,'pin')}${btn('Cancel',()=>confirmBox('Cancel this order?',v.paid?'Return '+money(v.total)+' to savings.':'Release this reservation at no charge.',()=>{releaseOrder(v);back()},'Cancel order'),'small')}</div></section>`
}
V.orders=o=>{
 const stores=[...new Set([o.store,...orderStores])].filter(id=>shopSite(L[id])&&orderCatalog(L[id]).length);
 if(!stores.includes(o.store))o.store=stores[0];const l=L[o.store],list=G.town.orders,items=orderCatalog(l);
 if(o.pick){if(items.includes(o.pick))o.cart={[o.pick]:1};delete o.pick}
 o.cart??={};const cart=o.cart,count=itemCount(cart),tracking=o.tab==='track';
 let h=tabs({shop:'Order ahead',track:'My orders · '+list.length},tracking?'track':'shop',v=>{o.tab=v;redraw()});
 if(tracking){
  h+=list.length?[...list].reverse().map(orderTracking).join(''):`<div class="empty-letter">${ic('box',34)}<b>No outstanding orders</b><p>Reserve items at a store or have them brought to your home.</p>${btn('Browse stores',()=>{o.tab='shop';redraw()},'small')}</div>`;
  return panel('Orders','Cash '+money(G.cash)+' · savings '+money(G.bank),h,btn('Back',back)+btn('Inventory',()=>show('bag'),'primary',false,'bag'),'phone','box')
 }
 const {goods,fee,total,when}=checkoutPrice(l,cart,o.delivery);
 h+=select('Store',l.id,Object.fromEntries(stores.map(k=>[k,L[k].n])),v=>{o.store=v;o.cart={};redraw()})+`<div class="delivery-mode">${tabs({counter:'Pick up · free',home:'Deliver home'},o.delivery?'home':'counter',v=>{o.delivery=v==='home';redraw(true)})}</div><div class="dispatch-card"><div class="between"><b>${esc(o.delivery?homeLot().n:l.n)}</b>${btn('Map',()=>openMap(o.delivery?homeId():l.id),'small',false,'pin')}</div><small>${o.delivery?'Delivery':'Pickup'} · ${dayStamp(when)}${fee?' · '+money(fee)+' fee':''}<br>${serviceOpen(l)?'':'Preorder · store opens at '+clock(l.hours[0])+'. '}Collect in person within 24 hours.</small></div>`;
 h+=select('Payment',o.paid?'bank':'cash',{cash:'Cash on collection · '+money(G.cash),bank:'Prepay from savings · '+money(G.bank)},v=>{o.paid=v==='bank';redraw(true)});
 if(list.length>=8)h+='<p>Collect an order before reserving more items.</p>';
 h+=`<div class="cart-items">${items.map(k=>{const n=cart[k]||0,d=ITEMS[k],qty=stock(l.id,k),modify=x=>{if(n+x>0)cart[k]=n+x;else delete cart[k];redraw(true)};return `<div class="item-count${n?' chosen':''}"><div><b>${d[0]}</b><small>${money(price(k,l.id))} · ${liters(k)} L · ${qty} left</small></div><div class="stepper"><button aria-label="Remove ${d[0]}" ${action(()=>modify(-1))} ${!n?'disabled':''}>−</button><b>${n}</b><button aria-label="Add ${d[0]}" ${action(()=>modify(1))} ${n>=9||qty<=n||count>=18?'disabled':''}>+</button></div></div>`}).join('')}</div>`;
 return panel('Orders','Reserve real stock · '+hoursLabel(l),h,`<div class="basket"><b>${count} items · ${usedSpace(cart)} L</b><small>${money(goods)} + ${money(fee)} delivery</small></div>`+btn(o.paid&&G.bank<total&&count?'Low savings':'Place order · '+money(total),()=>placeCart(o),'primary',!count||list.length>=8||o.paid&&G.bank<total),'phone','box')
};
