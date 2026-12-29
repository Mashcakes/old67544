"""Exercise the real shift, HUD and engine voice, without shipping any probe."""
from pedalChecks508 import setup,open_city,pl,browser,errors
from pathlib import Path

TEST='''window.run526=(type=0,gear='auto',dt=.05,brake=false,mode='normal')=>{
 const d=start39(type,mode,false),c=car(),s=plant469(c),spec=motorSpec439(c),rack={},move=moveVehicle;
 d.gear=gear;const row=[],sample=()=>{
  const speed=abs(c.s)*2.23694,load=pedals439.get(c)?.open||0,a=sound526(c,spec,d,worldTime,load,rack);
  if(!Number.isFinite(a.rpm)||a.gear!==d.gearNum||!(steps648[type]?/^D[1-6]?$/.test(gearText(c)):gearText(c)===(top508(c)>1?'D'+a.gear:'D')))throw Error('Drive/voice mismatch '+type+':'+gear);
  return [gearText(c),+speed.toFixed(2),Math.round(a.rpm*60),Math.round(revs469(c,d,load)*60),!!c.braking]
 };let shifts=[],stage=0;
 moveVehicle=()=>null;
 try{
  for(const [seconds,gas] of [[3,1],[1.1,brake?-1:0],[.26,.91],[1.2,0]]){
   for(let n=0;n<Math.round(seconds/dt);n++){
    worldTime+=dt;drive(c,dt,gas,0);const v=sample();if(shifts.at(-1)!==v[0])shifts.push(v[0]);
   }
   row.push(sample());stage++
  }
 }finally{moveVehicle=move}
 return [type,gear,dt,row,shifts]
};0'''

def run():
 read=Path.read_text
 def local(file,*args,**kwargs):
  data=read(file,*args,**kwargs)
  return data.replace('function voice439(c,spec,d,T,load,rack){','window.sound526=voice439;function voice439(c,spec,d,T,load,rack){') if str(file)=='palmera.html' else data
 Path.read_text=local
 try:pg,q=open_city()
 finally:Path.read_text=read
 try:
  q(setup);q(TEST)
  for gear in ('auto','drive'):
   for dt in (.01667,.033,.05,.08):
    a=q(f"run526(0,'{gear}',{dt})");r=a[3];print(gear,dt,r[:2],a[-1])
    assert r[1][0]=='D3' and r[1][2]<r[0][2]*.56 and r[1][2]<2300 and r[2][0]!='D1' and not any(v[-1] for v in r),a
  out=q('''const results=[];for(let i=0;i<CAR.length;i++){
   const d=start39(i,'normal',false),c=car(),n=top508(c);if(n===1||stick508(c))continue;
   for(let g of ['auto','drive']){
    d.gear=g;c.s=32/2.23694;d.gearNum=1;d.load469=1;d.dwell469=0;
    for(let j=0;j<40;j++){worldTime+=.05;motionInput(c,.05,0,0)}
    let idle=d.gearNum,expected=gearFor469(c,c.s,0);c.s=0;motionInput(c,.05,0,0);
    results.push([i,g,idle,expected,d.gearNum])
   }
  }[results.length,results.filter(v=>v[2]!==v[3]||v[4]!==1),frame54(0)]''')
  assert not out[1] and not out[2],out
  controls=q('''const a=run526(0,'auto',.05,true),b=run526(0,'drive',.05,true);let c=car();
  const range=['park','neutral','reverse'].map(g=>{let d=start39();d.gear=g;motionInput(c,.05,0,0);return gearText(c)});
  const parts=[0,2,1,42,44,15].map(i=>{start39(i);return part501(c,'trans',2).name});
  const single=[1,6,49,32,42,15].map(i=>run526(i)[4].join(','));
  const d=start39(),v=induction526(c);c.mods={engine:2};let w=induction526(c);delete c.mods;
  [a[3][1][4],b[3][1][4],range,parts,single,v.pipe,w.pipe,frame54(0)]''')
  assert controls[:3]==[True,True,['P','N','R']] and len(set(controls[3]))==6 and [v for i,v in enumerate(controls[4]) if i!=4]==['D']*5 and controls[4][4].startswith('D,D1,D2,D3') and controls[4][4].split(',').count('D')<=2 and controls[5:]==[False,True,0],controls
  real=q('''let c=car();Sound.init();[false,true].map(easy=>{start39(0,'normal',easy);shiftDrive(c,'drive');key.w=true;let a=[];for(let n=0;n<90;n++){if(n===60)key.w=false;simulate(.05);if([59,70,89].includes(n)){Sound.tick(.05,c,100,worldTime,true);frame54(0);a.push([gearText(c),Math.round(c.s*2.237),$('speed').innerText.includes(gearText(c)),c.hp])}}return a})''')
  assert [r[-1][0] for r in real]==['D3','D2'] and all(t[2] and t[3]==100 for r in real for t in r),real
  print('PASS · stepped gear/range cases',out,'parts, ranges, single-speed, brake',controls,'live',real)
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
