// Old saves contain an 82 m strip centered on the exact clinic threshold.
// Test for the actual signature, not the district: keep legitimate locals.
function clinicLoop76(route){
 const [,,base,lo,hi,,flat]=route,t=L.clinic.entry;
 return !!(t&&flat&&abs(hi-lo-82)<.025&&abs((lo+hi)/2-t.x)<2.1&&abs(base-t.z)<2.1)
}
function returnWalk76(a){
 if(!a.prom&&!a.field&&(!Number.isFinite(a.base)||!Number.isFinite(a.lo)||clinicLoop76([0,0,a.base,a.lo,a.hi,1,1]))){
  const n=Number(a.pilot?.slice(1))||a.wid||0;
  const i=mod(n*23+G.seed,14)-6,j=mod(n*31,15)-6;
  a.horizontal=true;a.lo=road(i)+11;a.hi=road(i+1)-11;a.base=road(j)+9.6;a.dir=n%2?1:-1;
  a.x=mix(a.lo,a.hi,(mod(n,11)+1)/12);a.z=a.base
 }
 const q=freeFoot(a);Object.assign(a,q);a.idleUntil=0;a.motion=0;
 if(a.horizontal!=null)a.a=a.horizontal?a.dir*PI/2:a.dir>0?PI:0
}
function dischargeDoor76(a){
 const l=L.clinic.entry,others=people().filter(b=>b!==a&&!b.ward&&!b.lot&&!b.ride&&!b.dead);
 for(const row of [0,1.3,2.6])for(const dx of [0,-1.24,1.24,-2.5,2.5,-3.7,3.7]){
  const t={x:l.x+dx,z:l.z+row};if(canStand(t)&&!others.some(b=>dist(b,t)<1))return t
 }
 return freeFoot(l)
}
const doorMark76=l=>l.entry&&!l.forecourt&&!l.quick?l.entry:l;
function frontage76(g,s,big,cx,cz,span){
 if(big&&(s<1.42||atlasLayer()||privateLayer(mapGroup)||mapGroup==='reports'))return;
 const edge=span*.72+22;
 g.save();g.lineCap='round';g.lineJoin='round';
 for(const l of entrances){
  const t=l.entry;if(!t||abs(t.x-cx)>edge||abs(t.z-cz)>edge)continue;
  const selected=big&&l===mapPick,active=l.id===G.pin?.id,owned=l.id===homeId();
  if(l.extra&&!owned&&!selected&&!active&&(s<3.45||!big))continue;
  const b=l.bounds,d=Math.sign(t.z-b.z),z=b.z+d*b.d/2;
  if(l===L.clinic){g.fillStyle='#7b869d';g.fillRect(t.x-31,z+.6,62,15);g.fillStyle='#bfc1b8';for(let k=-5;k<=5;k++)if(k)g.fillRect(t.x+Math.sign(k)*(2.5+(abs(k)-1)*5.48),z+6.6,.44,8);g.fillRect(t.x-1.6,z+1,3.2,19)}
  if(selected||active||owned){g.fillStyle=owned?'#75efd127':'#ffb25633';g.fillRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d);g.strokeStyle=owned?'#61e4c3':'#ffb46e';g.lineWidth=2.36/s;g.strokeRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d)}
  g.strokeStyle=l.extra&&!owned&&!active&&!selected?'#eef0f488':'#fff4dc';g.lineWidth=1.8/s;
  g.beginPath();g.moveTo(t.x-1.5,z);g.lineTo(t.x+1.5,z);g.moveTo(t.x,z);g.lineTo(t.x,t.z+d*1.23);g.stroke()
 }
 g.restore()
}
function mercyWalk76(l,x,z){
 tr();const entry=l.entry,distZ=z+44-entry.z;
 flat(x,.039,entry.z+distZ*.5,3.81,distZ,'#bdb3a3');
 for(const side of [-1,1]){
  flat(x+side*2.22,.043,z+35,.21,9.1,'#ebc578');
  for(let j=0;j<5;j++)flat(x+side*1.37,.047,z+31.75+j*1.6,.65,.69,'#f1e9d5');
  for(let j=0;j<5;j++)box(x+side*(5.24+j*5.48),.04,z+31.58,2.27,.104,.24,'#d3c9ae')
 }
 for(let h=0;h<6;h++)flat(x,.041,z+40.15+h*.731,3.75,.39,'#f4ede3');
 box(x,5.48,l.z-3,23,.054,2.84,'#7f9d9b');box(x,5.16,l.z-1.46,23.96,.18,.06,'#64c8c9',.42)
}