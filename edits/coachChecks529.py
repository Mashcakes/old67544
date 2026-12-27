"""Four real B2 units on leg 22→14. Reproduce a blocked exit, not a claimed save match."""
from cityChecks349 import open_city,pl,browser,errors

SETUP='''let rr=rng(771);Math.random=()=>rr(0,1);rate=0;G.h=18.5;G.weather='Clear';G.flags.traffic=false;G.cars=[];walkers=[];crossers.clear();police=[];Object.assign(p,L.office.entry,{lot:''});
window.line529=(index,ages)=>{
 const r=lines134.B2,l=r.links[index],link=link134();link.time=2100;link.late={};link.out175={};forget252();G.cars=[];
 for(const line of Object.values(lines134))if(!line.rail)for(let i=0;i<line.count;i++){
  const id=line.key+':'+i;
  if(line!==r||i>=ages.length)link.out175[id]=link.time+600;
  else link.late[id]=link.time-r.offset-i*r.interval-l.start-ages[i]
 }
};window.tick529=(dt=.05)=>{link134().time+=dt;worldTime+=dt;streetTick136(dt);return near136.filter(x=>x.key==='B2').sort((a,b)=>a.unit-b.unit)};
window.block529=(n=3,mode='lane',real=false,dt=.05)=>{
 const r=lines134.B2,l=r.links[5],ev=l.path.events[n],e=ev.stop,at=k=>l.times[l.s.findIndex(v=>v>k)],old=signalColor;
 const duration=23,side=mode==='parallel'?6.5:0,ems=mode==='ems';
 line529(5,[0,1,2,3].map(j=>at(e-33-16*j)));
 if(!real)signalColor=()=>2;
 const next=roadSample(l.path,ev.end+(ems?-8:2)),u=makeCar(87654,ems?11:0,next.x+side*cos(next.a),next.z+side*sin(next.a),next.a+(ems?PI/2:0),'#aca545');Object.assign(u,{stand:true,ai:true,ems201:ems,response:ems});G.cars=[u];
 let hits=0,queue=0,first=0,last=0,max=0,before,stop=0;
 try{for(let i=0;i<(duration+54)/dt;i++){
  const time=i*dt;if(time>=duration)G.cars=[];
  const a=tick529(dt);if(a.length!==4||a.some((v,j)=>v.unit!==j))throw Error('Missing coach');
  for(let j=0;j<4;j++){
   for(let k=j+1;k<4;k++)if(overlap(a[j].shell,a[k].shell))hits++;
   if(G.cars.length&&overlap(a[j].shell,boundsFor(u)))hits++;
   if(before)max=Math.max(max,dist(a[j],before[j])/dt)
  }
  before=a;
  if(time<duration){first=a[0].metres-e;if(Math.abs(first)<3&&a[0].speed<.25)stop+=dt}
  if(a[3].metres>ev.end+6.6){last=time-duration;break}
  if(a[0].why252==='Queue')queue++
 }}finally{signalColor=old}
 return [n,mode,real,dt,hits,queue,+first.toFixed(2),+last.toFixed(2),+max.toFixed(2),+stop.toFixed(2),gl.getError()]
};window.bay529=(leg,age)=>{
 line529(leg,[age,-4.36]);const t=link134().late['B2:1'];let open=0,n=0,why='';
 while(n++<620){let [ahead,b]=tick529();if(overlap(ahead.shell,b.shell))throw Error('Occupied berth');if(b.why252==='Spacing'){open+=Number(b.door>.95);why=hold252(b)}if(b.age>0)break}
 return [leg,+(link134().late['B2:1']-t).toFixed(2),open,why,n,gl.getError()]
};[lines134.B2.count,place134(leg134({key:'B2',index:5}).to)]'''

def run():
 pg,q=open_city()
 try:
  target=q(SETUP);print('Line',target);assert target[0]==4 and 'Salt Creek' in target[1]
  rows=q('''[3,4,5].flatMap(n=>[block529(n),block529(n,'ems'),block529(n,'lane',true),block529(n,'parallel')]).concat([.02,.08].map(dt=>block529(3,'lane',false,dt)))''')
  for a in rows:print(a)
  for a in rows:
   assert not a[4] and not a[10] and a[8]<14,a
   if a[1]=='parallel':assert not a[5] and a[6]>60 and a[7]<0,a
   else:assert a[5] and -4<a[6]<0 and 0<a[7]<48 and a[9]>10,a
  dwell=q('''[bay529(5,8),bay529(5,38),bay529(0,8)]''');print('Bunched / normal / shared bay',dwell)
  assert 1<dwell[0][1]<20 and dwell[0][2] and 'spacing' in dwell[0][3] and not dwell[1][1] and not dwell[2][1],dwell
  print('PASS · four coaches, queue space, ambulance, release, adjacent lane, signals and dwell')
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
