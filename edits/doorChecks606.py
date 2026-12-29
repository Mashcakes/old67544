"""Nobody is registered at, or walks out of, a home that belongs to the player."""
from cityChecks349 import open_city,browser,pl,errors
def run():
 pg,q=open_city();pg.set_default_timeout(250000)
 for seed in (164,3,11):
  r=q('''((seed)=>{startWorld(newState(profile({age:31}),'free',{...opt.flags},false,seed));closeAll();rate=0;const n=()=>walkers.filter(a=>a.local250&&a.local250.home===homeId()).length;const a=[homeId(),n()];
   // Move into an address that already has people registered.
   const h={};for(const w of walkers)if(w.local250&&w.local250.home!=='home')h[w.local250.home]=(h[w.local250.home]||0)+1;const to=Object.keys(h).filter(k=>L[k]&&!L[k].parent67).sort((x,y)=>h[y]-h[x])[0];G.property.home=to;a.push(h[to]);let seen=0;G.h=5;const e=L[to].entry;
   Object.assign(p,{x:e.x+16,z:e.z+9,lot:''});const inside=new Map();for(let i=0;i<4200;i++){if(i%%30===0)advance(.1);simulate(.05);if(ui.length)closeAll();p.hp=100;for(const w of walkers){const v=w.local250;if(!v)continue;if(w.atRest&&v.at===to)inside.set(w,1);else if(inside.get(w)&&!w.atRest){seen++;inside.delete(w)}}}
   return [...a,walkers.filter(a=>a.local250?.home===to).length,seen,inside.size]})(%d)'''%seed);print('Seed',seed,'home, registered, moved to one with, still registered, walked out, inside',r)
  assert (r[0]=='home' or r[1]==0) and r[2]>0 and r[3]==0 and r[4]==0 and r[5]==0,r
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · start, move, two hours outside the door')
 finally:browser.close();pl.stop()
