// The same timing game as the ignition. Its ticket stores an in-memory
// reach check, not an unlock flag that could leak across saves or people.
function challenge713(title,test,finish){
 if(!test())return toast('Move closer first.');
 show('pulse700',{title713:title,test713:test,finish713:finish,person:p,n:0,miss:0})
}
function try713(o){
 if(current()?.id!=='pulse700'||current().arg!==o||p!==o.person||!o.test713())return closeAll();
 const good=abs(position700(o)-beat700[o.n])<=(calm95.matches?.155:.126);
 if(good)o.n++;else o.miss++;
 o.note=good?'Good timing':'Missed the pulse';Sound.play(good?'select':'move');
 if(o.n<3&&o.miss<2)return redraw();
 const success=o.n===3;closeAll();useHands('packUp');stress(success?4:7);o.finish713(success);
 if(!success){Sound.play('alert');toast('Attempt failed · Still locked.','var(--red)')}
}
function cargoLock713(c,side){
 const illegal=!c.own,check=()=>local713(c)&&!p.q.length&&atPort713(c,side)&&!unlocked713(c)&&!p.armed;
 const play=()=>challenge713(CAR[c.type].n+' · Cargo only'+(illegal?' · Illegal':''),check,success=>{
  if(!check())return;
  if(illegal||!success){const seen=observeCrime(coords(c),1,{vehicle:c,odd594:()=>.52});if(seen.some(n=>n.call))changeHeat(1,'Vehicle tampering',{vehicle:c,statements:seen})}
  if(!success)return;
  release713.set(c,{...coords(p),lot:p.lot,who:p,until:worldTime+48});openStorage(c,side)
 });
 show('cargoLock713',{c,side,play})
}
V.cargoLock713=({c,play})=>panel('Locked',esc(CAR[c.type].n)+' · '+esc(plate62(c)),`<p>${c.own?'Bring your keys or try a temporary release.':'This is not your vehicle. Unauthorized access is illegal.'} Witnesses may report an attempt.</p><div class="stack">${c.own?tile('key','Keys & replacement','Check your keys',()=>show('key700',{c})):''}${tile('bolt','Attempt bypass','Match three pulses · Storage only',play,c.own?'':tag('Illegal','bad'))}</div>`,btn('Back',back),'narrow','key');
function openStorage(c,side='cabin'){
 if(!c||!G.cars.includes(c))return toast('Vehicle unavailable.');
 if(!local713(c)){
  if(c.stored&&inBay212()&&berth216(c))return approachBay212(c);
  return toast(c.order702?'Wait until service is finished.':car()===c?'Stop the vehicle first.':c.stored?'Walk to the car in your garage.':'Stand by the parked vehicle.')
 }
 if(side==='comfort'&&!isOpenRide(c)&&unlocked713(c))return show('carStorage',{id:c.id,side});
 if(!sides713(c).includes(side))side='cabin';
 if(!atPort713(c,side))return walkCargo713(c,side);
 if(!unlocked713(c))return cargoLock713(c,side);
 const key='car:'+c.id,box=key+':'+side;
 if(current()?.id==='bag'){const o=current().arg;o.car=key;return chooseBox699(o,box)}
 show('bag',{box,car:key,page707:'box'})
}
