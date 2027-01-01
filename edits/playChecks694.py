"""Build 86: measured motion, match clocks, and the actual match controls.
Run after assembly. Only cityChecks349's local page gets the probe.
"""
from cityChecks349 import open_city,browser,pl,errors
import sys

SET=r'''closeAll();if(p.lot)exitLot();rate=0;G.h=10;G.seed=4404;
Object.assign(G.flags,{weather:false,motives:false,rent:false,biology:false,streetLife:false,autonomy:false});
visitAt(L.court);
window.go694=id=>{
 if(liveMatch())matchInput('x');closeAll();visitAt(L[id]);resetKeys();
 const f=createPersonalGame(id,'pickup');beginLeague(f,true,false);
 return [liveMatch().f.id,frame54(0)]
};
window.bounds694=()=>{
 const r=$('match-hud'),panel=r.querySelector('.play694'),a=panel.getBoundingClientRect(),stick=$('stick');
 const overlaps=b=>Math.min(a.right,b.right)-Math.max(a.x,b.x)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.y,b.y)>1;
 const bad=[];if(a.left<-.5||a.right>innerWidth+.5||a.bottom>innerHeight+.5||a.top<0)bad.push('offscreen');
 if(overlaps(stick.getBoundingClientRect())&&getComputedStyle(stick).visibility!=='hidden')bad.push('stick');
 if(overlaps(r.querySelector('.call369').getBoundingClientRect()))bad.push('sideline');
 if(/undefined|NaN/.test(r.innerText))bad.push('text');
 for(const e of r.querySelectorAll('.play694,.play694 button,.play694 em,.play694>b,.you622'))if(e.offsetWidth&&e.scrollWidth>e.clientWidth+1)bad.push(e.tagName);
 return bad
};
window.clock694=id=>{
 const f=createPersonalGame(id,'pickup'),b=boxScore(f),sec=seconds63(f);let fast=0,total=0,protectedCount=0,wrong=0,targets=0;
 for(const v of b.plays){
  for(let t=v.from63+.02;t<v.to63;t+=.327){
   const s=phaseAt(f,t/sec),k=tempo694({f,slice:s,auto694:true,playing:true,speed:1});total++;if(!Number.isFinite(k)||k<1||k>4)wrong++;
   const protect=!v.kick&&s.u<window587(s)||(s.pitch? s.at>=s.pitch.from75+clock566(s.pitch).delivery-1.36&&!s.done:v.snap75?s.at>=v.snap75-1.8:s.at>=v.drive75-.59||s.touch75&&s.beat>=s.touch75.release);
   if(protect){protectedCount++;if(k!==1)wrong++}if(k>1)fast++
  }
  if(id==='diamonds'||v.kick)continue;
  const at=v.from63+(v.to63-v.from63)*window587(phaseAt(f,(v.from63+.001)/sec)),s=phaseAt(f,(at-.015)/sec);
  const m={ux:2*s.play.dir,uz:2.8*s.play.wide,moved693:true};
  if(grade693(m,s)<=0||grade693({...m,ux:-m.ux,uz:-m.uz},s)>0||grade693({...m,moved693:false},s)!==0)wrong++;
  if(sportFrame(phaseAt(f,(at+.015)/sec)).ringTarget)wrong++;targets++
 }
 return [id,total,fast,protectedCount,targets,wrong]
};
window.steps692=()=>{
 const f={...p.f,shoes:0,height:1},kn=[],sole=[],taps=[];
 for(const m of [.61,.83,1]){
  const d=(m===1?7.4:m===.83?3.8:1.46)/60;let ph=0,contact=0,slip=0,peak=0,last=[];
  for(let i=0;i<180;i++,ph+=cycle383(f,m,d))for(const side of [-1,1]){
   const foot=[.11*side,0,0],k=[.11*side,0,0];leg692(f,ph,side,m,k,foot,.815,null,false);
   peak=Math.max(peak,foot[1]);if(![...foot,...k].every(Number.isFinite))throw Error('leg');
   const planted=foot[1]<.10901,z=foot[2]-i*d,j=side===1?1:0;
   if(planted&&last[j]!=null){contact++;slip=Math.max(slip,abs(z-last[j]))}last[j]=planted?z:null
  }
  sole.push([contact,+slip.toFixed(6),+peak.toFixed(2)])
 }
 const sound=Sound.sole458;let airborne=0,top=0,coast=0;
 try{
  Sound.sole458=(a,side)=>{if(a===p)taps.push(side)};
  Object.assign(p,worldField('court',-6,0),{a:PI/2});camMode=0;camYaw=p.a;key.w=key.shift=true;
  for(let i=0;i<22;i++)simulate(.04);handleKey(' ');
  for(let i=0;i<36;i++){
   if(i===5)resetKeys();const was=jump;simulate(.037);
   if(was>0&&jump>0){top=Math.max(top,jump);airborne++;if(i===11)coast=effort692(runAnim)}
   if(i%7===0)kn.push(frame54(0))
  }
  const at=walkPhase;simulate(.04);return [sole,taps.filter(k=>!k).length,airborne,+top.toFixed(2),+coast.toFixed(2),at===walkPhase,kn.every(n=>!n)]
 }finally{resetKeys();Sound.sole458=sound}
};0'''

