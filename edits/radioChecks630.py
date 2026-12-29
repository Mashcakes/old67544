"""Moving chases: traffic makes way, enough units, nearest swapped in, passers-by join, calls arrive late, units don't stay stuck, limits by policy, clean release."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P
RUN=r"""window.chase630=(seed,level,speed,secs,kind)=>{boot627(seed);G.flags.streetLife=true;const l=leg627([4,3,5],[3,4,5]),c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(l,58,3.25),{s:0,ai:false,removed:false,stored:false,hp:100,fuel:100});sitIn(c);Object.assign(p,coords(c));
 const r=rng(seed*77+5);let path=[];const more=()=>{const g=leg627([cl(street(c.x)+Math.round(r(-3,3)),-6,7)],[cl(street(c.z)+Math.round(r(-3,3)),-6,7),3,4,2,5])||l;path=streetRoute(c,lanePoint(g,60,3.25))};
 changeHeat(level,kind,{self:true});const u0=new Map();let n=0,fresh=0,most=0,worst=0,near=1e9,dup=0,both=0;
 for(let k=0;k<secs*20&&G.heat;k++){let go=speed*.05;while(go>0){if(!path.length)more();const a=path[0];if(!a)break;const d=dist(c,a);if(d<=go){Object.assign(c,{x:a.x,z:a.z});go-=d;path.shift()}else{c.a=angle(c,a);c.x+=sin(c.a)*go;c.z-=cos(c.a)*go;go=0}}
  c.s=speed;c.hp=c.fuel=100;Object.assign(p,coords(c));p.hp=100;simulate(.05);G.accident=null;if(ui.length)closeAll();n++;fresh+=freshContact();most=Math.max(most,police.length);
  if(new Set(police).size!==police.length)dup++;for(const u of police){if(G.cars.includes(u))both++;near=Math.min(near,dist(u,p));const v=u0.get(u.id)||{x:u.x,z:u.z,t:0};if(dist(v,u)>7||u.duty!=='respond'||dist(u,p)<16){v.x=u.x;v.z=u.z;v.t=0}else v.t+=.05;worst=Math.max(worst,v.t);u0.set(u.id,v)}}
 return {secs:Math.round(n*.05),fresh:+(fresh/n).toFixed(2),most,used:u0.size,worst:Math.round(worst),near:Math.round(near),dup,both}};0"""
def main():
 pg,q=open_city();pg.set_default_timeout(280000);q(P.BOOT);q(RUN)
 rows=[]
 for a in ((47,5,20,100),(21,5,16,100),(90,4,16,100)):
  r=q("chase630(%d,%d,%d,%d,'Assault with a firearm')"%a);rows.append(r);print('Violent chase',a,r);assert r['most']>=4 and r['worst']<26 and not r['dup'] and not r['both'],r
 assert sum(r['near']<30 for r in rows)>=2,rows
 r=q("""(()=>{boot627(5);const out=[];for(const h of [1,2,3,4,5]){G.heat=h;G.local.bolos=[];const a=want630();G.local.bolos=[{id:9,kind:'Assault with a firearm',level:h,person:p.id,until:now()+9}];out.push([a,want630()])}G.heat=0;G.local.bolos=[];return out})()""");print('Units by level: traffic, violent',r);assert r==[[1,1],[2,2],[3,3],[3,4],[3,5]],r
 # An ordinary driver with a patrol coming up behind moves over; the same driver ignores one that is off duty.
 r=q(r"""(()=>{const go=on=>{boot627(5);G.flags.streetLife=false;const l=leg627([4,3],[3,4]),a=G.cars.find(c=>c.ai&&!c.patrol&&c.type<6);for(const c of G.cars)if(c!==a&&!c.own&&dist(c,lanePoint(l,50,3))<90)c.removed=true;Object.assign(p,freeFoot(lanePoint(l,50,14)),{lot:''});Object.assign(a,lanePoint(l,34,3.25),{d:l.d,ix:l.I,iz:l.J,s:8,cruise:8,turnTo:null,plan:null,removed:false,stall:0});
  const u=makeCar(nextCarId(),8,0,0,l.a,'#253b5d');Object.assign(u,lanePoint(l,14,3.25),{patrol:true,s:8});prepareUnit(u);u.s=8;G.heat=on?3:0;police=[u];const s0=acrossLeg(l,a);for(let i=0;i<60;i++){trafficTick(.05);const q=lanePoint(l,Math.min(90,14+i*.4),3.25);u.x=q.x;u.z=q.z}const s=acrossLeg(l,a);police=[];G.heat=0;return +(s-s0).toFixed(1)};return [go(true),go(false)]})()""");print('Driver moves over: siren, none',r);assert r[0]>1.2 and abs(r[1])<.9,r
 r=q(r"""(()=>{boot627(5);const l=leg627([4,3],[3,4]),c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(l,58,3.25),{removed:false,stored:false,hp:100,fuel:100});sitIn(c);Object.assign(p,coords(c));G.heat=4;G.search=50;G.local.bolos=[{id:900,kind:'Assault with a firearm',level:4,person:p.id,carId:c.id,until:now()+50}];const t=G.local.trail={...coords(c),lot:'',person:p.id,carId:c.id,id:900,lost:0,when:now()};
  // relief: the far unit is released, a much nearer patrol takes the call
  const beats=G.cars.filter(availableBeat425),far=beats.sort((a,b)=>dist(b,p)-dist(a,p))[0];joinPursuit(far);far.joined630=-99;const N=lanePoint(leg627([4,3,5],[3,4,5]),30,3.25),n0=G.cars.find(availableBeat425);Object.assign(n0,N);turn630=0;relieve630(coords(p));const relief=[police.includes(far),police.includes(n0),G.cars.includes(far)];
  // a call: late, and it says where the car was
  calls630.push({x:c.x,z:c.z,a:0,wheels:true,deck88:0,at:worldTime,due:worldTime+5,id:900,city:G});const was=coords(c);t.x+=300;c.x+=40;p.x+=40;phone630();const early=dist(t,was)>200;worldTime+=5.1;phone630();const late=dist(t,was)<.1;
  calls630.push({...was,at:0,due:0,id:1,city:G});phone630();const stale=!calls630.length;clearHeat();return [...relief,early,late,stale,police.length,G.cars.filter(x=>x===far).length]})()""");print('Relief, late call, stale call, release',r);assert r==[False,True,True,True,True,True,0,1],r
 pg.close()
if __name__=='__main__':
 try:main();assert not errors,errors;print('PASS · chases, unit counts, making way, relief, calls, release')
 finally:browser.close();pl.stop()
