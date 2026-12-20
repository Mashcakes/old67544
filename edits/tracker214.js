// Menu time is normally stopped. The live tracking screen uses the same
// world tick as the ride tracker. Do not take control of a trip, shift,
// paused city or active interaction just because an order came in.
const follow214=()=>!p.ride&&!p.q.length&&!dialogue&&!G.rideJob&&!G.heat&&!exchange&&!G.accident&&!G.over&&!inFacility()&&!surf.rescue&&!inSurf()&&!G.task?.time&&!live134();
const live214=(o,v)=>!isReady(v)&&!!v.route214&&!!rate&&follow214()&&!o.paused214;
function progress214(v){
 const a=v.route214;if(!a)return isReady(v)?1:0;
 return cl((now()-a.picked)/Math.max(.0001,v.ready-a.picked),0,1)
}
function position214(path,t){
 const {points,runs,total}=path,d=total*t;
 for(let i=1;i<points.length;i++)if(runs[i]>=d){
  const a=points[i-1],b=points[i],f=(d-runs[i-1])/Math.max(.0001,runs[i]-runs[i-1]);
  return {x:mix(a.x,b.x,f),z:mix(a.z,b.z,f),i}
 }
 return {...points.at(-1),i:points.length-1}
}
function drawMap214(el,v){
 const l=L[v.store],path=path214(l),pts=v.delivery?path.points:[entry214(l)],w=el.width,h=el.height,g=el.getContext('2d');
 if(!el.map214||el.map214.id!==v.id){
  const xs=pts.map(x=>x.x),zs=pts.map(x=>x.z),x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2;
  const scale=Math.min(w/240,(w-125)/Math.max(1,Math.max(...xs)-Math.min(...xs)),(h-119)/Math.max(1,Math.max(...zs)-Math.min(...zs)));
  const bg=document.createElement('canvas');bg.width=w;bg.height=h;baseMap106(bg.getContext('2d'),x,z,scale,w,h);
  el.map214={id:v.id,x,z,scale,bg}
 }
 const {x,z,scale,bg}=el.map214,screen=q=>[w/2+(q.x-x)*scale,h/2+(q.z-z)*scale];
 g.drawImage(bg,0,0);g.lineCap='round';g.lineJoin='round';
 const draw=(color,width,line)=>{g.strokeStyle=color;g.lineWidth=width;g.beginPath();line.forEach((q,i)=>i?g.lineTo(...screen(q)):g.moveTo(...screen(q)));g.stroke()};
 const node=(q,kind,bg)=>{const [x,y]=screen(q);g.beginPath();g.arc(x,y,25,0,TAU);g.fillStyle=bg;g.fill();g.lineWidth=5;g.strokeStyle='#fff';g.stroke();g.save();g.translate(x,y);g.lineWidth=3;g.beginPath();
  if(kind==='home'){g.moveTo(-13,1);g.lineTo(0,-11);g.lineTo(13,1);g.moveTo(-9,-1);g.lineTo(-9,11);g.lineTo(9,11);g.lineTo(9,-1)}
  else{g.rect(-10,-6,20,17);g.moveTo(-5,-4);g.lineTo(-5,-8);g.arc(0,-8,5,PI,TAU);g.lineTo(5,-4)}
  g.stroke();g.restore()
 };
 const t=progress214(v),here=position214(path,t);
 if(v.delivery){
  draw('#fff',15,pts);draw('#586565',8,pts);if(t)draw('#f34d37',8,[...pts.slice(0,here.i),here]);
  node(pts.at(-1),'home','#182831')
 }
 node(pts[0],'bag','#eb422e');
 if(v.delivery&&t>0&&t<1){const [cx,cy]=screen(here);g.beginPath();g.arc(cx,cy,13,0,TAU);g.fillStyle='#ff3f25';g.fill();g.lineWidth=6;g.strokeStyle='white';g.stroke()}
}
function detail214(o,v){
 const a=v.route214,ready=isReady(v),stage=phase214(v),here=atCollection(v),l=L[v.store],canPay=v.paid||G.cash>=v.total,space=usedSpace(v.items)+usedSpace(G.inv)<=bagLimit(),name=a&&v.delivery?couriers214[a.runner]:'',going=live214(o,v);
 const where=shipTo(v),route=v.delivery&&a&&!ready&&now()>=a.picked;
 o.stage214=stage;o.follow214=going;
 const at=ready?'Collect by '+time214(v.ready+24):'Estimated '+(v.delivery?'arrival':'pickup')+' · '+time214(v.ready);
 let h=`<div class="track214"><div class="row214"><strong>${stage}</strong><b id="eta214">${ready?ic('check',19):mins214(v.ready)}</b></div><small>${at}</small><div class="rail214"><i id="travel214"></i></div></div><div class="city214"><canvas id="qcMap214" width="680" height="332" aria-label="${v.delivery?'Delivery route':'Pickup location'}"></canvas>${button214('round214',ic('pin',17),()=>openMap(where.id),'Open city map')}</div>`;
 if(!ready&&a){
  const paused=!rate,ok=follow214();
  h+=`<div class="row214 sub214"><small id="stamp214">${going?'Live':'City paused'} · ${time170(handUnit())}</small>${ok?button214('lightBtn214',going?'Pause tracking':paused?'Resume city':'Follow live',()=>{if(!rate)rate=1;o.paused214=going;refresh214()}):button214('text214','Return to game',closeAll)}</div>`
 }
 if(name){
  const note=ready?'Your order is at the front door.':route?`On my way to ${where.n}. ${a.drop?'I’ll leave it on your home shelves.':'See you at the door!'}`:now()<a.opens?'I’ll pick it up when the shop opens.':`I’m picking up your order from ${l.n}.`;
  h+=`<div class="note214"><i>${esc(name[0])}</i><div><b>${esc(name)} · QuickCart courier</b><small>${esc(note)}</small></div></div>`
 }
 h+=`<div class="address214">${ic('pin',17)}<div><b>${esc(where.n)}</b><small>${v.delivery?a?.drop?'Automatic delivery to shelves':'Front door or inside your home':esc(hoursLabel(l))}</small></div></div>`;
 if(ready&&here){
  if(!space||!canPay)h+=`<small>${!canPay?money(v.total)+' cash needed.':'Not enough room in your bag.'}</small>`;
  h+=`<div class="hand214">${button214('darkBtn214','Collect',()=>collectOrder(v),'',!space||!canPay)}${atShelf()&&v.delivery?button214('lightBtn214','To shelves',()=>collectOrder(v,true),'',!canPay):''}</div>`
 }else if(ready||!v.delivery)h+=button214('darkBtn214',`Find ${v.delivery?'home':'store'}`,()=>openMap(where.id));
 if(!ready&&a&&v.delivery&&v.paid)h+=button214('text214',a.drop?'Change to meet at door':'Leave on shelves instead',()=>{a.drop=!a.drop;saveTimer=38;refresh214()});
 h+=`<div class="old214"><b>${esc(l.n)}</b><p>${esc(cartLine214(v))} · ${usedSpace(v.items)} L</p>${a?line214('Subtotal',money(v.total-a.fee-a.tip))+(v.delivery?line214('Delivery',money(a.fee))+line214('Tip',money(a.tip)):''):''}${line214(v.paid?'Paid from savings':'Cash due',money(v.total),'total214')}</div>`;
 return h+button214('text214 cancel214','Cancel order',()=>confirmBox('Cancel this order?',v.paid?'Return '+money(v.total)+' to savings.':'Release this reservation at no charge.',()=>{releaseOrder(v);o.page214='orders';back()},'Cancel order'))
}
function stamp214(o,v){
 const a=v.route214,progress=a?cl((now()-a.placed)/Math.max(.001,v.ready-a.placed),.018,1):isReady(v)?1:.1;
 $('travel214').style.width=progress*100+'%';if(!isReady(v))$('eta214').textContent=mins214(v.ready);
 if($('stamp214'))$('stamp214').textContent=(o.follow214?'Live':'City paused')+' · '+time170(handUnit());
 const time=document.querySelector('.app214 .phone-status strong');if(time)time.textContent=time170(handUnit())+(handUnit().data.focus?' ☾':'');
 drawMap214($('qcMap214'),v)
}
function bind214(o){
 const search=$('find214');if(search){search.oninput=()=>{o.term214=search.value;filter214(o)};filter214(o);$('chips214').scrollLeft=o.chips214||0}
 if(o.page214==='detail')stamp214(o,G.town.orders.find(x=>x.id===o.focus214));
 $('body214').scrollTop=o.scroll214||0
}
function tick214(dt){
 const o=current().arg;if(o.page214!=='detail')return;
 const v=G.town.orders.find(x=>x.id===o.focus214);if(!v)return jump214(o,'orders');
 if(live214(o,v)){
  for(let i=0;i<rate&&current()?.arg===o&&follow214()&&!isReady(v);i++)simulate(dt);
  if(current()?.arg!==o)return;
  if(!o.pc&&handUnit().data.charge<1&&!counterOpen(L[v.store])){closeAll();return toast('Charge your phone to keep tracking.')}
 }
 if(!G.town.orders.includes(v))return jump214(o,'orders');
 if(phase214(v)!==o.stage214||live214(o,v)!==o.follow214)return refresh214();
 if(o.follow214&&realTime>=(o.at214||0)){o.at214=realTime+.22;stamp214(o,v)}
}
// The last few yards from the curb are on foot. Keep the door clear and
// the delivery parcel at its actual address, rather than spawning a guest.
function drawCourier214(){
 const l=homeLot(),e=entry214(l);if(dist(p,e)>58)return;
 const parcels=G.town.orders.filter(v=>v.delivery&&v.route214&&v.ready-now()<.062&&now()>=v.route214.picked);
 if(!parcels.length)return;
 const face=Math.sign(e.z-(l.bounds?.z??l.z))||1;
 for(const [i,v] of parcels.entries()){
  const a=v.route214,side=i%2?-1:1,spot={x:e.x+side*(.93+(i>>1)*.53),z:e.z+.28*face};
  const t=cl((v.ready-now())/.062,0,1),offset=cl((now()-v.ready)*34,0,1),here=canStand(spot,.18)?spot:freeFoot(spot,.19);
  let dx=0,dz=0;
  if(t||offset<1){
   const start={x:here.x+side*.66,z:here.z+face*.51};let path=0;
   for(let d=.15;d<=6.2;d+=.2){if(!canStand({x:start.x,z:start.z+face*d},.31))break;path=d}
   const x=start.x,z=start.z+face*path*(t||offset),yaw=t?(face>0?0:PI):offset>.14?(face>0?PI:0):angle(start,e);
   if(canStand({x,z},.316)&&dist(p,{x,z})>.52){
    const f=extra136(a.runner+1),look={...f,shades:false,look:1,pal:{...f.pal,shirt:'#ed4a36',pants:'#28353f'}};
    humanoid(look,x,z,yaw,worldTime*6.21,t||offset>.14?.6:0,0,1,'',false);
    if(t){dx=x-here.x+.394*cos(yaw);dz=z-here.z}
   }
  }
  if(t&&!dx&&!dz)continue;
  tr(here.x+dx,here.z+dz,face>0?0:PI,lift126(here.x,here.z)+(t?.44:0));
  box(0,.014,0,.411,.458,.266,'#be865a');box(0,.038,0,.418,.237,.271,'#e63c25');
  for(const s of [-1,1])box(.074*s,.455,0,.019,.099,.022,'#695139');box(0,.548,0,.17,.018,.021,'#695139');
  box(0,.321,.137,.143,.098,.009,'#fff7e5');box(0,.365,.142,.105,.012,.006,'#5b483d');tr()
 }
}
