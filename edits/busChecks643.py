"""A pursuing unit behind a standing bus goes round it instead of waiting."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P
try:
 pg,q=open_city();pg.set_default_timeout(280000);q(P.BOOT)
 r=q(r"""(()=>{const out=[];
 for(const seed of [3,8,14,21,5])for(const real of [1,0]){boot627(seed);G.flags.traffic=false;for(const c of G.cars)if(c.ai&&!c.patrol)c.removed=true;let b=null;
  // Find a stopped bus: walk the player along the line until one is near.
  for(const s of places.filter(l=>l.id.startsWith('bus')).slice(0,14)){Object.assign(p,freeFoot(s),{lot:''});for(let i=0;i<500&&!b;i++){simulate(.05);if(ui.length)closeAll();b=near136.find(x=>x.speed<.1&&dist(x,p)<60)}if(b)break}
  if(!b){out.push([seed,'no bus']);continue}
  const sn=Math.sin(b.a),cs=-Math.cos(b.a),at={x:b.x-sn*26,z:b.z+cs*-26},goal={x:b.x+sn*95,z:b.z+cs*95};
  if(!real){at.x+=0}
  Object.assign(p,freeFoot(goal),{lot:''});const u=makeCar(nextCarId(),8,b.x-sn*26,b.z-cs*26,b.a,'#253b5d');prepareUnit(u);G.officers=[];police=[u];G.heat=3;G.search=99;G.local.trail={...coords(p),lot:'',person:p.id,id:0,lost:0,when:now()};
  const save=near136;let t=0,still=0,behind=0,worst=0;const d0=dist(u,p);
  for(;t<1200;t++){G.search=99;p.hp=100;simulate(.05);if(ui.length)closeAll();if(!police.includes(u)||dist(u,p)<34)break;const bb=near136.find(x=>dist(x,u)<18);if(abs(u.s)<.6){still+=.05;worst=Math.max(worst,still);if(bb)behind+=.05}else still=0}
  out.push([seed,+(t*.05).toFixed(0),+worst.toFixed(1),+behind.toFixed(1)]);break}
 return out})()""")
 print('seed, seconds to arrive, longest halt, halted beside a bus',r);ok=[v for v in r if len(v)>2]
 assert len(ok)>=3 and all(v[1]<45 and v[2]<3.5 for v in ok),r;assert not errors,errors;print('PASS · round the bus')
finally:browser.close();pl.stop()
