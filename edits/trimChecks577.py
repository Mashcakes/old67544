"""Static geometry from the real town, plus lane, driveway, and visual checks."""
from cityChecks349 import open_city,pl,browser,errors
from PIL import Image
from io import BytesIO
import sys

CHECK='''G.flags.biology=G.flags.motives=G.flags.approaches=G.flags.traffic=false;G.h=10;G.weather='Clear';rate=0;
 window.view577=(n=0,mode=0,tilt=.14,d=1,hour=11.5,side=0,flip=0)=>{
  if(p.lot)exitLot();closeAll();resetKeys();p.q=[];G.h=hour;rate=0;const t=typeof n==='number'?spine553.at(n):{...local553(...n),a:n[2]||0},a=t.a+flip;
  Object.assign(p,{...off553(t,side),a,lot:'',ride:0});camYaw=a;camPitch=tilt;camMode=mode;camZoom=d;shot95=null;let e=frame54(0);
  return [e,district(p.x,p.z),+CAM.len.toFixed(2),gl.getError(),+CAM.a.toFixed(2)]
 };
 window.trim577=()=>{
  const faults=[],size=chunks.filter(q=>q.x<WORLD_MIN).map(v=>v.m.count/3);
  // The two empty in-town batches have [Infinity, -Infinity] sentinels.
  // A Juniper batch must be nonempty; every drawn mesh needs real bounds.
  if(!size.every(n=>Number.isFinite(n)&&n>0)||chunks.some(v=>v.m.count&&v.m.bounds&&!v.m.bounds.every(Number.isFinite)))throw Error('non-finite geometry');
  const c=G.cars.find(v=>v.own);let positions=0;
  for(const i of [0,5,18,29])for(const pt of spine553)for(let dir of [-1,1]){
   const u=off553(pt,2.21*dir),hit=blockedAt({...c,type:i},u.x,u.z,pt.a+(dir===1?0:PI),[]);if(hit)faults.push([i,pt.s,dir,hit.depth]);positions++
  }
  for(const t of [0,18,30])for(const j of [-3.48,0,3.48])for(let k=0;k<62;k+=.25){
   const q=local553(382+k,264+j);if(blockedAt({...c,type:t},q.x,q.z,PI/2,[]))faults.push(['lot',t,j,k]);positions++
  }
  const speed=[spine553[23],spine553.at(-24)].map((r,j)=>speedNumber(localLimit(off553(r,j?-6.54:6.54))));speed.push(speedNumber(localLimit(local553(395,256.18))));
  const labels=['25','10','JUNIPER   MOTOR   COURT','YIELD','02'].map(t=>signMasks.get(t)?.lines.length);
  return [size.length,size.reduce((a,b)=>a+b,0),Math.max(...size),positions,faults.slice(0,6),speed,labels,frame54(0)]
 };0'''

def run(touch):
 pg,q=open_city(touch)
 try:
  q(CHECK);v=q('trim577()');print('Survey',touch,v)
  assert 70<=v[0]<85 and v[1]<63000 and v[2]<6900 and v[3]>4300 and not v[4] and v[5]==[25,25,10] and min(v[6])>8 and not v[-1],v
  shots='--shots' in sys.argv
  if shots:pg.evaluate("document.getElementById('hud').style.opacity='0';document.getElementById('toast').style.opacity='0';document.getElementById('day-banner')?.removeAttribute('open')")
  w,h=(260,563) if touch else (490,320);out=Image.new('RGB',(w*3,h*3))
  frames=['0,0,.18,1','7,2,.02,1','-1,0,.16,1.42,11.5,-1.52,3.14','-6,2,0,1.55','[381,264,-1.57],2,0,2.16','[423,264,-1.57],0,.1,1.4','166,0,.22,1.62,10.4,2.6','86,0,.16,1.42','[190,-25,-1.67],0,.15,2','[441,267,-1.34],0,.025,1,12','[397,264,-1.56],0,.044,1,20.4']
  for i,a in enumerate(frames):
   v=q('view577('+a+')');assert not v[0] and not v[3],v
   if shots:
    pg.wait_for_timeout(75);s=Image.open(BytesIO(pg.screenshot(type='jpeg',quality=95)))
    if i<9:s.thumbnail((w,h));out.paste(s,(i%3*w,i//3*h))
    else:s.save(f'.tmp/qa50/court{i}-{touch}.jpg',quality=92)
  if shots:out.save(f'.tmp/qa50/cut-{touch}.jpg',quality=93)
  print('PASS · signed approaches, road and court clearance, both sides of the cut and night')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
