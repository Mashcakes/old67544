"""Two and three ambulances reaching Mercy together, traced from real calls."""
from cityChecks349 import open_city,browser,pl,errors
def run(places,k):
 pg,q=open_city();pg.set_default_timeout(280000)
 r=q('''((places)=>{G.flags.traffic=true;G.flags.streetLife=G.flags.accidents=false;enter349('library');exitLot();closeAll();const list=[];const near=l=>walkers.filter(w=>!w.dead&&!w.lot&&!w.ride&&!w.gone&&!list.includes(w)).sort((a,b)=>dist(a,l)-dist(b,l))[0];
  for(const id of places){const e=L[id].entry,a=near(e);Object.assign(a,freeFoot({x:e.x+1.5,z:e.z+1.5}),{lot:'',gone:false,atRest:false});hurtCivilian(a,105);cancel557(personKey(a));dispatch201(a,'injury');list.push(a)}
  // Bring every loaded ambulance to the same last stretch, a car length or two apart.
  let n=0;const runs=[...runs201.values()];while(runs.some(v=>v.q.phase<3)&&n++<9000){simulate(.05);if(ui.length)closeAll();for(const v of runs)if(v.q.phase===3&&runs.some(o=>o.q.phase<3)){v.q.at=Math.min(v.q.at,3);v.q.speed=0}}
  runs.forEach((v,i)=>{v.q.at=Math.max(0,v.trip.length-96-i*9);v.trip.idx=1;v.trip.at=v.q.at;place201(v)});Object.assign(p,freeFoot({x:L.clinic.x+4,z:L.clinic.z+26}),{lot:''});
  const done=runs.map(()=>0);let worst=0,both=0;n=0;while(done.some(d=>!d)&&n++<5000){simulate(.05);if(ui.length)closeAll();p.hp=100;runs.forEach((v,i)=>{if(!done[i]&&(v.q.phase>3||![...runs201.values()].includes(v)))done[i]=+(n*.05).toFixed(0);worst=Math.max(worst,v.wait||0)});if(runs.filter(v=>v.q.phase===3&&v.trip.length-v.q.at<60&&v.q.at>0).length>1)both++}
  return [runs.length,done,+worst.toFixed(1),both]})(%s)'''%places);print(k,'vans, seconds to the bay, longest blocked wait, steps sharing the apron',r,flush=True);pg.close();return r
if __name__=='__main__':
 try:
  for places,k in (("['diner','library']",'two'),("['library','diner','bank']",'three'),("['gym','diner']",'two')):
   r=run(places,k);assert r[0]>=2 and all(0<d<200 for d in r[1]) and r[2]<20 and r[3]==0,r
  assert not errors,errors;print('PASS · one ambulance on the apron at a time, every patient delivered')
 finally:browser.close();pl.stop()
