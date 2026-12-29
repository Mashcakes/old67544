"""WASD, stick, both wings, automatic and assisted climbing. No debug hook in the game."""
from cityChecks349 import open_city,pl,browser,errors
from pathlib import Path
import sys

SETUP='''G.flags.autonomy=G.flags.motives=G.flags.rent=G.flags.biology=G.flags.streetLife=G.flags.approaches=false;
window.house527=(id='addr931',index=0)=>{
 closeAll();resetKeys();held527=false;auto484=null;Object.assign(joy,{x:0,y:0});p.q=[];recordOf(p).care=null;
 if(p.lot)exitLot();G.property.deeds[id]='house';G.property.home=id;applyTitles();enter349(id,9);closeAll();
 if(index){swap484(L[homeLot().floors246[index]]);closeAll()}
 Object.assign(p,door,{a:PI});camMode=3;camYaw=0;camZoom=1;camPitch=.2;frame54(0);$('banner').style.opacity='0';$('toast').replaceChildren();
 return [p.lot,L[p.lot].wing246,homeLot().floors246.length]
};
window.steps527=(n,t=.05)=>{for(let j=0;j<n;j++)simulate(t);let v=p.q[0]?.live;return [p.lot,v?.seg,+(v?.t||0).toFixed(2),camMode,!!v?.auto]};
window.go527=(id,dt=.05,m=3,aid=false)=>{
 let [src,side,count]=house527(id),end=L[src].up67;camMode=m;camZoom=1.14;
 if(aid)recordOf(p).care={aid:true,stay:0};let assisted=needsCrutches(p);
 climb246(end);let tick=0,prev,travel=0,flips=0,air=0,peak=0,drop=0,view=0;
 while(tick++<70/dt&&p.q[0]?.live?.manual484){
  const q=p.q[0],v=q.live,pt=pose484(p,q),up=p.lot!==src;
  if(!Number.isFinite(pt.x+pt.z+pt.y+pt.a+pt.t))throw Error('invalid position');
  if(v.seg!=='in'){
   const t=up?2-v.t:v.t,h=(up?2*rise484:0)+pt.y;
   if(prev){peak=Math.max(peak,abs(prev.t-t)*run484/dt);drop=Math.max(drop,prev.h-h);if(up!==prev.up)flips++}
   prev={up,t,h};travel=Math.max(travel,t);if(v.t>.98&&m!==1){chooseCamera();let a=project(pt.x,pt.y+.9,pt.z);if(!a||abs(a.x-W/2)>8||abs(a.y-H/2)>H*.25)view++}
  }
  simulate(dt);if(camMode!==m||camZoom!==1.14)air++
 }
 let ok=p.lot===end&&!p.q.length;climb246(src);let back=0;while(back++<70/dt&&p.q.length)simulate(dt);
 return [side,assisted,ok,p.lot===src&&!p.q.length,peak,drop,air,flips,view,travel,tick,back]
};house527()'''

def run(touch):
 pg,q=open_city(touch)
 try:
  assert q(SETUP)==['addr931',-1,4]
  target=q('''Object.values(L).find(l=>l.floors246?.length>1&&!l.parent67&&l.wing246>0&&l.id.startsWith('addr')).id''')
  if not touch:
   trials=q("['addr931','"+target+"'].flatMap(id=>[.01667,.05,.08].flatMap(dt=>[0,1,2,3].map(m=>go527(id,dt,m))))")
   print('two wings',target,len(trials),trials[:2]);bad=[a for a in trials if not a[2] or not a[3] or a[4]>.78 or a[5]>.001 or a[6:9]!=[0,1,0] or a[9]<1.96];assert not bad,bad[:3]
   helped=q('go527("addr931",.05,3,true)');print('aid',helped);assert helped[1:4]==[True,True,True] and helped[10]>400,helped
  q('house527();climb246("addr931Up");0')
  last=0
  for n in [33,78,111,123,135,159,200,268]:
   a=q(f'let state=steps527({n-last});[state,frame54(0)]');last=n;assert not a[1],a
   if '--shots' in sys.argv:pg.screenshot(path=f'.tmp/qa42/step{n}-{touch}.png')
  assert a[0][:2]==['addr931Up',None],a
  quick=q('''house527();key.s=true;let x=steps527(200);key.s=false;x=steps527(60);if(p.q[0]?.live?.manual484)handleKey('e');x=steps527(120);let out=[x,frame54(0),dist(p,door)];out''');print('held',touch,quick);assert quick[0][:2]==['addr931Up',None] and not quick[1],quick
  reverse=q('''house527();key.s=true;let on=steps527(68);key.s=false;let still=steps527(18);cancel159(0);let reverse=steps527(135);[on,still,reverse,frame54(0)]''');assert reverse[0][1]=='up' and reverse[2][:2]==['addr931',None] and not reverse[3],reverse
  a=q('''house527('addr931',1);joy.y=1;steps527(40);joy.y=0;steps527(9);[frame54(0),$('queue').innerText,typeof options527]''');print('fork',a);assert not a[0] and 'Downstairs' in a[1],a
  if '--shots' in sys.argv:pg.screenshot(path=f'.tmp/qa42/fork-{touch}.png')
  if touch:pg.locator('#queue [data-key="r"]').tap(timeout=4500)
  else:pg.keyboard.press('r')
  a=q('let x=steps527(281);[x,frame54(0)]');assert a[0][:2]==['addr931',None] and not a[1],a
  test=q('''house527();let a=G.people.nia;G.house.push(a.id);Object.assign(a,door,{lot:p.lot,ride:0,seated:false,dead:false,ward:false,down:false,inCare:false,q:[]});let ok=send489(a,'addr931Up');let i=0,vis=0;
  while(i++<650&&stairs489.has(a)){housemates489(.05);if(a.lot===p.lot&&stairs489.get(a)?.stage==='stairs')vis++}G.house.pop();[ok,i,vis,a.lot,dist(a,cellCenter(5,6)),frame54(0)]''');print('resident',test);assert test[0] and test[2]>40 and test[3:] == ['addr931Up',0,0],test
  aid=q('''house527();recordOf(p).care={aid:true,stay:0};let start=coords(p),grips=0,swing=0,bad=0,old=grip527,rod=link;
  grip527=(...args)=>{let a=[],h=args[5];link=(...v)=>{a.push(v);return rod(...v)};try{old(...args)}finally{link=rod}const handle=a.at(-1);if(!h.every((v,i)=>abs((handle[0][i]+handle[1][i])*.5-v)<.00001))bad++;grips++;swing=Math.max(swing,a[0][1][1])};
  try{key.w=true;key.shift=true;for(let n=0;n<12;n++){steps527(2);frame54(0)}key.w=key.shift=false}finally{grip527=old}
  [grips,swing,dist(p,start),bad,gl.getError()]''');print('aid anchors',aid);assert aid[0]>=24 and aid[1]>.075 and .7<aid[2]<1.7 and not aid[3] and not aid[4],aid
  if '--shots' in sys.argv:
   q('camMode=0;camPitch=.18;camZoom=.73;camYaw=1.2;shot95=null;frame54(0)');pg.screenshot(path=f'.tmp/qa42/aid-{touch}.png')
  print('PASS · real entrance, pause, return, assisted movement, resident and touch' if touch else 'PASS · flight, orientation, pace, two wings and camera modes')
 finally:pg.close()

if __name__=='__main__':
 try:
  for touch in (False,True):run(touch)
  assert not errors,errors
 finally:browser.close();pl.stop()
