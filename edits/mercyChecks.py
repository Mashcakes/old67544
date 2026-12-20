"""Ambient discharge, legacy migration, room paths and clinic viewport."""
from filmChecks import city, browser, pl, errors

def run():
 a,q=city((955,662))
 try:
  results=q('''visitAt(L.clinic);G.flags.traffic=G.flags.accidents=G.flags.weather=G.flags.motives=G.flags.socialEvents=false;trafficTick(.05);G.cash=12000;G.h=12;camYaw=PI;
   window.atMercy=()=>{drawWorld();gl.bindBuffer(gl.ARRAY_BUFFER,dynamicBuffer);return [walkers.filter(a=>dist(a,L.clinic)<23).length,gl.getBufferParameter(gl.ARRAY_BUFFER,gl.BUFFER_SIZE),gl.getError(),Object.keys(G.civic.people).length]};
   let log=[atMercy()];for(let i=0;i<4;i++){for(const b of walkers.slice(15,115))beginCare(b,false,'illness');careClock(52);log.push(atMercy())}log''')
  assert all(r[0]==results[0][0] and r[1]<results[0][1]+370000 and not r[2] and r[3]==results[0][3] for r in results),results
  print('PASS · 400 discharges without crowd, buffer or record growth',results[0],results[-1])
  legacy=q('''saveGame('clinicOld',true);const t=store.json('clinicOld'),e=L.clinic.entry;let ct=0;
   for(const [k,a] of Object.entries(t.civic.people))if(/^w[0-9]+$/.test(k)&&a.foot){a.foot=[e.x,e.z,e.z,e.x-41,e.x+41,1,1,0];ct++}
   [ct,load54(t),atMercy()[0],walkers.filter(w=>clinicLoop76(footState(w))).length,reload54(),atMercy()[0]]''')
  assert legacy[0]>100 and legacy[1]==legacy[3]==legacy[4]==0 and max(legacy[2],legacy[5])<15,legacy
  layout=q('''const bad=entrances.filter(l=>{const it=roomFurniture(l.id),check=pathProblems(it);return check.bad.length||check.cut||it.some((a,i)=>!canPlace(it,a,i))||solid(l.entry.x,l.entry.z,.36)});[entrances.length,bad.map(x=>x.id)]''')
  assert not layout[1],layout
  print('PASS · migrated',legacy[0],'old routes, reload, fixtures and paths at',layout[0],'addresses')
  assert not errors,errors
 finally:a.close()

if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()