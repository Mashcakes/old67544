"""Two real calls, an obstructed receiving curb and one visit per patient."""
from radioChecks425 import reel_page,errors,pl,browser


def pair(hz,feed):
    page,town,cut=reel_page()
    try:
        cut(1)
        town('''place19(u19[0],0,5,2);place19(u19[1],1,4,2);
        window.calls433=[crash19(0),crash19(1)];tick19(7);
        window.pair433=calls433.map(s=>runs201.get(s.e.victimKey));
        // Dispatch now begins at this bay. Only obstruct it once it is empty.
        const o=pair433[0].dock.here;
        for(let i=0;i<200&&dist(pair433[0].c,o)<13;i++)tick19(.05);
        if(dist(pair433[0].c,o)<13)throw Error('First crew did not leave the bay');
        window.block433=Object.assign(makeCar(1999,4,o.x,o.z,o.a,'#eb5a32'),{stand:true,vacant:true});
        G.cars.push(block433);return true''')
        assert cut(feed)==[feed,0,False,False]
        r=town('''const hz='''+str(hz)+''',vans=pair433,cars=vans.map(v=>v.c),staff=vans.map(v=>v.crew),units=vans.map(v=>v.q.unit316);
        let speed=0,walk=0,room=100,clipped=0,hold=0,resumed=false,first;
        for(let n=0;n<500*hz&&runs201.size;n++){
         const before=vans.map(v=>[coords(v.c),coords(v.a),v.q.phase]);tick19(1/hz,hz);
         const together=[];
         for(const [j,v] of vans.entries()){
          const {a,c,q,r}=v,phase=q.phase;
          if(v.crew!==staff[j]||c!==cars[j]||units[j]!==q.unit316)throw Error('crew changed');
          if(phase===5)continue;
          if(blockedAt(c,c.x,c.z,c.a)||r.care?.chart319?.arrival)clipped++;
          speed=Math.max(speed,dist(c,before[j][0])*hz,dist(a,before[j][1])*hz);
          if(phase===3){
           if(!block433.removed&&v.wait>4.4&&dist(c,block433)<13){hold=dist(c,v.dock.here);first=v;block433.removed=true}
           if(v===first&&q.speed>1&&dist(c,v.dock.here)<hold-.5)resumed=true
          }
          if(phase===4){
           const cot=cotPose432(v);if(dist(cot,a)>.001||footCar(cot.x,cot.z,.392,c))clipped++;
           walk=Math.max(walk,dist(before[j][1],a)*hz);
           const list=[cot,medic432(v,cot,0),medic432(v,cot,1)].filter(Boolean);
           for(const t of list){if(footCar(t.x,t.z,.225,c))clipped++;for(const other of together)room=Math.min(room,dist(other,t))}
           together.push(...list)
          }
         }
        }
        tick19(1,hz);
        return [hold>5,resumed,units[0]!==units[1],!runs201.size,!clipped,room>1.1,
         vans.every(({q,r})=>q.phase===5&&r.visits===1&&!r.rescue201&&r.care?.chart319?.unit===q.unit316&&!!r.care.chart319.arrival),
         gl.getError(),+speed.toFixed(3),+walk.toFixed(3)]''')
        assert r[:8]==[True]*7+[0] and r[8]<21 and 1<r[9]<2.45,r
        print('PASS · two crews, cleared curb, cot clearance, chart and one visit ·',hz,'Hz, feed',feed,'· peak m/s',r[-2:],flush=True)
    finally:page.close()

if __name__=='__main__':
    try:pair(30,9);pair(60,1);assert not errors,errors
    finally:browser.close();pl.stop()