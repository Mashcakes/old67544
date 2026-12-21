const FACE87=new Map();
function registerFace87(l,h,side){
 const b=l.bounds,key=idx(b.x)*64+idx(b.z),a=FACE87.get(key)||[];
 a.push({x:b.x,z:b.z+b.d*side*.5,side,h,w:b.w*.5,l});FACE87.set(key,a)
}
function cameraBlock87(x,z,y){
 if(solid(x,z,.43,y-.24))return true;
 const faces=FACE87.get(idx(x)*64+idx(z));if(!faces)return false;
 for(const f of faces){
  const dx=abs(x-f.x),out=(z-f.z)*f.side;
  if(out<-.45||out>3.34||dx>f.w+1.07)continue;
  if(y<3.82&&(dx<1.52&&out<.69||f.l.apron&&abs(x-f.l.apron.x)<2.77&&out<1.12))return true;
  if(y>2.68&&y<4.73&&out<(dx<4?2.01:1.38))return true;
  if(y>3.6&&y<f.h+1.91&&out<1.89&&(f.l.template==='loft'||f.l.id==='home'||f.l.style73))return true
 }return false
}
function chaseClear87(t,yaw,pitch,len,vehicle){
 const dx=-sin(yaw)*cos(pitch),dz=cos(yaw)*cos(pitch),dy=sin(pitch);
 for(let r=.18;r<len+.14;r+=.145)if(cameraBlock87(t.x+dx*r,t.z+dz*r,t.y+dy*r))return Math.max(vehicle?.55:.064,r-.234);
 return len
}
function clearSill87(x,s,w,side=false){
 for(const f of roomFurniture()){
  if(f.k==='rug'||['bed2','bed','table','toilet','sofa','bench','sink','stove','washer','desk'].includes(f.k)&&!f.prop)continue;
  const pos=furnPos(f),[a,b]=furnSize(f);
  if((side?s*pos.x+a*TILE/2>COLS*TILE/2-.35:s*pos.z+b*TILE/2>ROWS*TILE/2-.35)&&abs((side?pos.z:pos.x)-x)<((side?b:a)*TILE+w)*.5-.057)return false
 }return true
}
function petFloor87(x,z,i){
 const open=(x,z)=>!indoorBlocked(x,z,.41)&&Math.hypot(x-door.x,z-door.z)>1.02;
 if(open(x,z))return{x,z};
 for(let n=0;n<88;n++){
  const q=mod(17*n+i*23,88),a=cellCenter(q%11,Math.floor(q/11));if(open(a.x,a.z))return a
 }return door
}
const woods87=(i,j)=>i===3&&j===-4||i===-6&&j===2;
const grove87=i=>i===-4||i===1||i===5||i===-7;
function lotDepth87(i,j,x,s,d,k){
 const style=mod(i*17+j*13+x*23+s*7,11);
 if(j===0&&i>=-8&&i<=7){const leave=grove87(i)?17.2+style*.27:14.25+style*.22;return 21.5+d*.5-leave}
 if(k==='R'&&style<7&&j!==-9&&i!==-9)return d-(style+1)*.91;
 if(k==='S'&&style===0&&j!==-9&&i!==-9)return d*.77;
 return d
}
// Width and meanders use continuous coordinates, not a repeated tile. Bridges
// cover the channel; only the channel between crossings is solid to walkers.
const riverZ87=x=>center(0)+1.61*sin(x*.043)+1.19*sin(x*.0096+.72)+.54*sin(x*.089);
const riverWidth87=x=>5.34+1.34*cos(x*.031)+.78*cos(x*.046)+3.27*easeBody(portion(x,road(8)+7,445));
const parkPins87=[
 ['cedar87','Cedar Run Forest',-6,2,0,-4,'High canopy and a quiet loop trail','Forest','Red fox'],
 ['pine87','North Laurel Woods',3,-4,0,3,'Pines, wildflowers and woodpeckers','Woodland','Woodpecker'],
 ['source87','Palma Headwaters',-7,0,0,0,'Spring-fed creek under the cypresses','Headwaters','River otter'],
 ['bend87','Willow Bend',1,0,0,0,'Pedestrian bridge and riverwalk','River bend','Kingfisher'],
 ['delta87','Pelican Marsh',8,0,0,0,'Salt reeds at the mouth of Río Palma','Estuary','Blue heron']
];
function groveTree87(x,z,n,r,h){
 tr(x,z,r(0,TAU));const h1=h||r(4.03,10.78),pine=n%3!==0;
 const trunk=pine?'#614d3f':'#88614b',c=pickSeed(r,['#477859','#32665c','#6b864b','#42704e','#588460','#346158','#2e634d','#677748']);
 cylinder(0,.038,0,.185,h1*.79,trunk,6,.104);
 if(pine){for(let i=0;i<3;i++){
  const w=(.54-.089*i)*h1; tapered(0,(.23+.211*i)*h1,0,w,h1*.39,w*.884,.196,.146,tint(c,.77+.125*i))
 }}else{
  link([0,h1*.38,0],[-.94,h1*.76,.61],.146,trunk,.079,4);
  for(let i=0;i<3;i++){let u=2.25*i;const w=1.25+h1*.094;
   oval(cos(u),h1*(.72+.103*i),sin(u),w,1.68,w*.92,tint(c,.84+i*.124),5)
  }
 }
 tr();disc(x,.039,z,1.54,1.09,'#436344',7);propBounds(x,z,.382,.382,h1*.73)
}
function trailMarker87(x,z,side=1,label='TRAIL'){
 tr(x,z,side>0?.05:PI+.05);box(0,.017,0,.127,2.51,.127,'#574633');box(0,1.21,0,2.6,1.41,.171,'#643e2b');box(0,1.28,.097,2.34,1.24,.061,'#1c5749');
 for(let k of [-1,1])box(1.144*k,1.33,.138,.049,1.15,.032,'#ffe8a2');
 facadeType(0,2.14,.158,label,2.01,.375,'#f6eacd',.27);box(0,1.659,.144,.832,.065,.039,'#fdd691');
 for(const k of [-1,1])link([.42,1.69,.166],[.23,1.69+.154*k,.166],.033,'#fdd691',.033,4);tr();propBounds(x,z,.174,.174,2.6)
}
function reserve87(x,z,i,j){
 const r=rng(941783+i*63),wood=i===3;
 tr();flat(x,.015,z,92,92,wood?'#61794d':'#637b55');
 const stripe=(fx,fz,tx,tz,width=2.16)=>{const q={x:fx,z:fz},a={x:tx,z:tz};tr((fx+tx)/2,(fz+tz)/2,angle(q,a));flat(0,.048,0,width,dist(q,a)+.32,'#c2ab80');tr()};
 const walk=(v,r)=>[x+Math.cos(v)*r*(1+.064*sin(v*4)),z+Math.sin(v)*r];
 stripe(x-46,z,x+46,z,3.64);stripe(x,z-46,x,z+46,3.24);
 const points=[[0,0]];
 for(let n=0;n<68;n++){
  const a=TAU*n/68,b=TAU*(n+1)/68;stripe(...walk(a,27),...walk(b,27));
  const [X,Z]=walk(a,r(16,44));if(abs(X-x)>42||abs(Z-z)>42||abs(X-x)<9||abs(Z-z)<10||abs(X-x)>17&&(wood?X<x:X>x)&&Z>15+z)continue;
  disc(X,.024,Z,4.2,5.2,n%2?'#597345':'#5f7b4e',8)
 }
 for(let n=0;points.length<76&&n<339;n++){
  const a=r(-43,43),b=r(-43,43),v=Math.atan2(b,a),radius=Math.hypot(a,b);
  if(abs(a)<4.72||abs(b)<7||radius<8||abs(radius-27)<4.4||(wood?-a:a)>12&&b>15||points.some(([u,t])=>Math.hypot(a-u,b-t)<5.62))continue;
  points.push([a,b]);groveTree87(x+a,z+b,n+(wood?1:0),r);
  if(n%4===0)for(let s=0;s<5;s++){const d=r(0,TAU);tapered(x+a+1.62*sin(d),.038,z+b+1.62*cos(d),.48,.35,.55,.19,.12,s%3?'#b9ad65':'#f1be5b')}
 }
 for(const s of [-1,1])streetBench(x+s*7.21,z-3.37,3.41,.69,1);
 trailMarker87(x+3.9,z-2.58,1,wood?'LAUREL':'CEDAR');tr()
}
function footbridge87(x){
 tr();let z=riverZ87(x),w=riverWidth87(x)+3.5;
 flat(x,.113,z,4.84,2*w,'#694939');
 for(let k=0;k<38;k++){const t=z-w+2*w*(k+.5)/38;flat(x,.126,t,4.78,2*w/38-.022,k%3?'#b3835a':'#9d6b47')}
 for(let sign of [-1,1]){
  const X=x+sign*2.31;
  for(let i=0;i<=7;i++){const Z=z-w+2*i*w/7;box(X,.124,Z,.154,1.04,.14,'#6a4336');if(i%7===0)box(X,1.185,Z,.167,.233,.18,'#ffde97',1)}
  for(const h of [.45,1.112])box(X,h,z,.178,.089,2*w,'#664032');propBounds(X,z,.169,2*w,1.18)
 }tr()
}
function crossing87(x,i){
 const z=riverZ87(x),width=riverWidth87(x)+3.77;
 tr();flat(x,-.018,z,14.87,width*2,'#51515a');
 for(const s of [-1,1]){
  const X=x+s*10.88;
  flat(x+s*.18,-.013,z,.105,width*2,'#efbf6a');flat(x+s*6.78,-.013,z,.135,width*2,'#e9e2c9');
  flat(x+s*9.2,.049,z,3.46,width*2,'#b39e86');box(X,.074,z,.31,.36,width*2,'#968775');
  const rail=i%3===0?'#994c38':i%2?'#365151':'#30394d';
  for(const h of [.66,1.06])box(X,h,z,.127,.079,width*2,rail);
  for(let k=0;k<=12;k++){const u=z-width+width*k/6;box(X,.418,u,.097,.663,.083,rail);if(k%6===0){box(X,.2,u,.48,1.026,.56,'#aea292');box(X,1.23,u,.49,.12,.59,'#ded1b9');box(X,1.35,u,.29,.24,.27,'#ffcf89',1)}}
  propBounds(X,z,.343,2*width,1.33)
 }
}
function river87(){
 const bank=(x,k,s=0,y=.073)=>[x,y,riverZ87(x)+(riverWidth87(x)*k+s)];
 const r=rng(545137);
 for(let i=-8;i<9;i++){
  const a=road(i)+10.83,b=i===8?457:road(i+1)-10.83,c=center(i),wood=grove87(i)||i===8,bridge=wood||i===-5||i===3;
  tr();if(i>-8)crossing87(road(i),i);
  for(let x=a;x<b;x+=2.49){
   const v=Math.min(b,x+2.49),mid=.5*(x+v),z=riverZ87(mid),w=riverWidth87(mid);
   for(const s of [-1,1]){
    const strip=(k,j,u,t,y,col)=>quad(bank(x,k*s,u*s,y),bank(v,k*s,u*s,y),bank(v,j*s,t*s,y),bank(x,j*s,t*s,y),col,1,.17);
    strip(0,.77,0,0,.061,'#267783');strip(.77,1,0,0,.061,'#3e9189');
    strip(1,1,0,4.34,.07,wood?'#799758':'#887761');strip(1,1,0,.5,.083,wood?'#ab9b67':'#c2ac84');
    strip(1,1,1.01,3.16,.091,wood?'#bf9d6c':'#cca779');
    if(!wood&&abs(mid-c)>3.9){const h=.51+.09*sin(mid);box(mid,.086,z+s*(w+.3),.091,h,.091,'#364143');link(bank(x,s,s*.31,.64),bank(v,s,s*.31,.64),.061,'#443f34',.06,4)}
    if(wood&&abs(mid-c)>4){for(let n=0;n<3;n++){
     const X=mid+r(-1.21,1.21),Z=riverZ87(X)+s*(riverWidth87(X)+r(-.41,.58));
     tapered(X,.077,Z,.29,r(.17,.87),.18,.016,.02,n%2?'#7d963c':'#758545')
    }}
    if(r()<.43)flat(mid,.07,z+w*r(.17,.91)*s,r(.48,2.82),r(.057,.138),'#8ac5b0',.32)
   }
   if(!bridge||abs(mid-c)>3.18)propBounds(mid,z,v-x+.04,2*w,1.025)
  }
  if(bridge){footbridge87(c);if(wood)trailMarker87(c-4.18,riverZ87(c)-riverWidth87(c)-3.98,1,i===8?'MARSH':'PALMA')}
  if(wood){for(let s of [-1,1])for(let k=0;k<12;k++){
   const x=c-39+k*7.12+r(-1.4,1.4),z=riverZ87(x)+s*(riverWidth87(x)+r(5.7,7.62));
   if(abs(x-c)<6.75||solid(x,z,2.14)||i===8&&x>408)continue;
   groveTree87(x,z,k,r,r(5.32,9.68))
  }}
  tr();chunks.push({x:c,z:center(0),m:finishMesh()})
 }
 for(const [id,n,i,j,u,v,desc,biome,animal] of parkPins87){
  spot(id,n,i,j,u,j===0?riverZ87(center(i))-center(j):v,'life','♧',desc,true);Object.assign(L[id],{green87:{biome,animal},col:'#88d3aa'})
 }
}
function mapRiver87(ctx,s,big,cx,cz,w){
 if(abs(center(0)-cz)>w*.8+360)return;
 ctx.save();ctx.lineJoin='round';
 for(const [, ,i,j] of parkPins87)if(j!==0){const x=center(i),z=center(j);ctx.fillStyle='#34594a';ctx.fillRect(x-42,z-42,84,68);ctx.strokeStyle='#ad9f78';ctx.lineWidth=1.85;ctx.beginPath();ctx.arc(x,z,27,0,TAU);ctx.stroke()}
 ctx.beginPath();for(let x=road(-8)+11;x<454;x+=3)ctx.lineTo(x,riverZ87(x));
 for(const [color,r] of [['#467459',23],['#87a568',17],['#4aa3b2',11.1]]){ctx.lineWidth=Math.max(r,(r===11.1?1.98:3.06)/s);ctx.strokeStyle=color;ctx.stroke()}
 for(let i=-7;i<=8;i++){
  const x=road(i),z=riverZ87(x);ctx.fillStyle='#a7aeac';ctx.fillRect(x-9.7,z-12.5,19.4,25);ctx.fillStyle='#606775';ctx.fillRect(x-6.95,z-12.86,13.9,25.72);
  if(s>1.1&&(grove87(i)||i===8||i===-5||i===3)){ctx.fillStyle='#e1bb8b';ctx.fillRect(center(i)-2.34,riverZ87(center(i))-8.23,4.68,16.46)}
 }
 if(big&&s>.65&&s<2.31){ctx.fillStyle='#d8fcff';ctx.textAlign='center';ctx.font=`700 ${14/s}px Arial`;ctx.fillText('R Í O   P A L M A',center(-2),riverZ87(center(-2))+4/s)}ctx.restore()
}