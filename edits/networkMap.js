const enrolled=()=>!!G?.uni&&!G.uni.grad;
const publicStop=l=>!l?.campus||l.id==='college'||enrolled();
const privateLayer=group=>group==='zones'||group==='markets';
const permittedLayer=group=>group==='campus'?enrolled():privateLayer(group)?!!memberFile():true;
const overlayStop=(c,group=mapGroup)=>L[group==='markets'?c.shop:c.base];
function roleMapTabs(){
 const buttons=[['all','City'],['outer','Districts']];if(enrolled())buttons.push(['campus','Campus']);
 buttons.push(['reports','Crime'],['coast','Coast']);if(memberFile())buttons.push(['zones','Gang zones'],['markets','Markets']);
 return `<div class="map-tabs" data-views="${buttons.length}">${buttons.map(([k,n])=>btn(n,()=>switchMap(k),'small '+k+' '+(mapGroup===k?'selected':''))).join('')}</div>`
}
function openNetworkMap(group,c=null){if(!memberFile()||!privateLayer(group))return;openMap();switchMap(group);if(c){mapPick=overlayStop(c);redraw(true)}}
function mapLayers(){return {all:'All landmarks',...kinds,address:'All addresses',...(enrolled()?{campus:'Campus'}:{}),reports:'Crime reports',outer:'New districts',coast:'Coast & beaches',...(memberFile()?{zones:'Gang zones',markets:'Black market areas'}:{})}}
function membershipMapKey(){
 if(!memberFile())return '';
 const booth=mapGroup==='markets',org=crewOf(),downtown=crewTerritory('Downtown');
 return `<div class="layer-legend"><div class="between"><b>${booth?'Black market areas':'Gang zones'}</b>${tag(org.name,'gold')}</div><p>${booth?'Select an outlet for prices and directions.':'Downtown · '+(downtown?downtown.name+' leads':'contested')+'. Select an area to view its crew.'}</p><div class="stack">${syndicates.map(c=>{
  const l=overlayStop(c);return `<button class="zone-row ${mapPick===l?'focus':''}" style="--crew:${c.col}" ${action(()=>{mapPick=l;redraw(true)})}>${emblem(c)}<span><b>${booth?c.stall:c.name}</b><small>${booth?l.n+' · '+hoursLabel(l):c.districts.join(' · ')}</small></span>${ic('right',15)}</button>`
 }).join('')}</div></div>`
}
function memberMapPick(l){
 const c=syndicates.find(c=>overlayStop(c)===l);if(!c||!memberFile())return '';
 const isShop=mapGroup==='markets';
 return `<div class="box selected-dest crew-dest"><div class="between"><b style="color:${c.col}">${isShop?c.stall:c.name}</b>${tag(Math.round(routeLen(outside(),l))+' m','gold')}</div><p>${accessLine(l)}</p><div class="flex">${btn('GPS',()=>pinLocation(l),'small',false,'pin')}${isShop?btn('Price list',()=>showMarket(c),'small',false,'box'):''}${p.lot===l.id?btn('Services',()=>show('place',{id:l.id}),'small'):!p.lot&&distanceToLot(p,l)<8?btn('Enter',()=>enterLot(l.id),'small primary',!!car()||!!G.heat):btn('Express ride · '+money(travelPrice(l)),()=>travel(l),'small primary',!canTravel()||G.cash<travelPrice(l),'car')}</div></div>`
}
function drawTurf(ctx,scale){
 if(!memberFile()||!privateLayer(mapGroup))return;
 const booth=mapGroup==='markets';ctx.save();
 const zone=(i,j)=>i<EDGE||j<EDGE||i>=9||j>=9?null:crewTerritory(district(center(i),center(j)));
 if(!booth){for(let j=EDGE;j<9;j++)for(let i=EDGE;i<9;i++){
  const c=zone(i,j);if(!c)continue;
  const x=road(i),z=road(j),hi=mapPick===meetPlace(c);
  ctx.fillStyle=c.col+(hi?'a1':'67');ctx.fillRect(x,z,SPAN,SPAN);ctx.strokeStyle=c.col;ctx.lineWidth=(hi?5:3)/scale;
  for(const [u,v,x1,y1,x2,y2] of [[0,-1,0,0,1,0],[1,0,1,0,1,1],[0,1,0,1,1,1],[-1,0,0,0,0,1]])if(zone(i+u,j+v)!==c){ctx.beginPath();ctx.moveTo(x+x1*SPAN,z+y1*SPAN);ctx.lineTo(x+x2*SPAN,z+y2*SPAN);ctx.stroke()}
 }}else for(let c of syndicates){
  const l=L[c.shop];ctx.beginPath();ctx.arc(l.x,l.z,64,0,TAU);ctx.fillStyle=c.col+'47';ctx.fill();ctx.lineWidth=2.5/scale;ctx.strokeStyle=c.col;ctx.setLineDash([7/scale,4/scale]);ctx.stroke()
 }
 ctx.restore()
}
let networkLabels=[];
function networkCaptions(ctx,X){
 networkLabels=[];if(!memberFile()||!privateLayer(mapGroup))return;
 const outlet=mapGroup==='markets',w=ctx.canvas.width;ctx.save();ctx.textBaseline='middle';ctx.textAlign='center';ctx.font='800 25px Inter, Arial';
 for(const c of syndicates){
  const l=overlayStop(c),[x,y]=X(l.x,l.z);if(x<-5||y<-5||x>w+5||y>w+5)continue;
  const title=outlet?c.stall:c.name,width=ctx.measureText(title).width+38,hi=mapPick===l;
  const cx=cl(x,width/2+8,w-width/2-8),cy=cl(y-57,30,w-30);
  ctx.fillStyle='#101825';ctx.strokeStyle=c.col;ctx.lineWidth=hi?5:3;
  ctx.beginPath();ctx.roundRect(cx-width/2,cy-23,width,46,8);ctx.fill();ctx.stroke();ctx.fillStyle=hi?'#fff7ea':c.col;ctx.fillText(title,cx,cy+1);
  ctx.beginPath();ctx.moveTo(cx,cy+24);ctx.lineTo(x,y);ctx.stroke();
  ctx.beginPath();ctx.arc(x,y,hi?19:15,0,TAU);ctx.fillStyle=c.col;ctx.fill();ctx.strokeStyle='#161822';ctx.lineWidth=4;ctx.stroke();
  if(outlet){ctx.beginPath();ctx.rect(x-7,y-6,14,13);ctx.stroke()}else{ctx.beginPath();ctx.arc(x,y,6,0,TAU);ctx.fillStyle='#161822';ctx.fill()}
  networkLabels.push({cx,cy,width,l,x,y})
 }
 ctx.restore()
}
function pickOverlay(q,m){
 if(!memberFile()||!privateLayer(mapGroup))return;
 const x=(q.x-m.cx)*m.s+m.w/2,y=(q.z-m.cz)*m.s+m.w/2;
 const hit=networkLabels.find(b=>abs(x-b.cx)<=b.width/2+5&&abs(y-b.cy)<27||Math.hypot(x-b.x,y-b.y)<33);
 const zone=mapGroup==='zones'?crewTerritory(district(q.x,q.z)):syndicates.find(c=>dist(q,L[c.shop])<65);
 mapPick=hit?.l||(zone?overlayStop(zone):null);redraw(true)
}
