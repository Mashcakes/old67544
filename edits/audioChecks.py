from filmChecks import city,browser,pl,errors

def playback():
 a,q=city((390,844),True)
 try:
  r=q('''Sound.init();window.route80=()=>{Sound.tick(.035,car(),100,worldTime,true);let m=Sound.output();return [Sound.station(),m.out,m.pause,m.stage?.title||'']};
  const c=G.cars[0],v=[];p.ride=c.id;handUnit().data.apps.push('Soundwave');handUnit().data.paired287=[key287(c)];Sound.listen(5);v.push(route80());p.ride=0;v.push(route80());p.f.jewel=4;Sound.pause(false);p.ride=c.id;route80();p.ride=0;v.push(route80());p.f.jewel=0;v.push(route80());
  let u=handUnit();u.data.buds=true;show('wavePlayer',{phone:true});[v,$('panel').scrollWidth-$('panel').clientWidth]''')
  assert r==[[[5,'dash','',''],[5,'phone','Left vehicle',''],[5,'headset','',''],[5,'phone','Disconnected','']],0],r
  a.locator('.output80 input').check();a.get_by_role('button',name='Resume',exact=True).tap()
  assert q('route80()')==[5,'buds','','']
  a.locator('.output80 input').uncheck();assert q('route80()')==[5,'phone','Disconnected','']
  a.get_by_role('button',name='Resume',exact=True).tap();a.wait_for_timeout(130)
  r=q('''closeAll();const a=G.people.nia;Object.assign(a,{x:p.x+1,z:p.z+.1,lot:p.lot,visit:now()+1,seated:false,ride:0});a.f.sensitivity=10;G.flags.approaches=true;music49().volume=99;heardPhone80();const request=dialogue?.volume80,r=route80();handleKey('e');frame54(55);endDialogue();const next=route80();p.q.push({live:{category:'shift'}});let work=route80();p.q=[];G.flags.approaches=false;[!!request,r[2],music49().volume,next[2],work[2],route80()[2]]''')
  assert r==[True,'In conversation',25,'','At work',''],r
  print('PASS · dash, headset, buds, disconnect, resume, phone speaker request, live reply, shift pause')
  q('''G.h=17.5;visitAt(L.liveHall);enterLot('liveHall');let x=artist49();x.cuts.push({id:1,day:1,song:tune49(2,1),quality:88},{id:2,day:1,song:tune49(3,1),quality:84});x.booking={day:1,venue:p.lot};Sound.mix(x.cuts[1]);show('artist49');''')
  a.get_by_role('button',name='Wait until 6:00 PM',exact=True).tap();a.get_by_role('button',name='Wait here',exact=True).tap()
  assert q('''window.round80=()=>{let n=0;while(p.q.length&&n++<670){worldTime+=.06;queueTick(.06);if(liveQuestion())replyInScene(1)}return n<670};[round80(),p.lot,G.h,current()?.id]''')==[True,'liveHall',18,'artist49']
  a.get_by_role('button',name='Perform · Slow Traffic',exact=True).tap()
  assert q('''let n=0;const before=route80()[1];while(p.q.length&&!p.q[0].elapsed&&n++<240){worldTime+=.05;queueTick(.05)}[before,!!p.q[0]?.floor102,n>0]''')==['phone',True,True]
  r=q('''const m=route80();let ok=round80(),end=route80();[m,ok,end,Sound.cut()?.id,artist49().shows,reload54(),Sound.cut()?.id,gl.getError()]''')
  assert r==[[9,'stage','','Slow Traffic'],True,[9,'phone','',''],2,1,0,2,0],r
  r=q('''Sound.listen(0);p.q.push({live:{gig49:tune49(5,1)}});const t=route80();p.q=[];[t[1],route80(),music49().station]''');assert r==['stage',[0,'phone','',''],0],r
  print('PASS · wait at venue → artist desk, previous master restored, prior silence stays silent, reload')
  assert not errors,errors
 finally:a.close()

if __name__=='__main__':
 try:playback()
 finally:browser.close();pl.stop()
