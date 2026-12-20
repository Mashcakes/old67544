"""Drying and clothing persist per owned copy, not just per garment model."""
from filmChecks import city,pl,browser,errors

def run():
 a,q=city((390,844),True);panel=a.locator('#panel')
 def tap(k):panel.get_by_role('button',name=k).first.tap(timeout=4200)
 try:
  q('''G.flags.traffic=false;G.flags.biology=false;G.h=10;visitAt(L.laundry);enterLot('laundry');closeAll();
   window.end184=()=>{let i=0;while(p.q.length&&i++<600){worldTime+=.05;queueTick(.05)}updateHUD();drawWorld();if(i<=1||p.q.length||gl.getError())throw Error('Step failed: '+i)};
   window.spare184=()=>washPiece79(p,0);p.bio.wet=62;linen79(p).pieces[0]={use:32,odor183:64};show('linen79')''')
  tap('Change into a clean spare');r=q('end184();[worn96(p),p.bio.wet,spare184().damp183,spare184().use]');assert r[:2]==[1,0] and r[2]>50 and r[3]>=32,r
  q("show('linen79')");tap('Normal wash');r=q("end184();let left=load184(p).left;advance(.15);[left,reload54(),load184(p).left,spare184().busy184,G.cash]");assert 0<r[2]<r[0] and r[1]==0 and r[3:]==[True,8495],r
  r=q("advance(.6);wear184(piece97(p,0));show('linen79');[p.q.length,spare184().damp183,load184(p).left,$('panel').scrollWidth-$('panel').clientWidth]");assert r==[0,50,0,0],r
  tap('Tumble dry');r=q('''end184();advance(1);show('linen79');[load184(p).mode,spare184().busy184,spare184().damp183,G.cash]''');assert r==['dry',True,0,8492],r
  tap('Fold & put away');r=q('''end184();let id=worn96(p);wear184(piece97(p,0));end184();[id,worn96(p),!load184(p),spare184().odor183<4,piece97(p,0).condition,frame54()]''');assert r==[1,0,True,True,98,0],r
  print('PASS · clean spare, wet change, charged once, wash, reload, lock, dryer, fold and wear')
  r=q('''exitLot();visitAt(L.home);enterLot(homeId());closeAll();let f={k:'washer',condition:95,i:6,j:7,r:2,upgrade:0,col:''};if(!placeOK(G.room.fs,f))throw Error(placementIssue);G.room.fs.push(f);
   let w=G.grid114.w;wash79({},'wash',[1]);p.q=[];let no=!load184(p)&&G.grid114.w===w;wash79({},'wash',[1]);end184();let v=load184(p);let left=v.left;
   G.flags.rent=true;G.grid114.mode=1;G.grid114.start=now()-.01;G.grid114.end=now()+1.23;advance(.66);let stopped=v.left===left;advance(1.31);[no,stopped,Math.round(G.grid114.w-w),phase184(v)]''');assert r==[True,True,36,'Ready to unload'],r
  r=q('''G.weather='Rain';G.front72=null;G.flags.weather=false;unload184(load184(p),'line');end184();const item=washPiece79(p,1),first=item.damp183;advance(.3);let rain=item.damp183;rehang184(1,'rack');end184();let err=reload54();let path=washPiece79(p,1).track183;advance(7);[first,rain,err,path,damp183(washPiece79(p,1)),frame54()]''');assert r[1]>r[0] and r[2:]==[0,'rack',False,0],r
  print('PASS · cancel, outage, metered cycle, rain on line, move indoors, dry after reload')
  r=q('''let copy=clone(piece97(p,1));copy.id=rack96().next++;copy.material=4;copy.label='Silk copy';rack96().look.push(copy);let id=copy.id;linen79(p).pieces[id]={use:31,odor183:45};let why=washInfo79({},'wash',[id]).issue;wash79({},'hand',[id]);end184();let e=reload54();[why,layer182(p,id).name,e,damp183(washPiece79(p,id)),damp183(washPiece79(p,1)),washInfo79({},'dry',[id]).issue,frame54()]''');assert r==['Use a cold or hand wash','Silk',0,True,False,'Air-dry delicate fabrics',0],r
  print('PASS · separate copy, silk care, hand wash and heat restriction')
 finally:a.close()
if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
