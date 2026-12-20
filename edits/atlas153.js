function streetName153(i,j,v){
 const curve=run94(i,j,v);if(curve)return curve.name;
 if(v)return malls94.get(i*32+j)?.name||avenues89.x[i]||(i===EDGE?'County Line Rd':avenueName(i));
 return avenues89.z[j]||addresses[mod(j,addresses.length)]+' St'
}
const flowOn153=()=>mapGroup==='all'&&current()?.id==='map'&&current().arg.flow153;
const trafficSwitch153=o=>mapGroup!=='all'?'':`<button class="btn small ${o.flow153?'selected':''}" aria-pressed="${!!o.flow153}" ${action(()=>{o.flow153=!o.flow153;redraw(true)})}>${ic('car',15)} Traffic</button>`;
function flowKey153(){
 if(!flowOn153())return '';
 return `<div class="legend153"><b>Street traffic · ${usClock44(G.h)}</b>${G.flags.traffic?'<span>Moving</span><span>Slow</span><span>Queue</span><small>Observed speeds on occupied streets. Zoom in for signals and bike lanes.</small>':'<small>Background traffic is off. Zoom in to see bike lanes.</small>'}</div>`
}
// Draw from the road survey rather than highlighting arbitrary grid indices.
function traceStreet153(g,i,j,v,edge=0){
 const x=road(i),z=road(j),r=run94(i,j,v),n=r?19:1;
 g.beginPath();for(let k=0;k<=n;k++){
  const t=SPAN*k/n,h=shift94(r,t)+edge;
  g.lineTo(x+(v?h:t),z+(v?t:h))
 }
}
function streetLayer153(g,s,cx,cz,span){
 if(mapGroup==='outer'||mapGroup==='reports'||privateLayer(mapGroup))return;
 const detail=s>1.33,roads=mapGroup==='all',unit=cl(9.55*g.canvas.width/Math.max(289,g.canvas.clientWidth),15,26),flow=flowOn153();
 g.save();g.lineCap='round';g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';g.font='650 '+unit/s+'px Inter,Arial';
 for(let i=EDGE;i<=9;i++)for(let j=EDGE;j<=9;j++){
  if(abs(road(i)-cx)>span*.51+116||abs(road(j)-cz)>span*.51+116)continue;
  for(const v of [true,false]){
   if((v?j:i)===9||v&&malls94.has(i*32+j))continue;
   const r=run94(i,j,v),main=r?.main||(v?avenues89.x[i]:avenues89.z[j]),cycle=painted152.has(key94(i,j,v));
   if(main){
    traceStreet153(g,i,j,v);g.strokeStyle='#344252';g.lineWidth=10.8;g.stroke();g.strokeStyle='#c2b292';g.lineWidth=cl(3/s,3.3,7);g.stroke()
   }
   if(detail&&cycle&&roads){for(const side of [-5.8,5.8]){traceStreet153(g,i,j,v,side);g.strokeStyle='#6acdb0';g.lineWidth=1.84;g.stroke()}}
   if(!roads||flow&&!main||(!detail||!main&&!r&&s<2.38)||s<3.7&&mod(i+j+Number(v),2)!==0)continue;
   const a=SPAN*.5,u=shift94(r,a),b=Math.atan(shift94(r,a+.5)-shift94(r,a-.5));
   g.save();g.translate(road(i)+(v?u:a),road(j)+(v?a:u));g.rotate(v?-PI/2-b:b);
   const name=streetName153(i,j,v).toUpperCase();g.lineWidth=5.2/s;g.strokeStyle='#25333cf9';g.strokeText(name,0,0,SPAN-29);g.fillStyle=main?'#ffdfac':'#dee9ed';g.fillText(name,0,0,SPAN-29);g.restore()
  }
 }g.restore()
}
function paintTraffic153(g,s,cx,cz,span){
 if(!G.flags.traffic)return;
 const samples=new Map();
 for(const c of G.cars){
  if(c.removed||c.stored||c.deck88||!c.ai&&!c.serviceRide||c.stand||abs(c.x-cx)>span*.55+80||abs(c.z-cz)>span*.55+80)continue;
  const h=onPike143(c,5.4),frame=roadFrame(c);if(!h&&abs(frame.offset)>5)continue;
  const v=frame.d%2===0,i=v?street(c.x):idx(c.x),j=v?idx(c.z):street(c.z);
  if(!h&&(i<EDGE||j<EDGE||i>9||j>9||v&&malls94.has(i*32+j)))continue;
  const id=h?.v||key94(i,j,v),a=samples.get(id)||{i,j,v,h:h?.v,count:0,ratio:0};
  a.ratio+=Math.min(1,abs(c.s)*3.6/Math.max(8,localLimit(c)));a.count++;samples.set(id,a)
 }
 g.save();g.lineCap='round';g.lineJoin='round';
 for(const {i,j,v,h,count,ratio} of samples.values()){
  if(h){g.beginPath();addPike143(g,h)}else traceStreet153(g,i,j,v);
  g.lineWidth=cl(7/s,4.6,12);g.strokeStyle='#182630';g.stroke();g.lineWidth*=.67;
  const speed=ratio/count;g.strokeStyle=speed>.55?'#54dab3':speed>.16||count<2?'#ffc461':'#ff7765';g.stroke()
 }
 if(s>1.22)for(const {i,j} of trafficHeads){const x=road(i),z=road(j);if(abs(x-cx)>span*.52||abs(z-cz)>span*.52)continue;
  for(let k=0;k<4;k++){
   if(!approach152(i,j,(k+3)%4))continue;
   g.beginPath();g.arc(x+cos(k*PI/2)*10.2,z+sin(k*PI/2)*10.2,Math.min(4.8,10/s),0,TAU);
   g.fillStyle=['#ff7455','#ffcf6b','#6df3b2'][signalColor(i,j,1-k%2)];g.fill();g.strokeStyle='#1d2c3b';g.lineWidth=2/s;g.stroke()
  }
 }
 g.restore()
}
// Keep the list and its address-level entries intact. Only the overview
// paint and hit regions are grouped. Rebuild these on zoom, pan and resize.
function markers153(g,stops,X,w,s,goal,base,dot){
 const flow=flowOn153(),cluster=mapZoom<2.83&&!flow,groups=[],radius=cl(10*w/Math.max(300,g.canvas.clientWidth),16,25),sep=radius*3.68;
 const nearMap=(x,y)=>x>-radius&&y>-radius&&x<w+radius&&y<w+radius;
 if(cluster)mapTransform.groups153=groups;
 for(const l of stops){
  const pin=doorMark76(l);let [x,y]=X(pin.x,pin.z);
  if(!nearMap(x,y)||l===mapPick)continue;
  if(!cluster){if(!flow){if(l.forecourt)drawPumpDot(g,X,l,true,16);else dot(pin,l.col,pinSize(l,stops,s,16),l.symbol)}continue}
  if(y>w-68&&x>w-285)y=w-82;
  x=cl(x,radius+4,w-radius-4);y=cl(y,radius+4,w-radius-4);
  let hit=null,best=sep*sep;
  for(const b of groups){const d=(x-b.x)**2+(y-b.y)**2;if(d<best){hit=b;best=d}}
  if(hit){hit.stops.push(l);continue}
  groups.push({x,y,stops:[l],pin,r:radius})
 }
 if(!cluster)return;
 const occupied=[X(base.x,base.z),X(goal.x,goal.z)];if(mapPick)occupied.push(X(mapPick.x,mapPick.z));
 g.save();g.textBaseline='middle';g.textAlign='center';
 for(const group of groups){
  const {stops,x,y,pin,r}=group,n=stops.length;
  if(n===1){const [u,v]=X(pin.x,pin.z);g.save();g.translate(x-u,y-v);dot(pin,stops[0].col,Math.max(15,r*.77),stops[0].symbol);g.restore();continue}
  g.fillStyle='#101e2df0';g.strokeStyle='#a4ccde';g.lineWidth=2.8;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.stroke();
  g.fillStyle='#eef7ff';g.font='780 '+(r*1.12)+'px Inter, Arial';g.fillText(String(n),x,y+.4)
 }
 // Fewer, legible district captions between groups. All district names are
 // available on the Districts layer even when there is no spare label room.
 const used=[];g.font='750 '+Math.round(radius*.88)+'px Inter, Arial';g.lineJoin='round';
 for(const name of atlasNames()){
  const [,,,i,j]=cityStyles[name],[x,y]=X(center(i),center(j));if(!nearMap(x,y))continue;
  const txt=name.toUpperCase(),hw=g.measureText(txt).width*.5+5;
  if(x-hw<10||x+hw>w-10)continue;
  const cy=[0,-30,30,-56,56].map(t=>y+t).find(z=>z>27&&z<w-50&&!groups.some(b=>abs(x-b.x)<hw+b.r&&abs(z-b.y)<b.r+14)&&!occupied.some(([u,v])=>abs(u-x)<hw+17&&abs(v-z)<28)&&!used.some(a=>abs(a.x-x)<hw+a.hw+8&&abs(a.y-z)<35));
  if(!cy)continue;
  used.push({x,y:cy,hw});g.lineWidth=6;g.strokeStyle='#233742';g.strokeText(txt,x,cy);g.fillStyle='#e2e9ea';g.fillText(txt,x,cy)
 }g.restore()
}
function expand153(m,q){
 if(!m.groups153)return false;
 const x=(q.x-m.cx)*m.s+m.w/2,y=(q.z-m.cz)*m.s+m.w/2;
 const b=m.groups153.find(a=>Math.hypot(x-a.x,y-a.y)<a.r*1.45);
 if(!b)return false;
 if(b.stops.length===1){mapPick=b.stops[0];current().arg.search='';focusOn(mapPick,Math.max(3.35,mapZoom));redraw(true);revealChoice()}
 else{
  let x=0,z=0;for(const l of b.stops){const t=doorMark76(l);x+=t.x;z+=t.z}
  focusOn({x:x/b.stops.length,z:z/b.stops.length},Math.min(6.6,Math.max(3.38,mapZoom*2.4)));mapDraw($('bigmap'),true)
 }
 return true
}
function scale153(g,w,s){
 const metric=G.modern.miles===false,span=(metric?[500,250,100,50,25]:[402.336,201.168,152.4,76.2,30.48,15.24]).find(v=>v*s<w*.185)||15;
 const size=cl(9.9*w/Math.max(300,g.canvas.clientWidth),15,25),label=metric?span+' m':span===402.336?'¼ mi':span===201.168?'⅛ mi':Math.round(span/.3048)+' ft';
 g.save();g.font='700 '+size+'px Inter,Arial';g.textAlign='left';g.textBaseline='middle';
 const len=span*s,ww=len+g.measureText(label).width+46;
 g.fillStyle='#152433ed';g.beginPath();g.roundRect(w-ww-13,w-57,ww,43,10);g.fill();
 g.translate(w-ww+2,w-35);g.lineWidth=3.2;g.strokeStyle='#f2efe8';g.beginPath();g.moveTo(0,-5);g.lineTo(0,4);g.lineTo(len,4);g.lineTo(len,-5);g.stroke();g.fillStyle='#f2efe8';g.fillText(label,len+15,0);g.restore()
}