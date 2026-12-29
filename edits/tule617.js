// 617 · Tule Flats: the first ground past the north fence. One county road
// loops out of two existing streets, round farmland, and back.
const FLATS617={x0:road(4)-30,x1:road(6)+30,z0:WORLD_MIN-318};
const at617=(u,v)=>({x:road(4)+u,z:road(EDGE)-v});
const FARM617={...at617(131,222),id:'',n:'Second Mortgage Farm',desc:'Farm stand · Pick your own'};
const marks617=[FARM617,{...at617(8,118),n:'Old Tule Road',id:'',desc:'County road · north loop'}];
const flats617=q=>!!q&&!q.lot&&q.z<WORLD_MIN&&q.z>=FLATS617.z0-1&&q.x>=FLATS617.x0-1&&q.x<=FLATS617.x1+1;
const open617=(k,pad=0)=>k>FLATS617.x0-pad&&k<FLATS617.x1+pad;
function edge617(x,z,ex,ez){
 const {x0,x1,z0}=FLATS617;
 if(x<x0||x>x1)return {nx:0,nz:1,depth:WORLD_MIN+ez-z,environment:true};
 if(z-ez<z0)return {nx:0,nz:1,depth:z0+ez-z,environment:true};
 if(x-ex<x0)return {nx:1,nz:0,depth:x0+ex-x,environment:true};
 if(x+ex>x1)return {nx:-1,nz:0,depth:x+ex-x1,environment:true};
 return null
}
const spine617=[];
function survey617(){
 if(spine617.length)return;
 const c=[[0,0],[0,34],[2,78],[14,122],[44,166],[92,192],[132,196],[172,192],[220,166],[250,122],[262,78],[264,34],[264,0]];
 for(let i=0;i<c.length-1;i++){
  const a=c[Math.max(0,i-1)],b=c[i],d=c[i+1],e=c[Math.min(i+2,c.length-1)],n=Math.ceil(Math.hypot(d[0]-b[0],d[1]-b[1])/3.6);
  for(let j=0;j<n;j++){
   const u=j/n,w=1-u,k=x=>mix(b[x],d[x],u*u*(3-2*u))+.5*u*w*((d[x]-a[x])*w-(e[x]-b[x])*u);
   spine617.push(at617(k(0),k(1)))
  }
 }
 spine617.push(at617(264,0));
 let s=0;spine617.forEach((q,i)=>{if(i)s+=dist(spine617[i-1],q);q.s=s});
 spine617.forEach((q,i)=>q.a=angle(spine617[i-1]||q,spine617[i+1]||q))
}
const near617=q=>{survey617();let k=0,d=1e9;spine617.forEach((t,i)=>{const r=(q.x-t.x)**2+(q.z-t.z)**2;if(r<d){d=r;k=i}});return k};
const yard617=q=>abs(q.x-FARM617.x)<27&&q.z<FARM617.z+11.5&&q.z>FARM617.z-58;
function frame617(q){
 const k=near617(q),t=spine617[k],yaw=q.a||0,cross=(q.x-t.x)*cos(t.a)+(q.z-t.z)*sin(t.a),back=cos(yaw-t.a)<0,a=t.a+(back?PI:0),on=dist(q,t)<9.5;
 return {juniper576:true,curve:marks617[1],d:mod(Math.round(a/(PI/2)),4),a,offset:on?(back?-cross:cross):12,along:on?Math.min(t.s,spine617.at(-1).s-t.s):0}
}
const place617=q=>yard617(q)?FARM617.n:frame617(q).along?'Old Tule Road':'Tule Flats';
const curb617=c=>!yard617(c)&&abs(frame617(c).offset)<4.2+CAR[c.type].w/2?{reason:'Blocking the traffic lane'}:{};
function route617(a,b){
 const from=flats617(a),to=flats617(b);if(!from&&!to)return null;
 if(dist(a,b)<30&&clearLine(a,b,.65))return [b];
 const i=from?near617(a):0,j=to?near617(b):0,lane=(x,y)=>{const l=[],h=Math.sign(y-x)||1;for(let n=x;n!==y;n+=h)l.push(coords(spine617[n]));l.push(coords(spine617[y]));return l};
 survey617();if(from&&to)return [...lane(i,j),b];
 let best=null,cost=Infinity;
 for(const k of [0,spine617.length-1]){
  const q=spine617[k],far=from?b:a,way=from?(route553(q,far)||gridRoute74(q,far)):(route553(far,q)||gridRoute74(far,q));if(!way)continue;
  const n=abs(q.s-spine617[from?i:j].s)+routeLen(from?q:a,from?b:q,way);
  if(n<cost){cost=n;best=from?[...lane(i,k),...way]:[...way,...lane(k,j),b]}
 }
 return best
}
// 629 · East and west these hills used to lie on top of the county ridge that
// was already there, burying its trees. They now rise only past it.
const own629=(q,z)=>abs(q.nx)<.02?1:easeBody(portion(WORLD_MIN-z,52,150));
// Hills on the three outer sides, one skin, so no gap shows sky underneath.
function hills617(r){
 const {x0,x1,z0}=FLATS617,ring=[],push=(x,z,nx,nz)=>ring.push({x,z,nx,nz});
 for(let z=WORLD_MIN+2;z>z0;z-=15)push(x0,z,-1,0);
 for(let i=0;i<=6;i++){const a=i*PI/12;push(x0,z0,-cos(a),-sin(a))}
 for(let x=x0+15;x<x1;x+=15)push(x,z0,0,-1);
 for(let i=0;i<=6;i++){const a=i*PI/12;push(x1,z0,sin(a),-cos(a))}
 for(let z=z0+15;z<WORLD_MIN+2;z+=15)push(x1,z,1,0);push(x1,WORLD_MIN+2,1,0);
 const depth=[0,4,12,25,44,70,105,150,205],V=(q,d)=>{
  const x=q.x+q.nx*d,z=q.z+q.nz*d,own=own629(q,z),h=own*(1-Math.exp(-d/34))*(17+6*sin(x*.021+z*.013)+4*cos(z*.043-x*.017))+easeBody(portion(d,40,150))*(15+13*sin(x*.017+1.3)+7*cos(x*.061+z*.05));
  return [x,-.2-.5*(1-own)+h*(1-easeBody(portion(d,158,205)))-(d>204?3:0),z]
 };
 const col=['#a49a5c','#8f9152','#7c8a4c','#6d814d','#5f7950','#607760','#66786d','#707b80'];
 for(let i=1;i<ring.length;i++){
  const a=ring[i-1],b=ring[i];
  for(let k=1;k<depth.length;k++){const A=V(a,depth[k-1]),B=V(b,depth[k-1]),C=V(b,depth[k]),D=V(a,depth[k]);polygon([A,B,C],col[k-1],r(.93,1.04));polygon([A,C,D],col[k-1],r(.9,1.03))}
  if(i%2){const d=r(9,62),[x,y,z]=V(a,d),h=r(4,8.5);if(own629(a,z)<.5)continue;cylinder(x,y-.8,z,.17,h*.55+.8,'#5f4a39',5,.12);for(const [n,w] of [[.44,.72],[.72,.5]])tapered(x,y+h*n-.2,z,h*w,h*.36,h*w*.92,h*w*.6,h*w*.55,n>.5?'#6f8a4b':'#56743f')}
  if(i%8===0){tr();chunks.push({x:b.x+b.nx*60,z:b.z+b.nz*60,m:finishMesh()})}
 }
 tr();chunks.push({x:x1+60,z:WORLD_MIN-40,m:finishMesh()})
}
function build617(){
 survey617();const r=rng(617204),{x0,x1,z0}=FLATS617,store=(u,v)=>{tr();chunks.push({...at617(u,v),m:finishMesh()})},road0=road(4),z9=road(EDGE);
 tr();hills617(r);
 const box617=(u,v,w,d,y,c)=>{const q=at617(u,v);flat(q.x,y,q.z,w,d,c)};
 // Ground in tiles that can be culled; fields inside the loop, a yard above.
 for(let x=x0;x<x1-1;x+=81)for(let z=WORLD_MIN;z>z0+1;z-=79.5){tr();flat(x+40.5,-.13,z-39.75,81.1,79.6,'#989758');for(let k=0;k<9;k++){const X=x+r(4,77),Z=z-r(4,76),q={x:X,z:Z};if(dist(q,spine617[near617(q)])<9||yard617(q))continue;tapered(X,-.12,Z,r(.5,1.5),r(.2,.65),r(.4,1.2),.2,.2,pickSeed(r,['#a39f5c','#7f8a48','#b0a266']))}chunks.push({x:x+40,z:z-40,m:finishMesh()})}
 for(let i=1;i<spine617.length;i++){
  const a=spine617[i-1],b=spine617[i],E=(q,n,y)=>{const t=off553(q,n);return [t.x,y,t.z]},S=(u,n,y,c,g=0)=>quad(E(a,u,y),E(b,u,y),E(b,n,y),E(a,n,y),c,1,g);
  S(-5.7,5.7,-.085,'#a8946c');S(-4.2,4.2,-.034,'#4a4850');for(const k of [-1,1])S(k*3.83,k*3.94,-.006,'#efe6d4',.12);
  if(i%3)for(const k of [-1,1])S(k*.07,k*.16,-.004,'#e2b355',.1);
  if(i%7===3)for(const k of [-1,1]){const q=off553(a,k*6.6);if(yard617(q))continue;box(q.x,-.1,q.z,.13,1.18,.13,'#7a654f')}
  if(i%22===21||i===spine617.length-1){tr();chunks.push({...coords(spine617[Math.max(0,i-10)]),m:finishMesh()})}
 }
 // Rows of lettuce, corn and strawberries. Corn is tall enough to hide in.
 const crops=[[58,52,64,58,'#6f9a4a','#8db45a',.34],[140,60,62,74,'#5f8f45','#d8c25a',1.9],[212,56,46,50,'#7aa251','#9cc268',.32],[104,132,74,44,'#6d9650','#8fb45f',.36],[182,130,56,42,'#588a44','#d6bd55',1.9]];
 for(const [u,v,w,d,c,tip,h] of crops){
  box617(u,v,w+3,d+3,-.075,'#7d6247');const step=h>1?1.9:1.5;
  for(let x=-w/2;x<=w/2;x+=step){const q=at617(u+x,v);box(q.x,-.07,q.z,.62,.13,d,'#6a5139');for(let z=-d/2+1.4;z<d/2;z+=h>1?2.3:3.1){const Z=q.z+z+r(-.4,.4);if(h>1){tapered(q.x,0,Z,.95,h*r(.82,1.1),1.7,.42,.8,c);box(q.x,h*.92,Z,.1,.44,.1,tip)}else tapered(q.x,.03,Z,.8,h,1.9,.4,1.2,x%3<1.5?c:tip)}}
  store(u,v)
 }
 tr();yardBuild617(r);store(131,250);
 for(const [k,dir] of [[7,1],[spine617.length-8,-1]]){const a=spine617[k];sign553(off553(a,dir*7),dir>0?a.a:a.a+PI,'OLD TULE RD','FARM STAND   ↑')}
 store(0,30)
}
function yardBuild617(r){
 const P=(u,v)=>at617(u,v),gravel=(u,v,w,d,c='#a99a80')=>{const q=P(u,v);flat(q.x,-.05,q.z,w,d,c)};
 gravel(131,221,58,34);gravel(131,204,16,16);gravel(100,248,14,26);gravel(164,250,10,30);
 // Barn. Paint is fresh on the side the bank can see from the road.
 let q=P(96,266);tr(q.x,q.z);box(0,-.1,0,17,5.4,12.5,'#a5402f');
 for(const s of [-1,1]){quad(pt(-9,5.1,s*6.9),pt(9,5.1,s*6.9),pt(9,9,0),pt(-9,9,0),'#5b4a47');polygon([pt(s*8.5,5.3,-6.25),pt(s*8.5,5.3,6.25),pt(s*8.5,8.85,0)],'#97392b')}
 box(0,-.06,6.32,5.2,4.1,.14,'#7c2f24');for(const s of [-1,1]){box(s*2.62,-.06,6.42,.2,4.2,.12,'#efe5d2');link([s*2.5,.1,6.44],[0,3.9,6.44],.07,'#efe5d2',.07,4)}box(0,4.05,6.42,5.5,.2,.12,'#efe5d2');
 facadeType(0,4.68,6.47,'SECOND MORTGAGE FARM',9.6,.5,'#fff0d4',.2);facadeType(5.6,3.7,6.47,'REFINANCED 2009, 2021',4.4,.27,'#ffdf9f',.15);tr();addSolid(q.x,q.z,17,12.6,8.5,'scenery');
 // Farmhouse with the porch light the insurance asks for.
 q=P(166,276);tr(q.x,q.z);box(0,-.1,0,11,3.5,8.4,'#ece0c6');for(const s of [-1,1])quad(pt(-6,3.3,s*4.9),pt(6,3.3,s*4.9),pt(6,6,0),pt(-6,6,0),'#6a7470');for(const s of [-1,1])polygon([pt(s*5.5,3.35,-4.2),pt(s*5.5,3.35,4.2),pt(s*5.5,5.85,0)],'#dccfb3');
 box(0,.02,5.1,10,.24,2.2,'#a98a66');box(0,2.75,5.2,10.3,.16,2.4,'#6a7470');for(const x of [-4.8,-1.7,1.7,4.8])box(x,.2,6.1,.16,2.6,.16,'#f5ecd9');box(0,.1,4.24,1.1,2.1,.08,'#7a4334');for(const x of [-3.2,3.2]){box(x,1.05,4.24,1.5,1.25,.08,'#445a66',.12);box(x,.92,4.3,1.7,.12,.14,'#f5ecd9')}tr();addSolid(q.x,q.z-.6,11,10.6,5.6,'scenery');
 // Stand by the road, crates in front, prices on the board.
 q=P(131,214);tr(q.x,q.z);for(const x of [-3.4,3.4])for(const z of [-1.5,1.5])box(x,-.05,z,.15,2.75,.15,'#8a6a4c');quad(pt(-3.9,2.5,2.2),pt(3.9,2.5,2.2),pt(3.9,3,-2),pt(-3.9,3,-2),'#3f7a58');for(let i=-3;i<=3;i+=2)quad(pt(i*.56-.28,2.52,2.21),pt(i*.56+.28,2.52,2.21),pt(i*.56+.28,3.02,-2),pt(i*.56-.28,3.02,-2),'#f1e6cd');
 box(0,-.05,.7,6.4,.95,.85,'#a07c56');for(let i=0;i<6;i++){box(-2.65+i*1.06,.88,.74,.94,.22,.74,'#c09a6a');for(let k=0;k<5;k++)oval(-2.95+i*1.06+(k%3)*.3,1.13,.58+(k>2?.3:0),.13,.12,.13,['#c9403a','#d8792f','#6f9a43','#c23f58','#e0c14e','#7d9d49'][i],6)}
 box(4.7,-.05,.4,.12,1.9,.12,'#6b5443');box(4.7,1.2,.48,1.9,1.15,.08,'#28332f');facadeType(4.7,2.12,.54,'STRAWBERRIES',1.6,.19,'#fff3da',.2);facadeType(4.7,1.83,.54,'EGGS · CHILES',1.5,.17,'#ffd58f',.2);facadeType(4.7,1.54,.54,'CARD FEE 4%',1.3,.15,'#f0a08a',.2);tr();addSolid(q.x,q.z+.5,6.6,1.2,1.1,'scenery');
 // Goat pen, water tank, windmill, bales.
 q=P(74,232);const pen=(dx,dz,w,d)=>{for(const y of [.35,.75,1.1])box(q.x+dx,y,q.z+dz,w,.1,d,'#9a7d5c');addSolid(q.x+dx,q.z+dz,w,d,1.15,'scenery')};
 pen(0,-9,24,.12);pen(0,9,24,.12);pen(-12,0,.12,18);pen(12,0,.12,18);for(let i=-3;i<=3;i++)for(const s of [-1,1])box(q.x+i*4,-.1,q.z+s*9,.17,1.4,.17,'#7f6549');flat(q.x,-.06,q.z,23.8,17.8,'#97805a');
 tr(q.x-6,q.z-5);box(0,-.05,0,5,2.1,3.4,'#a5402f');box(0,2,0,5.6,.2,4,'#5b4a47');box(0,0,1.73,2.2,1.6,.06,'#3b2a26');tr();
 q=P(206,232);tr(q.x,q.z);cylinder(0,2.4,0,2.1,3.2,'#9fb0b2',14,2.1);cylinder(0,5.6,0,2.2,.9,'#7d9093',14,.3);for(const [x,z] of [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])box(x,-.1,z,.2,2.6,.2,'#6d7476');tr();addSolid(q.x,q.z,3.4,3.4,2.4,'scenery');
 for(const [u,v] of [[112,252],[115,252.4],[113.5,254.6],[150,238]]){const b=P(u,v);tr(b.x,b.z,.4);link([-.8,.72,0],[.8,.72,0],.74,'#d7b566',.74,11);tr();addSolid(b.x,b.z,1.7,1.6,1.4,'scenery')}
 // Pick-your-own rows, and six beds anybody can rent.
 q=P(228,250);flat(q.x,-.06,q.z,40,44,'#7d6247');for(let i=0;i<13;i++){const x=q.x-18+i*3;box(x,-.06,q.z,1.1,.24,42,'#3b3a40');for(let k=0;k<17;k++){const z=q.z-20+k*2.5+r(-.3,.3);tapered(x,.16,z,.82,.34,.95,.5,.6,'#4f8a41');if(k%2)oval(x+r(-.3,.3),.42,z+r(-.3,.3),.075,.09,.075,'#d23a3c',6)}}
 for(let i=0;i<6;i++){const b=bed618(i);box(b.x,-.06,b.z,2.1,.34,6.2,'#8a6a4c');box(b.x,.24,b.z,1.86,.06,5.96,'#5b4431')}
}
function map617(g,s,big,x,z,span){
 if(z-span*.8>WORLD_MIN||x-span*.8>FLATS617.x1||x+span*.8<FLATS617.x0)return;survey617();
 const {x0,x1,z0}=FLATS617;g.save();g.fillStyle=big?'#5d6741':'#4a5438';g.fillRect(x0,z0,x1-x0,WORLD_MIN-z0);g.fillStyle='#7c7248';for(const [u,v,w,d] of [[58,52,64,58],[140,60,62,74],[212,56,46,50],[104,132,74,44],[182,130,56,42],[228,250,40,44]]){const q=at617(u,v);g.fillRect(q.x-w/2,q.z-d/2,w,d)}
 g.beginPath();for(const q of spine617)g.lineTo(q.x,q.z);g.strokeStyle='#2b2f2c';g.lineWidth=Math.max(11,4/s);g.stroke();g.strokeStyle=big?'#e6d4aa':'#c7b490';g.lineWidth=Math.max(7,1.8/s);g.stroke();
 g.fillStyle='#e08a45';g.beginPath();g.arc(FARM617.x,FARM617.z,Math.max(4,4.5/s),0,TAU);g.fill();
 if(big&&mapGroup==='all'){g.font='bold '+Math.max(10,11.5/s)+'px City,system-ui';g.fillStyle='#fff3dc';g.strokeStyle='#2c3320';g.lineWidth=3/s;g.lineJoin='round';g.strokeText('Second Mortgage Farm',FARM617.x+8/s,FARM617.z+4/s);g.fillText('Second Mortgage Farm',FARM617.x+8/s,FARM617.z+4/s)}
 g.restore()
}
function pick617(m,q){
 if(mapGroup!=='all'||q.z>WORLD_MIN+10)return false;
 const t=marks617.find(t=>dist(t,q)<Math.max(15,13/m.s)||t===FARM617&&q.x>t.x&&q.x<t.x+120/m.s&&abs(q.z-t.z)<11/m.s);if(!t)return false;
 mapPick=t;redraw(true);revealChoice();return true
}
