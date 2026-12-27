"""Driven wheels and the contact patch. Repeatable maneuvers away from traffic,
then check the same inputs in the city. No test bridge in the released game."""
from roadChecks535 import QA,setup,open_city,pl,browser,errors
import sys

TESTS='''window.arc44=(i,speed,k,rain=false,t=.025)=>{
 const c=car(),d=start39(i,'normal',false,speed/3.6),old=moveVehicle;
 moveVehicle=()=>null;rig(c).compound=k;G.weather=rain?'Rain':'Clear';
 let angle=0,time=0,slip=0,peak=0,min=2;
 try{for(;time<8&&angle<PI/2;time+=t){
  c.s=speed/3.6;worldTime+=t;drive(c,t,hold468(c,c.s),1);
  angle+=d.yaw532*t;peak=Math.max(peak,d.yaw532);slip=Math.max(slip,abs(c.slip));min=Math.min(min,contact295(c).grip)
 }}finally{moveVehicle=old}
 return [time,slip,peak,min].map(round39)
};
window.sl44=(i=30,m='sport',wet=false,dt=.05,lock=.4,pedal=.8,init=true,side=1,compound='touring',start=18)=>{
 const c=car(),d=start39(i,m,false,start),old=moveVehicle;moveVehicle=()=>null;
 d.gearNum=gearFor469(c,c.s,.56);G.weather=wet?'Rain':'Clear';rig(c).compound=compound;
 const out=[];let rot=0,step=1,peak=0;
 try{for(let j=0;j<Math.ceil(4.5/dt);j++){
  const t=j*dt,sw=t<.76?1:t<2.65?-lock:0;
  key[' ']=init&&t>=.3&&t<.66;worldTime+=dt;drive(c,dt,t<.76?.8:t<2.65?pedal:0,sw*side);
  rot+=dt*d.yaw532;peak=Math.max(peak,abs(c.slip));
  if(c.s<0||!Number.isFinite((d.line538??0)+d.yaw532+c.slip+c.s+d.spin538+revs469(c,d,pedal)))throw Error('bad integration');
  if(t+dt+.000001>=step*.25){step++;
   out.push([t+dt,c.s,c.steer,d.yaw532,c.slip,rot,rot-c.slip,d.gearNum,Math.round(revs469(c,d,pedal)*60),d.spin538,d.front538,d.back538,peak].map(round39))}
 }}finally{moveVehicle=old;key[' ']=false}
 return out
};
window.arcs44=()=>[0,5,30].flatMap(i=>[30,50,70].flatMap(v=>[false,true].map(r=>[i,v,r,...Object.keys(tires44).map(k=>arc44(i,v,k,r))])));
window.series44=()=>[0,4,5,10,13,16,30,35,45,48].flatMap(i=>[.01667,.05,.08].flatMap(t=>[false,true].flatMap(w=>[0,.3,.9].map(l=>{
 const a=sl44(i,'sport',w,t,l,.83),b=sl44(i,'sport',w,t,l,.83,true,-1);
 return [i,t,+w,l,a[3][4],a[6][4],a[9][4],a.at(-1)[4],a.at(-1)[12],Math.max(...a.map(v=>v[9])),Math.max(...a.map((v,j)=>abs(v[4]+b[j][4])))].map(round39)
 }))));0'''

def run():
 pg,q=open_city()
 try:
  for x in (setup,QA,TESTS):q(x)
  a=q('arcs44()');print('90 degrees: 3 cars, 3 speeds, dry and wet, 4 compounds',a[-2:])
  for i,v,wet,stock,summer,rain,trail in a:
   assert min(stock[3],summer[3],rain[3],trail[3])>.98 and max(stock[0],summer[0],rain[0],trail[0])<8
   if wet:assert rain[0]<stock[0]<summer[0],(i,v,wet,rain,stock,summer)
   else:assert summer[0]<stock[0]<=trail[0],(i,v,wet,summer,stock,trail)
  rows=q('series44()');worst=max(abs(r[7]) for r in rows);print('Entry and recovery',len(rows)*2,'worst remainder',worst)
  assert not [r for r in rows if abs(r[7])>.05 or r[10]>.001 or r[8]>.8],rows[:6]
  power=q('''[0,5,30].map(i=>[i,...[0,.25,.42,.93].map(k=>sl44(i,'sport',false,.05,k,.82).slice(2,11).map(v=>v[4]))])''');print('Opposite lock',power)
  wet=q('''[0,5,30].map(i=>sl44(i,'sport',true,.05,.29,.86).slice(2,7).map(v=>v[4]))''');print('Rain',wet)
  grip=q('''[0,5,30].map(i=>{let c=car(),y=sl44(i,'sport',false,.05,.28,.89),peak=Math.max(...y.map(v=>v[9])),end=sl44(i,'sport',false,.05,.28,0);return [i,peak,y[5][4],end[5][4],y[10][5],y[10][6],y[2][8],y[6][8]]})''');print('Release vs power',grip)
  assert grip[-1][1]>grip[1][1]>grip[0][1] and grip[-1][2]>grip[-1][3]+.11 and grip[-1][4]>.8,grip
  assert not q('''G.weather='Clear';start39(0);frame54(0)''')
  print('PASS · brake, hold, countersteer, grip, symmetry and lift')
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
