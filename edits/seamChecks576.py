"""Follow both stripes, not a guessed extension of the last city avenue."""
from cityChecks349 import open_city,pl,browser,errors

TEST='''window.cut576=()=>{
 const car=G.cars.find(v=>v.own),c={...car,deck88:0,type:0,s:10,lot:''};let seen=0,bad=0,peak=0,gates=0,occupied=0,opposed=0;
 for(const dir of [-1,1])for(let i=0;i<spine553.length-1;i++){
  const u=spine553[i],v=spine553[i+1];for(let k=0;k<4;k++){
   const q={x:mix(u.x,v.x,k/4),z:mix(u.z,v.z,k/4),a:u.a+ad(u.a,v.a)*k/4};
   Object.assign(c,off553(q,dir*2.16),{a:q.a+(dir<0?PI:0)});
   if(!valley553(c)){gates++;continue}
   const lane=roadFrame(c);peak=Math.max(peak,abs(lane.offset-2.16));
   const name=roadLabel89(c);if(opposingTraffic(c,1.85)||crossedSignal(c)||localLimit(c)!==40||!name.includes('Juniper Cut')||street286(c)!==name||!checkCurb(c).reason||abs(ad(c.a,lane.a))>.037)bad++;
   if(solid(c.x,c.z,1)||blockedAt(c,c.x,c.z,c.a,[]))occupied++;
   Object.assign(c,off553(q,-dir*2.16));if(valley553(c)&&opposingTraffic(c,1.9))opposed++;
   seen++
  }
 }
 const bays=new Set();for(let k=-5;k<5;k++)for(const side of [-1,1]){
  Object.assign(c,{x:COURT553.x+(k+.5)*4,z:COURT553.z+side*22,a:side<0?0:PI});
  const v=checkCurb(c);if(v.reason||!v.bay576||blockedAt(c,c.x,c.z,c.a,[])||localLimit(c)!==16||roadLabel89(c)!==COURT553.n)bad++;
  bays.add(v.bay576);c.a+=PI/2;if(!checkCurb(c).reason)bad++
 }
 Object.assign(c,COURT553);if(checkCurb(c).reason)bad++;c.x+=30;if(!checkCurb(c).reason)bad++;
 let rims=0;
 for(const side of [-1,1])for(let d=48;d<315;d+=8){
  let v=side<0?-32:560,q=local553(d,v),b=boundsFor(c,q.x,q.z,0),hit=edge576(q.x,q.z-side*(b.l-.09),b.w,b.l,b);
  if(!hit||hit.nz!==-side||abs(hit.depth-.09)>.0001||!solid(q.x,q.z-side*.14,.31)||edge576(q.x,q.z-side*(b.l+.12),b.w,b.l,b))bad++;
  rims++
 }
 for(let v=-27;v<=555;v+=2){
  const z=NORTH553+v,x=westLimit553(z),b=boundsFor(c,x,z,.73);
  const hit=edge576(x,z,2.5,2.6,b);if(!hit||hit.depth>4||hit.nx<.65||abs(Math.hypot(hit.nx,hit.nz)-1)>.0001||edge576(x+7,z,2.5,2.6,b))bad++;
  rims++
 }
 for(const i of [-8,-4]){const t={x:road(EDGE)-8,z:road(i),a:PI/2};if(roadFrame(t).juniper576||solid(t.x,t.z,1.15)||blockedAt(c,t.x,t.z,t.a,[]))bad++}
 return [seen,bad,peak,gates,occupied,opposed,bays.size,rims,gl.getError()]
};0'''

def run():
 pg,q=open_city()
 try:
  q(TEST);r=q('cut576()');print('Road',r)
  assert r[0]>2500 and r[1]==0 and r[2]<.052 and r[3]>10 and not r[4] and r[5]>2490 and r[6]==20 and r[7]>320 and not r[-1],r
  rows=q('''let a=G.cars.find(v=>v.own),r=[];for(const t of [COURT553,spine553[55],marks553[2]]){
   Object.assign(p,coords(t),{lot:'',ride:0,a:t.a||0});const s=coastHints();G.pin={...COURT553};const h=frame54(0);r.push([s,h,gl.getError()])}r''');print('Names',rows);assert all(a and not b and not c for a,b,c in rows) and 'Coyote' in rows[-1][0],rows
  print('PASS · Juniper lanes, names, signed margins, legal bays, wrong-way checks and city junctions')
 finally:pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
