"""Run after npm run assemble. Uses the same local-only bridge as filmChecks."""
from cityChecks349 import open_city, browser, errors, pl
from check import openGame, sim


def sources():
    page,q=open_city(True)
    try:
        a=q('''G.flags.socialEvents=true;G.h=11.1;
        const [a,b]=people().filter(open417);
        logDispatch('Reckless driving',L.stadium,{level:2,reported:true,place:'stadium',statements:[{id:a.id,call:true,filed:true,vehicle:true}]});
        let t=feed43().find(v=>v.source417?.via==='saw');
        logDispatch('Assault',L.home,{level:2,reported:true,lot:'home',place:'home',statements:[{id:b.id,call:true,filed:true}]});
        const single=feed43().filter(v=>v.source417?.via==='saw').length;
        for(const r of [relation(a.id),relation(a.id,b.id)])Object.assign(r,{met:true,trust:35});
        outing417(a,b,'cafe',true,true);let v=web43().posts.at(-1),before=allowed417(v);
        Object.assign(relation(b.id),{met:true,trust:19});let id=v.id;
        const res=[t.by===a.id,single,before,allowed417(v),public418(v),!!v.place,reload54()];
        G.flags.socialEvents=true;const restored=feed43().find(v=>v.id===id);
        relation(b.id).trust=0;[...res,!!restored,allowed417(restored),frame54()]''')
        assert a==[True,1,False,True,False,False,0,True,False,0],a
        q("closeAll();visitNet43('block');0")
        panel=page.locator('#panel')
        panel.get_by_role('button',name='Ask a neighbor').first.tap()
        panel.get_by_label('Post text').fill('Where can I get groceries?')
        panel.get_by_role('button',name='Share',exact=True).tap()
        a=q('''let t=web43().posts.at(-1);[current().id,t.board417,public418(t),feed43().includes(t),feed43(true).includes(t),fit349(),frame54()]''')
        assert a==['internet',True,True,False,True,0,0],a
        print('PASS · eyewitness, private venue, mutual trust, reload, public Blockline post and separate Loop feed')
    finally:page.close()


def pickup(hz,level):
    page,q=open_city()
    try:
        # Do not let the seeded evening forecast close the field mid-test.
        a=q('''const id='diamonds';G.h=18.25;G.flags.weather=false;G.weather='Clear';G.flags.streetLife=true;
        G.flags.biology=G.flags.motives=false;visitAt(L[id]);closeAll();sit413(dayFixture(id),%d);
        const dt=1/%d;let ball,n=0;while(n++*dt<7){simulate(dt);ball=parkBalls368.get(G)?.diamonds;if(ball?.flight)break}
        if(!ball?.flight)throw Error('Liberty: no pass at '+clock(G.h)+' · '+G.weather);
        const {to,end}=ball.flight;to.gone=true;to.x+=190;
        let miss,landed=false,peak=0;n=0;camYaw+=PI;
        while(n++*dt<7.7&&!ball.owner){
         const last=coords(ball);simulate(dt);to.gone=true;
         if(n===2)frame54(0);if(n*dt>=2&&n*dt<2+dt)camYaw-=PI;
         peak=Math.max(peak,dist(last,ball)/dt);if(!ball.flight)miss??=dist(ball,end);
         landed||=ball.y<=.2
        }[miss,landed,peak,!!ball.owner&&ball.owner!==to&&dist(ball,ball.owner)<.62,!!bench413(),frame54(0)]'''%(level,hz))
        assert a[0]<.001 and a[1] and a[2]<19.01 and a[3:]==[True,True,0],a
        print('PASS ·',hz,'Hz · interrupted pickup throw, ground contact and recovery at Liberty')
    finally:page.close()


def roadside():
    page=openGame((1250,798),False,True)
    try:
        a=sim(page,'''(()=>{reel.hold=true;G=reel.town;p=main();watching=true;
        try{
         const l=roadLeg(-6,2,1),c=G.cars.find(v=>v.ai&&v.type<8),unit=G.cars.find(onBeat),a=walkers[414],b=walkers[415];
         Object.assign(c,lanePoint(l,43),{ix:-5,iz:2,s:15.5,d:1,cruise:15.5,turnTo:null});
         Object.assign(unit,lanePoint(l,13),{ix:-5,iz:2,s:6,d:1,turnTo:null});G.cars=[c,unit];
         Object.assign(a,localPoint(c,0,CAR[c.type].l*.5+.32),{hp:100,down:false,gone:false});
         Object.assign(b,localPoint(c,3.8,3.9),{role:'Staff'});a.prom.anchor=coords(a);b.prom.anchor=coords(b);
         Object.assign(p,localPoint(c,-6,-1));citizen(c).restraint=.7;
         const impact=contactPeople(c,[a],c.s),e=G.local.log.at(-1),start=[impact,!!c.hazards,c.s,!!e.pending];
         let medical=false,officer=false,escort=false;
         for(let i=0;i<1050&&!G.civic.cases.length;i++){
          worldTime+=.05;G.h+=.05/95;streetFilm416(.05);medical||=!!runs201.size;
          officer||=!!c.hold416?.officer;escort||=!!c.hold416?.driver
         }
         return [...start,e.reported,medical,officer,escort,G.civic.cases[0]?.stage,G.responses416.size,gl.getError()]
        }finally{watching=false;G=null;p=null}})()''')
        assert a==[True,True,0,True,True,True,True,True,'transit',0,0],a
        print('PASS · title town, witness call, medical dispatch, stop, escort and transport; verdict is not automatic')
    finally:page.close()


if __name__=='__main__':
    try:
        sources();pickup(30,0);pickup(60,2);roadside();assert not errors,errors
    finally:browser.close();pl.stop()
