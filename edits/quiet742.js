// Only the explicit, consensual adult routine is staged. It has no uncensored
// pose or mode. Keep a real room in view, with an opaque screen in the room.
function space742(a){
 return !!(a&&pairAllowed742(a)&&[homeId(),'motel','mariner'].includes(p.lot)&&p.lot===a.lot&&!G.access?.forced&&!guests.some(b=>!b.gone&&b!==a)&&!people().some(b=>b!==p&&b!==a&&b.lot===p.lot)&&!G.party&&!p.ward&&!p.seated&&!a.seated&&a.bio.battery>=35&&a.bio.stress<=55)
}
function mark742(a,label){
 const q=p.q[0];if(q?.label!==label||q.partner!==a.id||!space742(a))return;
 const bed=closestFixture(['bed','bed2','sofa']),at=bed?furnPos(bed):p;
 // Place the screen in front of the bed and look inward, away from walls.
 const x=cl(at.x,-3.47,3.47),z=cl(at.z,-2.83,2.83),side=z>0?-1:1;
 q.quiet742={x,z,side};q.total=6.4
}
function private742(){const q=p?.q?.[0];return !watching&&q?.quiet742&&q.elapsed>0&&q.where===p.lot?q:null}
function lens742(q){
 const {x,z,side}=q.quiet742,drift=calm95.matches?0:sin(q.elapsed*.46)*.22;
 const dx=-side*(1.28+drift),dz=4.5*side,r=Math.hypot(dx,dz);
 camera({x:x-side*.44,y:1.31,z:z+side*.93},Math.atan2(dx,dz),Math.atan2(.42,r),Math.hypot(.42,r),cl(1.27*W/H,.59,1.73))
}
function curtain742(q){
 const {x,z,side}=q.quiet742,t=q.elapsed,dim=calm95.matches?0:sin(t*.81),m=side===1?0:PI;
 // The pair are neutral, still silhouettes behind a closed, floor-to-ceiling
 // drape. Non-WebGL paths omit the pair entirely. No alternate camera.
 if(glReady&&p.f.age>=18&&routineGuest()?.f.age>=18&&p.lot===q.where){
  for(const [a,s] of [[p,-1],[routineGuest(),1]]){
   const pose={x:x+s*.42,y:0,z,a:m,t,kind:'listen',move:0,tilt:0,roll:0,bend:0,drop:0,privacy304:1,cover285:2,base334:2};
   humanoid({...a.f,private123:true},pose.x,z,m,0,0,0,1,'listen',false,pose)
  }
 }
 tr(x,z,m);
 const gold='#cc9c67',wood='#65433e';
 box(0,0,1.16,3.66,3.08,.107,'#344351');
 box(0,2.87,1.24,3.99,.107,.142,gold,.25);
 for(let i=-9;i<=9;i++){
  const wave=(calm95.matches?0:.011*sin(i*.63+t*.81));
  box(i*.19,.016,1.222+wave,.197,2.87,.093+(i%2?.04:0),i%2?'#596c72':'#4b616c');
  box(i*.19,.156,1.299+wave,.196,.044,.026,'#caad92')
 }
 for(const s of [-1,1]){box(s*1.87,.006,1.18,.12,2.99,.145,wood);box(s*1.83,.017,.35,.125,2.85,1.72,'#43606d')}
 // A bedside lamp, a ticking clock and moving leaves carry the passage of time.
 tr(x-side*2.24,z+side*1.53,m);box(0,.024,0,1.19,.72,.683,wood);box(0,.73,0,1.29,.073,.77,'#c49a71');
 cylinder(-.27,.802,0,.14,.05,gold,10);cylinder(-.27,.852,0,.031,.53,gold,9);cylinder(-.27,1.19,0,.265,.41,'#ffd18f',12,.191,.69+dim*.05);
 box(.09,.826,.21,.295,.295,.093,'#dda865');box(.09,.846,.266,.242,.252,.021,'#e5ddbf');link([.09,.96,.283],[.09+.097*sin(t),.96+.097*cos(t),.283],.013,wood,.012,4);
 cylinder(.36,.806,-.091,.159,.287,'#c07862',8,.202);
 for(let i=0;i<6;i++){const phase=i*2.09,ex=.36+.222*cos(phase)+dim*.021,ey=1.38+i*.087;link([.36,1.06,-.09],[ex,ey,.06*sin(phase)],.016,'#455d47',.013,4);oval(ex,ey,.06*sin(phase),.111,.142,.072,i%2?'#668963':'#51776b',7)}tr()
}
