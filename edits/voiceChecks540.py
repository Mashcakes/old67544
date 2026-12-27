"""Render the actual vehicle graphs (not just the gear or oscillator targets).
The offline audio bridge is inserted only into check.py's synthetic origin.
"""
from pathlib import Path
from pedalChecks508 import setup,open_city,pl,browser,errors
import sys

HOOK='''window.patch540=(fn)=>eval(fn);
window.bounce540=async(duration,script,sr=48000)=>{
 const ac=new OfflineAudioContext(2,Math.ceil(duration*sr),sr);
 // Run the normal JS updates at known timestamps before rendering. Cue
 // scheduling uses currentTime; supply the corresponding virtual time.
 const prev=[ctx,master,kit221,motorRack439,city441,worldTime,rate,click80,camMode,camYaw,opt.vehicle439,opt.tire460,opt.muted,opt.volume];
 const c=car(),d=driving;
 let stamp=0,trace;
 const stampAt=t=>{stamp=t;worldTime=prev[5]+t};
 try{
  ctx=new Proxy(ac,{get:(node,k)=>{if(k==='currentTime')return stamp;const v=node[k];return typeof v==='function'?v.bind(node):v}});
  master=ctx.createGain();master.connect(ac.destination);kit221=motorRack439=city441=null;
  rate=1;opt.vehicle439=opt.volume=1;opt.muted=false;opt.tire460=.52;
  trace=eval(script)
 }finally{
  [ctx,master,kit221,motorRack439,city441,worldTime,rate,click80,camMode,camYaw,opt.vehicle439,opt.tire460,opt.muted,opt.volume]=prev;
  waves470.clear()
 }
 const buffer=await ac.startRendering(),left=buffer.getChannelData(0),right=buffer.getChannelData(1);
 return {trace,read:(lo=0,hi=duration,hz=0)=>{
  let power=0,peak=0,hf=0,l=0,r=0,f=0,g=0,old=0;
  const start=Math.floor(lo*sr),end=Math.min(left.length,Math.floor(hi*sr));
  for(let i=start;i<end;i++){
   const a=left[i],b=right[i],x=.5*(a+b);
   if(!Number.isFinite(x))throw Error('invalid PCM');
   l+=a*a;r+=b*b;power+=x*x;peak=Math.max(peak,abs(a),abs(b));hf+=(x-old)**2;old=x;
   if(hz){const phase=TAU*i*hz/sr;f+=x*cos(phase);g+=x*sin(phase)}
  }
  const n=end-start;
  return [Math.sqrt(power/n),peak,Math.sqrt(hf/(power||1)),(l-r)/(l+r||1),Math.hypot(f,g)/n].map(v=>+v.toFixed(6))
 }}
};'''

TOOLS='''window.toneTest540=async(id,rev=.66,gas=.81,kit=0,cabin=false,off=false,sample=48000)=>{
 const d=start39(id,'normal',false),c=car(),s=plant469(c);d.off=off;
 camMode=cabin?1:0;camYaw=c.a;c.mods={engine:kit};c.tune=0;
 const top=s.ev||s.manual?1:Math.min(2,top508(c));d.gearNum=top;
 c.s=!rev?0:s.ev||s.manual?18:top===1?15:s.red*rev/coupled469(c,top,1);
 const run=await bounce540(.96,`(()=>{
  let r=createMotor439(c,0),last;const spec=r.spec,road=gripSound439(c,spec,camMode===1),pan=axis461(c,camMode===1);
  r.load=${gas};r.out.gain.value=1;
  for(let tick=0;tick<32;tick++){
   const t=tick*.03;stampAt(t);last=voice439(c,spec,driving,t,r.load,r);
   if(!spec.manual)power470(r,road,last,pan,camMode===1,t,false)
  }
  return [last.fire,r.exhaust?.freq.aim472||0,spec.cyl,!!r.spool470,r.nodes.length]
 })()`,sample);
 const hz=run.trace[0],data=run.read(.26,.95,hz),near=run.read(.26,.95,hz+16.2)[4];
 delete c.mods;return [id,s.manual?'pedal':s.ev?'electric':s.layout,round39(hz),...data,near,...run.trace.slice(1)]
};window.probeRun540=async(i,step=.04,cabin=false)=>{
 const c=car(),d=start39(i,'normal',false),old=moveVehicle;camMode=cabin?1:0;camYaw=c.a;moveVehicle=()=>null;
 try{
  const run=await bounce540(12,`(()=>{
   const frames=[],gears=[];let diff=0,boost=0,ratio=0,nodes=0,release=false;
   for(let j=0;j*${step}<12;j++){
    const t=j*${step};stampAt(t);drive(c,${step},t<7?1:t<8?0:t<9?.85:0,0);
    motor439(c,t,t<11);const r=motorRack439;if(!r)continue;
    if(t<11){
     const v=pedals439.get(c)?.open||0,hz=r.exhaust?.freq.aim472||0;
     if(d.gearNum!==ratio){gears.push([round39(t),d.gearNum,round39(c.s)]);ratio=d.gearNum}
     if(r.gear!==d.gearNum)diff++;boost=Math.max(boost,r.boost470||0);if(r.release461)release=true;
     if(j%Math.round(.5/${step})===0)frames.push([round39(t),d.gearNum,Math.round(60*revs469(c,d,v)),Math.round(hz*480)]);
     nodes=Math.max(nodes,r.nodes.length)
    }
   }return [gears,diff,round39(boost),release,nodes,frames,!motorRack439]
  })()`);
  return [i,...run.trace,run.read(0,10),run.read(11.46,11.86),run.read(6.5,7),run.read(7.45,8)]
 }finally{moveVehicle=old}
};0'''

