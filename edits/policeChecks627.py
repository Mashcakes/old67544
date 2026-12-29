"""Officers go back to the car when you drive off; no unit left standing; pursuit policy; warnings and tickets; follow-up; save; side hills."""
from cityChecks349 import open_city,browser,pl,errors
BOOT=r"""window.boot627=(seed)=>{startWorld(newState(profile({age:31}),'free',{...opt.flags,traffic:true,weather:false,accidents:false,approaches:false,socialEvents:false,biology:false,motives:false,streetLife:false,aging:false,rent:false},false,seed));closeAll();rate=0;G.weather='Clear';G.h=11;if(p.lot)exitLot();Object.assign(residentCard(),{license:33})};
window.leg627=(is,js)=>{for(const i of is)for(const j of js)for(const d of [0,1]){const l=roadLeg(i,j,d);if(l&&!frontage88.has(l.key)&&!roadRun94(l)){const v=checkCurb({...lanePoint(l,58,5.97),type:0});if(v.street&&!v.reason)return l}}};
window.stop627=(seed)=>{for(let t=0;t<9;t++){boot627(seed+t);const l=leg627([4,3,5,2],[3,4,5,2]),c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(l,58,5.97),{s:0,ai:false,removed:false,stored:false,hp:100,fuel:100});sitIn(c);Object.assign(p,coords(c));
  const u=makeCar(nextCarId(),8,0,0,c.a,'#253b5d');Object.assign(u,lanePoint(l,46,3.25),{patrol:true,ai:true,d:l.d,ix:l.I,iz:l.J,cruise:11,s:5});G.cars.push(u);c.s=17;const e=speedNotice(c,u,'Excess speed');if(!e)continue;c.s=0;const s=playerStop();s.assist=true;let n=0;while(s.phase!=='papers'&&n++<1600)simulate(.05);if(s.phase==='papers')return {s,c,u}}throw Error('no stop')};0"""
def returns(q):
 r=q(r"""(()=>{const out=[];for(const seed of [3,21,47,60,90]){const {s,c,u}=stop627(seed);ask338={at:-9,what:''};flee338(s,'Fleeing a traffic stop',3);const far=lanePoint(leg627([-3,-4,-2,-5],[-2,-3,-1]),58,5.97);let foot=0,still=0,worst=0,inBlock=0,after=0;
  for(let k=0;k<2400;k++){if(k<60){c.s=20;moveVehicle(c,sin(c.a),-cos(c.a),0)}else if(k===60)Object.assign(c,far,{s:0});Object.assign(p,coords(c));p.hp=100;simulate(.05);if(ui.length)closeAll();
   if(G.officers.some(o=>o.unit===u.id))foot+=.05;if(!u.removed&&abs(u.s)<.1)still+=.05;else still=0;if(u.duty==='respond'&&G.heat)worst=Math.max(worst,still);if(!G.heat&&u.ai&&!u.removed){after++;if(abs(roadFrame(u).offset)>12&&Math.min(abs(u.x-road(street(u.x))),abs(u.z-road(street(u.z))))>12&&!roadFrame(u).curve&&!roadLabel89(u)&&!onPike143(u))inBlock++}}
  out.push([seed,+foot.toFixed(1),+worst.toFixed(1),inBlock,after>0])}return out})()""")
 print('Seed, seconds on foot, longest halt while searching, steps off the road, back on beat')
 for v in r:print('  ',v);assert v[1]<8 and v[2]<14 and v[3]<20 and v[4],v
 r=q(r"""(()=>{const {s,c,u}=stop627(130);flee338(s,'Fleeing a traffic stop',3);for(let k=0;k<200;k++)simulate(.05);
  // Left the car round the corner: the empty car is found, and only then do they search on foot.
  const q=freeFoot({x:c.x+60,z:c.z+60});p.ride=0;Object.assign(p,q);const t=G.local.trail;t.wheels627=true;t.link521=false;const a={x:c.x+9*sin(c.a),z:c.z-9*cos(c.a)};const far=parked627({x:c.x+70,z:c.z}),near=parked627(a);return [far,near,t.wheels627,dist(t,c)<.1]})()""");print('Empty car found',r);assert r==[False,True,False,True],r
