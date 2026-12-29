"""Use the real item panels, routes, capacities and save codec."""
from cityChecks349 import open_city,browser,errors,pl
import sys

def run(mobile):
 pg,q=open_city(mobile);panel=pg.locator('#panel');pg.set_default_timeout(13000)
 def hit(el):el.first.tap() if mobile else el.first.click()
 def btn(n):hit(panel.get_by_role('button',name=n,exact=True))
 def shot(name):
  if '--shots' in sys.argv:pg.wait_for_timeout(220);pg.screenshot(path='.tmp/qa46/'+name+str(mobile)+'.png')
 try:
  q('''enter349('home');closeAll();G.flags.autonomy=false;G.inv={snack:2,water:4,kit:1,coffee:3,parts:1};window.obj550=k=>roomFurniture().findIndex(f=>f.k===k);show('object',{i:obj550('desk')});0''')
  hit(panel.get_by_role('button',name='Walk to Storage'));a=q('''let n=0;while(walkTarget&&n++<680)simulate(.05);[n,current()?.id,current()?.arg.right,fit349(),frame54(0)]''');print('Walk to desk',a);assert 0<a[0]<680 and a[1:]==['transfer550','piece:19:0',0,0],a
  btn('Half');el=panel.locator('[data-side550=left] [data-k550=water]');hit(el)
  el=panel.locator('[data-side550=left] [data-k550=coffee]');dest=panel.locator('[data-side550=right] .items550')
  if mobile:hit(el)
  else:el.drag_to(dest)
  shot('move');r=q('''let f=roomFurniture()[obj550('desk')];[f.bins550,G.inv.water,G.inv.coffee,fit349(),frame54(1)]''');assert r==[[{'water':2,'coffee':2},{}],2,1,0,0],r
  panel.locator('.bin550 select').last.select_option('piece:19:1');btn('All');hit(panel.locator('[data-side550=left] [data-k550=water]'))
  panel.locator('.bin550 select').first.select_option('piece:19:0');hit(panel.locator('[data-side550=left] [data-k550=coffee]'));btn('Swap sides')
  r=q('''closeAll();let d=roomFurniture()[obj550('desk')],v=packed550(d);const pos={i:d.i,j:d.j,r:d.r};let i=obj550('desk');G.room.stock.push(G.room.fs.splice(i,1)[0]);let x=reload54(),s=G.room.stock.pop(),good=s.bins550;G.room.fs.push({...s,...pos});[v,x,good,reload54(),G.inv.coffee,packed550(roomFurniture()[obj550('desk')]),frame54(0)]''');print('Carry contents',r);assert r[0:2]==[6,0] and r[2][1]=={'coffee':2,'water':2} and r[3:]==[0,1,6,0],r
  q("show('bag');0");hit(panel.get_by_text('Move items',exact=True));panel.locator('.bin550 select').last.select_option('ground');hit(panel.locator('[data-k550=snack]').first)
  r=q('''closeAll();let t=places550().spots.find(b=>!b.fixed);[itemCount(t.bag),frame54(0),reload54(),sources550().find(t=>t.id.startsWith('spot:'))?.bin.snack,frame54(0)]''');assert r==[1,0,0,1,0],r
  r=q('''let a=G.people.nia;Object.assign(a,coords(p),{lot:p.lot,down:true,ride:0,ward:false,gone:false});kit322(a).water=1;G.inv={};let r=personKey(a);show('transfer550',{right:'person:'+r});let o=current().arg;move550(o,'right','water');let q=[G.inv.water,kit322(a).water,G.local.log.at(-1)?.kind];a.down=false;let v=kit322(a).snack=1;move550(o,'right','snack');q.push(kit322(a).snack);effects550(a);a.dead=true;a.down=true;let b=places550().spots.at(-1);returnCheck550=[...q,b.bag.snack,b.private,frame54(0)]'''.replace('returnCheck550=', ''));print('Resident',r);assert r==[1,0,'Theft of personal belongings',1,1,True,0],r
  r=q('''closeAll();G.inv={kit:1,water:7};exitLot();let c=G.cars.find(v=>v.own)||makeCar(818,0,p.x+2,p.z,p.a,'#bcdaed',true);if(!G.cars.includes(c))G.cars.push(c);Object.assign(c,{x:p.x+1.4,z:p.z,own:true,removed:false,stored:false,s:0,ai:false});Object.assign(p,rear664(c));show('transfer550',{right:'car:'+c.id+':trunk',batch:'all'});let o=current().arg;move550(o,'left','kit');Object.assign(p,sideSpot(c,-1));o.right='car:'+c.id+':cabin';move550(o,'left','water');o.left='car:'+c.id+':trunk';move550(o,'left','kit');let t=storageFor(c);[t.trunk.kit,t.cabin.kit||0,(t.cabin.water||0)+G.inv.water,fit349()]''');print('Vehicle',r);assert r==[1,0,7,0],r
  print('PASS · room, surface, drawer, ground, person and car',mobile)
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
