// Cartography for search, fare comparison and the live tracker. All three
// draw the same road centerlines and real vehicle positions as the city.
function baseMap106(ctx,cx,cz,s,w,h){
 const x0=cx-w/(2*s),z0=cz-h/(2*s),x1=cx+w/(2*s),z1=cz+h/(2*s),px=Math.max(1,w/460);
 ctx.save();ctx.fillStyle='#cfdccb';ctx.fillRect(0,0,w,h);ctx.translate(w*.5,h*.5);ctx.scale(s,s);ctx.translate(-cx,-cz);
 ctx.fillStyle='#e6e7df';ctx.fillRect(WORLD_MIN,WORLD_MIN,445-WORLD_MIN,445-WORLD_MIN);
 const out=(x,z,margin)=>x<x0-margin||x>x1+margin||z<z0-margin||z>z1+margin;
 const roads=new Path2D(),major=new Path2D(),freeways=new Path2D();
 const label=[],names=new Set();
 for(const [i,j] of cityBlocks()){
  const x=road(i),z=road(j),cx=center(i),cz=center(j);if(out(cx,cz,SPAN))continue;
  const area=district(cx,cz),k=zoneCode(i,j);
  if(!out(cx,cz,-9)&&!names.has(area)){names.add(area);label.push([area,cx,cz])}
  if(k==='P'||k==='K'||k==='B'){ctx.fillStyle=k==='B'?'#f5dfb5':'#bed9b8';ctx.fillRect(x+7,z+7,SPAN-14,SPAN-14)}
  for(const v of [true,false]){
   if(v&&malls94.has(i*32+j)){ctx.fillStyle='#bad8b0';ctx.fillRect(x-9,z+7,18,SPAN-14);continue}
   const path=streetType89(i,j,v)==='avenue'?major:roads,run=run94(i,j,v);
   path.moveTo(x,z);
   if(run)for(let t=6;t<SPAN;t+=6){const shift=shift94(run,t);path.lineTo(x+(v?shift:t),z+(v?t:shift))}
   path.lineTo(x+(v?0:SPAN),z+(v?SPAN:0));
   if(v&&i===8){path.moveTo(road(9),z);path.lineTo(road(9),z+SPAN)}
   if(!v&&j===8){path.moveTo(x,road(9));path.lineTo(x+SPAN,road(9))}
  }
 }
 ctx.fillStyle='#b5dce5';if(x1>road(9)+17)ctx.fillRect(road(9)+17,z0,x1-road(9),z1-z0);
 if(z1>road(9)+17)ctx.fillRect(x0,road(9)+17,x1-x0,z1-road(9));
 if(s>.35)for(const b of solids)if(b.w>5&&b.d>5&&!out(b.x,b.z,36)){
  ctx.fillStyle='#d4d7d0';ctx.fillRect(b.x-b.w*.5,b.z-b.d*.5,b.w,b.d)
 }
 mapRiver87(ctx,s,false,cx,cz,Math.max(w,h)/s);
 for(const e of belt88.slice(1)){
  freeways.moveTo(e.x,e.z);
  for(let t=0;t<e.span88;t+=8){const a=bend88(e,t);freeways.lineTo(e.x+e.dx*t-e.dz*a,e.z+e.dz*t+e.dx*a)}
  freeways.lineTo(e.x+e.dx*e.span88,e.z+e.dz*e.span88)
 }
 ctx.lineCap='round';ctx.lineJoin='round';
 for(const [path,color,unit] of [[roads,'#fafbf8',8],[major,'#fff',12],[freeways,'#d7cfb8',14],[freeways,'#fff9df',9]]){
  ctx.strokeStyle=color;ctx.lineWidth=cl(unit*s,1.18*px,12*px)/s;ctx.stroke(path)
 }
 ctx.restore();ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 const busy=[],mark=(name,x,y,font,angle=0)=>{
  if(x<28*px||x>w-28*px||y<12*px||y>h-12*px||busy.some(([a,b])=>abs(a-x)<83*px&&abs(b-y)<38*px))return;
  busy.push([x,y]);ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.font=font;
  ctx.lineWidth=3*px;ctx.strokeStyle='#f7f8f3db';ctx.strokeText(name,0,0);ctx.fillStyle='#687573';ctx.fillText(name,0,0);ctx.restore()
 };
 for(const [name,x,z] of label.sort((a,b)=>abs(a[1]-cx)+abs(a[2]-cz)-abs(b[1]-cx)-abs(b[2]-cz)))mark(name,w*.5+(x-cx)*s,h*.5+(z-cz)*s,'650 '+px*11+'px City, sans-serif');
 if(s>.56)for(const v of [false,true])for(const [n,name] of Object.entries(v?avenues89.x:avenues89.z)){
  const d=(road(+n)-(v?cx:cz))*s;
  mark(name.toUpperCase(),v?w*.5+d:w*.74,v?h*.61:h*.5+d,'650 '+px*8+'px City, sans-serif',v?-PI/2:0)
 }
 ctx.restore()
}
function pin106(ctx,x,y,k,end){
 ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='#15282431';ctx.beginPath();ctx.ellipse(0,1.5,10,4,0,0,TAU);ctx.fill();
 if(end){
  ctx.fillStyle='#152421';ctx.beginPath();ctx.moveTo(0,1);ctx.quadraticCurveTo(-12,-9,-12,-17);ctx.arc(0,-17,12,PI,TAU);ctx.quadraticCurveTo(12,-9,0,1);ctx.fill();ctx.fillStyle='#c1fe78';ctx.fillRect(-4,-21,8,8)
 }else{
  ctx.beginPath();ctx.fillStyle='#2383fd30';ctx.arc(0,0,17,0,TAU);ctx.fill();ctx.beginPath();ctx.fillStyle='#217bea';ctx.strokeStyle='white';ctx.lineWidth=3;ctx.arc(0,0,7.25,0,TAU);ctx.fill();ctx.stroke()
 }
 ctx.restore()
}
function path106(ctx,path,at,k,pins=true){
 if(!path?.length)return;
 ctx.save();ctx.beginPath();path.forEach((t,i)=>ctx[i?'lineTo':'moveTo'](...at(t.x,t.z)));ctx.lineCap='round';ctx.lineJoin='round';
 for(const [col,r] of [['#ffffffde',7.35],['#163835',5.6],['#128069',3.13]]){ctx.lineWidth=r*k;ctx.strokeStyle=col;ctx.stroke()}
 if(pins){const a=path[0],b=path.at(-1);pin106(ctx,...at(a.x,a.z),k,false);pin106(ctx,...at(b.x,b.z),k,true)}ctx.restore()
}
function dotCar106(ctx,x,y,a,k,active=false){
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k,k);
 ctx.fillStyle='#18353033';ctx.beginPath();ctx.roundRect(-5,-9,11,21,3);ctx.fill();
 ctx.beginPath();ctx.roundRect(-4.93,-9.72,9.86,19.44,3.5);ctx.lineWidth=active?1.25:.65;ctx.fillStyle=active?'#c1fe78':'white';ctx.fill();ctx.strokeStyle='#162b26';ctx.stroke();
 ctx.fillStyle='#29423b';ctx.fillRect(-3.8,-5.94,7.6,3.65);ctx.fillRect(-3.64,3.43,7.28,2.92);
 if(active){ctx.fillStyle='#10251e';ctx.beginPath();ctx.moveTo(0,-16);ctx.lineTo(3.5,-12);ctx.lineTo(-3.5,-12);ctx.fill()}
 ctx.restore()
}
function driverDots106(ctx,cars,at){
 const marks=[];
 for(const c of cars){
  const [x,y]=at(c.x,c.z);if(x<15||x>ctx.canvas.width-15||y<17||y>ctx.canvas.height-17||marks.some(([a,b])=>Math.hypot(a-x,b-y)<44))continue;
  dotCar106(ctx,x,y,c.a,1.49);marks.push([x,y]);if(marks.length===10)break
 }
}
const cache106=new WeakMap();
function drawRoute106(canvas,view=null,j=null){
 if(!canvas?.clientWidth)return;
 const c=j?tripCar():null,pickup=j&&j.state!=='riding',wait=j?.state==='waiting',g=j?ridePaths61.get(j):view?.leg;
 const start=j?pickup?p:c:view.start,end=j?pickup?j.pickup:j.early?j.dock:L[j.dest.id]?.entry||j.dest:view.l.entry||view.l;
 if(!start||!end)return;
 const w=Math.round(canvas.clientWidth*2),h=Math.round(canvas.clientHeight*2),ctx=canvas.getContext('2d');
 let state=cache106.get(canvas);
 if(!state||state.w!==w||state.h!==h||state.g!==g||state.wait!==wait){
  canvas.width=w;canvas.height=h;
  const points=g?.points||(!j?[start,...roadRoute(start,end),end]:[start,end]);
  let x1=start.x,z1=start.z,x2=start.x,z2=start.z;
  for(const pt of [end,...points,...(c?[c]:[])]){x1=Math.min(x1,pt.x);x2=Math.max(x2,pt.x);z1=Math.min(z1,pt.z);z2=Math.max(z2,pt.z)}
  const s=Math.max(.035,Math.min((w-102)/Math.max(90,x2-x1),(h-157)/Math.max(66,z2-z1),4.34)),cx=(x1+x2)*.5,cz=(z1+z2)*.5-17/s;
  const at=(x,z)=>[w*.5+(x-cx)*s,h*.5+(z-cz)*s];
  const bg=document.createElement('canvas');bg.width=w;bg.height=h;const pen=bg.getContext('2d');baseMap106(pen,cx,cz,s,w,h);
  if(j){pen.lineWidth=8;pen.strokeStyle='#97a8a7';pen.beginPath();points.forEach((t,i)=>pen[i?'lineTo':'moveTo'](...at(t.x,t.z)));pen.stroke()}
  else{driverDots106(pen,view.market.cars,at);path106(pen,points,at,2,false)}
  if(g)for(const [from,to] of [[points.at(-1),pickup?start:end],...(!j?[[start,points[0]]]:[])]){
   pen.beginPath();pen.moveTo(...at(from.x,from.z));pen.lineTo(...at(to.x,to.z));pen.setLineDash([2,9]);pen.lineCap='round';pen.lineWidth=5;pen.strokeStyle='#0e3731';pen.stroke();pen.setLineDash([])
  }
  state={w,h,at,points,bg,g,wait};cache106.set(canvas,state)
 }
 const {bg,points,at}=state;ctx.drawImage(bg,0,0);
 if(c&&g)path106(ctx,[c,...points.slice(g.idx)],at,2,false);
 if(!j||pickup)pin106(ctx,...at(start.x,start.z),2,false);
 if(!wait)pin106(ctx,...at(end.x,end.z),2,true);
 if(c)dotCar106(ctx,...at(c.x,c.z),c.a,2.91,true)
}