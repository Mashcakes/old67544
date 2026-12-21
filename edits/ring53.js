// Temporary sports presentation, using the normal low-poly rig and the
// same score clock as the on-screen calls. No change to room coordinates.
let glovePose53=null;
function clubHands53(s,e,h,bob,wide){
 const {reach,cover,rest,lead}=glovePose53,t=s===lead?reach:0;
 e[0]=s*wide*(.296-.079*t);e[1]=1.079+bob+.109*t+.075*cover-.112*rest;e[2]=-.112-.262*t;
 h[0]=s*(.18-.081*t-.056*cover)*wide;h[1]=1.356+bob-.123*t+.121*cover-.245*rest;h[2]=-.359-.366*t+.044*rest
}
function glove53(e,h){
 const col=glovePose53.col,t=e.map((n,i)=>mix(n,h[i],.66));
 link(t,h,.096,'#e9e6d9',.089,7);oval(h[0],h[1],h[2]-.023,.108,.133,.115,col,7)
}
function clubRoom53(){
 tr();flat(0,-.49,0,28,28,'#493a42');box(0,-.5,0,7,.48,6.8,'#203653');flat(0,0,0,6.9,6.7,'#466684');
 for(const [i,r] of [1.24,1.192,1.03,1,.33].entries())disc(0,.006+i*.002,0,r,r,i%2?'#466684':'#9db2ba',32);
 for(const s of [-1,1]){
  flat(s*2.79,.01,0,.056,5.61,'#abc5c9');flat(0,.01,s*2.8,5.61,.056,'#abc5c9');
  box(s*7.9,-.5,0,.3,7.4,18,'#3b3c50');
  for(const j of [-1,1]){box(s*3.17,0,j*3.1,.242,1.5,.24,s===1?'#b84139':'#2670af');box(s*3.17,1.5,j*3.1,.26,.047,.26,'#ebcf9b')}
  for(const [i,c] of ['#243351','#e7dbbd','#b4423c'].entries()){const y=.47+.339*i;
   link([3.17*s,y,-3.06],[3.17*s,y,3.08],.025,c,.025,6);
   if(s===-1)link([-3.17,y,-3.1],[3.17,y,-3.1],.024,c,.024,6)
  }
  for(let j=0;j<4;j++){box(0,-.51+j*.315,-4.16-j*.67,14,.305+j*.048,.66,'#6b5250');box(0,-.21+j*.351,-4.12-j*.67,14,.085,.66,j%2?'#995139':'#90624a')}
 }
 box(0,-.52,-7.37,17.2,8,.4,'#524451');box(0,-.52,-7.12,17.2,2.69,.14,'#2f374b');box(0,2.18,-7.14,17.2,.15,.14,'#cf7848');
 for(let i=-3;i<=3;i++){
  const x=2.2*i;box(x,2.51,-7.08,1.91,2.84,.14,'#283143');
  for(const j of [-1,1])for(let k=0;k<3;k++)box(x+j*.444,2.63+k*.875,-6.995,.832,.781,.044,['#efa675','#efbe8f','#a59da5'][k],.37);
  box(x,5.42,-6.9,2.07,.081,.22,'#272d40');box(x,5.56,-6.85,1.71,.062,.12,'#fff5bf',1)
 }
 for(const s of [-1,1]){
  box(4.3*s,1.76,-6.86,1.23,3.87,.07,s===1?'#b04242':'#2367a4');
  for(let i=0;i<3;i++)box(4.3*s,2.08+.38*i,-6.81,1.23,.135,.035,'#f1dfbb');
  for(let j=0;j<3;j++){const x=s*(4.5+j*.99);link([x,5.7,-4.34],[x,2.12,-4.34],.017,'#14191f');cylinder(x,.12,-4.34,.296,2.03,j%2?'#713438':'#222939',9);cylinder(x,1.55,-4.34,.3,.09,'#f1dfbb',9)}
 }
}
function drawRing53(b){
 const u=b.u,at=(b.beat+u)/9,raw=b.result||b.pending;
 const pulse=Math.sin(Math.PI*portion(u,.583,.959))**2,wind=Math.sin(Math.PI*portion(u,.11,.942)),sway=sin(at*9.2)*.275;
 const ratio=W/H,wide=cl(.931/ratio,1,1.92),side=b.focus?.47:.082;
 const len=(b.focus?3.55:4.49)*wide*(H<500?1.23:1),yaw=side+.079*sin(at*6.14);
 camera({x:sway,y:.8-Math.min(.34,Math.max(0,.86-ratio)),z:-.05},yaw,.136+.038*sin(at*8.51),len,1.87);
 lightState();lit=[1.12,1.022,.95];night=.06;farPlane=90;fog=[.21,.16,.26];markers=[];
 sky2.setTransform(1,0,0,1,0,0);sky2.fillStyle='#212733';sky2.fillRect(0,0,sky.width,sky.height);
 clubRoom53();
 for(let i=0;i<2;i++){
  const dir=i?-1:1,call=i?raw.plan:raw.call??(u>.58?2:null),tag=call===0,rest=call===2?wind:0,cover=call===1?wind:0;
  const t=worldTime*6.81+2*i,reach=tag?pulse:0,scored=b.result?.point===1-i?pulse:0;
  const x=sway-dir*(.834-.13*wind-.25*reach+.059*rest+.085*scored),z=dir*.102*sin(4*at)+.034*cos(t*.72);
  const f=b.faces[i],motion=.108+wind*.29,angle=dir*PI/2+.062*cos(t*.33);
  glovePose53={col:b.colors[i],reach,cover,rest,lead:(b.beat+i)%2?-1:1};
  tr();disc(x,.023,z,.36*f.height,.265,'#304058',12);
  humanoid(f,x,z,angle,t,motion,.026,1,'round53',false)
 }
 glovePose53=null;tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)
}