"""Old-coordinate fixtures and two real read/write cycles on the packed game."""
from cityChecks349 import open_city,pl,browser,errors

def run():
    pg,q=open_city()
    try:
        q('''rate=0;G.flags.rent=G.flags.motives=G.flags.biology=false;window.old387=()=>{
        const r=JSON.parse(encode147());delete r.span387;const l=roadLeg(2,2,2),s=former387/2,d=shift94(run94(2,2,1),s,former387);
        const c=r.cars.find(a=>a.own);Object.assign(c,{x:oldRoad387(2)+d-6.04,z:oldRoad387(2)+s,a:PI,ai:false});
        r.cars=[c];r.pin={id:'addr931',n:'My place',x:-1560.95,z:-1545.482};r.tripBook={saved:['addr931'],pins354:[{n:'Grand',x:c.x,z:c.z}]};
        if(!r.house.includes('nia'))r.house.push('nia');Object.assign(r.people.nia,{x:.82,z:3.14,lot:'addr931Up',ride:0});
        Object.assign(r.people.me,{lot:'',x:c.x-3,z:c.z,ride:0});
        r.municipal.parking={parked:{[c.id]:{x:c.x,z:c.z,paid:12,driver:p.id}}};
        for(const v of edges88){const e=belt88[v.deck88],w={...e,span88:e.span88*former387/SPAN},u=v.sign===1?128:w.span88*.62,k=bend88(w,u)+v.sign*lane88(nearEnd88(w,u));r.cars.push({id:500+r.cars.length,a:v.a,type:0,deck88:v.deck88,local88:true,ai:true,x:oldRoad387(e.i)+u*e.dx-k*e.dz,z:oldRoad387(e.j)+u*e.dz+k*e.dx})}
        return r};0''')
        a=q('''const r=old387(),ref=JSON.stringify(r),g=readState(r),old=g.cars.filter(c=>c.deck88).length;startWorld(g,true);rate=0;
        window.surveySnapshot=()=>{let c=G.cars.find(v=>v.own),p=lanePoint(roadLeg(2,2,2),SPAN/2,6.04);return [dist(c,p)<.001,!!parkingBook().parked[c.id],dist(G.pin,L.addr931.entry)<.001,dist(bookOfTrips().pins354[0],p)<.001,G.people.nia.x,G.people.nia.z,G.people.nia.lot,G.cars.filter(c=>c.deck88&&validDeck88(c.deck88,c)).length,frame54()]};[JSON.stringify(r)===ref,old,surveySnapshot(),reload54(),surveySnapshot(),reload54(),surveySnapshot()]''')
        s=[True,True,True,True,.82,3.14,'addr931Up',16,0];assert a==[True,16,s,0,s,0,s],a
        print('PASS · unchanged source, Grand Blvd, paid parking, address, custom waypoint, upstairs, all 16 expressway directions, two reloads')
        a=q('''const raw=old387(),c=raw.cars[0],x=c.x,z=c.z;raw.cars.push({id:246,type:0,x,z:z+10,serviceRide:true});raw.rideJob={carId:246,type:'share',state:'riding',dest:{id:'home',n:'Home',x:-413.95,z:-49.85},pickup:{x,z},origin:{x,z},route:[{x,z}]};raw.accident={x,z,timer:2};raw.civic.people.rme={rescue201:{x,z,bay:[2,2,2,57.35],dock:[7,4,3,57.35]}};const g=readState(raw),r=g.civic.people.rme.rescue201,car=g.cars[0];[g.people.me.ride,g.rideJob?.dest?.id,dist(g.rideJob.pickup,car)<.001,dist(g.accident,car)<.001,dist(r,car)<.001,endpoint201(r.bay).value[3]===SPAN/2,endpoint201(r.dock).value[3]===SPAN/2]''');assert a==[246,'home']+[True]*5,a
        print('PASS · active ride pickup, crash and rescue location, two curb reservations')
    finally:pg.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()