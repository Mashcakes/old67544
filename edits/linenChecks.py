from filmChecks import city, browser, pl, errors

def run():
 a,q=city((389,842),True)
 try:
  r=q('''G.flags.biology=true;G.flags.streetLife=false;visitAt(L.home);enterLot('home');closeAll();p.f.cycle=true;p.bio.cycleOffset=0;const z=recordOf(p);z.gear.personal=0;delete z.aidDay;
  window.wear79=()=>[washPiece79(p,p.f.look)?.spot||false,!!washPiece79(p,p.f.look)?.treated,linen79(p).manual,recordOf(p).gear.personal||0,hasCycleCare(p)];
  window.finish79=()=>{let n=0;while(p.q.length&&n++<290){worldTime+=.08;queueTick(.08)}updateHUD();drawWorld();return [n>1,n<290,gl.getError()]};
  advance(1);const dry=wear79();advance(.7);[dry,wear79(),reload54(),wear79(),G.messages.filter(m=>m.t.includes('needs a wash')).length]''')
  assert not r[0][0] and r[1][0] and r[2]==0 and r[1]==r[3] and r[4]==1,r
  r=q('''let a=recordOf(p);a.gear.personal=5;linen79(p).manual=true;apply79();let f=finish79();advance(.35);[f,wear79(),recordOf(p).aidDay,!!useSet79(p)]''')
  assert r==[[True,True,0],[True,False,True,4,True],1,False],r
  print('PASS · flow grace, one stain, saved state, manual supply, no duplicate set')
  r=q('''let k=p.f.look;wash79({},'soak',[k]);let v=finish79();const same=wear79();editModel=profile({...p.f,look:1});changeLook();let done=finish79();[v,same[1],done,p.f.look,wear79()[0],washPiece79(p,k)?.spot]''')
  assert r[0]==r[2]==[True,True,0] and r[1] and r[3:]==[1,False,True],r
  r=q('''exitLot();visitAt(L.laundry);G.h=15;enterLot('laundry');let k=0,w=G.cash;show('linen79',{pick:[k]});let how=$('panel').scrollWidth-$('panel').clientWidth;wash79({},'line',[k]);const f=finish79(),dry=washPiece79(p,k)?.until>now();let err=reload54();advance(2.05);[how,f,dry,G.cash-w,err,pieceLabel79(washPiece79(p,k))]''')
  assert r==[0,[True,True,0],True,-5,0,'Fresh'],r
  print('PASS · pre-treatment, changing outfit, machine path, single charge, air drying over reload')
  r=q('''let h=linen79(p);h.manual=false;recordOf(p).gear.personal=3;advance(24,p);let n=recordOf(p).gear.personal;advance(.5);let kit=recordOf(p).gear.personal;G.flags.biology=false;recordOf(p).gear.personal=0;advance(10,p);return79:[n,kit,wear79()[0],gl.getError()]''')
  assert r==[2,2,False,0],r
  assert not errors,errors
  print('PASS · automatic daily supplies, time skip and disabled biology')
 finally:a.close()

if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()