def policy(q):
 r=q(r"""(()=>{const out={};const chase=(kinds,level,speed)=>{boot627(5);const l=leg627([4,3],[3,4]),c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(l,30,3.25),{s:speed,removed:false,stored:false,hp:100,fuel:100});sitIn(c);G.heat=level;G.search=60;G.local.bolos=[{id:900,kind:kinds,level,person:p.id,outfit:null,carId:c.id,vehicle:'x',color:c.col,until:now()+50,at:now(),x:c.x,z:c.z,area:'x'}];G.local.trail={...coords(c),lot:'',person:p.id,outfit:null,carId:c.id,color:c.col,id:900,lost:0,when:now(),link521:true};G.surrender=false;let t=0;const keep=freshContact;while(t<120&&G.heat){c.s=speed;G.local.trail.link521=t<45;policeNear=999;if(policy628(.05))break;t+=.05}return [+t.toFixed(0),G.heat,G.follow628?.length||0,G.local.bolos.length]};
  out.fastTraffic=chase('Fleeing a traffic stop',3,40);out.slowTraffic=chase('Fleeing a traffic stop',3,14);out.assault=chase('Assault with a firearm',3,33);out.police=chase('Attempted carjacking of a patrol car',3,33);
  chase('Fleeing a traffic stop',3,40);const n=G.fines.length,pts=G.points;saveGame('p627',true);loadGame('p627');closeAll();const kept=G.follow628?.length;morning628(G.day);out.filed=[kept,G.fines.length-n,G.points-pts,G.local.bolos.some(b=>b.id===900),G.follow628.length];
  chase('Failure to yield',2,40);G.follow628[0].known=false;const m=G.fines.length;morning628(G.day);out.unknown=[G.fines.length-m,G.local.bolos.some(b=>b.id===900)];return out})()""");print('Pursuits: seconds, heat, follow-ups, notices',r)
 a,b=r['fastTraffic'],r['slowTraffic'];assert a[1]==0 and a[2]==1 and 50<a[0]<80 and b[1]==3 and r['assault'][1]==3 and r['police'][1]==3 and r['filed']==[1,1,2,False,0] and r['unknown']==[0,True],r
def tickets(q):
 r=q(r"""(()=>{boot627(5);const c=G.cars.find(c=>c.own),out={};let all=0,n=0;const mix=[[7,30],[12,34],[17,22],[22,9],[28,5]];for(const first of [true,false])for(const [over,w] of mix){let k=0;for(let i=0;i<400;i++)k+=warned628({speed:56+over*1.609,limit:56,driver:c,event:{id:i*7+over},mine:false},first,'');out[(first?'clean ':'prior ')+over]=+(k/400).toFixed(2);all+=k/400*w*(first?.7:.3);n+=w*(first?.7:.3)}out.ticketed=+(1-all/n).toFixed(2);
  out.same=[1,2,3,4].every(i=>{const s={speed:66,limit:56,driver:c,event:{id:i},mine:true,took628:5};return warned628(s,true,'')===warned628(s,true,'')});out.slack=slack628(c);return out})()""");print('Warning rate by mph over',r);assert .62<r['ticketed']<.78 and r['clean 7']>r['clean 17']>r['clean 28']==0 and r['clean 12']>r['prior 12'] and r['same'],r
def hills(q):
 r=q(r"""(()=>{const s={nx:-1},e=Math.max(...[0,20,48,52].map(d=>own629(s,WORLD_MIN-d)));return [e,own629(s,WORLD_MIN-160),own629({nx:0},WORLD_MIN)]})()""");print('Side hills start',r);assert r==[0,1,1],r
if __name__=='__main__':
 pg,q=open_city();pg.set_default_timeout(280000);q(BOOT)
 try:returns(q);policy(q);tickets(q);hills(q);assert not errors,errors;print('PASS · officers return, units free, policy, follow-up, tickets, save, hills')
 finally:browser.close();pl.stop()
