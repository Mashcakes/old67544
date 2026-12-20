// The identifiers refer to existing diners, a cafe and the four doors of a
// retail block. Keep shop types intact for old deeds and deliveries.
const stands67={
 addr952:['Switchback Burger','SB','#ab3e2c','Burgers & fries', ['Twin Stack & fries','meal',25],['Single smash','snack',16],['Cherry fizz','soda',6]],
 addr963:['Taco Comet','TC','#623f85','Tacos & rice bowls',['Citrus rice bowl','bowlMeal',20],['Roasted chile wrap','wrapMeal',17],['Mango freeze','smoothie',12]],
 addr983:['Cluck County','CC','#99443b','Chicken & biscuits',['Buttermilk tenders','meal',24],['Crispy chicken roll','snack',15],['Honey biscuit','biscuit',6]],
 addr994:['Daybreak Donuts','DD','#a04666','Coffee & breakfast',['Breakfast melt','snack',14],['Maple ring','biscuit',6],['House cold brew','coffee',9]]
};
const arcades67={addr1010:['Oak & Thread','Apparel','#955861'],addr1011:['Atlantic Soles','Clothing & shoes','#347269'],addr1012:['Quarter City','Arcade','#7650a3'],addr1013:['Suds Express','Laundry','#3c7089']};
const localStops67=[];
function brand67(l){
 const stand=stands67[l.id],store=arcades67[l.id];if(!stand&&!store)return;
 l.col=(stand||store)[2];l.sign67=(stand||store)[0].toUpperCase();l.short=(stand||store)[0];
 if(stand)Object.assign(l,{n:stand[0],quick:true,desc:'Drive-thru · '+stand[3],symbol:'F'});
 else Object.assign(l,{n:'Canyon Walk · '+store[0],court67:true,symbol:'M',desc:'Open-air mall · '+store[1]});
 if(!localStops67.includes(l))localStops67.push(l)
}
const mallTile67=l=>tile('bag','Canyon Walk','Four storefronts · Open-air mall',()=>show('mall67',{id:l.id}));
V.mall67=o=>panel('Canyon Walk','Canyon Palms · Mall directory',`<section class="court67"><small>Route 8 · Shopping & entertainment</small><strong>Canyon Walk</strong><span>North entrance ↑</span></section><div class="stores67">${[1010,1012,1011,1013].map(n=>{
 const l=L['addr'+n],d=arcades67[l.id];return `<button style="--d:${d[2]}" ${action(()=>show('place',{id:l.id}))}>${ic(l.template==='arcade'?'game':'bag',19)}<b>${d[0]}</b><span>${d[1]}</span><small>${p.lot===l.id?'You’re here':serviceOpen(l)?'Open':'Closed'}</small></button>`
}).join('')}</div><p>Pick a storefront for hours and services. Each shop has its own street entrance.</p>`,btn('Back',back)+btn('Mall map',()=>openMap(o.id||'addr1010'),'grow',false,'map'),'narrow','bag');
function readTicket67(t){
 if(!t||!own(stands67,t.lot)||!Number.isInteger(t.pick)||t.pick<0||t.pick>2)return null;
 return {lot:t.lot,pick:t.pick,vehicle:int(t.vehicle),at:num(t.at)}
}
function ticket67(){const t=p.ticket67;return t&&t.at<=now()&&now()-t.at<.5&&serviceOpen(L[t.lot])?t:null}
function lane67(l){
 const b=l.bounds,side=Math.sign(b.x-center(l.i)),x=b.x+side*(b.w*.5+3.33);
 return {side,x,a:side>0?0:PI,first:{x,z:b.z+side*6.65},last:{x,z:b.z-side*6.65}}
}
const laneClose67=(c,l)=>abs(c.x-l.lane.x)<4.6&&abs(c.z-l.bounds.z)<15.5;
function where67(l){
 const c=car(),t=ticket67(),match=t?.lot===l.id,inside=p.lot===l.id,spot=match?l.lane.last:l.lane.first;
 if(!serviceOpen(l))return hoursLabel(l);
 if(G.heat||G.accident||G.task?.time||p.q.length||inFacility()||deciding()||G.access?.forced||G.rideJob||exchange)return 'Finish your current activity first.';
 if(t&&!match)return 'You have an order at '+L[t.lot].n+'.';
 if(inside&&!t)return '';
 if(!atWheel()||!c||lightRide(c))return match?'Return in the vehicle you ordered from.':'Visit the counter or drive up to the speaker.';
 if(t&&c.id!==t.vehicle)return 'Come back in the vehicle you ordered from.';
 if(!t&&!serviceOpen(l,G.h+.09))return 'The kitchen is closing. No new orders.';
 if(abs(c.x-spot.x)>1.83||abs(c.z-spot.z)>2.93)return 'Stop at the '+(match?'green pickup window.':'gold order board.');
 if(abs(ad(c.a,l.lane.a))>.81)return 'Follow the arrows with the window on your left.';
 return abs(c.s)>.34?'Come to a full stop.':''
}
const prep67=t=>Math.max(0,Math.ceil((t.at-now())*60+(t.pick===0?4:t.pick===1?3:2)-.00001));
function order67(l,pick){
 if(where67(l)||ticket67()||!stands67[l.id][pick+4])return;
 if(p.lot===l.id)return fulfill67(l,pick,false);
 p.ticket67={lot:l.id,pick,vehicle:p.ride,at:now()};closeAll();Sound.play('move');hudTimer=0;saveTimer=38;toast('Pull forward to the green window · pay at pickup.')
}
function fulfill67(l,pick,eat){
 const t=ticket67(),walk=p.lot===l.id&&!t;
 if(where67(l)||!walk&&(!t||t.lot!==l.id||t.pick!==pick||prep67(t)>0))return;
 const [name,k,cost]=stands67[l.id][pick+4];
 if(!eat&&!spaceFor(k))return toast('Make space for your order.');
 if(!spend(cost,l.n+' · '+name))return;
 p.ticket67=null;if(eat)useItem(k,{[k]:1});else addItem(k);
 closeAll();hudTimer=0;saveTimer=39;Sound.play('cash');toast(name+(eat?' · Enjoy!':' · In bag as '+ITEMS[k][0]))
}
function waitAtWindow67(l){
 const t=ticket67();if(!t||where67(l))return;const time=prep67(t);if(!time)return redraw(true);
 guardTime(time/60,()=>{if(t!==ticket67()||where67(l))return;advance(time/60+.00002);if(current()?.id==='window67')redraw(true)})
}
const windowTile67=l=>tile('food',p.lot===l.id?'Counter menu':'Drive-thru',stands67[l.id][3]+' · Order & pickup',()=>show('window67',{id:l.id}));
V.window67=o=>{
 const l=L[o.id],t=ticket67(),order=t?.lot===o.id,shop=stands67[o.id],inside=p.lot===o.id,why=where67(l),delay=order?prep67(t):0;
 let b=`<div class="sign67" style="--d:${shop[2]}"><i>${shop[1]}</i><div><small>${inside?'At the counter':'Drive-thru'} · ${hoursLabel(l)}</small><strong>${l.n}</strong><span>${shop[3]}</span></div></div>`;
 if(!inside)b+=`<div class="steps67"><b class="${order?'':'lit'}">1 · Order</b><span>→</span><b class="${order?'lit':''}">2 · Pay & collect</b></div>`;
 if(why)b+=`<div class="note">${esc(why)}</div>`;
 if(order){const [n,k,c]=shop[4+t.pick];b+=`<div class="box"><div class="between"><strong>${n}</strong><b>${money(c)}</b></div><p>${delay?'Preparing · '+delay+' min left':'Ready to collect'} · Held until ${usClock44(Math.min(l.hours[1],mod(t.at+.5,24)))}</p>`;
  b+=delay?btn('Wait at the window · '+delay+' min',()=>waitAtWindow67(l),'primary fill',!!why,'clock'):`<p>${ITEMS[k][2]}</p><div class="actions">${btn('Pay & eat',()=>fulfill67(l,t.pick,true),'primary grow',!!why||G.cash<c,'food')}${btn('To go',()=>fulfill67(l,t.pick,false),'grow',!!why||G.cash<c||!spaceFor(k),'bag')}</div>${!spaceFor(k)?'<small>No bag space.</small>':''}${G.cash<c?'<small>Not enough cash.</small>':''}`;
  b+='</div>'
 }else{
  b+=`<div class="stack">${shop.slice(4).map(([n,k,v],i)=>choice(n+' · '+money(v),ITEMS[k][0]+' · '+ITEMS[k][2],()=>order67(l,i),!!why||!!t||G.cash<v||inside&&!spaceFor(k))).join('')}</div>`;
  b+='<p>'+(inside?'Counter orders go in your bag. '+(spaceFor('meal')?'':'Check available bag space.'):('Stop with the speaker on your left, facing '+(l.lane.side>0?'north':'south')+'. Drive straight to the pickup window. Orders expire after 30 minutes.'))+'</p>'
 }
 if(t)b+=btn('Cancel order · '+L[t.lot].n,()=>{p.ticket67=null;saveTimer=38;redraw(true)},'fill small');
 return panel(inside?'Order at counter':'Drive-thru',money(G.cash)+' cash · '+usClock44(G.h),b,btn('Back',back)+(!inside?btn('GPS · '+(order?'Window':'Speaker'),()=>pinLocation({...l.lane[order?'last':'first'],n:l.n+(order?' · Pickup':' · Order')}),'grow',false,'pin'):btn('Bag',()=>show('bag'),'grow',false,'bag')),'narrow','food')
};
function orderPrompt67(a,c){
 if(lightRide(c)||!atWheel())return;
 const l=localStops67.find(l=>l.quick&&laneClose67(c,l));if(!l)return;
 const t=ticket67(),has=t?.lot===l.id,why=where67(l);
 const text=!serviceOpen(l)?'Drive-thru closed':abs(c.s)>.34?'Stop for drive-thru':why?has?'Find pickup':'View menu':has?'Collect order':'Order here';
 if(a[0]?.[0]==='e'&&!G.task)a.shift();a.unshift(['e',text,()=>show('window67',{id:l.id})])
}