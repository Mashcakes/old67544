function available581(wanted){
 const rooms=roomFurniture().filter(f=>f.prop==='fit'&&stationAvailable(f)&&!reserved(f));
 const cost=f=>f===wanted?-1:dist(p,furnPos(f));
 return rooms.sort((a,b)=>cost(a)-cost(b)).find(f=>{
  const front=fixturePoint(f,0,TILE);
  return !people().some(a=>a!==p&&a.lot===p.lot&&!a.ride&&dist(a,front)<.55)&&!!toFloor314(p,front)
 })
}
// Only cross a threshold while the curtain is fully drawn back. During
// the clothes phase both the actor and the folded outfit stay inside.
function state581(q){
 const b=q.booth581,t=q.elapsed,r=Math.min(t,q.total-t)/b.edge;
 const out=t>q.total*.5,inside=r>=1;
 const open=easeBody(portion(r,0,.19))*(1-easeBody(portion(r,.763,1)));
 const step=cl((r-.19)/.573,0,1),k=step*step*(3-2*step);
 return {inside,out,open,step,k,u:cl((t-b.edge)/b.span,0,1)}
}
function walk581(a,q,prev){
 const v=state581(q),b=q.booth581,f=q.station,pt=fixturePoint(f,0,mix(TILE,-.024,v.k));
 const d=dist(a,pt);a.x=pt.x;a.z=pt.z;
 const face=f.r*PI/2+PI*easeBody(portion(v.u,.77,.992));
 if(b.cancel)a.a+=cl(ad(a.a,f.r*PI/2+PI),-8*(q.elapsed-prev),8*(q.elapsed-prev));else a.a=face;
 if(d>0&&q.elapsed<q.total)phase458(d);
 if(q.elapsed>prev&&!b.cancel&&q.elapsed<q.total){
  const u=(prev-b.edge)/b.span;
  if(prev<b.edge*.08&&q.elapsed>=b.edge*.08||prev<q.total-b.edge*.96&&q.elapsed>=q.total-b.edge*.96)Sound.fixture459(a,q,'cloth');
  if(v.inside)routineCue123(q,u,v.u,a)
 }
}
function pose581(a,q){
 const {inside,u,step,out}=state581(q),f=q.station,b=q.booth581;
 const m={x:a.x,z:a.z,y:0,a:a.a,kind:inside?'styleUp':'',action:'styleUp',u,t:inside?u*b.span:walkPhase/9,
  beat:sin(PI*6*u),ease:inside?1:0,sit:0,drop:0,bend:0,tilt:0,roll:0,eyesShut:false,other:false,f,
  move:inside?0:.8*Math.sin(PI*step),after334:out&&!b.cancel};
 if(inside&&!b.cancel)m.cover285=coverage285(q,m,a);
 return m
}
function changingRoom581(f,w,studio){
 const q=!studio&&p.q[0],active=q&&q.station===f&&q.booth581&&q.elapsed;
 const open=active?state581(q).open:0,half=w*.5,wood='#503943',trim='#d8ac73',side=f.i<5?1:-1;
 // The surrounding walls remain solid for navigation. The front alone
 // opens, and only for the actor who holds this fitting-room reservation.
 box(0,.028,0,w,.024,1.205,'#604550');box(0,.049,-.555,w,2.361,.069,wood);
 box(0,.338,-.503,w-.261,1.781,.034,trim);box(0,.365,-.48,w-.315,1.721,.024,'#93a9ba');
 for(const s of [-1,1]){
  box(s*(half-.026),.049,0,.062,2.37,1.18,wood);box(s*(half-.026),.09,.593,.067,2.307,.016,trim);
  for(let i=0;i<6;i++){
   const width=(half-.019)*(1-open*.883)/6,offset=(half-.019)-width*(i+.54);
   box(s*offset,.107,.523+i%2*.031,width+.009,2.126,.049,i%2?'#8e485f':'#b56874');
   box(s*offset,.159,.554+i%2*.031,width+.009,.035,.01,i%2?'#b87872':'#dc9e8d');
   box(s*offset,2.211,.553,.019,.091,.041,trim)
  }
 }
 box(0,2.258,.555,w,.037,.049,trim);box(0,2.301,0,w+.047,.119,1.245,wood);
 box(0,2.386,.631,w,.022,.022,trim);box(0,2.294,.635,.271,.101,.025,active?'#eb836c':'#78d9b2',.88);
 box(0,2.254,-.27,.685,.027,.151,'#fff0cc',.89);
 box(side*(half-.087),1.741,.072,.108,.048,.052,trim)
}
