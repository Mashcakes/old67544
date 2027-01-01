"""Select real station results on light/dark maps. Check the ink against
both ends of the actual sign gradient, not just the surrounding page."""
from cityChecks349 import open_city,pl,browser,errors
import sys
CHECK=r'''window.sign676=(i,j)=>{
 mapOwner361().palette=j;select361(fuelStops[i]);
 const k=$('panel').querySelector('.pump-detail'),s=k.querySelector('.fuel-banner');
 const lum=t=>{let v=(t.startsWith('#')?t.slice(1).match(/../g).map(x=>parseInt(x,16)):t.match(/[\d.]+/g).slice(0,3).map(Number)).map(v=>v/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
 const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
 const text=[...s.querySelectorAll('b,small,span')],bg=getComputedStyle(s).backgroundImage.match(/rgb\([^)]+\)/g).map(lum),l=k.querySelector('.tag.good');
 const min=Math.min(ratio(lum(getComputedStyle(l).backgroundColor),lum(getComputedStyle(l).color)),...text.flatMap(q=>bg.map(t=>ratio(t,lum(getComputedStyle(q).color)))));
 return [Math.round(min*10)/10,text.every(b=>b.clientWidth>0&&b.scrollWidth<=b.clientWidth+1),stationName(mapPick).toUpperCase()===s.querySelector('b').innerText,stationName(mapPick),l.innerText,fit349(),k.scrollWidth-k.clientWidth];
};fuelStops.length'''
def run(t):
 pg,q=open_city(t);pg.set_default_timeout(38000);panel=pg.locator('#panel')
 try:
  for phone in (['leaf','moto'] if t else ['pc']):
   q('closeAll();rate=0;G.h=10;G.flags.rent=false;0')
   if t:q("G.modern.phone='"+phone+"';G.modern.phones[G.modern.phone]??=loadMachine({},false);openFuelMap();0")
   else:
    q("enter349('home');show('computer');0")
    for n in ('Applications','Googie Maps'):panel.get_by_role('button',name=n,exact=True).first.click(timeout=8500)
    q("switchMap('fuel');0")
   count=q(CHECK);low=100
   for w,h in ([(320,568),(390,844)] if t else [(1366,802)]):
    pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(158)
    for j in [1,2]:
     rows=q(f'G.modern.miles={str(w!=320).lower()};fuelStops.map((_,i)=>sign676(i,{j}))');low=min(low,*[r[0] for r in rows]);
     for a in rows:assert a[0]>=4.5 and a[1] and a[2] and max(a[-2:])<=0,(w,phone,j,a)
     if '--shots' in sys.argv:
      q('''sign676(1,'''+str(j)+''');$('panel').querySelector('.pump-detail').scrollIntoView({block:'center'});0''');pg.wait_for_timeout(193);pg.screenshot(path=f'.tmp/qa82/sign-{phone}-{w}-{j}.jpg',quality=95)
   if t:
    k=q('mapPick.id');panel.get_by_role('button',name='Set GPS',exact=True).first.tap(timeout=9000);assert q('G.pin?.id')==k
   print('PASS',phone,count,'actual locations in each palette · minimum text contrast',low)
 finally:pg.close()
if __name__=='__main__':
 try:run(True);run(False);assert not errors,errors
 finally:browser.close();pl.stop()
