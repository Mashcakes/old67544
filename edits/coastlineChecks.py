"""Check both bay profiles, changing surf, in-water saves and county detours."""
from filmChecks import city,browser,pl,errors
import sys

def run():
 a,q=city((365,797),True)
 try:
  setup='''closeAll();G.flags.motives=G.flags.weather=G.flags.autonomy=G.flags.traffic=G.flags.socialEvents=G.flags.biology=false;
  trafficTick(.05);visitAt(L.beach);closeAll();opt.tips=opt.bubbles=false;G.h=13;G.weather='Clear';
  window.bay327=(e,i,d,k='swim')=>{resetSurf();Object.assign(p,surfBand(e,i,d),{a:e?PI/2:PI});camHold=102;camMode=0;camPitch=.19;camYaw=p.a;shot95=null;surf.kit=k;p.bio.stamina=90;oceanStep(.01)};
  window.bring327=()=>{let j=0;while(surf.rescue&&++j<710&&!ui.length)simulate(.05);return j};
  window.draw327=()=>{$('banner').classList.remove('show');$('toast').innerHTML='';return frame54(0)};
  '''
  def shot(k):
   if '--shots' in sys.argv:
    q('draw327()');a.wait_for_timeout(255);a.screenshot(path='.tmp/'+k+'327.jpg',quality=90)
  x=q(setup+'''bay327(false,-778,34,'tank');dive86();lower324();let k=frame54(75),before=surf.air,h=surf.depth,e=reload54(),after=surf.air,l=surf.depth;
  dive86();for(let j=0;j<60;j++)oceanStep(.05);let was=surf.air;dive86();const fresh=surf.air;lower324();[k,e,h,l,before,after,was,fresh,frame54(62)]''')
  assert x[:4]==[0,0,7,7] and x[4]+.01>=x[5]>x[6]==x[7] and x[8]==0,x
  shot('dive');print('PASS · reef descent, saved air, surfacing and second dive',flush=True)
  v=q('''let n=0,miss=[];for(let e of [true,false])for(let i=WORLD_MIN+7;i<=449;i+=6.9){
   const b=surfBand(e,i,19),l=patrolLimit325(b),edge=surfBand(e,i,l+.07),dry=sand324(edge,true);n++;
   if(seaDistance(edge)<l-.12||l<SWIM_LINE+1||seaward(edge)>=OUTER_LIMIT-.5||wet324(dry)>0||water126(dry)>0||!canStand(dry,.3))miss.push([e,i,l,seaDistance(edge),seaDistance(dry)])
  }[n,miss.length,miss.slice(0,3)]''')
  assert v[0]>590 and not v[1],v
  r=q('''let bad=[],n=0;for(let e of [true,false])for(const i of [-1647,-1576,-1355,-1022,-842,-765,19,L.pier.z,-569,-100,322,448]){
    G.weather=i>0?'Rain':'Clear';bay327(e,i,patrolLimit325(surfBand(e,i,9))+.11);let k=surf.rescue,w=k?.q,j=bring327();n++;
    if(!k||j>=709||dist(w,p)>.28||wet324(p)>0||water126(p)>0||surf.rescue||!canStand(p)||!Number.isFinite(p.a))bad.push([e,i,j,seaDistance(p),k?.responder])
   }[n,bad.length,bad.slice(0,4),frame54(0)]''')
  assert r==[24,0,[],0],r
  print('PASS ·',v[0],'shore stations & 24 complete patrol handoffs, both coasts including the pier and diagonal',flush=True)
  u=q('''G.weather='Clear';G.h=12;bay327(true,-840,24);rideHome(false,'signal');let k=frame54(16),a=surf.rescue,w=a.wait;let e=reload54(),b=surf.rescue,c=b.wait;let i=0;while(seaDistance(p)>2&&++i<230&&surf.rescue)simulate(.05);let h=reload54(),end=surf.rescue?.q;let j=bring327();[k,e,h,w===c&&a.responder===b.responder,!!end&&dist(end,p)<.22,j,seaDistance(p),frame54(0)]''')
  assert u[:5]==[0,0,0,True,True] and 0<u[5]<100 and u[6]<0 and not u[7],u
  x=q('''bay327(true,-840,51);G.flags.accidents=true;rideHome(true,'shark');let hp=p.hp,e=reload54();const once=hp===p.hp;let n=bring327();[e,once,n,hp===p.hp,seaDistance(p)<0,frame54(0)]''');assert x[:2]==[0,True] and x[3:]==[True,True,0],x
  print('PASS · saved approach and wading, one shark injury on reload',flush=True)
  a.set_viewport_size({'width':1004,'height':633})
  r=q('''G.weather='Clear';G.day=1;G.h=10;const car={id:99999,type:1,s:0,a:0,hp:100};let rows=[];
   for(const w of workPoints){const q=localPoint(w,0,-23);Object.assign(p,q);const l=diversion326(w);rows.push([zone326(p)===w,localLimit({...q,type:1}),!!l&&!solid(l.x,l.z,.32),state326(w).shift,draw327()])}
   G.h=23;const closed=workPoints.every(q=>!state326(q).shift);G.h=12;G.weather='Rain';[rows,closed,workPoints.every(q=>!state326(q).shift)]''')
  assert r==[[[True,24,True,True,0]]*4,True,True],r
  q('''G.weather='Clear';G.h=10;camYaw=p.a=-PI/2;camPitch=.08;Object.assign(p,toSea(true,center(-8),WORLD_MIN+7));draw327()''');shot('orchard')
  a.set_viewport_size({'width':362,'height':752})
  r=q('''let w=workPoints[0];Object.assign(p,localPoint(w,0,-13));camYaw=p.a=w.a;prompts().find(t=>t[1]==='Detour map')[2]();[current()?.id,mapPick?.n,mapPick?.desc,!!G.pin]''')
  assert r[0]=='map' and 'Detour' in r[1] and 'closed' in r[2] and not r[3],r
  shot('detour');a.get_by_role('button',name='Set GPS',exact=True).first.tap()
  r=q('''let x=G.pin;closeAll();let y=reload54();[y,dist(x,G.pin),draw327()]''');assert r==[0,0,0],r
  print('PASS · four work zones, speed limits, shifts, rain, detour map and a persistent GPS pin',flush=True)
 finally:a.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
