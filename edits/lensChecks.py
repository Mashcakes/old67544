from filmChecks import *

def run():
 a,q=city((982,627));snap='--frames' in sys.argv
 try:
  sites=q('''window.check107=(id,h=75,b=1.4,yaw=0,x=0,z=0)=>{const l=L[id];visitAt(l);Object.assign(p,{x:l.x+x,z:l.z+z});camMode=2;G.weather='Clear';window.old107??=chooseCamera;chooseCamera=()=>{camera({x:p.x,y:0,z:p.z},yaw,b,h,1.81);$('hud').hidden=true;$('banner').classList.remove('show');$('toast').replaceChildren()};drawWorld();return gl.getError()}; const gr=[...new Set(Object.values(solidGrid).flat())];leagueIds.map(id=>{let o=worldField(id,0,0),[w,d]=leagueDefs[id].area;if(['flagField','stadium'].includes(id))[d,w]=[w,d];return [id,gr.filter(t=>abs(t.x-o.x)<w+t.w/2-.18&&abs(t.z-o.z)<d+t.d/2-.18).length]})''')
  print('Obstacles',sites,flush=True);assert all(not j for _,j in sites)
  for i,expr in enumerate(["'pitch',76,1.34,0,22","'diamonds',107,1.36,0,0,-13","'stadium',104,1.38","'addr1001',37,.46","'addr13',27,.286,L.addr13.v<0?PI:0"]):
   assert not q('check107('+expr+')');
   if snap:a.wait_for_timeout(125);a.screenshot(path='.tmp/after107v'+str(i)+'.jpg',quality=79)
  q('''chooseCamera=old107;visitAt(L.home);closeAll();$('hud').hidden=false;camMode=1;roomViewLot='';p.a=camYaw=0;Object.assign(p,{x:L.home.entry.x,z:L.home.entry.z+6});window.eye108=(v,w=0,step=0)=>{camMode=1;camPitch=v;shot95=null;camHold=9;runAnim=w;walkPhase=step;drawWorld();$('hud').hidden=true;$('banner').classList.remove('show');return [gl.getError(),CAM.b,CAM.len,bodyEye108]};eye108(1.74)''')
  for i,expr in enumerate(['1.761','1.52,.79,1.08','.26','1.731,.15,.82']):
   if i==3:q("visitAt(L.home);enterLot('home');closeAll();")
   r=q('eye108('+expr+')');assert not r[0] and not r[3] and r[2]<.02,r
   if snap:a.wait_for_timeout(155);a.screenshot(path='.tmp/eye108v'+str(i)+'.jpg',quality=82)
  data=q('''if(p.lot)exitLot();camMode=0;syncPerspective();camMode=0;G.h=12;const rows=[];for(const id of ['home','outfit','cafe','addr13','addr532','addr1001','clinic']){const l=L[id],s=Math.sign(l.entry.z-l.bounds.z);p.x=l.entry.x;camPitch=.203;camYaw=s===1?PI:0;camHold=9;shot95=boom108=null;let last=camYaw,max=0,hit=0,n=99;for(let i=0;i<301;i++){p.z=l.entry.z+s*(abs(150-i)*.04-.628);realTime+=.015;trackShot95();max=Math.max(max,abs(ad(CAM.a,last)));n=Math.min(n,CAM.len);last=CAM.a;const [x,y,z]=CAM.eye;if(solid(x,z,.02,y))hit++}rows.push([id,+max.toFixed(2),+n.toFixed(2),hit])}rows''')
  print('Max turn, min distance, blocked frames',data,flush=True);assert all(n>=1.3 and hits==0 for _,_,n,hits in data)
 finally:a.close()
 a,q=city((412,842),True)
 try:
  assert q('''askRoyal();[tools108,royalGate.open]''')==[False,True];a.locator('#royal-answer').fill('I am here');a.keyboard.press('Enter');a.wait_for_timeout(130);assert q("[current()?.id,tools108]")==['debug',True];a.locator('#panel').get_by_role('button',name='Studio',exact=True).tap();a.wait_for_timeout(155);print(q("[current()?.arg.tab,$('panel').clientWidth,$('panel').scrollWidth]"));
  if snap:a.screenshot(path='.tmp/debug108.jpg',quality=79)
  r=q('''closeAll();askRoyal();let r=[current()?.id,royalGate.open];closeAll();show('pause');r.push($('panel').innerText.includes('Debug menu'));closeAll();cheats={power108:true};handUnit().data.charge=6;applySessionCheats();r.push(handUnit().data.charge,reload54());askRoyal();r.push(royalGate.open,tools108,Object.keys(cheats));r''');print(r);assert r==['debug',False,True,100,0,True,False,[]]
 finally:a.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()