def run(touch):
 page,q=open_city(touch);page.set_default_timeout(48000)
 panel=page.locator('#panel');hud=page.locator('#match-hud')
 def hit(e):
  if touch:e.first.tap(timeout=15000)
  else:e.first.click(timeout=15000)
 def tap(s):hit(panel.get_by_role('button',name=s,exact=True))
 def call(k):
  if touch:hit(hud.locator('[data-key="'+k+'"]'))
  else:page.keyboard.press(k)
 try:
  q(SET);page.set_viewport_size({'width':320,'height':568} if touch else {'width':1180,'height':770})
  if not touch:
   a=q('leagueIds.map(clock694)');print('Clock · total, accelerated, protected, cuts, errors',a)
   assert all(r[1]>r[2]>0 and r[3]>0 and r[5]==0 for r in a),a
  a=q('steps692()');print('Soles, landing and coast',a)
  assert all(n>30 and slip<.00001 for n,slip,h in a[0]) and a[0][2][2]>a[0][1][2]>a[0][0][2] and a[1]==1 and a[2]>15 and a[3]>.94 and a[4]>.74 and all(a[5:]),a
  q("show('debug',{tab:'identity543'});0");tap('Preview run');assert q("current().arg.pose")== 'run'
  for n in ['Jog','Jump','Walk','Stand']:
   tap(n);assert q('[current().arg.pose,fit349(),gl.getError()]')==['idle' if n=='Stand' else n.lower(),0,0]
  tap('Cancel');q("closeAll();visitAt(L.court);show('debug',{tab:'sports',sport371:'court'});0")
  for s in ['Auto pace','Wider timing window']:hit(panel.get_by_text(s,exact=True))
  assert q('[opt.auto694,cheats.timing694,fit349()]')==[True,True,0];tap('Pick-up game');tap('Play game')
  assert q('[liveMatch().auto694,bounds694()]')==[True,[]];call('e');assert q('!!$("mark621")&&marker621()===0')
  q('''for(let i=0;i<20;i++)simulate(.04);frame54(0)''');call('e')
  assert q('''[liveMatch().f.actions[0].grade,!!$('mark621'),bounds694()]''')==[3,False,[]]
  for speed in [1,2,4,8,0]:
   call('t');assert q('liveMatch().auto694?0:liveMatch().speed')==speed
  if not touch:
   page.keyboard.press('3');assert q('tempo694(liveMatch())')==4;page.keyboard.press('5');assert q('liveMatch().auto694')
  call('v');assert q('liveMatch().track');call('x');assert q('!liveMatch()')
  for id in ['diamonds','pitch','icePark','flagField','stadium','court']:
   assert q('go694("'+id+'")')==[id,0];call('r')
   # Cut during the call, not after it. A short down can give the player
   # under two seconds to move. Deliberately let the release meter expire.
   r=q('''const m=liveMatch(),box=bounds694();window.cut694=()=>{
    const s=m.slice,t=sportFrame(s,m.ux,m.uz).ringTarget;
    if(t){joy.x=cl(t.dx*2,-1,1);joy.y=cl(t.dz*2,-1,1)}simulate(.04)
   };for(let i=0;i<38;i++)cut694();
   [box,frame54(0),!!$('mark621'),$('match-hud').innerText.includes('Called'),m.f.actions[0].time==null,Number.isFinite(m.x+m.z)]''')
   assert r==[[],0,False,True,True,True],(id,r)
   if id!='diamonds':
    a=q('''const m=liveMatch();let n=0;while(m.slice.u<window587(m.slice)&&n++<600)cut694();resetKeys();[m.f.actions[0].space,frame54(0),bounds694()]''')
    assert a[0]>.04 and a[1:]==[0,[]],(id,a)
  if touch:
   page.set_viewport_size({'width':568,'height':320});page.wait_for_timeout(240);assert q('go694("court");bounds694()')==[]
  assert q("matchInput('x');[reload54(),!!cheats.timing694,opt.auto694]")==[0,False,True]
  print('PASS',touch,'preview, six venues, input, timing, active play, fixed speeds, Auto, settings and session reset')
 finally:page.close()
if __name__=='__main__':
 try:
  for t in [False,True]:
   if ('--desktop' if t else '--touch') not in sys.argv:run(t)
  assert not errors,errors
 finally:browser.close();pl.stop()
