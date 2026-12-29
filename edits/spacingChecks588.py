"""Live court, soccer and hockey spacing: top speed must not be bought with overlap."""
from cleatChecks565 import open_city,browser,pl,errors,TV565
SET='''G.seed=361003;fixtureCache.delete(G);window.space588=(id)=>{let min=9,near=0,total=0,top=0;for(const day of [2,5,9]){const f=dayFixture(id,day),sec=seconds63(f);let last=null;
 for(let t=0;t<120;t+=.04){const a=sportFrame(phaseAt(f,t/sec)).teams.flat().map(p=>({x:p.x,z:p.z}));if(!a.every(p=>Number.isFinite(p.x+p.z)))throw Error('nonfinite');
  if(last)a.forEach((p,i)=>top=Math.max(top,dist(p,last[i])*25));last=a;for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){const d=dist(a[i],a[j]);total++;min=Math.min(min,d);if(d<.5)near++}}}return [+top.toFixed(2),near,total,+min.toFixed(2)]};0'''
# Close pairs (under half a metre) out of all pairs, measured on build 51 with the same seed.
WAS={'court':381/405000,'pitch':200/819000,'icePark':161/594000}
def run():
 pg,q=open_city();pg.set_default_timeout(200000)
 try:
  q(TV565);q(SET);out={}
  for id in WAS:
   a=q(f"space588('{id}')");out[id]=a;print(id,a)
  return out
 finally:pg.close()
LIMIT=WAS
if __name__=='__main__':
 try:
  r=run()
  for id,(top,near,total,_) in r.items():
   assert top<12.6,(id,top)
   if id in LIMIT:assert near/total<LIMIT[id]*1.1,(id,near/total,LIMIT[id])
  assert not errors,errors;print('PASS · three sports, speed and spacing')
 finally:browser.close();pl.stop()
