// All landmarks are in world space. The cover, the rear-view from a car,
// walking and the cameras on a ride all see exactly the same structures.
const wheelHub={x:center(8)-8,z:center(4)-17,y:14.84,r:12.13};
function publicSquare(x,z,i,j){
 tr();flat(x,.013,z,93.45,93.45,'#bdb1a0');const park=publicLots.find(l=>l.i===i&&l.j===j);
 if(park){flat(x,.028,z,91,24,'#4c525d');flat(x,.027,z,8.5,93,'#515660')}
 const r=rng(774+i*52+j);for(const s of [-1,1])for(const t of [-1,1]){
  flat(x+s*29,.039,z+26*t,26.5,21.3,'#758b5a');tree3(x+s*28,z+26*t,7.7,r);tree3(x+s*38,z+32*t,5.3,r);lamp3(x+s*17,z+t*16.1,0)
 }
 if(i===4&&j===-7){
  tr(x,z-6);propBounds(0,0,28,19,14);cylinder(0,0,0,11.65,5.36,'#b4bbb3',24);cylinder(0,4.13,0,11.86,1.07,'#314766',24);cylinder(0,5.25,0,10.35,3.72,'#5886a2',24,9.39);cylinder(0,8.97,0,9.39,3.28,'#6d9bb8',24,7.32);cylinder(0,12.24,0,7.32,2.78,'#8fb0cd',24,3.52);cylinder(0,15,0,3.52,.48,'#afccdc',20,.33);
  link([0,11,4],[0,17.2,12.8],1.33,'#222d45',1.58,12);link([0,17.1,12.7],[0,17.6,13.4],1.78,'#6d8596',1.78,12);
  box(0,.04,11.48,4.1,3.15,.38,'#29354d');facadeType(0,4.58,11.9,'OBSERVATORY',8.6,.61);
  for(const s of [-1,1]){box(1.97*s,.25,11.71,.15,2.86,.12,'#ffd991',1);box(0,.05,12.52,6.3,.28,2.27,'#bcb7ad')}
  tr();streetBench(x+7,z+13,3.4,.75);streetBench(x-7,z+13,3.4,.75)
 }else if(i===-7&&j===-3){
  tr(x,z-4);propBounds(0,0,24,13,7);box(0,.014,0,24,1.1,13,'#51424f');box(0,1.105,0,24,.18,13,'#cf8d67');box(0,1.25,-6,24,6,.54,'#643858');
  for(const h of [2,4,6])box(0,h,-5.64,22,.13,.08,h===4?'#41e5d7':'#ff925e',1);
  for(const s of [-1,1]){box(11*s,1,5.14,.31,7,.31,'#353041');box(9*s,1.3,5.8,2,3.6,1,'#21273a');for(const u of [2,3.5])oval(9*s,u,6.34,.6,.6,.08,'#52637b',10)}
  box(0,7.92,0,26,.43,14,'#439497');box(0,7.32,6.8,24,1.2,.56,'#4e324c');facadeType(0,7.94,7.1,'MONARCH',12,.86,'#ffdb97',1);tr();flat(x,.031,z+9,24,9,'#926b66')
 }
}
function palmFan(x,z,height,tint){
 const rr=rng(Math.round(abs(x*130+z*590)));tr(x,z);propBounds(0,0,.59,.59,height);
 const bend=rr(-.72,.82);link([0,0,0],[bend*.27,height*.61,0],.31,'#563643',.2,8);link([bend*.27,height*.61,0],[bend,height,.2],.207,'#442b39',.135,7);
 for(let n=0;n<16;n++){
  let a=n*TAU/16+rr(-.1,.1),u=sin(a),v=cos(a),len=rr(2.7,5.3),arc=rr(.49,1.37),e=rr(-3,.6),h=(t,d=0,w=0)=>pt(bend+len*t*u+v*d,height+sin(t*PI)*arc+e*t+w,.2+v*len*t-u*d);
  for(let j=0;j<9;j++){const f=j/9,b=f+.11,width=Math.sin(f*PI)*.52+.032;for(const side of [-1,1])polygon([h(f),h(b),h(b+.045,width*side,-width*.74),h(f+.08,width*side,-width*.62)],tint,rr(.73,1.13))}
 }
 tr()
}
function cafeKiosk(x,z,a,text,tone){
 tr(x,z,a);propBounds(0,0,4.4,2.32,3.8);box(0,.06,0,4.36,1.06,2.37,tone);box(0,1.12,.23,4.45,.105,2.17,'#f4d3a8');box(0,1.1,-1.06,4.25,1.76,.17,'#61404a');
 for(let sign of [-1,1])box(sign*2.07,1.08,.84,.1,2,.1,'#f6ddbf');
 for(let n=0;n<9;n++){
  const u=(n-4)*.518,c=n%2?'#f1d4ae':tone;tapered(u,2.86,0,.535,.59,3,.52,.49,c);box(u,2.61,1.45,.516,.255,.12,c);box(u,2.48,1.44,.083,.095,.074,'#ffe6a6',1);
  if(n!==4){box(u,1.211,.83,.3,.15+n%3*.095,.31,'#803d45');box(u,1.35+n%3*.095,.83,.34,.04,.35,'#ffdb93')}
 }
 box(0,2.01,-.437,3.46,.64,.1,'#362e42');facadeType(0,2.34,-.355,text,2.96,.4,'#ffcc77',1);tr()
}
function venueStrings(x,z,y,length,a,count){
 tr(x,z,a);for(const s of [-1,1]){propBounds(s*length/2,0,.13,.13,y+.5);box(s*length/2,0,0,.11,y+.52,.11,'#483543')}
 const at=i=>[-length/2+i*length/count,y+.22-Math.sin(i*PI/count)*1.24,0];
 for(let n=0;n<count;n++){
  link(at(n),at(n+1),.024,'#453341',.024,4);const [u,h]=at(n);box(u,h-.18,0,.076,.18,.084,'#433645');box(u,h-.34,0,.145,.19,.154,n%3?'#ffd67e':'#fff7db',1)
 }tr()
}
function boardwalk(x,z){
 tr();flat(x,.033,z-13,85,47,'#aa7960');for(let n=-35;n<11;n+=1.1)flat(x,.037,z+n,85,.032,'#986957');
 const w=wheelHub;tr(w.x,w.z,-PI/2);propBounds(0,0,19,8.4,20);box(0,.055,0,18.8,1.1,8.1,'#604251');box(0,1.17,0,19.25,.21,8.2,'#e0bb86');
 for(let s of [-1,1]){
  for(let u of [-1,1]){link([s*7.91,1.1,3.2*u],[0,w.y,2.4*u],.46,'#664453',.34,7);link([s*7.91,1.1,3.52*u],[0,w.y,2.74*u],.077,'#ffca76',.078,5,1)}
  cylinder(s*8.7,1.3,3.72,.075,2.2,'#f5b875',7)
 }
 box(0,2.1,4.31,11.6,2.07,.43,'#3f4759');box(0,4.14,4.44,11.6,.14,.43,'#f38653',1);facadeType(0,3.13,4.57,'SUNWHEEL',9.83,1.29,'#ffdf95',1);tr();
 for(const [dx,dz,h] of [[42,-24,10.8],[39,4,9.4],[21,1.4,10.3],[27,-32,8.65],[-2,7,8.9],[-29,-32,12],[-25,5,10],[43,26,10.9]])palmFan(x+dx,z+dz,h,'#284c4c');
 cafeKiosk(x+22,z-26,0,'SODA','#dc6050');cafeKiosk(x+16.6,z-26,0,'SWEETS','#42999b');cafeKiosk(x+24,z+.1,PI,'COFFEE','#ca6454');
 venueStrings(x+32,z-11,5.85,28,PI/2,21);venueStrings(x+11,z-10,7.2,29,PI/2,18);
 for(let s of [-1,1]){tr(x+38.55,z-10+s*6.3);propBounds(0,0,1.4,1.3,8);box(0,.02,0,1.32,8.12,1.05,'#734554');box(.68,.18,0,.083,7.6,.38,'#ffd57a',1)}
 tr(x+38.55,z-10,-PI/2);box(0,7.67,0,14.2,1.95,1.15,'#5a3544');box(0,7.59,0,14.33,.12,1.3,'#ff9848',1);box(0,9.62,0,14.33,.11,1.3,'#ffc562',1);facadeType(0,8.65,.64,'PALMERA',11.9,1.24,'#ffe7a0',1);tr()
}
function streetLandmarks(i,j,x,z){
 if(i===8&&j===4)boardwalk(x,z);
 if(i===8&&j===5){
  const tones=['#d96158','#42989a','#c78c4b','#82557a'];tr();flat(x,.032,z,65,32,'#b69075');
  for(const s of [-1,1])for(let n=0;n<4;n++)cafeKiosk(x-18+12*n,z+s*9,s>0?PI:0,(s<0?['CITRUS','TACOS','GELATO','RICE']:['GRILL','VINYL','FRUIT','TEA'])[n],tones[n]);
  for(let b of [-6,0,6])venueStrings(x,z+b,4.62,52,0,37);
  for(let s of [-1,1])for(let a of [-1,1])palmFan(x+s*29,z+a*11,8.75,'#2b594c')
 }
 if(i===8&&j===2){tr(x,z);disc(0,.037,0,24,24,'#7d9c68',28);disc(0,.041,0,10,10,'#dac397',28);disc(0,.046,0,7.43,7.43,'#437fa0',28);propBounds(0,0,12,12,1);
  for(let n=0;n<12;n++){const a=TAU*n/12;link([0,.13,0],[cos(a)*3.71,2.61+.58*sin(n*1.68),sin(a)*3.71],1.25,n%3?'#eea69e':'#eed391',.082,6)}tr();
  for(let s of [-1,1])for(let b of [-1,1])for(let n=0;n<4;n++)tree3(x+s*(10+n*3),z+14*b,6.4+sin(n),rng(n*5+199))
 }
 if(i===7&&j===8){for(let s of [-1,1]){tr(x+s*8,z-5);propBounds(0,0,.1,.1,6);cylinder(0,.03,0,.064,6,'#a6aca6',6);box(.9,5.7,0,2.6,.62,.12,s===1?'#d95c47':'#218395');tr()}}
 for(const lot of publicLots)if(lot.i===i&&lot.j===j)lotMarkings(lot);
 tr()
}
const stallTint={access:'#569cfa',short:'#53cca2',ev:'#5be1bc',general:'#f3eedf'};
function lotMarkings(l){
 const {stalls,count,half,rate}=l.parking;tr(l.x,l.z);flat(0,.052,0,half*2,21.9,'#49505e');
 for(const b of stalls){const dx=b.x-l.x,dz=b.z-l.z,s=Math.sign(dz);flat(dx,.059,dz,3.6,6.14,'#404652');flat(dx,.067,s*4.18,3.7,.235,stallTint[b.zone]);for(const m of [-1,1])flat(dx+1.86*m,.064,dz,.079,6.18,'#eae5db');box(dx,.066,s*9.95,2.28,.095,.205,'#ccba92');if(b.zone!=='general'){flat(dx,.071,dz,1.56,1.56,stallTint[b.zone]);flat(dx,.077,dz,.25,1,'#f7f7e9');flat(dx,.078,dz,1,.25,'#f7f7e9')}}
 for(const s of [-1,1]){tr(l.x+l.parking.half*s,l.z-3.68,s*PI/2);propBounds(0,0,.19,.19,2.74);box(0,0,0,.122,2.64,.129,'#3d4155');box(0,1.32,0,1.35,1.69,.11,'#214d8b');for(const dir of [-1,1]){tr(l.x+l.parking.half*s,l.z-3.68,dir*PI/2);facadeType(0,2.44,.075,'P',.73,.82,'#ffffff',.9);facadeType(0,1.65,.08,rate?'METER':'FREE',1.13,.247,'#ffedaf',1)}}tr()
}
function ridingWheel(){const q=p?.q?.[0];return q?.live?.ride&&q.elapsed?q:null}
function turnWheel(q){q.total=16;q.live.ride=true;q.live.parts=['Going up','At the top','Returning to the platform']}
function spoke(angle){const b=wheelHub;return {x:b.x,z:b.z+sin(angle)*b.r,y:b.y-b.r*cos(angle)}}
function wheelMotion(){
 const h=wheelHub,q=ridingWheel(),phase=q?TAU*q.elapsed/q.total:worldTime*.115;
 tr(h.x,h.z,PI/2);const n=36;
 for(let j=0;j<n;j++){
  const a=j*TAU/n+phase,b=a+TAU/n,point=(u,r,s)=>[sin(u)*r,h.y-cos(u)*r,s];
  for(const side of [-1.42,1.42]){
   const color=j%3?'#66424d':'#9e6043';link(point(a,h.r,side),point(b,h.r,side),.16,color,.16,5);link(point(a,h.r-1.02,side),point(b,h.r-1.02,side),.099,'#80414d',.097,4);
   link(point(a,h.r,side),point(b,h.r-1.02,side),.071,'#994e41',.069,4);
   if(!(j%2))link([0,h.y,side],point(a,h.r-.21,side),.066,'#784352',.08,4);
   const v=point(a,h.r,side*1.12);box(v[0],v[1]-.1,v[2],.24,.27,.16,(j+Math.floor(worldTime*2))%4?'#ffdc7f':'#fffbd1',1)
  }
 }
 for(let j=0;j<12;j++){
  const a=j*TAU/12+phase,c=spoke(a),color=['#df5343','#29a597','#f4ac50','#884978'][j%4];
  tr(c.x,c.z,0,c.y);box(0,-1.23,0,2.21,.74,1.84,color);box(0,-.55,0,2.4,.125,1.93,'#ffe0a0',.69);
  for(let s of [-1,1]){box(s*.84,-.6,-.67,.069,1.21,.07,'#3d324a');box(s*.84,-.6,.67,.069,1.21,.07,'#3d324a')}
  box(0,.62,0,2.47,.16,2.07,color);box(0,.78,0,2.12,.1,1.8,'#f6d692');
  if(!j&&q){const companion=routineGuest();for(const [person,dx] of [[p,companion?-.42:0],[companion,.43]])if(person)humanoid(careLook(person),c.x+dx,c.z,PI,0,0,c.y-1.04,.94,'seat')}
 }
 tr(h.x,h.z,-PI/2);box(0,h.y-1.1,0,2.2,2.2,5,'#e38742');box(0,h.y-.47,2.51,.94,.94,.19,'#ffdc83',1);tr()
}
function publicMotion(){
 if(dist(p,wheelHub)<(glReady?192:72)&&visible(wheelHub,22))wheelMotion();
 const kite=L.kitePark;if(dist(p,kite)<95){tr(kite.x,kite.z);for(let n=0;n<4;n++){
  const x=n*6-11+sin(worldTime*.73+n)*2,y=12+n*2+sin(worldTime*.91+n),z=-14;link([n-2,.05,0],[x,y,z],.017,'#fff0d1',.018,3);
  polygon([pt(x,y+1,z),pt(x-1.1,y,z),pt(x,y-1.55,z)],'#f45648');polygon([pt(x,y+1,z),pt(x+1.1,y,z),pt(x,y-1.55,z)],n%2?'#ffda64':'#3eb7b7');link([x,y-1.55,z],[x+cos(worldTime+n),y-4,z+.7],.043,'#ffe1ae',.038,4)
 }tr()}
}
