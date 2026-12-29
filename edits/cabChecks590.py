"""Walk up to a real response, use F and the actual dialog. The patient stays in the queue."""
from cityChecks349 import open_city,browser,pl,errors
from coverChecks589 import SET
def city(touch=False):
 pg,q=open_city(touch);pg.set_default_timeout(200000);q(SET);return pg,q
START="""(()=>{enter349('library');exitLot();window.k589=patient589();wait589(()=>run589(k589),400);const v=run589(k589);window.v590=v;window.c590=v.c;return [v.c.mercy557,v.q.phase]})()"""
STOP="""(()=>{const v=v590;let n=0;while(n++<900&&v.q.at<%s)simulate(.05);const s=localPoint(c590,-2.3,.4);Object.assign(p,{x:s.x,z:s.z,lot:'',ride:0});v.q.speed=0;c590.s=0;rate=0;hudTimer=0;closeAll();return [v.q.phase,+v.q.at.toFixed(0),!!doorSide(c590)]})()"""
def run(touch):
 pg,q=city(touch)
 try:
  print('Call',q(START));print('Beside',q(STOP%30))
  t=q("handleKey('f');[current()?.id,ui.length?$('panel').innerText.replace(/\\s+/g,' ').slice(0,240):$('toast').innerText]");print('F',t,q("$('hud').innerText.split('\\n').filter(s=>/take|enter|carjack|ambulance|mercy/i.test(s))"));assert 'CARJACK THE AMBULANCE' in t[1].upper() and 'waiting for them' in t[1],t
  q("closeAll();0");same=q("[run589(k589)===v590,c590.stolen,G.local.log.length]");assert same[0] and not same[1],same
  q(STOP%30);q("handleKey('f');window.n590=G.local.log.length;0")
  b=pg.locator('#panel').get_by_role('button',name='Carjack',exact=True)
  if touch:b.tap()
  else:b.click()
  a=q("""(()=>{const w=walkers.filter(w=>String(w.witnessKey).endsWith(String(c590.id))&&/^(owner|medic)/.test(w.witnessKey)).map(w=>w.f.name),crew=v590.crew.map(f=>f.name);const one=[w.length,w.every(n=>crew.includes(n)),new Set(w).size,!!recordOf(k589).standby557||!!recordOf(k589).rescue201,v590!==run589(k589)];wait589(()=>car()===c590,300);wait589(()=>c590.hot342,60);return [one,car()===c590,!!c590.hot342,G.local.log.slice(n590).map(e=>e.kind),state557(c590)]})()""")
  print('Taken',a);assert a[0]==[2,True,2,True,True] and a[1:3]==[True,True] and 'Carjacking' in a[3] and 'Theft of an emergency vehicle' in a[3] and a[4]=='Missing',a
  b=q("(()=>{clearHeat();const c=car();const go=()=>run589(k589);wait589(go,900);const v=go();const x=[v?.c.mercy557,v?.c!==c590];return [x,frame54(0)]})()");print('Next crew',b);assert b[0][0] in (1,2,3) and b[0][1] and not b[1],b
 finally:pg.close()
def closed():
 pg,q=city()
 try:
  q(START);a=q("""(()=>{const out=[],v=v590,say=()=>{const s=localPoint(c590,-2.3,.4);Object.assign(p,{x:s.x,z:s.z,lot:'',ride:0});c590.s=0;$('toast').innerHTML='';enterCar(c590);const t=ui.length?'panel':$('toast').innerText;closeAll();return t};
   v.q.board557=1;out.push(say());v.q.board557=0;wait589(()=>v.q.phase===1,9000);out.push(say());wait589(()=>v.q.phase===3,3000);out.push(say());c590.s=9;$('toast').innerHTML='';return [out,run589(k589)===v,c590.stolen]})()""")
  print('Refused',a);assert 'keys' in a[0][0] and 'with a patient' in a[0][1] and 'on board' in a[0][2] and a[1] and not a[2],a
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);closed();assert not errors,errors;print('PASS · prompt, cancel, two medics out, theft report, patient requeued, locked states')
 finally:browser.close();pl.stop()