def sound_city(mobile=False):
 old=Path.read_text
 def instrument(file,*args,**kwargs):
  text=old(file,*args,**kwargs)
  if str(file)=='palmera.html':text=text.replace('return {init,volume,play,tick,',HOOK+'\nreturn {init,volume,play,tick,',1)
  return text
 Path.read_text=instrument
 try:pg,q=open_city(mobile)
 finally:Path.read_text=old
 q(setup);q(TOOLS)
 return pg,q

def run():
 pg,q=sound_city()
 try:
  tones=q('''(async()=>{const a=[];for(let i=0;i<CAR.length;i++)a.push(await toneTest540(i));return a})()''')
  print('PCM all models',len(tones),'highest peak',max(a[4] for a in tones))
  print('Order samples',[a[:9] for a in tones if a[0] in (0,10,13,20,27,30,49)])
  if '--report' in sys.argv:
   for a in tones:print(a)
  for a in tones:
   i,role,f,rms,peak,hf,pan,h1,side,osc,cyl,turbo,n=a
   assert (rms>0)==(role!='pedal') and peak<.94 and n<19,a
   if role not in ('pedal','electric'):
    assert cyl and abs(osc*4*cyl-f)<.15 and rms>.008 and h1>side,a
  conditions=q('''(async()=>{const all=[];for(const i of [0,4,11,13,30,44,45,49]){
   const rec=[];for(const a of [[0,0],[.62,.12],[.65,.88],[.65,.88,3],[.65,.88,0,true],[.65,.88,0,false,true]]){
    const q=await toneTest540(i,...a);rec.push([q[3],q[4],q[5]])
   }all.push([i,...rec])}return all})()''')
  print('idle, cruise, full, modified, first person, ignition off',conditions[0],conditions[4])
  for i,idle,light,full,kit,cabin,off in conditions:
   assert idle[0]>0 and light[0]<full[0] and idle[0]<full[0]*.44 and kit[0]>full[0] and cabin[0]<full[0] and off[0]==0,(i,idle,light,full,kit,cabin,off)
  silent=q('''(async()=>{let a=[];for(let i of [15,22,25,26,27,28,32,36,42,43])a.push((await toneTest540(i,0,0))[3]);return a})()''');assert not any(silent),silent
  rows=q('''(async()=>{let a=[];for(let i of [0,2,10,30,35,44,45,49,6,27,32])a.push(await probeRun540(i));return a})()''')
  for a in rows:
   print('Real shifts',a[0],a[1:6],a[7:9],a[-2][0],a[-1][0]);assert not a[2] and a[7] and a[8][1]<.96 and a[9][1]<.001,a
   if a[0] in (0,2,10,30,35,44,45):assert max(row[1] for row in a[1])>1,a
   else:assert len(a[1])==1,a
   if a[0] in (2,10,44,45,49):assert a[3]>.38 and a[4],a
   else:assert a[3]==0 and not a[4],a
  print('PASS · all power sources, RPM, gears, boost, cabin, hardware, release and mute')
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
