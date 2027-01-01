"""The checks run in an instrumented browser, never on the public page."""
from cityChecks349 import open_city, pl, browser, errors


def survey(q):
    print('Grid, places, driveways, deck traffic, farm / valley ends',q('''rate=0;if(p.lot)exitLot();closeAll();[SPAN,ORIGIN,WORLD_MIN,road(9),entrances.length,aprons.length,entrances.filter(l=>l.entry&&solid(l.entry.x,l.entry.z,.31)).map(l=>l.id).slice(0,10),frame54(0),G.cars.filter(c=>c.deck88).length,near136.length,spine617.at(-1),spine553.at(-1)]'''))
    result=q('''let gap=[],stats={links:0,avenues:0,samples:0,outer:0,front:0},bus=[],deck=[];
    window.dummy99={...G.cars[0],type:11,ai:true};
    for(let i=EDGE;i<=9;i++)for(let j=EDGE;j<=9;j++)for(let d=0;d<4;d++){
      const l=roadLeg(i,j,d);if(!l)continue;stats.links++;const w=avenue388(l);
      if(w){stats.avenues++;if(clearOuter388(l))stats.outer++}if(frontage88.has(l.key))stats.front++;
      for(let t=12;t<SPAN-11;t+=1.5){let a=lanePoint(l,t),b=lanePoint(l,t,avenueOffset388(t,true));stats.samples++;
       if(!Number.isFinite(a.x+a.z+a.a)||solid(a.x,a.z,1.15)||w&&(solid(b.x,b.z,1.15)||abs(dist(a,b)-3.66)>.001)){
         gap.push([i,j,d,t,+a.x.toFixed(1),+a.z.toFixed(1)]);break}
      }
    }
    for(const g of edges88)for(let t=10.4;t<g.span88-10.3;t+=.45)for(const outer of [false,true]){
     const q=expressPoint88(g,t,outer);if(blockedAt({...dummy99,deck88:g.deck88},q.x,q.z,q.a,[],true,g.deck88))deck.push([g.deck88,g.sign,t,outer])
    }
    for(const [k,r] of Object.entries(lines134)){if(r.rail)continue;for(const l of r.links){for(let t=0;t<l.length;t+=.5){let q=roadSample(l.path,t);
     if(blockedAt({...dummy99,type:18,ai:true},q.x,q.z,q.a,[],true,0)){bus.push([k,l.from,l.to,t,+q.x.toFixed(1),+q.z.toFixed(1)]);break}
    }}}
    [stats,gap.length,gap.slice(0,8),bus.length,bus.slice(0,10),deck.length,deck.slice(0,3),frame54(0)]''')
    print('Grid, scheduled bus, expressway obstructions',result)
    local=q('''let bad=[],f=aprons.filter(l=>blockedAt(dummy99,l.x,l.z,l.a,[],true,0)),road=[];
    for(const q of [...spine553,...spine617])for(const k of [-1,1]){const a=off553(q,k*2.17);if(solid(a.x,a.z,1.26))road.push([a.x,a.z])}
    for(const l of edges88)for(const k of [-1,1]){
     const e=k===1?roadLeg(l.i,l.j,l.d):roadLeg(l.i+l.dx,l.j+l.dz,mod(l.d+2,4));
     for(let t=10;t<SPAN-10;t+=.42){let q=lanePoint(e,t);if(!blockedAt(dummy99,q.x,q.z,q.a,[],true,0))continue;
       bad.push([l.deck88,l.sign,k,+t.toFixed(1),+q.x.toFixed(1),+q.z.toFixed(1)]);break}
    }[bad.length,bad.slice(0,8),road.length,road.slice(0,3),f.length,f.slice(0,5).map(l=>l.lot)]''')
    print('Frontage, county, driveway obstructions',local)
    assert q('[reload54(),frame54(0)]')==[0,0]
    assert not any(result[1::2]+local[::2])


if __name__=='__main__':
    try:
        pg,q=open_city();pg.set_default_timeout(60000)
        survey(q)
        pg.close();assert not errors,errors
    finally:browser.close();pl.stop()
