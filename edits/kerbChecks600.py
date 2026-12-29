"""Fresh and saved towns: nobody across a driveway; the player's cars stay put; ambulances reach their stop."""
from cityChecks349 import open_city,browser,pl,errors
def run():
 pg,q=open_city();pg.set_default_timeout(150000)
 for seed in (3,11,164):
  r=q('''((seed)=>{startWorld(newState(profile({age:31}),'free',opt.flags,false,seed));closeAll();rate=0;const l=G.cars.concat(police).filter(c=>!c.ai&&!c.removed&&!c.stored&&!c.response&&!lightRide(c));let hit=0;for(let i=0;i<l.length;i++)for(let j=0;j<i;j++)if(dist(l[i],l[j])<9&&overlap(boundsFor(l[i]),boundsFor(l[j])))hit++;return [l.length,l.filter(c=>/driveway|entrance|Bicycle|Through/.test(checkCurb(c).reason||'')).length,hit,frame54(0)]})(%d)'''%seed);print('Town',seed,r);assert r[0]>120 and r[1:]==[0,0,0],r
 # An older save with one car on a driveway; the player's own and a stolen one are nobody else's to move.
 r=q('''(()=>{const cuts=accessCuts.filter(d=>d.why==='Blocked driveway'&&d.horizontal).slice(0,90),free=cuts.filter(d=>!G.cars.some(c=>!c.removed&&dist(c,d)<14));const put=(c,d)=>{const j=street(d.z),s=Math.sign(d.z-road(j));Object.assign(c,{x:d.x,z:road(j)+s*curbLane,a:s>0?PI/2:-PI/2,s:0})};
  const loose=G.cars.filter(loose600),a=loose[0],b=loose[1],own=G.cars.find(c=>c.own&&!c.stored);b.stolen=true;put(a,free[0]);put(b,free[4]);put(own,free[8]);const was=[a,b,own].map(coords),ids=[a.id,b.id,own.id],bad=[a,b,own].map(c=>checkCurb(c).reason);
  saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;const now=ids.map(i=>G.cars.find(c=>c.id===i));return [bad,now.map((c,i)=>+dist(c,was[i]).toFixed(1)),now.map(c=>checkCurb(c).reason||'')]})()''');print('Save',r);assert all(x=='Blocked driveway' for x in r[0]) and r[1][0]>2 and r[1][1]<2 and r[1][2]<2 and r[2][0]=='',r
 # A driver already waiting at the kerb where the ambulance has to stop.
 r=q('''(()=>{G.flags.traffic=true;enter349('library');exitLot();closeAll();p.bio.injury=12;dispatch201(p,'injury');let n=0;const v=myCall201();while(v.q.at<v.inbound.length-70&&!v.q.phase&&n++<4000)simulate(.05);
  const e=roadSample(v.inbound,v.inbound.length-6),l=legAt(e,roadFrame(e).d),s=lanePoint(l,alongLeg(l,e),5.4);G.cars=G.cars.filter(c=>dist(c,s)>9);const c=Object.assign(makeCar(nextCarId(),0,s.x,s.z,s.a,'#48a'),{ai:true,d:l.d,ix:l.I,iz:l.J,s:0,cruise:11});G.cars.push(c);let w=0;n=0;while(!v.q.phase&&n++<1600){simulate(.05);w=Math.max(w,v.wait);if(ui.length)closeAll()}return [v.q.phase,+w.toFixed(1),+(n*.05).toFixed(0),c.hp]})()''');print('Kerb taken',r);assert r[0]==1 and r[1]<25 and r[3]==100,r
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · towns, saves, own and stolen cars, ambulance stop')
 finally:browser.close();pl.stop()
