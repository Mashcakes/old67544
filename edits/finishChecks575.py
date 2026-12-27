"""Compare real geometry either side of a floor swap, both views of the wall."""
from motionChecks527 import SETUP,open_city,pl,browser,errors
import sys

TEST='''window.fit575=()=>{
 const types=new Map(),check=[],materials=new Set();
 for(const l of parcels)if(l.front185&&l.floors246?.length>=2)types.set(l.front185.type,l.id);
 let peak=0,steps=0,measured=0,nightDiff=0,refs=0;
 const take=(up,near,off=0)=>{
  const s=L[p.lot].wing246*(up?-1:1),z=door.z+hall484;
  const r=stream68,idx=write68;stream68=new Float32Array(230000);write68=0;
  try{
   tr();flight527(s,up,z,'#ceac86',L[p.lot].front185.trim,'#3a3e48',near);
   const a=stream68.slice(0,write68);if(a.length%21||!a.every(Number.isFinite))throw Error('bad flight');
   peak=Math.max(peak,a.length/21);
   // The return and floor number at the far end belong to the other room.
   const set=[];
   for(let k=0;k<a.length;k+=7){let x=a[k]-s*run484;if(Math.abs(x)>2.72)continue;
    set.push(x,a[k+1]+(up?0:2*rise484),...a.slice(k+2,k+7))}
   return set
  }finally{stream68=r;write68=idx;tr()}
 };
 for(const [type,id] of types){
  house527(id);camMode=0;camYaw=.17;shot95=null;const levels=homeLot().floors246;
  for(let i=0;i<levels.length-1;i++){
   house527(id,i);camMode=0;const target=levels[i+1];climb246(target);steps527(63);trackShot95();
   const front=take(true,false),back=take(true,true);materials.add(front.filter((v,i)=>i%7===4).reduce((a,b)=>a+b,0).toFixed(2));
   steps527(78);if(p.lot!==target)throw Error('no swap');
   for(let [a,b] of [[front,take(false,false)],[back,take(false,true)]]){
    if(a.length!==b.length||a.length<8000)throw Error('seam length '+a.length+' '+b.length);
    for(let k=0;k<a.length;k++){measured++;if(abs(a[k]-b[k])>.00002)throw Error('seam '+[id,i,k,a[k],b[k]])}
    steps++
   }
  }
 }
 house527();camMode=0;climb246('addr931Up');steps527(67);trackShot95();const prev=night;
 try{night=.03;const a=take(true,true);night=.94;const b=take(true,true);nightDiff=b.filter((t,i)=>abs(t-a[i])>.02).length}finally{night=prev}
 return [types.size,steps,measured,peak,materials.size,nightDiff,gl.getError()]
};
window.show575=(mode,n,yaw,h=12)=>{
 house527();camMode=mode;camYaw=yaw;G.h=h;camPitch=.21;shot95=null;climb246('addr931Up');steps527(n);const code=frame54(0);
 return [code,sectional575(),gl.getError(),CAM.layer575||0,CAM.a,CAM.focal]
};0'''

def run(mobile):
 pg,q=open_city(mobile);pg.set_default_timeout(52000)
 try:
  q(SETUP);q(TEST);info=q('fit575()');print('Seams',mobile,info)
  assert info[0]==info[4]==6 and info[1]>=12 and info[3]<4600 and info[5]>40 and not info[-1],info
  for i,(mode,n,a,h,cut) in enumerate([(0,72,0,9,False),(0,91,3.14,20,True),(0,130,3.14,16,True),(0,82,1.57,12,False),(1,90,1.57,10,False),(3,137,.15,13,False),(2,142,-.3,16,False)]):
   v=q(f'show575({mode},{n},{a},{h})');assert v[1]==cut and not any(v[k] for k in [0,2,3]) and abs(v[4]-a)<.001,v
   if '--shots' in sys.argv:pg.wait_for_timeout(105);pg.screenshot(path=f'.tmp/qa50/trim{i}-{mobile}.jpg',quality=91)
  print('PASS · matching landings, material families, daylight/night glazing, room cutaway and retained lens')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
