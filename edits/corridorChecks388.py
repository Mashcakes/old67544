"""Physical cross-section of both directions of every Palmera street."""
from cityChecks349 import open_city,pl,browser,errors

def run():
    pg,q=open_city()
    try:
        a=q('''let gap=[],stats={links:0,avenues:0,samples:0,outer:0,front:0};
        for(let i=EDGE;i<=9;i++)for(let j=EDGE;j<=9;j++)for(let d=0;d<4;d++){
         const l=roadLeg(i,j,d);if(!l)continue;
         stats.links++;const w=avenue388(l);if(w){stats.avenues++;if(clearOuter388(l))stats.outer++}
         if(frontage88.has(l.key))stats.front++;
         for(let t=12;t<SPAN-11;t+=1.5){
          let a=lanePoint(l,t),b=lanePoint(l,t,avenueOffset388(t,true));stats.samples++;
          if(!Number.isFinite(a.x+a.z+a.a)||solid(a.x,a.z,1.15)||w&&(solid(b.x,b.z,1.15)||t>32&&t<SPAN-32&&abs(dist(a,b)-3.45)>.001)){gap.push([l.key,t]);break}
         }
        }
        let bad=entrances.filter(l=>l.entry&&solid(l.entry.x,l.entry.z,.31)),blocked=entrances.filter(l=>l.apron&&blockedAt(G.cars[0],l.apron.x,l.apron.z,l.apron.a));
        [stats,gap.slice(0,10),bad.length,blocked.length,SPAN,road(EDGE),Math.abs(road(9)-424.3)<1e-5,aprons.length,frame54()]''');assert a[1:]==[[],0,0,132,-1951.7,True,434,0] and a[0]['outer']>0 and a[0]['front']>0,a
        print('PASS · roads',a[0], 'doors, aprons and borders')
        a=q('''let l=roadLeg(2,3,2),t=SPAN/2,a=lanePoint(l,t),b=lanePoint(l,t,5.39),q=checkCurb({...b,type:0});
        let g=roadLeg(-9,2,1),u=G.cars.find(c=>c.own);Object.assign(u,lanePoint(g,21));sitIn(u);closeAll();pinLocation(L.orchard);closeAll();let n=course286();
        [q.reason.includes('Through lanes'),abs(dist(a,b)-3.45)<.001,n.path?.points.length>100,n.total>1000,frame54()]''');assert a==[True,True,True,True,0],a
        print('PASS · through lanes are not car parks, county line to the farm with the live GPS guide')
    finally:pg.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()
