"""Inspect real rigs, including the interpolator and the obstruction path."""
from motionChecks527 import SETUP,open_city,pl,browser,errors
from pedalChecks508 import setup
import sys

def run(touch):
 pg,q=open_city(touch)
 def shot(tag):
  if '--shots' in sys.argv:pg.wait_for_timeout(160);pg.screenshot(path=f'.tmp/qa49/{tag}{touch}.jpg')
 try:
  q(SETUP)
  v=q('''window.lock564=(mode,level)=>{
   house527('addr931',level);camYaw=.16;camPitch=.28;camMode=mode;camZoom=1.09;shot95=null;
   let n=0,drift=0,old,peak=0,cuts=0;
   trackShot95();const start=CAM,dest=homeLot().floors246[1-level];climb246(dest);
   while(n++<365&&p.q.length){simulate(.05);trackShot95();const q=p.q[0];
    const r=q&&pose484(p,q);if(r&&mode!==1){let point=project(r.x,r.y+.91,r.z);if(!point)cuts++;else if(old)peak=Math.max(peak,dist({x:point.x,z:point.y},{x:old.x,z:old.y})/H);old=point}
    drift=Math.max(drift,abs(CAM.a-start.a),abs(CAM.b-start.b),abs(CAM.len-start.len),abs(CAM.focal-start.focal))
   }return [mode,level,p.lot===dest,n,drift,cuts,peak,frame54(0)]
  };[0,1,2,3].flatMap(k=>[0,1].map(i=>lock564(k,i)))''');print('Flight',touch,v)
  for x in v:assert x[2] and x[4]<1e-6 and not x[5] and x[6]<.062 and not x[7],x
  q("house527();climb246('addr931Up');frame54(65)");shot('onstep');q('frame54(56)');shot('swap');q('frame54(16)');shot('upper')
  q('p.q=[];exitLot();rate=0;closeAll()');q(setup)
  r=q('''let c=car();start39(30);camMode=0;camZoom=1;shot95=null;camHold=0;let a=[];opt.shake=opt.autocam=true;
   for(let x of [0,12,25,31,44,0]){c.s=x;c.slip=.38;camHold=x===31?2:0;trackShot95();a.push([CAM.focal,CAM.len])}
   c.s=0;camPitch=.103;const from=coords(c);let at=0;
   for(const l of entrances){const e=l.entry;if(!e||!l.bounds)continue;const d=Math.sign(e.z-l.bounds.z);Object.assign(c,{x:e.x,z:e.z+d*4.4,a:d>0?PI:0});Object.assign(p,coords(c));camYaw=c.a;trackShot95();if(CAM.clear564){at=CAM.clear564;break}}
   let t=[a,at,CAM.len,frame54(0),glReady,CAM.focal];t''');print('Chase',r);shot('wall');assert r[0]==[[1.77,8.6]]*6 and r[1] and r[2:]==[8.6,0,True,1.77],r
  r=q('''camZoom=1.33;let a=[frame54(0),CAM.len];changePerspective();a.push(frame54(0),CAM.focal);changePerspective();a.push(frame54(0),CAM.len);a''');assert not any(r[::2]) and abs(r[1]-8.6*1.33)<.001 and r[3]<=1.53 and r[5]==31,r
  print('PASS ·',touch,'perspective and zoom preserved, both floors, obstructed vehicle, user zoom, interior and overhead')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
