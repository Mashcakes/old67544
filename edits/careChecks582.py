"""Shop → bag or kit → fixture; inspect ownership and the water clock."""
from cityChecks349 import open_city,browser,pl,errors
import sys
START='''enter349('chemist',11);rate=0;G.flags.motives=G.flags.autonomy=G.flags.biology=false;G.cash=4000;
window.cab582=()=>recordOf(p).gear;
window.wash582=(part='shadow',dry=false)=>{closeAll();startGroom(part,dry);let v=p.q[0],n=0;
 if(!v)throw Error('No action: '+current()?.id+' '+$('toast').innerText);
 while(v.elapsed<v.total*.54&&n++<380){worldTime+=.05;queueTick(.05)}
 return [v.tool582,v.station.k,v.flow331?.clock||false,v.flow331?.paid||0,frame54(0)]};
window.buyList582=['twin582','flex582','clip582','gel582','personal','relay582','night582'];
show('health',{tab:'kit'});[fit349(),buyList582.every(n=>orderCatalog(L.chemist).includes('aid_'+n)),frame54(0)]'''

def run(touch):
 pg,q=open_city(touch);panel=pg.locator('#panel')
 def click(el):el.tap() if touch else el.click()
 def hit(label):click(panel.get_by_role('button',name=label).first)
 def snap(tag):
  if '--shots' in sys.argv:pg.wait_for_timeout(305);pg.screenshot(path=f'.tmp/qa51/{tag}-{touch}.jpg',quality=93)
 try:
  x=q(START);assert x==[0,True,0],x
  hit('Grooming & cycle products');assert q('fit349()')==0;snap('refills')
  q('''closeAll();startGroom('shadow',false);if(current()?.id!=='shelf582'||p.q.length)throw Error('missing kit accepted');0''')
  for k in ['clip582','twin582','gel582']:
   cash,n,cost=q(f'''[G.cash,stock('chemist','aid_{k}'),price('aid_{k}','chemist')]''')
   click(panel.locator('.pack582.'+k).locator('..').get_by_role('button'))
   assert q(f'''[G.cash,stock('chemist','aid_{k}'),cab582().{k},fit349()]''')==[cash-cost,n-1,q(f'packs582.{k}[3]'),0]
  hit('Cycle care');snap('sets');hit('Buy $')
  v=q('''buy582('night582');buy582('relay582');let a=G.cash;buy582('clip582');closeAll();let e=reload54();[G.cash===a,e,cab582().clip582,cab582().night582,cab582().relay582,frame54(0)]''');assert v==[True,0,1,4,4,0],v
  v=q('''enter349('home');G.flags.rent=false;Object.assign(p.f,{faceRate:'fast',beard:2,shadow:88,calves:75,forearms:46});show('groom');[fit349(),frame54(0)]''');assert v==[0,0],v;snap('groom')
  x=q('wash582()');print('Basin',x);assert x[0]=='twin582' and x[1]=='sink' and x[2] and x[3]>0 and not x[-1],x;snap('basin')
  assert q('''cancel159(0);closeAll();[cab582().twin582,cab582().gel582,p.f.beard,p.f.shadow]''')==[6,8,2,88]
  v=q('''let t=now();wash582();drain349();[cab582().twin582,cab582().gel582,p.f.beard,p.f.shadow,after582(p),Math.round((now()-t)*60),frame54(0)]''');print('Finish',v);assert v==[5,7,0,0,True,8,0],v
  v=q('''let x=wash582('forearms',true);skipStep();[x[0],x[2],cab582().twin582,cab582().clip582,p.f.forearms]''');assert v==['clip582',False,5,1,17],v
  v=q('''wash582('calves');drain349();let a=cab582().twin582;giveItem('aid_flex582');openSupplies('aid_flex582',G.inv);cabinet582().blade='flex582';let e=reload54();p.f.calves=71;let x=wash582('calves');skipStep();[a,x[0],cab582().flex582,cab582().gel582,e,frame54(0)]''');print('Legs',v);assert v==[3,'flex582',7,6,0,0],v
  z=q('''const g=cab582(),z=recordOf(p);G.flags.biology=true;z.aidDay=-1;p.f.cycle=true;p.bio.cycleOffset=1-G.day;const n=sets582(z);let first=useSet79(p),second=useSet79(p),set=z.care582.used;const e=reload54();let r=recordOf(p);show('health',{tab:'daily'});returnValue582=[first,second,n-sets582(r),set,e,r.care582.used,fit349(),frame54(0)]'''.replace('returnValue582=',''));print('Coverage',z);assert z==[True,False,1,'night582',0,'night582',0,0],z
  print('PASS ·',touch,'purchases, packs, cancellation, meter, tools, cycle, persistence')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
