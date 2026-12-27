"""Drive controls, optional bindings and the actual city speaker graph."""
from voiceChecks540 import Path,HOOK,open_city,setup,pl,browser,errors
import sys

def run(touch):
 original=Path.read_text
 def instrument(file,*args,**kwargs):
  text=original(file,*args,**kwargs)
  if str(file)=='palmera.html':text=text.replace('return {init,volume,play,tick,',HOOK+'\nreturn {init,volume,play,tick,')
  return text
 Path.read_text=instrument
 try:pg,q=open_city(touch)
 finally:Path.read_text=original
 try:
  panel=pg.locator('#panel')
  def hit(name):
   b=panel.get_by_role('button',name=name,exact=True).first;b.tap() if touch else b.click()
  def shot(name):
   if '--shots' in sys.argv:pg.wait_for_timeout(160);pg.screenshot(path='.tmp/qa47/'+name+str(touch)+'.png')
  q(setup);assert q("openDrive(car());[fit349(),!!$('panel').querySelector('.service559')]")==[0,False]
  for kind in [8,11]:
   assert q('''closeAll();start39('''+str(kind)+''');window.read559=()=>{const c=car(),w=manual559(c);return [code559(c),w?.tone||'',driveBadges(c),fit349(),frame54(0)]};openDrive(car());read559()''')[:2]==[0,'']
   hit('Scene');assert q('read559()')[:2]==[1,''];hit('Wail');r=q('read559()');assert r[:2]==[2,'wail'] and 'WAIL' in r[2] and not any(r[3:]);shot('panel'+str(kind));hit('Yelp');assert q('read559().slice(0,2)')==[2,'yelp'];hit('Silent');assert q('read559().slice(0,2)')==[2,''];hit('Hi-Lo');hit('Air horn');assert q('rate=0;[manual559(car()).until>worldTime,!ui.length]')==[True,True]
   q("worldTime+=1;openDrive(car());0");hit('All off');assert q('read559().slice(0,2)')==[0,''];hit('Resume');assert q("rate=0;mappedShortcut('@driveBar');mappedShortcut('@driveSiren');read559()")[:2]==[2,'wail'];shot('road'+str(kind))
   r=q('''(async()=>{opt.city221=.85;const out=[];for(const key of ['wail','yelp','pair','blast','']){
    const buf=await bounce540(1.62,`(()=>{button559(c,'bar',0);button559(c,'${key==='blast'?'blast':'siren'}','${key}');let seen=[];for(let i=0;i<155;i++){stampAt(i*.01);field441(true,c,i*.01);if(i%15===0)seen.push(+(city441?.alarm?.freq?.aim472||0).toFixed(2))}return seen})()`);
    out.push([key,...buf.read(.21,.65).slice(0,2),buf.read(1.2,1.5)[0],new Set(buf.trace).size]);
   }return out})()''');print('Signals',kind,r)
   # field441 includes road hum and the motors of nearby cars. Compare
   # against its silent pass in the same town, not absolute zero.
   floor,late=r[-1][1],r[-1][3]
   assert floor<.006 and late<.006,r
   for k,rms,peak,tail,variety in r:
    assert peak<.3 and (rms>floor+.007)==bool(k) and (tail>late+.007)==(k not in ['', 'blast']) and (k not in ['wail','yelp','pair'] or variety>1),r
    if k=='blast':assert abs(tail-late)<.001,r
   assert q("button559(car(),'siren','wail');toggleMotor(car());[code559(car()),!!manual559(car()),frame54(0)]")==[0,False,0]
  print('PASS ·',touch,'equipment, siren, hotkey, lights, power, actual audio, no civilian controls')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
