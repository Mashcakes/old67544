"""Normal impacts, constrained recoil, traffic desk, and loss records."""
from cityChecks349 import open_city,pl,browser,errors


def run():
    pg,q=open_city(True);pg.set_default_timeout(7000);pane=pg.locator('#panel')
    def tap(name):pane.get_by_role('button',name=name).first.tap()
    try:
        a=q('''rate=0;G.flags.accidents=G.flags.traffic=true;G.flags.rent=G.flags.motives=false;let c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(roadLeg(-6,2,1),25));sitIn(c);closeAll();window.c385=c;
        window.strike385=(v=22,type=4,driver=true)=>{let b=makeCar(nextCarId(),type,c385.x+5.25,c385.z,PI/2,'#ff6500');G.cars.push(b);Object.assign(b,{ai:driver,s:0,d:1,ix:-5,iz:2});c385.s=v;resolveHit(c385,{other:b,nx:-1,nz:0},v);return b};
        let heavy=makeCar(981,4,0,0,0,'#ff6300'),light=makeCar(982,1,0,0,0,'#ff6300');heavy.ai=true;heavy.s=0;
        let h=impulse385(light,heavy,15,-1,{nx:0,nz:1},15),m=mass385(light),n=mass385(heavy);driving.secure=false;let risk=injury385(c,17,true);driving.secure=true;
        [m<n,h.a>h.b,Math.abs(m*h.v+n*h.w-m*15)<.001,m*h.v**2+n*h.w**2<m*225,risk>injury385(c,17,true),injury385(c,17,true)<injury385(c,17,false),frame54()]''');assert a==[True]*6+[0],a
        a=q('''let c=c385,b=strike385(),r=incident385(),k=harbor358().claims.length,front=c.panels290[0];for(let i=0;i<39;i++)simulate(.05);const opt=prompts().find(a=>a[1]==='Collision scene');opt?.[2]();[r.other===b.id,r.driver,!c.hazards,c.bag385,front>b.panels290[1],b.hazards,c.hp<100,p.hp<100,!!other385(r),k,!!opt,fit349(),frame54()]''');assert a==[True]*9+[1,True,0,0],a
        tap('Hazard lights · Off');assert q('c385.hazards && incident385().hazards')
        tap('Hazard lights · On');assert q('!c385.hazards && !incident385().hazards')
        tap('Check on the driver');tap('Exchange details');tap('Call traffic desk');tap('File statement');tap('Harbor Mutual');assert q("current().id==='insurance359'&&current().arg.tab==='claims'")
        a=q('''closeAll();let r=incident385(),name=r.contact,n=G.fines.length,e=reload54();const c=car(),s=incident385();let saved=!!s.filed&&s.exchanged&&s.contact===name&&c.bag385&&!!log385(s);let k=harbor358().claims.length;act385(s,'filed');repair290(c,2);let half=!!c.bag385;repair290(c,100);watch385(100);show('reports',{tab:'local'});[e,saved,k,half,!c.bag385,!c.panels290,!!s.closed,!near385(),n===G.fines.length,$('panel').innerText.includes('Last collision'),fit349(),frame54()]''');assert a==[0,True,1]+[True]*7+[0,0],a
        print('PASS · momentum, mass, restitution, belt, airbag, front/rear dents, stopped driver, statement, separate insurance loss, full repair, closure and reload')
        a=q('''closeAll();G.road385=null;worldTime+=10;let c=car();window.c385=c;Object.assign(c,lanePoint(roadLeg(-6,2,1),55));Object.assign(p,coords(c));let b=strike385(13,1,false);c.s=0;let r=incident385();show('incident385');act385(r,'checked');act385(r,'exchanged');[!r.driver,r.contact,!!r.exchanged,!c.bag385,frame54()]''');assert a==[True,'Contact note left',True,True,0],a
        a=q('''closeAll();G.road385=null;worldTime+=10;let c=car();Object.assign(c,lanePoint(roadLeg(-6,2,1),75));Object.assign(p,coords(c));let b=strike385(42,1);b.s=c.s=0;let r=incident385();show('incident385');act385(r,'checked');act385(r,'aid');[r.help,!!recordOf(b)?.rescue201,fit349(),frame54()]''');assert a==[True,True,0,0],a
        print('PASS · contact note on parked vehicle, injured driver and ambulance assignment')
    finally:pg.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()
