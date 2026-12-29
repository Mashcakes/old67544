"""Check dispatch at fixed distances and on the actual generated fleet."""
from cityChecks349 import open_city,pl,browser,errors


def run():
    pg,q=open_city()
    try:
        a=q('''rate=0;G.flags.motives=G.flags.weather=G.flags.rent=false;G.weather='Clear';let cars=G.cars.filter(onBeat);const m=cars[0],before=coords(m);trafficTick(.05);trafficTick(.05);trafficTick(.05);window.roster384=cars.map(c=>c.id);[cars.length>10,dist(m,before)>0,G.flags.traffic,frame54()]''');assert a==[True,True,False,0],a
        a=q('''const cars=G.cars.filter(onBeat);for(const c of cars)c.hp=0;const id=nextCarId(),e=changeHeat(4,'Witness statement',{self:true});for(let i=0;i<60;i++)simulate(.05);const empty=!police.length&&nextCarId()===id;const c=cars[1];c.hp=98;const before=coords(c);for(let i=0;i<30;i++)simulate(.05);let d=dist(c,before),one=police.length===1&&police[0]===c&&!G.cars.includes(c);let save=reload54();[empty,one,d<35,save,police.length,police[0]?.id===c.id,!!police[0]?.fromBeat,police[0]?.hp,frame54()]''');assert a==[True,True,True,0,1,True,True,98,0],a
        print('PASS · moving beats with civilian traffic off; no car creation when all damaged; sole vehicle travels from its actual position and retains assignment')
        a=q('''let u=police[0];u.s=0;sendOfficer(u);let id=u.id,o=G.officers[0];o.emerging=0;clearHeat();const ret=returning384.size,save=reload54(),back=returning384.size;for(let i=0;i<130;i++)simulate(.05);let c=G.cars.find(b=>b.id===id);[ret,save,back,returning384.size,c.vacant,!!c.ai,frame54()]''');assert a==[1,0,1,0,False,True,0],a
        a=q('''const unit=G.cars.find(onBeat);let old=coords(unit),t=L.diner.entry;let e=logDispatch('Property damage',t,{registered:true,statements:[],player:p.id,charge:45,reported:true,review:'assigned',assigned:now()});reviewIncident(e);let state=inspection?.c===unit&&dist(inspection.c,old)<.002;let snap=reload54(),x=inspection?.c===G.cars.find(c=>c.id===unit.id);let c=inspection.c;finishReview(inspection.e,false);[state,snap,x,!!inspection,G.fines.length,c.patrol,c.response,frame54()]''');assert a==[True,0,True,False,0,True,False,0],a
        print('PASS · return to patrol on foot and reload, real incident assignment, no automatic fine, review reload and release')
    finally:pg.close()


def distances():
    pg,q=open_city()
    try:
        q('''rate=0;G.flags.motives=G.flags.rent=G.flags.weather=false;G.weather='Clear';window.saved384=encode147();window.trial384=(distance,rain=false)=>{startWorld(readState(JSON.parse(saved384)),true);rate=0;G.weather=rain?'Rain':'Clear';let u=G.cars.find(onBeat),leg=roadLeg(-6,2,1),start=lanePoint(leg,19);G.cars=G.cars.filter(c=>c===u||c.own);Object.assign(u,start,{s:5,d:1,ix:-5,iz:2});Object.assign(p,{...coords(start),x:start.x+distance,z:start.z+4.9,lot:'',ride:0});changeHeat(2,'Public disturbance',{self:true});G.surrender=true;let n=0,max=0;while(n<1200&&!G.officers.length){let x=coords(u);worldTime+=.05;pursuit(.05);max=Math.max(max,dist(x,u));n++}return [n,police[0]===u,max<1.18,G.officers[0]?.unit===u.id,frame54()]};0''')
        a=q('[trial384(34),trial384(147),trial384(147,true)]');assert all(x[1:]==[True,True,True,0] for x in a) and a[0][0]<a[1][0]<a[2][0]<1200,a
        print('PASS · 34 m / 147 m / rain arrival seconds:',[v[0]/20 for v in a])
        a=q('''let c=police[0],id=c.id;for(let i=0;i<360&&!inFacility();i++){worldTime+=.05;pursuit(.05)}let d=courtFor(p),t=tripsToStation.get(d?.id),walking=t?.approach384;let trip=0;while(courtFor(p)?.stage==='transit'&&trip++<6300){worldTime+=.05;moveTransports(.05)}[walking,d?.stage,t?.c===c,c.id===id,dist(c,L.station.entry)<50,p.lot,frame54()]''');assert a==[True,'holding',True,True,True,'station',0],a
        print('PASS · officer approach, walk to actual cruiser, physical station drop, booking')
    finally:pg.close()

if __name__=='__main__':
    try:run();distances();assert not errors,errors
    finally:browser.close();pl.stop()
