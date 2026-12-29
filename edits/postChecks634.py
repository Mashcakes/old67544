"""Farm-road junction kept clear; posts and signs as objects: hit, slow, fall, reload, repair; two wheels; whole words at each detail level; prices match the label; traffic unharmed."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P
def main():
 pg,q=open_city();pg.set_default_timeout(200000);q(P.BOOT)
 r=q(r"""(()=>{const ends=[spine617[0],spine617.at(-1),spine553[0],spine553.at(-1)],near=Math.min(...posts634.map(o=>Math.min(...ends.map(e=>dist(o,e)))));const lane=posts634.filter(o=>o.legs.some(l=>{const f=flats617(l)?frame617(l):valley553(l)?frame576(l):null;return f&&f.along&&abs(f.offset)<4.3})).map(o=>o.kind);
  const uniq=new Set(posts634.map(o=>o.key)).size===posts634.length,stands=posts634.every(o=>o.legs.every(l=>solid(l.x,l.z,.05)));return [posts634.length,Math.round(near),lane,uniq,stands,chunks.filter(c=>c.posts).length===blocks634.size]})()""");print('Posts, nearest to a junction, in a lane, unique, solid, drawn',r);assert r[0]>150 and r[1]>16 and not r[2] and r[3] and r[4] and r[5],r
 r=q(r"""(()=>{const out={};const go=(kind,v,o={})=>{boot627(5);G.flags.traffic=G.flags.streetLife=G.flags.accidents=false;simulate(.05);const s=posts634.find(x=>x.kind===kind&&!x.down&&(kind!=='marker'||!posts634.some(y=>y!==x&&dist(y,x)<6))),leg=s.legs[0],a=s.a,c=o.type?makeCar(nextCarId(),o.type,0,0,0,'#fff'):G.cars.find(c=>c.own);if(o.type){c.own=true;G.cars.push(c)}
   Object.assign(c,{x:leg.x-sin(a)*5.5,z:leg.z+cos(a)*5.5,a,s:v,removed:false,stored:false,hp:100,fuel:100});sitIn(c);Object.assign(p,coords(c));controlsFor(c).secure=true;const hp=p.hp;let n=0,s0=v;while(!s.down&&!c.laid512&&n++<60&&c.s>.3){s0=c.s;moveVehicle(c,sin(a)*c.s*.05,-cos(a)*c.s*.05);worldTime+=.05}
   const r={down:!!s.down,loss:+(1-c.s/v).toFixed(2),dmg:Math.round(100-c.hp),hurt:Math.round(hp-p.hp),off:p.ride!==c.id,gone:!solid(leg.x,leg.z,.05),stop:c.s<.5};tick634();r.err=frame54(0);
   if(o.keep){saveGame('p634',true);loadGame('p634');closeAll();simulate(.05);r.saved=!!s.down&&!!G.posts634[s.key]&&!solid(leg.x,leg.z,.05);p.ride=0;const far=freeFoot(coords(L.diner.entry));Object.assign(p,far,{lot:''});check634=0;G.day++;tick634();r.next=!!s.down;G.day++;check634=0;tick634();r.fixed=!s.down&&solid(leg.x,leg.z,.05)&&!G.posts634[s.key];
    // A different game starts with everything standing.
    knock634(s,{a:0,s:0,x:0,z:0,hp:100,type:0});boot627(6);simulate(.05);r.fresh=!s.down}
   for(const x of posts634)if(x.down)set634(x,null);G.posts634={};return r};
  out.marker=go('marker',14,{keep:true});out.sign=go('sign',18);out.limit=go('limit',12);out.slow=go('marker',1.8);out.slowSign=go('sign',3);out.moto=go('limit',12,{type:20});out.van=go('sign',16,{type:12});return out})()""")
 for k,v in r.items():print('  ',k,v)
 m=r['marker'];assert m['down'] and m['loss']<.12 and m['dmg']<4 and m['gone'] and m['saved'] and m['next'] and m['fixed'] and m['fresh'] and r['sign']['down'] and r['sign']['loss']>.15 and r['limit']['down'] and not r['slow']['down'] and r['slow']['stop'] and not r['slowSign']['down'] and not r['moto']['down'] and r['moto']['off'] and r['van']['down'] and all(v['err']==0 for v in r.values()),r
 # Every triangle of a word sits in the same detail level.
 r=q(r"""(()=>{const out=[];for(const [h,want] of [[.2,'near'],[.43,'mid'],[.9,'far']]){tr();facadeType(0,2,0,'EXIT 30 GAS',9,h,'#fff',1,true);const m=finishMesh();out.push([h,m.large,m.mid,m.count])}tr();facadeType(0,2,0,'MOTOR COURT',3.4,.41,'#fff',1,true);const n=finishMesh().count/3;return [out,n]})()""");print('Detail levels: height, far, middle, near; triangles in a sign line',r)
 a,b,c=r[0];assert a[1]==a[2]==0 and a[3]>0 and b[1]==0 and b[2]==b[3] and c[1]==c[3] and r[1]<900,r
 r=q(r"""(()=>{const was=facadeType;const seen=[];boot627(5);const l=fuelStops[0],out=[];for(const miles of [true,false]){G.modern.miles=miles;const n=pumpRate(l)*(miles?3.785411784:1);out.push([unitLabel(l).includes(n.toFixed(2)),+n.toFixed(2)])}G.modern.miles=true;return out})()""");print('Board and label',r);assert all(v[0] for v in r) and r[0][1]>2,r
 # Everyday traffic and a patrol chase leave the posts alone unless they really leave the road.
 r=q(r"""(()=>{boot627(21);G.flags.streetLife=true;simulate(.05);const s=spine553[Math.floor(spine553.length*.4)];Object.assign(p,freeFoot(off553(s,14)),{lot:''});let e=0;for(let i=0;i<900;i++){simulate(.05);if(ui.length)closeAll()}const t=performance.now();for(let i=0;i<60;i++)drawWorld();return [posts634.filter(o=>o.down).length,+((performance.now()-t)/60).toFixed(1),gl.getError()]})()""");print('45 s of traffic: posts down, draw ms',r);assert r[0]<=1 and r[2]==0,r
 pg.close()
if __name__=='__main__':
 try:main();assert not errors,errors;print('PASS · junction, posts, falls, save, repair, wheels, words, prices, traffic')
 finally:browser.close();pl.stop()
