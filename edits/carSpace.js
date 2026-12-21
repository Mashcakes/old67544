// Volumes are gameplay units. Cargo stays with this particular plate, not
// with the household or a car model, even while the car is in the garage.
const upholstery=['#384157','#956249','#506b62','#8a4651','#a8a3a0'];
const liters=k=>({snack:1,meal:2,coffee:1,water:1,soda:1,gift:4,med:2,kit:10,parts:6,groceries:8,fish:3,canvas:12,petfood:5,toy:4,detergent:2})[k]||1;
const cargoLimit=(c,k)=>k==='cabin'?([1,2,10,13,15,19].includes(c.type)?5:[3,4,5,6,7,12,17].includes(c.type)?14:9):[160,90,125,360,480,310,280,220,190,165,88,510,620,58,250,64,130,800,940,86][c.type];
const usedSpace=bag=>Object.entries(bag).reduce((sum,[k,n])=>sum+n*liters(k),0);
const itemCount=bag=>Object.values(bag).reduce((s,n)=>s+n,0);
const smallEnough=(k,side)=>side!=='cabin'||liters(k)<=2;
function readCargo(c,v={}){
 const bag={cabin:{},trunk:{},trim:int(v.trim,0,0,upholstery.length-1),air:!!v.air,clean:num(v.clean,92,0,100)};
 for(const side of ['cabin','trunk']){
  let left=cargoLimit(c,side);
  for(const k in ITEMS){let n=int(v[side]?.[k],0,0,Math.floor(left/liters(k)));if(n&&smallEnough(k,side)){bag[side][k]=n;left-=n*liters(k)}}
 }
 return bag
}
const storageFor=c=>c.cargo??=readCargo(c);
const garageAccess=c=>!!(c.stored&&(p.lot==='home'||!p.lot&&!p.ride&&distanceToLot(p,L.home)<16));
const inOtherUse=c=>!!(c.booking||c.pilot||c.ai||G.house.some(id=>id!==p.id&&G.people[id].ride===c.id));
function canReachCar(c){return c?.own&&!G.rideJob&&!exchange&&!inFacility()&&!inOtherUse(c)&&!inSalt(c)&&abs(c.s)<.4&&(garageAccess(c)||!p.lot&&!c.removed&&(car()===c||!p.ride&&dist(p,c)<5.6&&clearLine(p,c,.15)))}
function nearbyCargo(){const c=car();return c?canReachCar(c)?c:null:G.cars.filter(canReachCar).sort((a,b)=>Number(a.stored)-Number(b.stored)||dist(p,a)-dist(p,b))[0]}
function carLoad(c,v,dt){
 if(!c.own)return 1;
 let b=storageFor(c),ac=b.air&&c.fuel>0;
 if(v>.6)b.clean=cl(b.clean-v*dt*(G.weather==='Rain'?.008:.0028),0,100);
 if(ac&&G.flags.biology){p.bio.wet=cl(p.bio.wet-dt*.64,0,100);p.bio.exposure=cl(p.bio.exposure-dt*.22,0,100)}
 if(G.flags.motives)p.need.comfort=cl(p.need.comfort+dt*((ac?.084:0)-(b.clean<26?.16:0)),0,100);
 return 1+(usedSpace(b.cabin)+usedSpace(b.trunk))*.00042+(ac?.09:0)
}
function seatInterior(c,i,w,cz){
 const fabric=upholstery[c.cargo?.trim]||'#273041',x=i*w*.218;
 box(x,.86,cz+.077,.49,.38,.16,fabric);box(x,1.18,cz+.074,.315,.154,.126,fabric);
 if(c.own){box(x,.899,cz-.018,.34,.325,.033,tint(fabric,1.22));box(x,.84,cz+.6,.48,.256,.13,fabric);if(i<0){box(0,.838,cz-.485,w*.77,.107,.186,'#202536');box(0,.875,cz-.384,.265,.113,.023,'#78ccc5',.6)}}
}
function dashDisplay(c){
 if(!$('car-dials'))$('dash').insertAdjacentHTML('beforeend','<div id="car-dials"></div>');
 $('dash').style.setProperty('--trim',upholstery[c.cargo?.trim||0]);
 $('car-dials').innerHTML=`<div><b>${Math.round(abs(c.s)*3.6)}</b> km/h</div><div>${ic('fuel',12)} ${Math.round(c.fuel)}% ${c.cargo?.air?'<span>A/C</span>':''} · ${clock(G.h)}</div>`
}
function openStorage(c,side='cabin'){show('carStorage',{id:c.id,side})}
function carSpaceButton(c){const b=storageFor(c),n=itemCount(b.cabin)+itemCount(b.trunk);return `<div class="car-space-link">${tile('box','Cabin & trunk',`${CAR[c.type].n} · ${n} ${n===1?'item':'items'}${canReachCar(c)?'':' · View only'}`,()=>openStorage(c))}</div>`}
function stowGoods(c,side,k,out,all=false){
 if(!canReachCar(c)||side==='trunk'&&c===car()||!smallEnough(k,side))return;
 const bin=storageFor(c)[side],from=out?bin:G.inv,to=out?G.inv:bin;
 const max=out?9999-(to[k]||0):Math.floor((cargoLimit(c,side)-usedSpace(bin))/liters(k));
 const n=Math.min(from[k]||0,max,all?Infinity:1);if(n<1)return;
 from[k]-=n;to[k]=(to[k]||0)+n;saveTimer=36;hudTimer=0;redraw(true)
}
function cargoList(c,side,out,allowed){
 const bin=storageFor(c)[side],bag=out?bin:G.inv,space=cargoLimit(c,side)-usedSpace(bin);
 const keys=Object.keys(ITEMS).filter(k=>bag[k]>0&&smallEnough(k,side));
 if(!keys.length)return `<div class="cargo-empty">${out?'Nothing stored here.':side==='cabin'?'No small items in your bag.':'Your bag is empty.'}</div>`;
 return keys.map(k=>{
  const n=bag[k],can=allowed&&(out?(G.inv[k]||0)<9999:space>=liters(k)),name=ITEMS[k][0],verb=out?'Take':'Store';
  const use=out&&(ITEMS[k][3]||['med','kit','fuel'].includes(k)),max=Math.min(n,out?9999-(G.inv[k]||0):Math.floor(space/liters(k)));
  return `<div class="listrow cargo-row"><div><b>${esc(name)} × ${n}</b><small>${n*liters(k)} L${allowed&&!can?' · No room':''}</small></div><div class="cargo-actions">${use?btn('Use',()=>useItem(k,bin,c),'small good',!allowed||k==='med'&&!!careOf(p)):''}${btn(verb,()=>stowGoods(c,side,k,out),'small',!can)}${max>1?btn(max===n?'All':'×'+max,()=>stowGoods(c,side,k,out,true),'small',!can):''}</div></div>`
 }).join('')
}
function autoSketch(c,side){
 const b=storageFor(c),seat=upholstery[b.trim],color=c.col,active=side==='trunk',fill=active?'#fca35f':'#6cd9bb';
 const paint=(v,m)=>`rgb(${tint(v,m).map(k=>Math.round(k*255)).join(',')})`;
 return `<svg viewBox="0 0 310 141" class="auto-cut" aria-label="${active?'Trunk':'Cabin'} of ${CAR[c.type].n}" role="img"><defs><linearGradient id="coat" x2="0" y2="1"><stop stop-color="${paint(color,1.45)}"/><stop offset=".42" stop-color="${color}"/><stop offset="1" stop-color="${paint(color,.61)}"/></linearGradient></defs>
 <rect x="24" y="22" width="264" height="103" rx="36" fill="#040a1370"/>${[39,222].map(x=>`<rect x="${x}" y="12" width="45" height="117" rx="7" fill="#111723" stroke="#474d57"/>`).join('')}
 <path d="M8 49Q8 23 49 20L250 18Q298 18 300 45V94Q298 121 250 122L49 120Q8 116 8 91Z" fill="url(#coat)" stroke="${paint(color,1.52)}" stroke-width="1.4"/>
 <path d="M17 49L24 32L45 27L32 47ZM17 91L24 108L45 113L32 93Z" fill="#ffe4ad"/><path d="M31 53L76 38M31 87L76 102" stroke="#ffffff42" fill="none"/>
 <path d="M92 28Q73 70 92 112L132 107Q119 70 132 33Z" fill="#273747" stroke="#8cb5c7"/><path d="M94 37L88 62L110 44Z" fill="#7fb4c650"/>
 ${[0,1].map(i=>`<g transform="translate(0 ${i?140:0}) scale(1 ${i?-1:1})"><path d="M124 27L115 7Q127 4 133 26Z" fill="${color}"/><path d="M142 22h72" stroke="#111c28" stroke-width="4"/><rect x="284" y="32" width="10" height="22" rx="4" fill="#ff6559"/></g>`).join('')}
 <rect x="131" y="29" width="96" height="82" rx="12" fill="#111c29" stroke="${active?'#556579':fill}" stroke-width="2"/>
 ${[36,74].map(y=>[148,187].map(x=>`<rect x="${x}" y="${y}" width="29" height="30" rx="6" fill="${seat}" stroke="#ffffff40"/><path d="M${x+6} ${y+6}h12v18h-12" fill="none" stroke="#ffffff40"/><rect x="${x+21}" y="${y+4}" width="8" height="22" rx="3" fill="${paint(seat,1.4)}"/>`).join('')).join('')}
 <ellipse cx="141" cy="88" rx="4.3" ry="10.3" fill="none" stroke="#95a7b5" stroke-width="2.3"/>
 <rect x="233" y="32" width="46" height="76" rx="9" fill="#152332" stroke="${active?fill:'#627686'}" stroke-width="2"/>
 ${[0,1,2].map(i=>`<rect x="240" y="${40+i*21}" width="32" height="17" rx="3" fill="${i<itemCount(b.trunk)?'#b78257':'#2e3a4b'}"/>`).join('')}<rect x="${active?232:131}" y="29" width="${active?49:96}" height="82" rx="11" fill="${fill}" opacity=".08"/></svg>`
}
function cabinTasks(c,near){
 const b=storageFor(c),inside=car()===c,ok=near&&inside&&!G.heat&&!G.task?.time&&!G.accident&&!scene;
 function nap(h){
  if(!ok)return;closeAll();c.s=0;b.air=false;advance(h,p);if(inFacility()||G.over)return;
  const comfort=b.clean<26?.52:1;changeNeed({energy:16*h*comfort,comfort:4*h*comfort});stress(-5*h);p.bio.stamina=cl(p.bio.stamina+25*h,0,100);
  logMemory('Took a break in my '+CAR[c.type].n+'.','calm');banner('Parked break',clock(G.h)+' · '+Math.round(h*60)+' minutes rested');saveTimer=36
 }
 const clean=()=>{if(!near||G.heat||G.task?.time)return;if(!take('detergent')&&!spend(12,'Car interior cleaning'))return;b.clean=100;advance(.25);changeNeed({hygiene:-3,comfort:8});skill('cleaning',.1);if(!inFacility())redraw(true)};
 const covers=upholstery.map((x,i)=>`<button class="swatch ${b.trim===i?'sel':''}" aria-label="${['Slate','Saddle','Pine','Wine','Stone'][i]} upholstery" style="background:${x}" ${!near||b.trim===i||G.cash<30?'disabled':''} ${action(()=>{if(!near||b.trim===i||!spend(30,'Car seat covers'))return;b.trim=i;redraw(true)})}>${b.trim===i?ic('check',16):''}</button>`).join('');
 return `<div class="between"><h3>Upholstery · $30</h3></div><div class="swatches">${covers}</div><div class="stack">${tile('spark','Clean the cabin','15 min · '+(G.inv.detergent?'Use detergent':'$12 for supplies'),clean,tag(Math.round(b.clean)+'%'),!near||b.clean>=100||!!G.heat||!!G.task?.time||!G.inv.detergent&&G.cash<12)}${!inside?'<small>Get in and park to use the radio, take a break or adjust the climate.</small>':''}${tile('sun','Climate control','Dry off and improve comfort · uses energy',()=>{if(inside){b.air=!b.air;redraw(true)}},tag(b.air?'On':'Off',b.air?'good':''),!inside||!near||!c.fuel)}${tile('radio','Change station',esc(Sound.name()),()=>{Sound.cycle();redraw(true)},'',!inside||!near)}${tile('moon','Rest in the seat','30 min · regain stamina',()=>nap(.5),'',!ok)}${tile('moon','Take a nap','2 hours · recovery continues',()=>nap(2),'',!ok)}</div>`
}
V.carStorage=o=>{
 const c=G.cars.find(v=>v.id===o.id&&v.own&&(!v.removed||v.stored));if(!c)return panel('My vehicles','','<p>This car is no longer available.</p>',btn('Back',back),'narrow','car');
 const side=o.side,b=storageFor(c),near=canReachCar(c),trunk=side==='trunk',stepOut=near&&trunk&&car()===c,allowed=near&&!stepOut;
 const note=stepOut?'Step out to access the trunk.':near?'':inOtherUse(c)?'This vehicle is in use by another driver.':inSalt(c)?'Recover the vehicle first.':c.stored?'Visit your apartment to access this parked car.':car()===c?'Stop the vehicle to access its contents.':'Move next to the parked car to access its contents.';
 const gauge=k=>bar(k==='trunk'?'Trunk':'Cabin',100*usedSpace(b[k])/cargoLimit(c,k),k==='trunk'?'var(--gold)':'var(--green)',usedSpace(b[k])+' / '+cargoLimit(c,k)+' L');
 const left=`<div class="auto-info">${autoSketch(c,side)}<div>${gauge('cabin')}${gauge('trunk')}${bar('Cleanliness',b.clean,'var(--blue)')}</div></div>`;
 const warn=note?`<div class="note">${note} ${stepOut?btn('Step out',()=>{leaveCar();redraw()},'small'):''}</div>`:'';
 const right=side==='comfort'?cabinTasks(c,near):`<div class="between"><h3>${trunk?'Trunk':'Cabin storage'}</h3><small>${trunk?'All supplies':'Small items only'}</small></div>${cargoList(c,side,true,allowed)}${allowed?`<hr><h3>In your bag</h3>${cargoList(c,side,false,true)}`:''}`;
 return panel('Cabin & trunk',esc(vehicleTag(c))+' · '+(c.stored?'At home':near?'Parked':Math.round(dist(outside(),c))+' m away'),`<div class="car-grid"><div>${left}</div><div>${tabs({cabin:'Cabin',trunk:'Trunk',comfort:'Interior'},side,v=>{o.side=v;redraw()})}${warn}${right}</div></div>`,btn('Back',back)+btn('Done',closeAll,'primary'),'','car')
};
