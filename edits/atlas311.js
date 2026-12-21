// Draw road casings before road faces, not a square grid underneath the
// curved rights of way. The same offset function steers traffic on each span.
let network311;
function ink311(){
 if(network311)return network311;
 const set=Object.fromEntries(['local','links','avenues','cuts','mews','foot','esplanade'].map(k=>[k,new Path2D()]));
 for(let i=EDGE;i<=9;i++)for(let j=EDGE;j<=9;j++)for(const v of [true,false]){
  if((v?j:i)===9||v&&malls94.has(i*32+j))continue;
  const x=road(i),z=road(j),r=run94(i,j,v),main=r?.main||(v?avenues89.x[i]:avenues89.z[j]);
  const cross=r||v&&i===9||!v&&j===9||i<9&&j<9&&['freight','cross'].includes(streetType89(i,j,v));
  const path=main?set.avenues:cross?set.links:set.local;
  path.moveTo(x,z);const n=r?24:1;
  for(let k=1;k<=n;k++){
   const t=k*SPAN/n,h=shift94(r,t);path.lineTo(x+(v?h:t),z+(v?t:h))
  }
 }
 for(const r of pikes143.values())addPike143(set.cuts,r);
 for(const {x,z,v} of courts94.values()){
  set.mews.moveTo(x-(v?0:48),z-(v?48:0));set.mews.lineTo(x+(v?0:48),z+(v?48:0))
 }
 for(const {i,j,x,z,end152} of malls94.values())if(!end152){
  const a=zoneCode(i,j)==='R',off=mod(i+j,3);
  for(let k=0;k<=24;k++){
   const t=(k/24-.5)*(SPAN-22);
   set.foot[k?'lineTo':'moveTo'](x+(a?2.2*sin(TAU*t/89+off):0),z+t)
  }
 }
 set.esplanade.moveTo(sandLine-1.58,WORLD_MIN);set.esplanade.lineTo(sandLine-1.58,sandLine-1.58);set.esplanade.lineTo(WORLD_MIN,sandLine-1.58);
 return network311=set
}
function basin311(g,big,cx,cz,w){
 const x=WORLD_MIN;
 g.fillStyle=big?'#192b37':'#243748';g.fillRect(x,x,445-x,445-x);
 if(Math.min(cx,cz)-w*.78<x){
  g.fillStyle='#234438';g.fillRect(x-1024,x-1024,1025,1461-x);g.fillRect(x-1024,x-1024,1461-x,1025);
  g.save();g.strokeStyle='#638a5d66';g.lineWidth=2;
  for(let i=0;i<7;i++)for(const side of [0,1]){
   g.beginPath();for(let d=x-360;d<440;d+=11){
    const t=x-7-18*i-(5+i*1.49)*(1+sin(d*.031+i*.21)*.61+cos(d*.079)*.31);g.lineTo(side?t:d,side?d:t)
   }g.stroke()
  }
  g.restore()
 }
}
function landuse311(g,i,j,k,big,s){
 const x=road(i),z=road(j);
 if(k==='K'||big&&mapGroup==='outer'){mapBlock(g,x,z,i,j,k,big,s);return}
 const tone=mod(2*i+3*j+Math.floor(i/3),3),home=k==='R',park=k==='P',beach=k==='B';
 g.fillStyle=home?['#294841','#28443e','#2a4742'][tone]:park?'#2b694e':beach?'#987d5c':k==='D'?'#273849':k==='I'?'#403d47':k==='H'?'#373747':k==='X'?'#2d3b4f':'#303e4b';
 g.fillRect(x-.3,z-.3,SPAN+.6,SPAN+.6);
 if(park){
  g.save();g.translate(center(i),center(j));g.strokeStyle='#aac79b9c';g.lineWidth=2.4;
  g.beginPath();g.moveTo(-49,0);g.quadraticCurveTo(-22,7,0,0);g.lineTo(49,0);g.moveTo(0,-49);g.lineTo(0,49);g.stroke();
  for(let n=1;n<25;n++){
   const a=n*2.408+i+j,d=24+13*sin(n*4+.32)+n*.44;
   g.fillStyle=n%3?'#327c55':'#478c5c';g.beginPath();g.arc(cl(d*cos(a),-39,39),cl(d*sin(a),-39,39),4+n%5,0,TAU);g.fill()
  }g.restore()
 }else if(s>.8&&!beach){
  g.strokeStyle='#fff9de13';g.lineWidth=1.26;g.strokeRect(x+9,z+9,SPAN-18,SPAN-18);
  if(!pikes143.has(i*32+j)&&!courts94.has(i*32+j)){
   g.fillStyle=home?'#86ad7322':'#ffffff09';g.fillRect(x+10,z+SPAN*.5-1.05,SPAN-20,2.1)
  }
 }
}
function paths310(g,light=false){
 g.save();g.lineCap='round';g.lineWidth=2.54;g.strokeStyle=light?'#b28f60':'#f1d1a5';
 for(const l of [L.point310,L.dunes310]){
  const east=l===L.point310,t=alongCoast(l);
  g.beginPath();g.moveTo(east?sandLine:t,east?t:sandLine);g.lineTo(east?478:t,east?t:478);g.stroke();
  g.fillStyle=light?'#b7c475':'#919951';for(const s of [-1,1])for(let i=0;i<9;i++){
   const q=toSea(east,t+s*(6+2.19*i),455+7*sin(i*4));g.beginPath();g.arc(q.x,q.z,2.9+i%3,0,TAU);g.fill()
  }
 }g.restore()
}
function shallows311(g,x1,z1){
 for(const east of [false,true]){
  if((east?x1:z1)<=sandLine)continue;
  g.save();if(east)g.transform(0,1,1,0,0,0);
  g.fillStyle='#ecd9b8';g.fillRect(WORLD_MIN,sandLine,450-WORLD_MIN,70);
  g.beginPath();g.moveTo(WORLD_MIN,shoreAt(WORLD_MIN,east));
  for(let t=WORLD_MIN;t<450;t+=5)g.lineTo(t,shoreAt(t,east));
  g.lineTo(450,450);g.lineTo(450,1500);g.lineTo(WORLD_MIN,1500);g.closePath();g.fillStyle='#b5dce5';g.fill();g.restore()
 }
}
function roads311(g,s,big,cx,cz,w){
 const a=ink311(),far=big&&s<.74,zoom=big&&s>1.7,off=(x,z)=>abs(x-cx)>w*.75+76||abs(z-cz)>w*.75+76;
 g.save();g.lineJoin=g.lineCap='round';
 const stroke=(p,c,r)=>{g.strokeStyle=c;g.lineWidth=r;g.stroke(p)};
 for(const m of malls94.values())if(!off(m.x,m.z)){
  if(m.end152){endMap152(g,m.x,m.z,m.end152,s,m.name);continue}
  g.fillStyle=zoneCode(m.i,m.j)==='R'?'#497c57':'#786751';g.fillRect(m.x-9,m.z-SPAN/2+9,18,SPAN-18)
 }
 if(!far){
  stroke(a.mews,'#66717d',3.47);stroke(a.foot,'#e8d2a3',2.84);stroke(a.esplanade,'#e5d3a1',2.36);
  for(const l of [L.arcades310,L.forge310])if(!off(l.x,l.z)){
   g.fillStyle=l===L.arcades310?'#ed8cb7':'#fdaf64';
   for(const side of [-1,1])for(let n=-1;n<=1;n++)g.fillRect(l.x+side*4.15-1.69,l.z+n*11+3.42*side-1.69,3.38,3.38)
  }
 }
 const muted=big&&(mapGroup==='reports'||mapGroup==='outer'||privateLayer(mapGroup));
 const keys=[[a.local,'#4d5e6b',far?4.7:zoom?10.8:8],[a.links,'#637384',far?6.4:zoom?12.9:9.4],[a.avenues,'#b5a997',far?8.6:zoom?13.8:10.8],[a.cuts,'#e6be7c',far?7.2:10.1]];
 if(muted)g.globalAlpha=.56;
 if(!far)for(const [p,,width] of keys)stroke(p,'#142531ae',width+2.6);
 for(const [p,c,width] of keys)stroke(p,c,width);
 if(zoom){
  stroke(a.avenues,'#766855',.84);stroke(a.cuts,'#ad825a',.72);
  if(!muted&&!flowOn153()){
   g.setLineDash([3,5]);stroke(a.links,'#dae3eb59',.69);g.setLineDash([]);
   g.fillStyle='#d9e2ead1';
   for(const h of trafficHeads){
    const x=road(h.i),z=road(h.j);if(off(x,z))continue;
    for(const k of [-1,1])for(let j=-3;j<=3;j++){
     g.fillRect(x+k*9-1.02,z+j*1.426-.31,2.04,.62);g.fillRect(x+j*1.426-.31,z+k*9-1.02,.62,2.04)
    }
   }
  }
 }
 if(big&&s>1.46&&!muted&&!flowOn153()){
  const size=cl(8.96*g.canvas.width/Math.max(285,g.canvas.clientWidth),14,24)/s;
  g.textAlign='center';g.textBaseline='middle';g.font='650 '+size+'px Inter,Arial';
  const mark=(q,a,n,ink,edge,span)=>{g.save();g.translate(q.x,q.z);g.rotate(a);g.strokeStyle=edge;g.lineWidth=3/s;g.fillStyle=ink;g.strokeText(n,0,0,span);g.fillText(n,0,0,span);g.restore()};
  for(const l of pikes143.values())if(!off(l.x,l.z))mark(point143(l,span143*.5,0),l.a-PI/2,l.name,'#212938','#e4bd81',SPAN);
  if(s>2.13)for(const l of [...courts94.values(),...malls94.values()])if(!l.end152&&!off(l.x,l.z))mark(l,l.v||l.v===undefined?-PI/2:0,l.name,'#e9e4d9','#334453',SPAN-42)
 }
 if(Math.max(cx,cz)+w*.76>435)paths310(g);
 g.restore()
}