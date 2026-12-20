// A hit box belongs to the same symbol or caption the player sees.
// Denser views are grouped by projected distance, independent of DPI.
const symbol311={
 home:'M3 11 L12 3 L21 11 V21 H15 V14 H9 V21 H3Z',
 shop:'M4 9H20L21 21H3Z M8 10V7a4 4 0 0 1 8 0v3',
 life:'M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8Z',
 work:'M3 8H21V20H3Z M8 8V4H16V8 M3 12H21 M12 12V15',
 story:'M5 21V3 M5 4Q10 1 14 4Q17 6 21 4V14Q17 16 13 14Q8 11 5 14',
 civic:'M2 9L12 3L22 9Z M3 21H21 M6 12V18 M12 12V18 M18 12V18',
 trees:'M12 3L5 12H8L3 18H21L16 12H19Z M12 18V22',
 medical:'M9 3H15V9H21V15H15V21H9V15H3V9H9Z',
 transit:'M4 5Q4 2 12 2Q20 2 20 5V18H4Z M4 12H20 M8 15H8.6 M15.5 15H16 M7 19V21 M17 19V21',
 garage:'M5 10L7 5H17L19 10 M3 12L5 10H19L21 12V18H3Z M7 14H8 M16 14H17 M6 19V21 M18 19V21'
};
const glyphs311={};
function mark311(g,l,x,y,r){
 const key=l.id==='clinic'?'medical':l.metro280||l.id.startsWith('bus')?'transit':l.green87||l.id==='park'||l.coast?'trees':l.kind;
 const c=l.col||'#c8deee';g.save();g.translate(x,y);
 g.strokeStyle='#12212b';g.lineWidth=2.6;g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.stroke();
 if(l.parking||l.forecourt||!symbol311[key]){
  g.fillStyle='#12212b';g.font='800 '+Math.round(r*1.35)+'px Inter,Arial';g.fillText(l.parking?'P':l.forecourt?'F':l.symbol,0,.4)
 }else{
  g.scale(r/16.5,r/16.5);g.translate(-12,-12);g.lineWidth=2.36;g.lineJoin=g.lineCap='round';g.stroke(glyphs311[key]??=new Path2D(symbol311[key]))
 }
 g.restore()
}
function markers153(g,stops,X,w,s,goal,base){
 const flow=flowOn153(),cluster=mapZoom<2.83&&!flow,groups=[],radius=cl(10.8*w/Math.max(284,g.canvas.clientWidth),15.5,26),sep=radius*(mapZoom<1.53?5.45:cluster?3.92:2.02);
 const inside=(x,y)=>x>=0&&y>=0&&x<=w&&y<=w;
 if(!flow)mapTransform.groups153=groups;
 const chosen=mapPick&&X(doorMark76(mapPick).x,doorMark76(mapPick).z),origin=X(base.x,base.z);
 const occupied=[{x:origin[0],y:origin[1],w:38,h:42},{x:31,y:29,w:62,h:58},{x:w-137,y:w-35,w:274,h:65}];
 if(goal){const [x,y]=X(goal.x,goal.z);occupied.push({x,y,w:60,h:62})}
 const blocks=(x,y,a,b)=>occupied.some(v=>abs(x-v.x)<(v.w+a)/2+5&&abs(y-v.y)<(v.h+b)/2+5);
 if(!flow)for(const l of stops){
  const pin=doorMark76(l);let [x,y]=X(pin.x,pin.z);
  if(!inside(x,y)||l===mapPick)continue;
  if(y>w-68&&x>w-285)y=w-83;
  if(y<67&&x<63)y=76;
  if(chosen&&Math.hypot(x-chosen[0],y-chosen[1])<35)continue;
  if(Math.hypot(x-origin[0],y-origin[1])<radius+18)x+=x<origin[0]?-radius-19:radius+19;
  x=cl(x,radius+3,w-radius-3);y=cl(y,radius+3,w-radius-3);
  let other=null,d=sep**2;
  for(const b of groups){const dd=(b.x-x)**2+(b.y-y)**2;if(dd<d){other=b;d=dd}}
  if(other&&mapZoom<6.9){other.stops.push(l);continue}
  groups.push({x,y,stops:[l],pin,r:radius})
 }
 g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 for(const b of groups){
  const n=b.stops.length,r=n===1?b.r*.91:b.r,x=b.x,y=b.y;
  occupied.push({x,y,w:r*2+6,h:r*2+6});
  if(n===1){mark311(g,b.stops[0],x,y,r);continue}
  g.fillStyle='#0f283df2';g.strokeStyle=arc160()?'#8cdbc9':'#95c6fc';g.lineWidth=2.68;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.stroke();
  g.fillStyle='#f3faff';g.font='750 '+r*1.1+'px Inter,Arial';g.fillText(String(n),x,y+.36)
 }
 function name311(l,x,y,selected){
  const name=l.n;if(!name||!inside(x,y))return;
  const size=cl(radius*(selected?1.04:.87),14,26);g.font=(selected?'750 ':'630 ')+size+'px Inter,Arial';
  const width=Math.min(229,g.measureText(name).width)+14,h=size+10;
  for(const off of [1,-1,2,-2]){
   const a=cl(x,width/2+9,w-width/2-9),b=y+off*(h/2+(selected?33:radius+10));
   if(b<h/2+8||b>w-h/2-8||blocks(a,b,width,h))continue;
   const label={x:a,y:b,w:width,h,l};occupied.push(label);(mapTransform.labels??=[]).push(label);
   if(selected){g.fillStyle='#fff1d1';g.beginPath();g.roundRect(a-width/2-2,b-h/2,width+4,h,9);g.fill();g.fillStyle='#142336'}
   else{g.lineWidth=6;g.strokeStyle='#142634ec';g.strokeText(name,a,b,width-14);g.fillStyle='#f1f7ff'}
   g.fillText(name,a,b,width-14);break
  }
 }
 if(chosen)name311(mapPick,...chosen,true);
 if(!flow&&mapZoom>1.84)for(const b of groups)if(b.stops.length===1&&(mapZoom>=2.83||!b.stops[0].id.startsWith('bus')))name311(b.stops[0],b.x,b.y,false);
 if(cluster||flow&&mapZoom<3){
  g.font='750 '+Math.round(radius*1.02)+'px Inter,Arial';
  for(const n of atlasNames()){
   const [,,,i,j]=cityStyles[n],[x,y]=X(center(i),center(j));if(!inside(x,y))continue;
   const txt=n.toUpperCase(),a=g.measureText(txt).width+12,h=radius+9;
   if(x<a/2||x>w-a/2)continue;
   const cy=[0,1,-1,2,-2].map(t=>y+t*h).find(z=>z>h/2&&z<w-h/2&&!blocks(x,z,a,h));if(!cy)continue;
   occupied.push({x,y:cy,w:a+4,h});g.lineWidth=6;g.strokeStyle='#1f3344f2';g.strokeText(txt,x,cy);g.fillStyle='#c3dade';g.fillText(txt,x,cy)
  }
 }
 g.restore()
}