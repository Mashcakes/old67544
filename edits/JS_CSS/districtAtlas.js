const cityStyles={
 'Cypress Ridge':['Garden estates','#6fc99d','#355b51',-.1,-3.06],
 'Palm Junction':['Transit & retail','#ffb96e','#775549',4.86,-3.03],
 'West Yards':['Industrial corridor','#d49673','#644e48',-3,3.56],
 'Vista Heights':['Hillside villas','#a0d197','#445e54',-.74,-1.44],
 'Northgate':['Business district','#9ab5e4','#3e4f6e',3.62,-1.47],
 'Coral Bluffs':['Coastal resort','#66cfca','#355b68',6.97,-1.62],
 'Little Sol':['Dining & music','#f29aa2','#714c60',-1.35,3.22],
 'Cannery Point':['Freight district','#d49673','#675248',-1.53,6.64],
 'Westgate Campus':['University district','#95ccc6','#3f615d',2,1.42],
 'Downtown':['Financial district','#a4bcea','#485981',4,3.97],
 'Harbor Row':['Working port','#cd967d','#614f50',2.19,8],
 'Old Quarter':['Independent shops','#f4bd7e','#73544f',.83,5.72],
 'Civic Center':['Public offices','#76bded','#385879',2,4],
 'Westgate':['Residential','#94c6bc','#42605c',.36,3.14],
 'Cedar Hollow':['Leafy suburbs','#92cc89','#455f4c',3.27,.37],
 'Sunset Terrace':['Family homes','#d2ba8d','#665a51',5.37,7.02],
 'Market Row':['Shops & nightlife','#e5a2cf','#6a4d65',5.5,6.14],
 'Palmera Beach':['Seafront','#ecce9e','#8a6d54',8.14,5.25],
 'Mercy Heights':['Medical district','#83bdf3','#39627b',6,3],
 'Orchard Hill':['Residential','#afcc90','#52664f',5.87,1.89],
 'Fairmount Park':['Public gardens','#7dd597','#346746',1,2]
};
const districtStyle=n=>cityStyles[n]||['City district','#b6c4d6','#34404b',0,0];
const atlasNames=()=>Object.keys(cityStyles).filter(n=>n!=='Westgate Campus'||enrolled());
const districtOnMap=(i,j)=>!enrolled()&&isQuad(i,j)?'Westgate':district(center(i),center(j));
const atlasLayer=()=>mapGroup==='outer'||mapGroup==='fuel';
let atlasPins=[];
function openFuelMap(){openMap();switchMap('fuel')}
function mapBlock(ctx,x,z,i,j,k,big,scale){
 const [,,base]=districtStyle(districtOnMap(i,j)),size=SPAN-16;
 ctx.fillStyle=k==='P'?'#386e58':k==='B'?'#94775b':big&&mapGroup==='outer'?base:k==='R'?'#3f554f':k==='D'?'#384659':k==='I'?'#4b4650':'#484555';
 ctx.fillRect(x+8,z+8,size,size);
 if(k==='B'||k==='P'){
  if(k==='P'){
   ctx.beginPath();ctx.strokeStyle='#b9c888ab';ctx.lineWidth=2.6;ctx.moveTo(x+9,z+SPAN/2);ctx.lineTo(x+SPAN-9,z+SPAN/2);ctx.moveTo(x+SPAN/2,z+9);ctx.lineTo(x+SPAN/2,z+SPAN-9);ctx.stroke();ctx.beginPath();ctx.arc(x+SPAN/2,z+SPAN/2,8.1,0,TAU);ctx.fillStyle='#58a4a5';ctx.fill()
  }return
 }
 if(!big||scale<.8)return;
 ctx.strokeStyle='#fcf8d21a';ctx.lineWidth=1.4;ctx.strokeRect(x+10,z+10,size-4,size-4)
}
function mapDetail(ctx,big,s){
 if(big&&mapGroup==='outer'){
  ctx.lineWidth=2.3/s;ctx.strokeStyle='#f9d8a17a';ctx.beginPath();
  for(let [i,j] of cityBlocks()){
   const d=districtOnMap(i,j);
   if(i!==EDGE&&districtOnMap(i-1,j)!==d){ctx.moveTo(road(i),road(j));ctx.lineTo(road(i),road(j+1))}
   if(j!==EDGE&&districtOnMap(i,j-1)!==d){ctx.moveTo(road(i),road(j));ctx.lineTo(road(i+1),road(j))}
  }ctx.stroke();return
 }
 if(big&&['reports','zones','markets','campus'].includes(mapGroup))return;
 ctx.strokeStyle='#f5cd91a1';ctx.lineWidth=big?2.7/s:.8;ctx.beginPath();for(let n of [-2,2,6]){ctx.moveTo(WORLD_MIN+4,road(n));ctx.lineTo(428,road(n));ctx.moveTo(road(n),WORLD_MIN+4);ctx.lineTo(road(n),428)}ctx.stroke();
 if(big&&s>1.6){ctx.fillStyle='#ffffff19';for(let l of entrances){const {x,z,w,d}=l.bounds;ctx.fillRect(x-w/2+1,z+(l.entry.z>z?d/2-2.3:1-d/2),w-2,1.3)}
  for(let l of fuelStops){ctx.fillStyle='#fff0b0a8';ctx.fillRect(l.x-11,l.z-5,22,10)}
 }
}
function pinSize(l,stops,s,r){
 if(s<1.2)for(const v of stops){
  if(v===l||abs(v.x-l.x)*s>42||abs(v.z-l.z)*s>42)continue;
  r=Math.min(r,(dist(l,v)*s-3)/(l.forecourt||v.forecourt?2.38:2))
 }
 return Math.max(6,r)
}
function drawPumpDot(ctx,X,l,big,size){
 let [x,y]=X(l.x,l.z);if(x<-24||y<-24||x>ctx.canvas.width+24||y>ctx.canvas.height+24)return;
 const radius=big&&mapGroup==='fuel'?19:size;
 ctx.save();ctx.translate(x,y);ctx.scale(radius/15,radius/15);ctx.lineJoin='round';ctx.beginPath();ctx.roundRect(-15,-15,30,30,8);ctx.fillStyle=mapPick===l&&big?'#fff2cc':l.col;ctx.fill();ctx.lineWidth=2.7;ctx.strokeStyle='#121725';ctx.stroke();ctx.fillStyle='#141c29';ctx.fillRect(-9,-9,13,19);ctx.fillRect(-11,8,17,2.2);ctx.clearRect(-7,-6,9,6);ctx.fillStyle=l.col;ctx.fillRect(-7,-6,9,6);ctx.beginPath();ctx.moveTo(2,1);ctx.lineTo(6,1);ctx.lineTo(6,5);ctx.bezierCurveTo(6,10,10,10,10,5);ctx.lineTo(10,-5);ctx.lineTo(6,-9);ctx.lineWidth=2.4;ctx.stroke();ctx.restore()
}
function atlasCaptions(ctx,X){
 atlasPins=[];if(!atlasLayer())return;
 const fuel=mapGroup==='fuel',w=ctx.canvas.width;
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='800 '+(fuel?'25':'21')+'px Inter,Arial';
 let points=fuel?fuelStops.map(l=>[l,unitLabel(l,electric(car())),l.col,l]):atlasNames().map(n=>{let [,c,,i,j]=cityStyles[n];return [{x:center(i),z:center(j)},n,c,n]});
 for(const [q,n,col,data] of points){
  const [x,y]=X(q.x,q.z),active=fuel&&data===mapPick,ww=Math.ceil(ctx.measureText(n).width)+22,h=fuel?38:30;
  if(x<-15||y<-14||x>w+15||y>w+15)continue;
  const sx=cl(x,ww/2+7,w-ww/2-7),baseY=cl(y+(fuel?y>95?-43:43:0),29,w-28);
  const sy=[0,-1,1,-2,2].map(t=>baseY+t*(h+3)).find(cy=>cy>16&&cy<w-16&&atlasPins.every(v=>Math.abs(v.y-cy)>h+1||Math.abs(v.x-sx)>(ww+v.ww)*.5+4));
  if(!sy)continue;
  ctx.beginPath();ctx.roundRect(sx-ww/2,sy-h/2,ww,h,7);ctx.fillStyle=active?col:'#141d2ced';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=active?3:1.4;ctx.stroke();ctx.fillStyle=active?'#161823':fuel?'#fff8f1':col;ctx.fillText(n,sx,sy+.6);
  atlasPins.push({data,x:sx,y:sy,ww,h})
 }
 ctx.restore()
}
function selectAtlas(q,t){
 if(!atlasLayer())return false;
 const x=(q.x-t.cx)*t.s+t.w/2,y=(q.z-t.cz)*t.s+t.w/2;
 const hit=atlasPins.find(v=>abs(x-v.x)<=v.ww/2+4&&abs(y-v.y)<=v.h/2+4);
 if(mapGroup==='outer'){
  const area=hit?.data||districtOnMap(idx(q.x),idx(q.z));if(areas[area])show('district',{name:area});return true
 }
 const loc=hit?.data||nearestFuel(q,dist);if(hit||dist(loc,q)*t.s<32){mapPick=loc;redraw(true);revealChoice()}return true
}
function revealChoice(){
 const node=$('panel').querySelector('.selected-dest');if(!node)return;
 const panel=$('panel'),box=node.getBoundingClientRect(),head=panel.querySelector('.head').getBoundingClientRect(),foot=panel.querySelector('.foot').getBoundingClientRect();
 if(box.top<head.bottom||box.bottom>foot.top)panel.scrollTop+=box.top-head.bottom-10
}
function districtHeader(name){
 const [tagline,col,base]=districtStyle(name),price=Math.round((areas[name][1]-1)*100);
 const description=price?Math.abs(price)+'% '+(price>0?'above':'below')+' city prices':'City average prices';
 return `<div class="area-banner" style="--ink:${base};--local:${col}"><svg viewBox="0 0 148 90" aria-hidden="true"><circle cx="96" cy="34" r="24" fill="currentColor"/><path d="M0 71L26 44L53 62L70 42L90 61L112 32L148 49V90H0Z" fill="var(--ink)"/><path d="M0 80H21V57H47V76H55V36H61V27H63V35H70V65H81V49H97V72H111V42H129V75H148V90H0Z" fill="#131f2d"/><path d="M57 46H68M57 50H68M57 54H68M113 49H126M113 53H126M113 57H126M84 55H94" stroke="currentColor" stroke-width="2"/></svg><span>${tagline}</span><b>${esc(name)}</b><small>${description}</small></div>`
}
function atlasIndex(){
 const names=atlasNames();return `<div class="between atlas-index"><strong>District guide</strong>${tag(names.length+' areas')}</div><p>Choose a district to see local prices, places and recent reports.</p><div class="stack districts-list atlas-directory">${names.map(n=>{
  const [desc,col]=cityStyles[n];return `<button class="choice" ${action(()=>show('district',{name:n}))}><span><i style="background:${col}"></i>${n}</span><small>${desc}</small></button>`
 }).join('')}</div>`
}
function fuelSelection(l){
 if(!l?.forecourt)return '';
 const base=outside(),c=stationVehicle(l);
 return `<div class="box selected-dest pump-detail">${fuelHeader(l,true)}<div class="between"><small>${Math.round(routeLen(base,l))} m by road</small>${tag(nearestFuel(base)===l?'Closest':'Open','good')}</div><div class="actions">${btn('Set GPS',()=>pinLocation(l),'small grow',false,'pin')}${c?btn('At pump',()=>show('refuel',{id:l.id}),'small primary grow'):distanceToLot(base,l)<8?btn('Services',()=>show('place',{id:l.id}),'small primary grow'):btn('Express · '+money(travelPrice(l)),()=>travel(l),'small primary grow',!canTravel()||G.cash<travelPrice(l),'car')}</div></div>`
}
function fuelShortcut(){
 const l=nearestFuel(),ev=electric(car());return tile('fuel','Gas stations & EV charging',stationName(l)+' · '+Math.round(routeLen(outside(),l))+' m · '+unitLabel(l,ev),openFuelMap,tag('Map','good'))
}
