"""Drive real lane graphs with the local browser bridge. No instrumentation in release."""
from cityChecks349 import open_city, browser, pl, errors
import sys

SETUP='''closeAll();rate=0;if(p.lot)exitLot();G.h=13;G.weather='Clear';p.ride=0;delete p.deck88;
G.flags.traffic=true;G.flags.streetLife=G.flags.accidents=G.flags.motives=G.flags.biology=G.flags.approaches=false;
walkers=[];near136.length=0;police=[];window.realSignal766=signalColor;signalColor=()=>2;
window.rc766=(l,t,outer=false,type=0,v=11,pace=14)=>{
 const u=center766(l,t,outer),c=Object.assign(makeCar(9100+G.cars.length,type,u.x,u.z,u.a,'#4283aa'),u,{ai:true,d:l.d,ix:l.I,iz:l.J,s:v,cruise:pace,patrol:type===8});
 G.cars.push(c);return c
};
window.clear766=l=>{crossingLocks.clear();G.cars=[];p.ride=0;Object.assign(p,{x:l.x+29,z:l.z+32,lot:''})};
window.test766=(l,c,dt=.05)=>{worldTime+=dt;trafficTick(dt);return alongLeg(l,c)};
window.ls766=[];for(let i=-8;i<8;i++)for(let j=-8;j<8;j++)for(let d=0;d<4;d++){
 const l=roadLeg(i,j,d);if(!l||!avenue388(l)||!avenue388(roadLeg(l.I,l.J,d))||circle89(l.I,l.J)||meet143.has(l.I*64+l.J)||junctions88.has(l.I*64+l.J))continue;
 ls766.push(l)
}window.av766=ls766.find(l=>!roadRun94(l)&&clearOuter388(l)&&l.d===1&&!stopAt(l.I,l.J));0'''


def lines(q):
    a=q('''let tests=0,fail=[];signalColor=()=>0;
    for(const l of ls766.filter(l=>!roadRun94(l)&&!stopAt(l.I,l.J)).slice(0,28))for(const right of [false,true]){
      clear766(l);let c=rc766(l,SPAN-44,right),nx=roadLeg(l.I,l.J,l.d),t;
      for(let j=0;j<146;j++)t=test766(l,c);
      const diff=abs(offset766(l,c)-avenueOffset388(t,right));tests++;
      let origin={edge:l,t:40,cost:0,path:[center766(l,40,right)]},end={edge:nx,t:82,cost:0,path:[center766(nx,82,right)]};
      const g=assembleGuide(c,connectRoads(c,[origin],[end])),q=roadSample(g,g.events[0].stop);
      if(diff>.19||abs(offset766(l,q)-avenueOffset388(t,right))>.035||abs(c.s)>.1||abs(t-SPAN+11.8+CAR[c.type].l/2)>.28)fail.push([l.key,right,diff,t,c.s,offset766(l,q)])
    }signalColor=()=>2;[tests,fail.length,fail.slice(0,4)]''');print('Lane retention: NPC and guidance',a);assert a[0]>=16 and not a[1],a


def walk(q):
    a=q('''G.cars=[];p.ride=0;walkers=[];let bad=[],done=0;
    for(const e of edges88){const q=center766(e,7,false);Object.assign(p,coords(q),{a:q.a});delete p.deck88;
      for(let t=7;t<e.span88-6.8;t+=.49){const v=center766(e,t,false);moveActor(p,v.x-p.x,v.z-p.z);
       if(dist(p,v)>.015||(p.deck88||0)!==v.deck88||abs(walkHeight126(p.x,p.z)-carLevel88(v))>.001){bad.push([e.deck88,e.sign,t,dist(p,v),p.deck88,v.deck88]);break}
      }if(!p.deck88)done++
    }[done,bad.length,bad.slice(0,4)]''');print('Entrances, grades, level exits',a);assert a[:2]==[16,0],a


def traffic(q):
    b=q('''let results=[];
    for(const road of [av766,ls766.find(l=>roadRun94(l)&&clearOuter388(l)),edges88[2],edges88[5]]){
     if(!road)continue;
     for(const outer of [false,true])for(const stopped of [false,true]){
      clear766(road);const deck=!!road.span88,at=deck?197:20;
      const a=rc766(road,at,outer,8,deck?16:10,14),b=rc766(road,at+(deck?41:29),outer,0,stopped?0:4,4);
      if(stopped){b.ai=false;b.stand=b.hazards=true}
      let gap=90,passed=false,signal=false,lateral=0,elapsed=0;
      for(let i=0;i<360;i++){
       elapsed+=.05;const t=test766(road,a);if(blinking(a))signal=true;
       if(abs(t-alongLeg(road,b))<4.65)gap=Math.min(gap,abs(offset766(road,a)-offset766(road,b)));
       lateral=Math.max(lateral,abs(offset766(road,a)-offset766(road,center766(road,t,outer))));
       if(t>alongLeg(road,b)+7&&t<(road.span88||SPAN)-14){passed=true;break}
       if(t>(road.span88||SPAN)-10)break
      }
      results.push([road.key,outer,stopped,passed,signal,+elapsed.toFixed(1),+gap.toFixed(2),+lateral.toFixed(2),a.hp+b.hp]);
     }
    }results''');print('Patrol passes: straight, bends, both decks',b);assert len(b)>=12 and all(t[3] and t[4] and 2.3<t[6]<6 and t[8]==200 for t in b),b


def run():
    pg,q=open_city();pg.set_default_timeout(65000);q(SETUP)
    for k in (sys.argv[1:] or ['lines','walk','traffic']):globals()[k](q)
    pg.close();assert not errors,errors

if __name__=='__main__':
    try:run()
    finally:browser.close();pl.stop()
