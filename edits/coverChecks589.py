"""Full city clock. No free Mercy unit, then an actual county drive, save, handoff and exit."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET='''G.flags.autonomy=G.flags.streetLife=G.flags.biology=G.flags.aging=false;
window.out589t=()=>{for(const c of fleet557())c.hp=0};
window.patient589=()=>{const a=walkers.filter(w=>!w.dead&&!w.lot&&!w.ride).sort((a,b)=>dist(a,p)-dist(b,p))[0];const s=freeFoot(localPoint(p,2.4,3));Object.assign(a,s);bindCitizen(a);hurtCivilian(a,120);return personKey(a)};
window.run589=k=>[...runs201.values()].find(v=>v.key===k);
window.wait589=(stop,max=9000)=>{let n=0;while(n<max&&!stop()){simulate(.05);if(ui.length)closeAll();n++}rate=0;return +(n*.05).toFixed(1)};0'''
def city(touch=False):
 pg,q=open_city(touch);pg.set_default_timeout(280000);q(SET);return pg,q
def cover(touch,save):
 pg,q=city(touch)
 try:
  n=q("enter349('library');exitLot();out589t();window.k589=patient589();window.t589=now();window.size589=G.cars.length;[size589,fleet557().map(state557)]")
  assert n[1]==['Out of service']*3,n
  a=q("(()=>{const s=wait589(()=>run589(k589),1600),v=run589(k589);return v&&[s,+((now()-t589)*60).toFixed(1),v.c.county589,v.c.mercy557||0,+dist(v.c,p).toFixed(0),+dist(v.c,v.q).toFixed(0),v.q.unit316,v.crew.map(f=>f.name),G.cars.length-size589,v.stop.here&&+dist(v.stop.here,v.q).toFixed(1)]})()")
  print('County',touch,a);assert a and 19<a[1]<30 and a[2] is True and not a[3] and a[4]>=185 and a[8]==1 and len(set(a[7]))==2,a
  b=q("""(()=>{let v=run589(k589),n=0,peak=0,off=0;while(n++<7000&&v&&(v.q.phase===0)&&v.q.at<v.inbound.length*.45){const o=coords(v.c);simulate(.05);if(ui.length)closeAll();peak=Math.max(peak,dist(o,v.c));if(v.c.s>25)off++}
   if(!%s)return [+peak.toFixed(2),off,0,0,0,gl.getError()];
   const was=[v.q.unit316,v.q.at,coords(v.c),JSON.stringify(v.q.from589)];saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;v=run589(k589);
   return [+peak.toFixed(2),off,+(v?dist(was[2],v.c):99).toFixed(3),v?.q.unit316===was[0]&&JSON.stringify(v.q.from589)===was[3]&&v.c.county589,G.cars.filter(c=>c.county589).length,gl.getError()]})()"""%('true' if save else 'false'))
  print('Drive',b);assert 0<b[0]<1.3 and not b[1] and not b[-1],b
  if save:assert b[2]<.05 and b[3] is True and b[4]==1,b
  c=q("(()=>{const v=run589(k589),c=v.c;window.c589=c;const s=wait589(()=>!run589(k589),12000);return [s,!!recordOf(k589)?.care?.stay,!!recordOf(k589)?.standby557,pending557.size,G.cars.includes(c),c.response,!!c.returnNav,+dist(c,L.clinic.entry).toFixed(0),fleet557().map(state557)]})()")
  print('Handoff',c);assert c[1] and not c[2] and not c[3] and not c[5] and c[8]==['Out of service']*3,c
  d=q("(()=>{Object.assign(p,coords(L.library));const s=wait589(()=>c589.removed||!G.cars.includes(c589),5000);return [s,!!c589.removed||!G.cars.includes(c589),c589.stolen,frame54(0)]})()")
  print('Leaves town',d);assert d[1] and not d[2] and not d[3],d
 finally:pg.close()
def mercy_first():
 pg,q=city()
 try:
  a=q("enter349('library');exitLot();out589t();window.k589=patient589();wait589(()=>false,280);fleet557()[1].hp=100;wait589(()=>run589(k589),400);const v=run589(k589);[!!v,v?.c.mercy557,!!v?.c.county589]")
  print('Mercy frees up first',a);assert a==[True,2,False],a
 finally:pg.close()
def player():
 pg,q=city()
 try:
  a=q("enter349('library');exitLot();out589t();p.bio.injury=12;p.hp=70;dispatch201(p,'injury');const w=[!!myCall201(),pending557.has(personalId())];wait589(()=>myCall201(),1600);const v=myCall201();const e=[...w,!!v?.c.county589,v?.q.mobile556,$('banner').innerText.replace(/\\n/g,' ')];const s=wait589(()=>!myCall201(),12000);[e,s,!!careOf(p)?.stay||p.ward,frame54(0)]")
  print('Player',a);assert a[0][:4]==[False,True,True,True] and 'county' in a[0][4].lower() and a[2] and not a[3],a
 finally:pg.close()
def fleet():
 pg,q=city()
 try:
  a=q("""(()=>{enter349('library');exitLot();const f=fleet557(),ids=f.map(c=>c.id);f[0].hp=0;Object.assign(f[1],{stolen:true},coords(L.home));f[2].removed=true;G.cars=G.cars.filter(c=>c!==f[2]);
   const go=h=>{advance(h);fleetTick589(true);return fleet557().map(c=>[c.mercy557,state557(c)])};fleetTick589(true);
   const early=go(6),mid=go(7);reload54();const late=go(7),last=go(8);return {ids,early,mid,late,last,same:fleet557()[0].id===ids[0]&&fleet557()[1].id===ids[1],n:G.cars.filter(c=>c.type===11&&c.mercy557).length,gap:fleet557().map(c=>+dist(c,teams557.get(c).dock.here).toFixed(2)),gl:frame54(0)}})()""")
  print('Fleet',a)
  assert a['early'][:2]==[[1,'Out of service'],[2,'Missing']] and a['mid'][1][1] in('Restocking','Ready') and a['late'][0][1] in('Restocking','Ready'),a
  assert [v[1] for v in a['last']]==['Ready']*3 and a['same'] and a['n']==3 and max(a['gap'])<.1 and not a['gl'],a
  b=q("(()=>{const c=fleet557()[0];Object.assign(p,freeFoot({x:L.clinic.x+2,z:L.clinic.z+17}),{lot:''});c.hp=0;fleetTick589(true);advance(20);fleetTick589(true);const seen=state557(c);Object.assign(p,coords(L.library));fleetTick589(true);return [seen,c.hp]})()")
  print('Not in front of the player',b);assert b==['Out of service',100],b
 finally:pg.close()
if __name__=='__main__':
 try:
  mercy_first();fleet();cover(False,True);cover(True,False);player();assert not errors,errors
  print('PASS · twenty-minute wait, county drive, reload, handoff, exit, player queue, repairs and reserve')
 finally:browser.close();pl.stop()
