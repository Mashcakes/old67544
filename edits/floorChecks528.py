"""The same Build & Buy, separate rooms, one household budget."""
from motionChecks527 import SETUP,open_city,pl,browser,errors

def run(touch):
 pg,q=open_city(touch)
 try:
  q(SETUP)
  data=q('''house527();let summary=()=>JSON.stringify(G.room.fs.map(t=>[t.k,t.i,t.j,t.r,t.condition,t.upgrade]));const base=summary(),cash=G.cash,costs=[];
  for(let j=1;j<4;j++){
   closeAll();climb246(homeLot().floors246[j]);steps527(285);handleKey('b');let f=room528();build.k='plant';build.sel=-1;
   let free=f.tiles.findIndex((x,k)=>placeOK(f.fs,{k:'plant',r:0,i:k%11,j:Math.floor(k/11)}));let n=f.fs.length;
   if(free<0)throw Error('no floor space');redraw(true);$('plan').querySelector('[data-cell="'+free+'"]').click();
   const x=roomFurniture().length;buildHistory(true);const y=roomFurniture().length;buildHistory(false);const z=roomFurniture().length;
   costs.push([p.lot,n,x,y,z,cash-G.cash,!!G.property.fitted262?.[p.lot],current()?.id,fit349()]);closeAll()
  }let same=summary()===base;const load=reload54();let results=homeLot().floors246.map(id=>[id,roomFurniture(id).length,roomFurniture(id).at(-1)?.k]);[costs,same,load,summary()===base,cash-G.cash,results,frame54(0)]''')
  print('Touch' if touch else 'Desktop',data)
  for i,(id,n,x,y,z,spent,written,screen,overflow) in enumerate(data[0],1):
   assert [x,y,z,spent,written,screen,overflow]==[n+1,n,n+1,48*i,True,'build',0],data
   assert data[5][i]==[id,z,'plant'],data
  assert data[1:5]==[True,0,True,144] and not data[-1],data
  print('PASS · three upper floors, purchases, undo/redo, save and ground floor unchanged')
 finally:pg.close()

if __name__=='__main__':
 try:
  for touch in (False,True):run(touch)
  assert not errors,errors
 finally:browser.close();pl.stop()
