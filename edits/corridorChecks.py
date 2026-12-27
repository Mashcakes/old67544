"""Run after assembly. Sweep the real player controller, decks and park roads."""
from filmChecks import city,errors,browser,pl

def channel():
 a,q=city((977,626))
 try:
  crossings=q('''closeAll();G.flags.traffic=false;G.weather='Clear';trafficTick(.05);resetSurf();
  const cross=(reverse,side)=>{let start=reverse?466:head126,stop=reverse?head126:466,once=0;const z=x=>riverZ87(x)+(side?side*(width126(x)+2.088):0),sign=reverse?-1:1;let d=99;Object.assign(p,{x:start,z:z(start),under126:false});while((p.x-stop)*sign<-.11&&once++<13120){const old=p.x,x=old+sign*.184;moveActor(p,x-old,z(x)-p.z);if(!side&&old>head126+1)d=Math.min(swimmingDepth(p),d);if(abs(p.x-old)<.06||abs(p.z-z(x))>.26)throw Error('Blocked at '+p.x+' / '+side)}return [once,d>5.9]};
  [-1,0,1].flatMap(s=>[cross(false,s),cross(true,s)])''');print('Bank / channel / bank, both directions',crossings)
  # This is a distance test. The earlier 11,000 step ceiling did not reach
  # the end of the extended city even walking in a completely straight line.
  expected=q('Math.ceil((466-head126-.11)/.184)')
  assert expected<13120 and all(d and n==expected for n,d in crossings)
  deck=q('''let n=0;for(let b of spans126.values())for(let s of [-1,1]){
   Object.assign(p,{x:b.x+(b.foot?s: b.coast&&s>0?12.23:9.28*s),z:b.z-b.run-1,under126:false});let j=0;
   while(p.z<b.z+b.run+1&&j++<840){moveActor(p,0,.13);if(under126(p)||swimmingDepth(p)>.1)throw Error('Deck drop '+b.x)}if(j>=840)throw Error('Walk '+b.x);
   for(let i=0;i<b.run*2+2&&!b.foot;i+=.24){const x=b.x+3.25*s,z=b.z-b.run-1+i;if(blockedAt({type:1,id:97891},x,z,0,[])||wheels126({x,z})>0)throw Error('Drive '+b.x);n++}
  }
  for(let b of spans126.values()){resetSurf();Object.assign(p,{x:b.lo-1.2,z:b.z,under126:false});moveActor(p,b.x-p.x,0);p.bio.stamina=.01;for(let t=0;t<216;t++){if(surf.rescue)rescueTick(.06);else oceanStep(.06);if(!surf.rescue&&p.bio.stamina>5)break}if(swimmingDepth(p)>0||surf.rescue||p.bio.stamina<2)throw Error('Rescue '+b.x)}
  [n,spans126.size,frame54()]''');print('Dry road samples, spans, GL',deck);assert deck[0]>10000 and deck[1]==24 and not deck[2]
  wood=q('''const c={type:1,s:0,id:7340};let n=0;for(const d of drives127){for(let i=-56;i<56;i+=.25)for(let side of [-1,1]){let x=d.x+i,z=woodsPath127(d.z,i)+side*1.64,a=side*PI/2+Math.atan(woodsPath127(d.z,i+.5)-woodsPath127(d.z,i-.5));if(blockedAt(c,x,z,a,[])||localLimit({x,z,a})>16&&abs(i)<49)throw Error(d.name+' '+x);n++}
  const r=roadRoute({x:d.x-53,z:d.z},{x:d.x+53,z:d.z});if(r.length<24)throw Error('Parkway routing')}
  let b=span126(road(9),center(0));resetSurf();Object.assign(p,{x:b.lo-1,z:b.z,under126:false});moveActor(p,b.x-p.x,0);p.bio.stamina=98;let r=[n,frame54(3),under126(p),reload54(),under126(p),swimmingDepth(p)>5.9];riverKeys126()[0][2]();let i=0;while(surf.returning&&i++<230)simulate(.05);[...r,swimmingDepth(p)<=0,frame54()]''');print('Park lanes, reload underneath, assisted swim',wood);assert wood==[1792,0,True,0,True,True,True,0]
 finally:a.close()

def habitats():
 a,q=city((390,827),True)
 try:
  q('''G.flags.traffic=false;G.weather='Clear';window.walk127=id=>{closeAll();visitAt(L[id]);closeAll();show('place',{id});return $('panel').scrollWidth-$('panel').clientWidth};window.until127=()=>{let i=0;while(walkTarget&&i++<650)simulate(.05);return i};0''')
  for place in ('bend87','source87','delta87','pine87','cedar87'):
   assert q('walk127("'+place+'")')<=0
   a.locator('#panel').get_by_text('Walk to litter',exact=True).tap()
   data=q('''[until127(),fieldOffer127()?.[1],gl.getError()]''');print(place,data);assert data[0]<645 and data[1:]==['Pick up litter',0]
  got=q('''const b=bay86().waste;fieldOffer127()[2]();frame54(131);let k=0;runAnim=0;while(!find127()&&k++<500)worldTime+=.12;let t=find127();if(t)observe127(t);returnVal: {frame54(115)};[green87().rescued127,t?.k,bay86().waste<b,reload54(),green87().observed127[0],green87().clean127]''');print('Cleanup + field journal reload',got);assert got==[1,0,True,0,1,1]
  q("walk127('delta87')");a.locator('#panel').get_by_text('Swim from bank',exact=True).tap();wet=q('''let n=until127();[n,swimming(),!!surf.river126,frame54()]''');print('Upper trail to moving water',wet);assert wet[1:]==[True,True,0]
 finally:a.close()
if __name__=='__main__':
 try:channel();habitats();assert not errors,errors
 finally:browser.close();pl.stop()
