"""Every session cheat against what it says, and a clock that goes back without billing twice."""
from cityChecks349 import open_city,browser,pl,errors
def run():
 pg,q=open_city();pg.set_default_timeout(200000)
 q("startWorld(newState(profile({age:31}),'free',{...opt.flags,accidents:true},false,164));closeAll();rate=0;0")
 r=q('''(()=>{cheats={rich:true};G.cash=5;const a=[spend(900,'x'),G.cash,transact(-40),G.cash,purse607()];cheats={};a.push(spend(900,'x'),G.cash,purse607());return a.map(v=>v===Infinity?'inf':v)})()''');print('Money',r);assert r==[True,5,True,5,'inf',False,5,5],r
 r=q('''(()=>{cheats={safe:true};p.bio.injury=20;p.hp=0;simulate(.05);const a=[p.hp,p.bio.injury,!!p.down];cheats={};return a})()''');print('Safe',r);assert r==[100,0,False],r
 r=q('''(()=>{cheats={fuel:true};const c=G.cars.find(c=>c.own);c.fuel=0;sitIn(c);closeAll();simulate(.05);const a=c.fuel;c.fuel=0;cheats={fuel:true,condition:true};c.own=false;c.hp=50;c.service=20;simulate(.05);const b=[c.hp,c.service,c.fuel];c.own=true;p.ride=0;cheats={};return [a,b]})()''');print('Car',r);assert r==[100,[100,100,100]],r
 r=q('''(()=>{cheats={fresh218:true};const k=rack96().look[0].id,v=linen79(p).pieces[k]??={use:0};v.use=5;v.odor183=9;simulate(.05);cheats={};return [v.use,v.odor183]})()''');assert r==[0,0],r
 r=q('''(()=>{cheats={clock:true};const h=now();for(let i=0;i<100;i++)simulate(.05);const a=now()-h;Object.assign(p,freeFoot(coords(L.library.entry)),{lot:''});p.bio.injury=12;dispatch201(p,'injury');const h2=now();for(let i=0;i<200;i++)simulate(.05);const b=now()-h2;runs201.clear();delete recordOf(p).rescue201;p.bio.injury=0;p.down=p.inCare=false;cheats={};return [a,b]})()''');print('Clock',r);assert r==[0,0],r
 q("startWorld(newState(profile({age:31}),'free',{...opt.flags},false,164));closeAll();rate=0;0")
 # Back within the day, back over midnight, then live the same days again.
 r=q('''(()=>{p.q=[];p.ward=false;G.flags.rent=true;G.day=4;G.h=15;syncNPCs(true);const cash=G.cash;G.cool.test607=now()+2;rewind607(6);const a=[G.day,+G.h.toFixed(2),+(G.cool.test607-now()).toFixed(2)];rewind607(24);const b=[G.day,+G.h.toFixed(2),G.cash===cash];const bills=G.bills,strikes=G.parole.strikes,bank=G.bank;const y=[];advance(24);y.push(G.day,G.bills===bills,G.bank===bank);advance(20);y.push(G.day);return [a,b,y,G.peak607]})()''');print('Back',r);assert r[0]==[4,9,2] and r[1]==[3,9,True] and r[2][:3]==[4,True,True] and r[2][3]==5 and r[3]==4,r
 r=q('''(()=>{const w=[!!inFacility(),!!exchange,p.q[0]?.kind,!!G.rideJob];p.q=[];p.ward=false;G.day=1;G.h=1;const a=rewind607(24);return [a,G.day,G.h,rewind607(1),w]})()''');print('Not before the first day',r);assert r[:4]==[True,1,0,False],r
 # Through the panel itself, with the real field and buttons.
 q("G.day=6;G.h=14;G.peak607=0;show('debug',{tab:'world',menu371:false});0")
 pg.locator('#sim-time').fill('08:30');pg.get_by_role('button',name='Go to time').click();r=q('[G.day,+G.h.toFixed(2)]');print('Panel',r);assert r==[6,8.5],r
 pg.get_by_role('button',name='Back 24h').click();r=q('[G.day,+G.h.toFixed(2),fit349()]');assert r==[5,8.5,0],r
 r=q("closeAll();for(let i=0;i<600;i++){simulate(.05);if(ui.length)closeAll()}[Number.isFinite(p.x),frame54(0),reload54(),G.day,G.peak607]");print('After',r);assert r==[True,0,0,5,6],r
 q("G.peak607=0;startWorld(readState(store.json('testStudio'))||G,true);closeAll();0")
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · money, safety, vehicle, laundry, frozen clock, time back, panel, save')
 finally:browser.close();pl.stop()
