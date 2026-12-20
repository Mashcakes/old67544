// All shoreline scenery uses the game's existing low-poly mesh renderer.
const coastOrange='#f26e40',sailWhite='#fff0d0',coastNavy='#224558';
function surfBand(east,t,d){let k=cl((t-422)/28,0,1),y=shoreAt(t)+d,x=t+k*d;return toSea(east,x,y)}
function shoreMesh(east,begin,end){
 tr();const n=Math.ceil((end-begin)/3.2),stops=[-19,-4.3,-1.2,.05,1.5,3.5,7,10,15,21,28,36,49,74,103,153,225,335,470];
 const palette=['#edc794','#ddaf83','#d49b70','#a4dabb','#80dcca','#5ed2c5','#41c3bf','#2cb6b3','#25a0af','#248da8','#247e9d','#246e91','#226588','#265b7e','#295774','#235574','#365571','#49627d'];
 const point=(t,d)=>{let q=surfBand(east,t,d);return [q.x,d<0?-.012:.002,q.z]};
 for(let i=0;i<n;i++){
  let u=mix(begin,end,i/n),v=mix(begin,end,(i+1)/n);
  for(let k=0;k<palette.length;k++){
   let d=stops[k],r=stops[k+1],col=palette[k],b=point(v,d),f=point(u,r),shade=1+.018*sin(i*1.86+k*2);
   polygon([point(u,d),b,f],col,shade,k<3?.09:.29);polygon([b,point(v,r),f],col,shade*.984,k<3?.09:.29)
  }
 }
}
function timber(x,y,z,w,h,d){box(x,y,z,w,h,d,'#996043')}
function stripedUmbrella(x,z,color,tilt=0){
 tr(x,z,tilt);disc(.49,.023,.19,1.76,1.55,'#bd9169',12);cylinder(0,0,0,.046,2.32,'#916344',7);
 for(let i=0;i<12;i++){
  let a=i*PI/6,b=a+PI/6,c=i%2?color:sailWhite,X=(t,n,h)=>pt(sin(t)*n,h,cos(t)*n);
  polygon([X(a,0,2.46),X(a,.89,2.32),X(b,.89,2.32)],c,.95+.07*cos(a));quad(X(a,.89,2.32),X(b,.89,2.32),X(b,1.64,1.96),X(a,1.64,1.96),c,.92+.09*cos(a));
  quad(X(a,1.64,1.96),X(b,1.64,1.96),X(b,1.64,1.84),X(a,1.64,1.84),c,.78)
 }
 cylinder(0,2.445,0,.054,.13,'#8b593d',6);
 for(let side of [-1,1]){
  let x=side*.73;flat(x,.036,.47,.9,2.02,color);flat(x,.038,1.2,.9,.17,sailWhite);flat(x,.038,-.26,.9,.075,sailWhite);box(x,.04,-.39,.61,.09,.28,'#f8deaf');
 }
 tr();addSolid(x,z,.13,.13,2.25,'coast')
}
function rescueStand(x,z,ang){
 tr(x,z,ang);flat(.49,.024,.58,4.1,3.86,'#be926e');
 for(let s of [-1,1])for(let u of [-1,1])link([s*1.77,0,u*1.39],[s*1.37,2.4,u*1.02],.127,'#90624c',.103,6);
 for(let s of [-1,1]){link([-1.56,.69,s*1.18],[1.42,2.06,s*1.18],.08,sailWhite,.08,5);link([1.56,.69,s*1.18],[-1.42,2.06,s*1.18],.08,sailWhite,.08,5)}
 box(0,2.06,0,4.56,.2,3.47,sailWhite);box(0,2.27,.19,3,.91,2.03,'#eb6d49');box(0,3.18,.19,2.93,.83,1.96,'#265064');
 for(let i=0;i<5;i++)box(0,2.29+i*.17,.19,3.06,.132,2.14,'#fc8555');
 for(let s of [-1,1])for(let u of [-1,1])box(s*1.48,3.08,.19+u, .09,1.08,.09,sailWhite);
 box(0,4,.12,3.75,.13,2.62,sailWhite);tapered(0,4.13,.12,3.9,.35,2.87,2.83,1.98,'#399198');
 for(let u of [-1,1]){
  box(0,2.42,.19+u*1.084,.19,.61,.037,sailWhite,1);box(0,2.64,.19+u*1.088,.62,.19,.04,sailWhite,1);
  box(u*1.544,2.42,.19,.033,.61,.18,sailWhite,1);box(u*1.547,2.63,.19,.036,.18,.63,sailWhite,1);
  box(u*2.13,2.22,0,.07,.94,.07,sailWhite);box(u*2.13,3.11,0,.08,.077,3.28,sailWhite)
 }
 for(let i=0;i<9;i++)timber(-1.9,.11+i*.232,-3.26+i*.25,.83,.12,.32);
 for(let s of [-1,1])link([-1.9+s*.43,.24,-3.53],[-1.9+s*.43,2.4,-1.27],.068,sailWhite);
 let fx=-1.35;cylinder(fx,4,0,.041,2.24,sailWhite,6);quad(pt(fx,6.2,0),pt(fx+1.48,6.04,.26),pt(fx+1.45,5.34,.21),pt(fx,5.5,0),'#ef4638',1,.27);quad(pt(fx,5.5,0),pt(fx+1.45,5.34,.21),pt(fx+1.45,4.96,.21),pt(fx,5.13,0),'#ffce55',1,.33);
 for(let i=0;i<14;i++){let a=i*TAU/14,b=(i+1)*TAU/14;link([1.32+.34*sin(a),1.51+.34*cos(a),-1.2],[1.32+.34*sin(b),1.51+.34*cos(b),-1.2],.076,i%4?coastOrange:sailWhite,.076,5)}
 propBounds(-1.9,-2.58,.95,1.92,2.04);tr();addSolid(x,z,4,3.94,4.8,'coast')
}
function jetty(){
 let z=L.pier.z;tr();box(455,-.31,z,35,.415,5.32,'#704432');
 for(let i=0;i<72;i++)box(437.5+i*.489,.105,z,.47,.058,5.44,i%3?'#ac7052':'#c1875d');
 for(let s of [-1,1]){
  for(let i=0;i<11;i++){
   let x=439.1+i*3.26;timber(x,-.11,z+s*2.54,.198,1.34,.198);box(x,1.23,z+s*2.54,.22,.101,.22,'#e7c49a');
   if(i%3===1){timber(x,1.27,z+s*2.54,.12,1.25,.12);box(x,2.51,z+s*2.54,.28,.4,.28,'#ffd787',1);box(x,2.91,z+s*2.54,.35,.1,.35,coastNavy)}
  }
  timber(455.53,1.1,z+s*2.54,33.44,.091,.12);timber(455.53,.64,z+s*2.54,33.44,.091,.102);
  addSolid(455.4,z+s*2.54,33.61,.215,1.28,'coast');
  propBounds(438,z+s*1.12,.34,.34,1.05);cylinder(438,.08,z+s*1.12,.165,.97,'#355767',8);cylinder(438,.78,z+s*1.12,.177,.137,'#e2a44e',8)
 }
 addSolid(438,z,.33,2.95,.9,'jetty');timber(472,1.11,z,.1,.09,5.1);timber(472,.65,z,.12,.09,5.1);addSolid(472,z,.13,5.17,1.22,'coast');
 for(let i of [0,1]){let x=465+i*3;propBounds(x,z-1.7,2.16,.81,1.16);box(x,.51,z-1.7,2.15,.17,.7,'#86543c');box(x,.7,z-2.03,2.18,.47,.13,'#996141');for(let s of [-1,1])box(x+s*.8,.13,z-1.76,.095,.48,.48,coastNavy)}
}
function coastBeacon(){
 tr(442,442);disc(0,.017,0,6.4,6.4,'#beb7a7',24);cylinder(0,.02,0,3.43,.61,'#786557',16);
 for(let j=0;j<5;j++){
  cylinder(0,.62+3*j,0,2.85-j*.236,3.02,j%2?'#e76343':'#fbedd1',16,2.62-j*.236);
  for(let a of [0,PI,PI/2,-PI/2]){let n=2.79-.236*j;box(sin(a)*n,1.51+j*3,cos(a)*n,.5,1.04,.51,'#274458')}
 }
 cylinder(0,15.6,0,2.89,.4,coastNavy,16);cylinder(0,16,0,1.54,2.65,'#ffe18d',13,1.54,1);cylinder(0,18.65,0,2.2,1.36,'#d84930',14,.34);cylinder(0,19.8,0,.073,2.8,coastNavy,8);
 for(let i=0;i<12;i++){let a=i*PI/6;cylinder(1.58*sin(a),16,1.58*cos(a),.089,2.7,coastNavy,5);cylinder(2.67*sin(a),16,2.67*cos(a),.06,.94,coastNavy,5);link([2.66*sin(a),16.9,2.66*cos(a)],[2.66*sin(a+PI/6),16.9,2.66*cos(a+PI/6)],.055,coastNavy)}
 box(0,.5,-2.84,1.46,2.18,.38,coastNavy);box(0,.57,-3.08,1.19,1.97,.06,'#b64d38');box(-.43,1.3,-3.12,.08,.08,.081,'#f3d076');
 for(let i=0;i<3;i++)box(0,.05,-3.92+i*.29,1.85,.19*(i+1),.36,'#ae9380');
 tr();addSolid(442,442,5.86,5.86,20,'coast');recordDoor(442,442,5.86,5.86,'S',-1,L.beacon)
}
function beaconLens(){
 cylinder(0,.04,0,.62,.19,coastNavy,20);cylinder(0,.22,0,.39,.46,'#c88346',16);cylinder(0,.68,0,.62,.11,coastNavy,20);
 for(let i=0;i<11;i++){let r=.48+.1*cos((i-5)*.32);cylinder(0,.8+i*.096,0,r,.093,i%2?'#feb751':'#ffe2a1',20,r-.054,.64)}
 for(let i=0;i<6;i++)cylinder(sin(i*PI/3)*.59,.77,cos(i*PI/3)*.59,.029,1.16,coastNavy,6);
 cylinder(0,1.88,0,.65,.11,coastNavy,20);cylinder(0,1.99,0,.58,.37,'#b95e38',20,.18);cylinder(0,2.36,0,.08,.12,coastNavy,6)
}
function beaconGallery(z){
 for(let s of [-1,0,1]){
  let x=s*4.34;box(x,.83,z,4.15,1.88,.1,coastNavy);box(x,.92,z+.061,3.93,1.68,.045,'#71b7cc',.61);box(x,.92,z+.093,3.93,.8,.043,'#298391',.4);
  for(let k=0;k<7;k++)box(x+sin(7*k+s)*1.5,1+k*.09,z+.12,.54,.029,.04,'#b5e6de',.38);
  box(x,1.05,z+.14,.085,1.55,.06,coastNavy);box(x,.79,z+.12,4.22,.1,.45,'#a76548')
 }
}
// Nudge intersecting scenery without consuming another random value from the city seed.
function spacedScenery(x,z,park,bathhouse=false){
 const used=[];
 return (dx,dz)=>{
  for(let i=0;i<120;i++){
   const a=dx+1.9*Math.sqrt(i)*cos(i*2.4),b=dz+1.9*Math.sqrt(i)*sin(i*2.4);
   if(abs(a)>42||abs(b)>42||park&&(abs(a)<11||abs(b)<9))continue;
   if(bathhouse&&abs(x+a-L.boathouse.x)<14&&abs(z+b-L.boathouse.z+7)<10)continue;
   if(used.some(([u,v])=>Math.hypot(u-a,v-b)<(park?3.7:5.6)))continue;
   used.push([a,b]);return [x+a,z+b]
  }
  return [x+dx,z+dz]
 }
}
function beachGround(east,t,r){
 const site=swimSites.map(k=>L[k]).find(l=>eastSide(l)===east&&abs(alongCoast(l)-t)<14);
 let q=toSea(east,t,439),ang=east?-PI/2:0;
 if(site){
  let a=toSea(east,t-10.4,443.2);rescueStand(a.x,a.z,ang);
  let light=toSea(east,t+6.2,444.7);tr(light.x,light.z,ang);cylinder(0,.04,0,.066,3.25,'#f8ddad',6);
  quad(pt(0,3.32,0),pt(1.29,3.18,.36),pt(1.29,2.43,.36),pt(0,2.56,0),'#ff693d',1,.46);quad(pt(0,2.56,0),pt(1.29,2.43,.36),pt(1.29,2.04,.36),pt(0,2.14,0),'#ffc744',1,.32);
  // Shark warning placard and a pair of propped boards.
  box(0,1.29,0,1.14,.83,.064,coastNavy);box(0,1.33,0,1.045,.744,.075,'#ffcb58');
  for(let s of [-1,1]){polygon([pt(-.39,1.53,s*.051),pt(.32,1.52,s*.05),pt(.21,1.72,s*.05),pt(.29,1.98,s*.05),pt(.03,1.91,s*.05),pt(-.22,1.73,s*.05)],'#243a4f');box(0,1.44,s*.048,.84,.044,.018,coastNavy)}
  tr();addSolid(light.x,light.z,.22,.22,3.21,'coast');
  for(let d of [-2,2]){let x=toSea(east,t+d*3.65,439);palm3(x.x,x.z,7.3+d*.32,r)}
 }
 for(let i=0;i<7;i++){
  const scatter=r(-51,51);if(abs(scatter)<15)continue;
  const u=t+(i%2?1:-1)*(22+8.7*Math.floor(i/2)+scatter*.026),point=toSea(east,u,r(436,444));
  if(i%3===0)palm3(point.x,point.z,r(5.8,9),r);
  else if(i%3===1)stripedUmbrella(point.x,point.z,pickSeed(r,['#41a796','#ea6b46','#e8a037','#4084a2']),r(-.42,.42)+ang);
  else{tr(point.x,point.z);for(let k=0;k<4;k++){
   const x=r(-1.35,1.35),z=r(-.61,.61),w=r(.53,1.51),h=r(.31,1.03);
   propBounds(x,z,w*.85,.75,h-.05);tapered(x,-.05,z,w,h,.93,.57,.51,pickSeed(r,['#947683','#866758','#ab967a']))
  }tr()}
 }
 if(site){for(let [off,d,col] of [[-16,443,'#e9674f'],[11,442,'#ed8d45'],[15,443,'#51afac']]){let v=toSea(east,t+off,d);stripedUmbrella(v.x,v.z,col,ang+.17)}}
 tr(q.x,q.z,ang);for(let k=0;k<52;k++)flat(r(-57,57),.015,r(-4,6),r(.08,.5),r(.042,.12),k%2?'#dfb381':'#f5d8ad');tr()
}
function buildCoast(){
 const r=rng(77544);
 // This is appended after the city to keep existing address IDs unchanged.
 let l=L.boathouse;building(l.x,l.z-7.19,20,11,6.2,'S',r,1,l);tr();
 for(let u of [-1,1]){propBounds(l.x+u*8.8,l.z-.92,.22,.22,3.61);box(l.x+u*8.8,.04,l.z-.92,.22,3.57,.22,sailWhite);box(l.x+u*4.49,3.45,l.z-1.36,9.12,.234,2.67,'#368b87')}
 box(l.x,3.58,l.z-.06,18.21,.29,.19,sailWhite);chunks.push({x:l.x,z:l.z,m:finishMesh()});
 for(let east of [true,false])for(let i=EDGE;i<=9;i++){
  let start=i===EDGE?WORLD_MIN-28:road(i),end=i===9?WATER_EDGE:road(i+1),t=center(i);
  shoreMesh(east,start,end);
  if(i<9)beachGround(east,t,r);
  if(east&&i===5)jetty();if(east&&i===9)coastBeacon();
  let q=toSea(east,t,458);chunks.push({...q,m:finishMesh()});
 }
}
function gull(x,y,z,a,t){
 tr(x,z,a,y);let k=.48*sin(t*4.43);for(let s of [-1,1]){let mid=pt(s*.52,.2+k*.47,-.18);polygon([pt(0,0,.2),pt(0,0,-.19),mid,pt(s*.42,.1+k*.44,.03)],'#f7f5e2');polygon([mid,pt(s*1.02,k-.06,.13),pt(s*.42,.1+k*.44,.03)],'#515f70')}
}
function sailboat(q,a,n){
 tr(q.x,q.z,a,.078+.095*sin(worldTime*1.7+n));disc(0,-.014,0,1.53,5,'#6abab5',14,.28);tapered(0,-.21,.1,1.69,.99,6.3,2.6,8.6,n%2?'#e2744a':'#193f63');box(0,.76,.1,2.64,.18,8.64,'#f8e6ca');
 tapered(0,.94,.72,1.85,.76,3.4,1.53,2.7,'#eee9df');box(0,1.28,.84,1.755,.196,2.28,'#376277');
 cylinder(0,1.05,-.59,.081,12.53,'#715460',6,.059);
 polygon([pt(0,2.19,-.43),pt(0,12.96,-.42),pt(.2,2.97,4.25)],'#fff1db',1,.4);
 polygon([pt(0,1.32,-4.67),pt(0,11.2,-.8),pt(.11,1.56,-.75)],n%2?'#ffd059':'#ff9478',1,.49);
 quad(pt(.017,4.46,-.42),pt(.022,5.24,-.42),pt(.21,5.31,3.18),pt(.22,4.62,3.48),n%2?'#ff9e54':'#da695a');
}
function oceanFin(q,a,t,close=false){
 tr(q.x,q.z,a,.027);let sway=sin(t*4)*.31;
 disc(0,.005,0,.53,1.96,'#1a6881',12,.23);disc(0,.013,-.32,.396,1.51,'#275d71',14,.22);
 for(let s of [-1,1]){
  polygon([pt(.27*s,.019,-.69),pt(1.1*s,.015,.24),pt(.25*s,.019,.06)],'#215a6e',1,.21);
  polygon([pt(s*.096,.017,-.69),pt(0,.61,.034),pt(0,.72,.39),pt(0,.36,.245),pt(s*.076,.01,.52)],'#233d4e',s===1?.72:1.12,.34);
  polygon([pt(.07*s+sway,.03,1.48),pt(sway+.14,.38,2.03),pt(.14+sway,.03,1.89)],'#29435c',.94,.24);
  for(let k=0;k<2;k++){let x=s*(.18+k*.21),z=k*.34+.093*sin(t*5);polygon([pt(x,.028,z-.54),pt(x+s*.18,.03,z+.37),pt(x+s*.112,.027,z+.45)],'#bcddd5',1,.45)}
 }
 if(close)for(let k=0;k<4;k++)flat(.54*sin(k*7+t),.032,-.62+k*.55,.13,.23,'#dbe6d2',.51)
}
function activeCoast(){
 if(seaward(p)<(glReady?152:322))return;
 const time=worldTime,rough=G.weather==='Rain',phase=rough?time*1.48:time;
 for(let east of [true,false]){
  if((east?p.x:p.z)<(glReady?144:311))continue;
  let center=east?p.z:p.x;
  for(let i=Math.floor((center-148)/74);i<=Math.ceil((center+148)/74);i++){
   const q=toSea(east,i*74+mod(time*.82,74),520+24*sin(i*8));
   if(alongCoast(q)<434&&visible(q,11))sailboat(q,(east?0:PI/2)+.21*sin(i*2.5),i)
  }
  for(let k=0;k<4;k++){let t=mod(center,88),q=toSea(east,center-t+22*cos(time*.22+k)+k*13,456+19*sin(time*.23+k));if(visible(q,15))gull(q.x,9+k*2+sin(time*1.3+k),q.z,time*.23+k,time+k*1.31)}
  if((east?p.x:p.z)<342)continue;
  let min=Math.max(WORLD_MIN,center-94),max=Math.min(WATER_EDGE,center+94);
  for(let i=Math.floor(min/9);i<max/9;i++){
   let q=surfBand(east,i*9,SWIM_LINE);if(!visible(q,3)||onPier(q))continue;
   tr(q.x,q.z,0,.023+.104*sin(phase*2.42+i));tapered(0,-.08,0,.54,.32,.54,.352,.352,'#ffab22',.75);cylinder(0,.22,0,.172,.138,'#fff1d8',9,.161,.69);cylinder(0,.35,0,.177,.19,'#ff9b21',9,.096,.66)
  }
  for(let i=Math.floor(min/39);i<=max/39;i++){
   let t=i*39+8+12*sin(time*.26+i*4),d=25+3.9*cos(time*.31+i*4),q=surfBand(east,t,d);
   if(t>436||onPier(q)||!visible(q,4)||surf.fin&&dist(q,p)<23)continue;
   oceanFin(q,(east?PI:PI/2)+(cos(time*.26+i*4)<0?PI:0)+.32*sin(time*.31+i*4),time+i)
  }
  tr();const n=glReady?1.72:3.9;
  for(let i=Math.floor(min/n);i<max/n;i++){
   let t=i*n,near=toSea(east,t,455);if(!visible(near,19))continue;
   const wind=sin(phase*1.87+t*.4),w=.53+wind*.47;
   for(let j=0;j<(glReady?3:1);j++){
    const foam=(u,offset)=>{let e=sin(phase*1.87+u*.4);let q=surfBand(east,u,.1+e*.39+sin(phase*1.54-u*.6)*.25+offset+j*(rough?3.18:2.38));return [q.x,.026+Math.max(0,j)*.039,q.z]};
    let w1=.067+.19*w*(rough?1.5:1),w2=.064+.073*cos(t*3);
    if(j===0||sin(t+phase+j*8)>.15)quad(foam(t,0),foam(t+n,0),foam(t+n,w2),foam(t,w1),j?'#c8f2de':'#fff8e1',1,.59)
   }
   for(let j=0;j<(glReady?5:2);j++){
    let k=i*82.37+j*7.23,q=surfBand(east,t+.7*cos(phase+k*7),4+mod(k*5.6,53)+sin(phase+k*4)*.51),s=(.4+.39*sin(k*7.14+phase))*(rough?1.8:1);
    flat(q.x,.02,q.z,east?.068:s*2.33,east?s*2.33:.061,j%2?'#88d5cf':'#c4fff1',.22)
   }
  }
 }
 if(surf.fin)oceanFin(surf.fin,surf.fin.a,time,true);
 const d=seaDistance(p);if(d>0){
  tr(p.x,p.z,p.a,.04);const c=car();if(surf.rescue){tapered(0,.03,0,1.2,.142,2.54,1.38,2.72,'#f49641',.3);box(0,.172,0,1.1,.05,2.2,'#f4e7cf',.3);
   const a=G.people[surf.rescue.guard];if(a){let q=localPoint(p,0,.94);humanoid(coastalClothing(a),q.x,q.z,p.a,worldTime*5,.25,.21,1,'seat');tr(p.x,p.z,p.a,.04)}
  }
  for(let i=0;i<3;i++){let k=mod(time*1.42+i/3,1);ring(0,.024,(c?1.6:.38)*k,(c?1.27:.31)+k*(c?.99:.6),.067*(1-k)+.012,'#bbf2df',18,.48)}
 }
 tr()
}