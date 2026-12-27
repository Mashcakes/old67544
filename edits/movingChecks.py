"""Relocation: transfer physical items, not services from the old address."""
from filmChecks import city,pl,browser,errors

def relocate():
 a,q=city((390,815),True)
 try:
  panel=a.locator('#panel');a.set_default_timeout(4200)
  def tap(k):panel.get_by_role('button',name=k).first.tap()
  q('''G.flags.traffic=G.flags.biology=G.flags.motives=false;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();G.flags.rent=true;G.grid114.mode=0;
  G.property.deeds.addr14=G.property.deeds.addr471='house';applyTitles();
  for(let [i,k] of [27,43,0,41].entries())G.cars.push({...makeCar(70201+i,k,13,24,0,'#365ea3',true),stored:true,removed:true,fuel:35});
  let c=G.cars.at(-4);bays212();plug212(c);G.room.fs.push({k:'washer',condition:95,i:7,j:3,r:0,upgrade:0,col:''});linen79(p).pieces[1]={use:64,odor183:26};
  window.state226=()=>{const g=G.grid114,t=washPiece79(p,1);return [homeId(),g.stalls216,g.depot216,g.plug212,load184(p)?.ids,!!t?.busy184,t?.track183,c.fuel,g.e,g.w]};wash79({},'wash',[1]);let i=0;while(p.q.length&&i++<520){worldTime+=.05;queueTick(.05)}advance(.04);show('property');changeResidence(L.addr14)''')
  before=q('state226()');assert before[3:6]==[70201,[1],True],before
  assert 'unplugged' in panel.inner_text() and 'washer' in panel.inner_text();tap('Cancel');assert q('state226()')==before
  q('changeResidence(L.addr14)');tap('Move in');after=q('state226()');print('Move',before,after,flush=True)
  assert after[:7]==['addr14',[70201],[70202,70203,70204],0,None,False,'rack'] and before[-3:]==after[-3:]
  assert q("closeAll();advance(.05);let fuel=state226()[7];[fuel,reload54(),state226().slice(0,7)]")==[after[7],0,after[:7]]
  q("show('property');changeResidence(L.addr471)");tap('Move in');assert q('closeAll();reload54();state226()[1]')==[70201,0,0]
  for i in (2,3):
   at=q('''window.start226=now();show('homeGarage');openPool216(G.cars.find(c=>c.id===7020%d));current().id'''%i);assert at=='pool216',at
   tap('Bay 0%d'%i);r=q('''let duration=now()-start226;closeAll();let n=reload54();[n,duration,state226().slice(1,4),new Set([...G.grid114.stalls216.filter(Boolean),...G.grid114.depot216]).size]''')
   assert not r[0] and abs(r[1]-.25)<1e-6 and r[3]==4,r
  assert r[2]==[[70201,70202,70203],[70204],0],r
  print('PASS · cancel vs commit, washer, retained EV, three bays, transfers and reload')
 finally:a.close()
if __name__=='__main__':
 try:relocate();assert not errors,errors
 finally:browser.close();pl.stop()
