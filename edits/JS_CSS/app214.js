// The household bag, receipts and favorites follow the player between
// the handset, a store counter and the desktop app.
const branches214={
 diner:[7,'Breakfast & brunch'],cafe:[4,'Coffee & bakery'],bistro:[6,'Bowls & wraps'],fieldCafe:[8,'Coffee & fruit'],
 addr952:[0,'Burgers & fries'],addr963:[1,'Tacos & rice bowls'],addr983:[2,'Chicken & biscuits'],addr994:[3,'Coffee & donuts'],
 bodega:[5,'Deli & grocery'],market:[10,'Pantry & drinks'],saltMarket:[10,'Groceries'],orchard:[11,'Fresh produce'],growers:[11,'Produce & seeds'],harbor:[10,'Essentials'],
 chemist:[12,'Bath & body'],clinic:[12,'Health supplies'],junctionCare:[12,'Pharmacy'],studio:[13,'Art supplies'],lens:[13,'Art supplies'],shelter:[14,'Pets'],laundry:[15,'Household'],service:[-1,'Automotive']
};
const photo214=(l,k)=>{
 if(stands67[l.id]&&menu214(l,k))return k==='smoothie'?8:k==='bowlMeal'?6:k==='snack'&&l.id!=='addr952'?5:k==='coffee'?4:k==='soda'?null:branches214[l.id][0];
 return ({meal:branches214[l.id]?.[0]===7?7:6,wrapMeal:1,bowlMeal:6,coffee:4,snack:5,fruit:11,smoothie:8,biscuit:9,groceries:10,detergent:15,canvas:13,toy:14,petfood:14,cleanser:12,lotion:12,conditioner:12,balm:12,ing_fruit:11,ing_veg:10})[k]
};
function image214(n){
 return n==null||n<0?`<span class="image214 fake214">${ic(n<0?'tool':'bag',25)}</span>`:`<span class="image214" aria-hidden="true" style="--tile214:${(n%4)*100/3}% ${Math.floor(n/4)*100/3}%"></span>`
}
const branch214=l=>branches214[l.id]||[10,'Local store'];
const category214=l=>['diner','cafe'].includes(l.template)?'Food':['clinic','junctionCare','chemist'].includes(l.id)?'Care':['market','harbor','bodega','orchard'].includes(l.template)||l.desk==='garden'?'Grocery':'Shops';
function rating214(l){
 const rated=shop214().past.filter(q=>q.store===l.id&&q.rating>0),stars=4.2+(mix69(G.seed,l.seq||0,214)%8)/10;
 return ((stars*9+rated.reduce((a,v)=>a+v.rating,0))/(9+rated.length)).toFixed(1)
}
const button214=(cls,html,fn,label='',disabled=false,attr='')=>`<button type="button" class="${cls}" ${action(fn)} ${label?'aria-label="'+esc(label)+'"':''} ${disabled?'disabled':''} ${attr}>${html}</button>`;
function jump214(o,page,key){
 if(page==='detail'){o.focus214=key;o.paused214=false}
 if(page==='menu')o.store=key;
 if(page==='home'||page==='saved'){o.root214=page;if(o.page214!==page){o.term214='';o.filter214='All'}}
 o.page214=page;o.scroll214=0;o.at214=0;redraw()
}
function back214(o){
 if(o.page214==='detail')return jump214(o,'orders');
 if(o.page214==='basket'&&o.store)return jump214(o,'menu',o.store);
 if(o.page214==='menu')return jump214(o,o.root214||'home');
 if(o.page214!=='home')return jump214(o,'home');
 back()
}
function refresh214(){
 const u=current();if(u?.id!=='orders')return;
 u.arg.scroll214=$('body214')?.scrollTop||0;u.arg.chips214=$('chips214')?.scrollLeft||0;redraw(true)
}
function toggleShop214(k,v){shop214()[k]=v;saveTimer=38;refresh214()}
function toggle214(k,items,cls=''){
 const active=shop214()[k];return `<div class="switch214 ${cls}">${items.map(([n,x])=>button214(n===active?'pick214':'',x,()=>toggleShop214(k,n),'',false,`aria-pressed="${active===n}"`)).join('')}</div>`
}
const method214=()=>toggle214('delivery',[[true,'Delivery'],[false,'Pickup']]);
function fav214(l){
 const active=saved214(l),save=()=>toggleShop214('saved',active?shop214().saved.filter(x=>x!==l.id):[l.id,...shop214().saved].slice(0,40));
 return button214('fav214'+(active?' picked214':''),ic('heart',18),save,(active?'Unsave ':'Save ')+l.n,false,`aria-pressed="${active}"`)
}
function destination214(){
 const delivery=shop214().delivery,l=homeLot(),point=outside();
 return `<div class="dest214"><div><small>${delivery?'Deliver to':'Pick up near'}</small><b>${ic('pin',14)} ${esc(delivery?l.n:district(point.x,point.z))}</b></div>${method214()}</div>`
}
function search214(l){return foldText([l.n,branch214(l)[1],category214(l),district(l.x,l.z),...orderCatalog(l).map(k=>item214(l,k))].join(' '))}
function branchCard214(o,l){
 const [pic,about]=branch214(l),delivery=shop214().delivery,q=checkoutPrice(l,{},delivery);
 const fee=delivery?`${money(q.fee)} delivery`:`${miles106(dist(entry214(l),outside()))} away`;
 const row=`<div class="photo214">${image214(pic)}<span>${q.opens>now()?'Preorder':ic('clock',13)} ${eta214(q)}</span></div><div class="brow214"><strong>${esc(l.n)}</strong><em>${ic('star',12)} ${rating214(l)}</em></div><small>${esc(about)} · ${fee}</small>`;
 return `<article data-find214="${esc(search214(l))}" data-filter214="${category214(l)}">${button214('branch214',row,()=>jump214(o,'menu',l.id),l.n)}${fav214(l)}</article>`
}
function blank214(title,hint,body=''){return `<div class="blank214"><div>${ic('bag',30)}</div><strong>${title}</strong><small>${hint}</small>${body}</div>`}
function browse214(o,saved){
 const s=shop214(),ids=saved?s.saved:orderStores;
 const l=ids.map(id=>L[id]).filter(l=>shopSite(l)&&orderCatalog(l).length);
 if(!saved)l.sort((a,b)=>{
  const score=x=>(category214(x)==='Food'?-5000:0)+(serviceOpen(x)?0:9000)+(s.delivery?path214(x).total:dist(entry214(x),outside()));return score(a)-score(b)
 });
 if(!l.length)return blank214('Save a favorite','Tap the heart on a store to find it here.',button214('darkBtn214','Browse stores',()=>jump214(o,'home')));
 const filter=o.filter214||'All';
 const find=`<label class="find214">${ic('search',18)}<input type="search" id="find214" autocomplete="off" placeholder="Food, groceries and stores" aria-label="Search QuickCart" value="${esc(o.term214||'')}"></label>`;
 const buttons=['All','Food','Grocery','Care','Shops'].map(k=>button214('',k,()=>{o.filter214=k;filter214(o)},'',false,`data-cat214="${k}" aria-pressed="${k===filter}"`));
 const active=G.town.orders.at(-1);
 return destination214()+find+`<div class="chips214" id="chips214">${buttons.join('')}</div>`+(active?compact214(o,active):'')+`<div class="row214 title214"><strong id="feedName214">${saved?'Saved places':'Popular nearby'}</strong><small id="count214"></small></div><div class="stores214">${l.map(x=>branchCard214(o,x)).join('')}</div><div id="none214" hidden>${blank214('No matches','Try another category or search for a dish.')}</div>`
}
function filter214(o){
 const term=foldText(o.term214||''),cat=o.filter214||'All';let count=0;
 for(const card of document.querySelectorAll('[data-find214]')){
  card.hidden=!card.dataset.find214.includes(term)||cat!=='All'&&card.dataset.filter214!==cat;if(!card.hidden)count++
 }
 for(const b of document.querySelectorAll('[data-cat214]'))b.setAttribute('aria-pressed',String(cat===b.dataset.cat214));
 $('feedName214').textContent=term?'Search results':o.page214==='saved'?'Saved places':cat==='All'?'Near you':cat==='Food'?'Restaurants':cat;
 $('count214').textContent=count+' place'+(count===1?'':'s');$('none214').hidden=!!count
}
function step214(l,k){
 const active=shop214().store===l.id,n=active?shop214().cart[k]||0:0,name=item214(l,k),qty=stock(l.id,k);
 return `<span class="amount214">${n?button214('',ic('minus',14),()=>adjust214(l,k,-1),'Remove '+name)+`<b>${n}</b>`:''}${button214('',ic('plus',15),()=>adjust214(l,k,1),'Add '+name,n>=9||qty<=n||active&&count214()>=18)}</span>`
}
function foods214(l,items,small=false){
 return Object.keys(items).map(k=>{
  const name=item214(l,k),qty=stock(l.id,k),pic=photo214(l,k),n=items[k];
  const info=stands67[l.id]?ITEMS[k][0]+' · '+ITEMS[k][2]:ITEMS[k][2];
  return `<div class="item214">${small?'':`<div class="foodPic214">${pic==null?ic(category214(l)==='Food'?'food':'box',25):image214(pic)}</div>`}<div><b>${esc(name)}</b>${small?'':`<small>${esc(info)}</small>`}<span>${money(price214(l,k)*(small?n:1))} ${!qty?'<em>Sold out</em>':qty<n&&small?`<em>Only ${qty} left</em>`:small?'':`<small>· ${qty} left</small>`}</span></div>${step214(l,k)}</div>`
 }).join('')
}
function shopMenu214(o,l){
 const mode=shop214().delivery,q=checkoutPrice(l,{},mode),[pic,type]=branch214(l),goods=orderCatalog(l);
 const hero=`<div class="cover214">${image214(pic)}${fav214(l)}</div><div class="brow214 big214"><strong>${esc(l.n)}</strong><em>${ic('star',13)} ${rating214(l)}</em></div><small>${esc(type)} · ${esc(district(l.x,l.z))}</small>`;
 return hero+`<div class="row214 timing214"><div><b>${q.opens>now()?'Preorder · ':''}${eta214(q)}</b><small>${mode?money(q.fee)+' delivery':'Free pickup'}</small></div>${method214()}</div><div class="row214"><small>${esc(hoursLabel(l))}</small>${button214('text214',ic('pin',14)+' Map',()=>openMap(l.id))}</div><strong class="caption214">${category214(l)==='Food'?'Menu':'Shop items'}</strong>`+foods214(l,Object.fromEntries(goods.map(k=>[k,0])))
}
const line214=(a,b,cls='')=>`<div class="row214 line214 ${cls}"><span>${a}</span><b>${b}</b></div>`;
function basket214(o){
 const s=shop214(),l=L[s.store],cart=s.cart;
 if(!l||!count214())return blank214('Your bag is empty','Add a few things from a local store.',button214('darkBtn214','Start shopping',()=>jump214(o,'home')));
 const d=s.delivery,q=checkoutPrice(l,cart,d,s.tip),shelf=s.paid&&d&&s.drop;
 o.quote214=q.total;
 let body=`<div class="row214 title214"><strong>${esc(l.n)}</strong>${button214('text214','Add items',()=>jump214(o,'menu',l.id))}</div>`+foods214(l,cart,true);
 body+=`<div class="row214"><small>${count214()} items · ${usedSpace(cart)} L</small>${button214('text214','Empty bag',()=>confirmBox('Empty bag?','Remove all items from this order?',()=>{back();s.cart={};s.store='';saveTimer=38;refresh214()},'Remove items'))}</div>`;
 body+=`<div class="timing214 row214"><b>${d?'Arrives':'Pickup'} · ${time214(q.when)}</b>${method214()}</div>`;
 body+=`<div class="address214">${ic('pin',17)}<div><b>${esc(d?homeLot().n:l.n)}</b><small>${d?shelf?'Paid delivery to your home shelves.':'Collect at the door or inside your home.':'Collect inside during opening hours.'} ${q.opens>now()?`Opens ${time214(q.opens)}.`:q.rush||q.weather?'Allow extra time for '+(q.weather?'rain.':'traffic.'):''}</small></div></div>`;
 body+='<strong class="caption214">Payment</strong>'+toggle214('paid',[[false,'Cash · '+money(G.cash)],[true,'Savings · '+money(G.bank)]],'full214');
 if(d){
  if(s.paid)body+='<strong class="caption214">Handoff</strong>'+toggle214('drop',[[false,'Meet at door'],[true,'Leave on shelves']],'full214');
  body+='<strong class="caption214">Courier tip</strong>'+toggle214('tip',[[0,'None'],[2,'$2'],[4,'$4'],[6,'$6']],'full214')
 }
 body+='<div class="bill214">'+line214('Subtotal',money(q.goods))+(d?line214('Delivery',money(q.fee))+line214('Tip',money(q.tip)):line214('Pickup','Free'))+line214('Total',money(q.total),'total214')+'</div>';
 body+=`<small>${s.paid?'Charged to savings when you order.':'Pay with cash at collection.'} ${shelf?'Delivered even when away.':'Held for 24 hours once ready.'} Cancel for a full refund before collection.</small>`;
 return body
}
function compact214(o,v){
 return button214('open214',`<span>${image214(branch214(L[v.store])[0])}</span><div><b>${esc(L[v.store].n)}</b><small>${phase214(v)}${isReady(v)?'':' · '+time214(v.ready)}</small></div>${icon190('next',17)}`,()=>jump214(o,'detail',v.id),'Track order #'+v.id)
}
function records214(o){
 const active=G.town.orders,past=shop214().past;
 if(!active.length&&!past.length)return blank214('No orders yet','Delivery and pickup receipts will appear here.',button214('darkBtn214','Browse stores',()=>jump214(o,'home')));
 return (active.length?'<strong class="caption214">Active orders</strong>'+[...active].reverse().map(v=>compact214(o,v)).join(''):'')+(past.length?'<strong class="caption214">Order history</strong>':'')+past.map(v=>{
  const l=L[v.store],ret=['Canceled','Expired'].includes(v.status);
  const rating=ret?'':`<div class="stars214">${[1,2,3,4,5].map(n=>button214(n<=v.rating?'gold214':'',ic('star',17),()=>{v.rating=n;saveTimer=38;refresh214()},'Rate order '+v.id+' '+n+' stars')).join('')}</div>`;
  return `<div class="old214"><div class="row214"><b>${esc(l.n)}</b><b>${money(v.total)}</b></div><small>#${v.id} · Day ${forDay(v.at)} · ${v.status}${ret&&v.paid?' · Refunded':''}</small><p>${esc(cartLine214(v))}</p><div class="row214">${rating}${button214('lightBtn214','Reorder',()=>reorder214(o,v))}</div></div>`
 }).join('')
}
function cartLine214(v){return Object.entries(v.items).map(([k,n])=>n+' × '+item214(L[v.store],k)).join(', ')}
function dock214(o){
 const page=o.page214,count=count214(),d=shop214(),l=L[d.store],checkout=page==='basket'&&count;
 if(checkout){
  const error=G.town.orders.length>=8?'8 active orders':Object.entries(d.cart).some(([k,n])=>stock(l.id,k)<n)?'Check availability':d.paid&&G.bank<o.quote214?'Low savings':'';
  return button214('place214',error||`<span>Place order</span><span>${money(o.quote214)}</span>`,()=>placeCart(o),'',!!error)
 }
 if(page==='menu'&&count&&d.store===o.store)return button214('place214',`<span>View bag · ${count}</span><span>${money(checkoutPrice(l,d.cart,false).goods)}</span>`,()=>jump214(o,'basket'));
 const nav=[['home','home','Browse'],['saved','heart','Saved'],['orders','box','Orders',G.town.orders.length],['basket','bag','Bag',count]];
 return `<nav>${nav.map(([key,icon,title,n])=>button214(page===key||key==='orders'&&page==='detail'?'current214':'',ic(icon,20)+title+(n?`<i>${n}</i>`:''),()=>jump214(o,key),title)).join('')}</nav>`
}
V.orders=o=>{
 const s=shop214(),u=handUnit(),pc=!!o.pc&&workspace83(),android=u.model.os==='droid',dark=u.data.theme170==='dark'||u.data.theme170==='auto'&&(android||G.h>=19||G.h<6);
 if(!o.page214){
  const branch=shopSite(L[o.store])&&orderCatalog(L[o.store]).length;
  o.page214=o.tab==='track'?o.focus214?'detail':'orders':branch?'menu':'home';
  if(branch&&o.pick&&!count214()&&orderCatalog(L[o.store]).includes(o.pick)){s.store=o.store;s.cart={[o.pick]:1}}
 }
 const v=G.town.orders.find(a=>a.id===o.focus214);if(o.page214==='detail'&&!v)o.page214='orders';
 const page=o.page214,l=L[o.store],title={home:'QuickCart',menu:'QuickCart',saved:'Saved',basket:'Your bag',orders:'Orders',detail:'Order #'+v?.id}[page];
 $('panel').className='quick214'+(pc?' desk214':android?' clone-os':' fruit-os')+(dark?' night214':'');
 const top=`<div class="top214">${button214('round214',ic('back',18),()=>back214(o),'Back')}<b class="${title==='QuickCart'?'brand214':''}">${title==='QuickCart'?ic('bag',20):''}${title}</b>${button214('round214',ic('close',16),pc?back:closeAll,'Close')}</div>`;
 const body=page==='detail'?detail214(o,v):page==='orders'?records214(o):page==='menu'?shopMenu214(o,l):page==='basket'?basket214(o):browse214(o,page==='saved');
 return `<div class="app214" style="--level214:${pc?1:.56+(u.data.light170??100)*.0044}">${pc?'':mobileStatus()}${top}<section id="body214">${body}</section><div class="bottom214">${dock214(o)}${!pc?button214('swipe214','<span></span>',()=>{if(ui.at(-2)?.id==='phone')backToPhone214();else replace('phone')},'Home screen'):''}</div></div>`
};
function backToPhone214(){ui.pop();redraw()}
