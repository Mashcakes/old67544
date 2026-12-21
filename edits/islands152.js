function buildEnd152(l){
 const {x,z,end152:side,name}=l,a=side===1?0:PI;
 tr(x,z,a);flat(0,.027,0,15.76,SPAN-22,'#7c955e');
 for(const s of [-1,1]){
  flat(s*6.48,.043,-28.4,2.66,35.47,'#c1b6a4');
  flat(s*4.73,.051,-29,.28,34.2,'#e0d8c5');
  for(let k=0;k<7;k++)flat(s*6.53,.048,-44+k*4,2.55,.055,'#928a80')
 }
 flat(0,.05,-29,9.3,34.33,'#56565c');
 disc(0,.052,-11.6,7.81,7.81,'#d8d1c3',22);disc(0,.058,-11.6,7.46,7.46,'#53555b',22);
 ring(0,.061,-11.6,.34,.104,'#33343e',10,0);
 for(const s of [-1,1])flat(s*.14,.06,-42.22,.103,7.36,'#ffd47e');
 // Filtered end: the return loop opens onto a walking path, not asphalt.
 for(let k=0;k<16;k++){
  const p=(n,w)=>pt(w+1.86*sin(n*PI/8),.052,-3.84+n*3.095);
  quad(p(k,-1.48),p(k,1.48),p(k+1,1.48),p(k+1,-1.48),'#c9b99c')
 }
 flat(0,.055,14,15.7,2.86,'#cbb89d');
 for(const zz of [-3.38,40.69])for(const k of [-3,-2,-1,0,1,2,3]){
  const u=k*2.04;cylinder(u,.01,zz,.114,.94,'#31404a',6,.092);cylinder(u,.72,zz,.118,.113,'#efc168',6);propBounds(u,zz,.217,.217,.95)
 }
 for(const s of [-1,1]){
  const tx=5.27*s,tz=s<0?6.7:26;
  cylinder(tx,.04,tz,.205,3.86,'#815942',7,.146);propBounds(tx,tz,.4,.4,3.8);
  for(let j=0;j<3;j++)oval(tx+.84*cos(j*2.25),3.39+j*.646,tz+.95*sin(j*2.25),1.68,1.28,1.82,['#4d7948','#628a50','#83a857'][j],6);
  const t=s<0?28:7;tr(x+tx*side,z+t*side,a+s*PI/2);streetBench(0,0,2.75,.74,-1);planted(0,-.98,3.63,'#886c60',true);tr(x,z,a)
 }
 // Sign just inside the curb, facing the entering driver.
 tr(x-5.18*side,z-34.92*side,a+PI);box(0,.058,0,.098,2.89,.096,'#5d6560');propBounds(0,0,.108,.108,2.87);
 for(const [w,h,c] of [[.86,.064,'#282d32'],[.802,.083,'#edaf38']])polygon([pt(0,2.19+w,h),pt(w,2.19,h),pt(0,2.19-w,h),pt(-w,2.19,h)],c,1,.38);
 for(const [n,k] of [['DEAD',2.327],['END',2.075]])facadeType(0,k,.102,n,.863,.197,'#242934',.18);
 box(0,3.048,0,2.8,.444,.072,'#185b52');facadeType(0,3.276,.065,name.toUpperCase(),2.56,.247,'#fff6df',.64);
 tr();chunks.push({x,z,m:finishMesh()})
}
function endMap152(g,x,z,side,s,name){
 g.save();g.translate(x,z);if(side<0)g.rotate(PI);
 g.fillStyle='#4d775e';g.fillRect(-8.8,-SPAN*.5+9,17.6,SPAN-18);
 g.fillStyle='#828b9b';g.fillRect(-5,-SPAN*.5+6,10,SPAN*.5-17);g.beginPath();g.arc(0,-11.6,7.7,0,TAU);g.fill();
 if(s>.73){g.strokeStyle='#cfcb96';g.lineWidth=2;g.beginPath();for(let k=0;k<=16;k++)g.lineTo(1.86*sin(k*PI/8),-3.84+3.095*k);g.stroke()}
 g.restore();if(s>2.15){g.save();g.translate(x,z);g.rotate(-PI/2);g.scale(1/s,1/s);g.fillStyle='#ecf6ee';g.font='600 16px Arial';g.textAlign='center';g.fillText(name,0,5);g.restore()}
}
function cycleLane152(i,j,v,s){
 painted152.add(key94(i,j,v));const x=s*5.84,c='#e2ecda';
 for(const z of [-23,24]){
  const p=(a,b)=>pt(x+a,-.008,z-s*b);
  for(const t of [-1,1])ring(x,-.013,z+t*.69,.346,.078,c,9,.112);
  for(const [a,b,A,B] of [[0,-.69,-.39,-.27],[-.39,-.27,0,.21],[0,.21,0,-.69],[-.39,-.27,-.47,-.54],[-.34,-.57,-.62,-.49],[-.34,-.27,-.34,.52],[-.55,.46,0,.69]]){
   const dx=(A-a)*.05,dz=(B-b)*.05,len=.038/Math.hypot(dx,dz),u=dz*len,t=-dx*len;
   quad(p(a+u,b+t),p(a-u,b-t),p(A-u,B-t),p(A+u,B+t),c,1,.115)
  }
  paintArrow104((u,t)=>p(u,t+2.7),.62,c)
 }
}
function mast152(x,z,i,j){
 signals147.add(i*64+j);trafficHeads.push({mast152:true,i,j,x,z});
 for(let d=0;d<4;d++){
  const a=d*PI/2;tr(x,z,a);
  const u=7.924,k=-8.023;
  propBounds(u,k,.18,.18,6.7);cylinder(u,.011,k,.136,6.566,'#3b474f',7,.077);
  cylinder(u,.008,k,.236,.531,'#666f71',7,.167);
  box(5.236,6.39,k,5.53,.187,.182,'#38474e');
  link([5.37,6.48,k],[u,5.93,k],.044,'#434f4d',.063,5);
  box(2.971,4.849,k,.683,1.6,.319,'#151e24');
  for(let n=0;n<3;n++){
   const h=6.127-n*.483;box(2.97,h-.177,k+.179,.358,.355,.07,'#423833');box(2.97,h+.185,k+.196,.49,.058,.37,'#14222e')
  }
  box(4.516,5.027,k,1.36,1.278,.12,'#283339');box(4.516,5.076,k+.067,1.264,1.186,.034,'#efeedc');
  facadeType(4.516,5.91,k+.102,'NO TURN',1.106,.248,'#1c2021',.34);facadeType(4.516,5.473,k+.102,'ON RED',1.052,.25,'#24272b',.3);
  // Opposing crosswalk with a buff warning pad at each accessible ramp.
  flat(7.79,.024,-9.415,.63,2.46,'#e4b159');for(let n=-2;n<=2;n++)flat(7.8,.033,-9.415+n*.428,.476,.061,'#b37b39');
 }
 tr()
}
function activeMast152(q){
 const red='#ff523c',amber='#ffbf41',green='#35f5a1';
 for(let d=0;d<4;d++){
  const lamp=signalColor(q.i,q.j,d%2);tr(q.x,q.z,d*PI/2);
  oval(2.97,6.126-lamp*.483,-7.767,.173,.173,.052,lamp===0?red:lamp===1?amber:green,6,1)
 }tr()
}