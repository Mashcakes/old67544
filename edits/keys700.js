const pass700=new WeakMap();
const needs700=c=>!!c&&!lightRide(c)&&!c.loan&&G.task?.ride!==c.id&&!lessonFor(c);
function access700(c){
 if(!needs700(c))return true;
 const a=pass700.get(c);
 if(a&&a.who===p&&(a.seated?p.ride===c.id:a.until>=worldTime))return true;
 if(!engine652(c))return false;
 const k=G.slots651?.objs?.find(o=>o.own===p.id&&o.t==='car'&&o.ref===c.id)||find652('car',c.id);
 return !!k&&on652(k)&&(spot652(k)!=='wallet'||wallet651())
}
function range700(c){return !!(G.cars.includes(c)&&!c.removed&&!c.stored&&!p.lot&&!p.down&&!G.surrender&&!inFacility()&&!exchange&&!c.booking&&!c.pilot&&!c.response&&!G.rideJob&&!p.q.length&&abs(c.s)<.4&&(car()===c||!p.ride&&dist(p,c)<=5.1)&&!occupiedCar(c))}
function resume700(c){
 closeAll();if(car()===c){ignition(c);Sound.cue440('start',c);return}
 if(range700(c))enterCar(c)
}
V.key700=o=>{
 const {c,home}=o,own=engine652(c),k=own&&find652('car',c.id),near=!home&&range700(c);
 const note=own&&k?'Your keys are '+whereIs652(k)+'.':'You don’t have the keys to this vehicle.';
 const value=year671(c)<2000?65:125,mins=value===65?20:45;
 const replace=()=>confirmBox('Replace keys?',`A mobile locksmith will cut a new set for ${money(value)}. Allow ${mins} minutes. Your old set will no longer work.`,()=>{
  if(!range700(c)||!engine652(c)||G.heat||k!==find652('car',c.id)||access700(c)||!spend(value,'Replacement keys'))return back();
  k.at=me652('pocket:0');saveTimer=39;closeAll();advance(mins/60);if(!G.over)toast('New keys · '+CAR[c.type].n,'var(--green)')
 },'Replace · '+money(value));
 return panel('Keys required',esc(CAR[c.type].n)+' · '+esc(plate62(c)),`<div class="note">${esc(note)}</div><div class="stack">`+
 (own?tile('bag','Check inventory','Pockets, bags and nearby storage',()=>show('bag')):'')+
 (near&&own?tile('key','Replacement keys',`${mins} min · ${money(value)} · The old set stops working.`,replace,'',G.heat||purse607()<value):'')+
 (near?tile('bolt','Attempt bypass','Match three moving pulses. One drive only. Witnesses may report the attempt.',()=>show('pulse700',{c,n:0,miss:0}),tag('Illegal','bad')):'')+
 '</div>'+(!near?'<p>Get beside the stopped vehicle to try other options.</p>':''),btn('Back',back,'fill'),'narrow','key')
};
const beat700=[.68,.34,.56];
function position700(o){const n=mod((performance.now()-o.start)/(calm95.matches?2550:1570-o.n*165),2);return n<1?n:2-n}
function bind700(o){
 const mark=$('signal700');if(!mark)return;
 o.start=performance.now();const loop=()=>{if(mark.isConnected&&current()?.arg===o){mark.style.left=100*position700(o)+'%';requestAnimationFrame(loop)}};loop();
 $('panel').querySelector('.foot .primary')?.focus({preventScroll:true})
}
function pulse700(o){
 const c=o.c;if(current()?.arg!==o||!range700(c))return closeAll();
 if(abs(position700(o)-beat700[o.n])<=(calm95.matches?.155:.126)){
  o.n++;o.note='Good timing';Sound.play('select')
 }else{o.miss++;o.note='Missed the pulse';Sound.play('move')}
 if(o.miss<2&&o.n<3)return redraw();
 const success=o.n===3;closeAll();stress(success?4:7);useHands('packUp');
 if(!success||c.own){
  const notes=observeCrime(coords(c),1,{vehicle:c,odd594:()=>.52});
  if(notes.some(n=>n.call))changeHeat(1,'Vehicle tampering',{vehicle:c,statements:notes})
 }
 if(!success){Sound.play('alert');return toast('Bypass failed · The car is still locked.','var(--red)')}
 pass700.set(c,{who:p,until:worldTime+9,seated:car()===c});resume700(c)
}
V.pulse700=o=>{
 const target=beat700[o.n]*100,width=calm95.matches?31:25.2;
 return panel('Bypass',esc(CAR[o.c.type].n)+' · Illegal',`<div class="dial700"><div>${beat700.map((_,n)=>`<i class="${n<o.n?'done':n===o.n?'current':''}">${n<o.n?ic('check',17):n+1}</i>`).join('')}</div><p>Tap on the beat when the marker is in the green zone.</p><section><i style="left:${target-width/2}%;width:${width}%"></i><b id="signal700"></b></section><small>${o.note||'Match the pulses'} · ${2-o.miss} attempts left</small></div>`,btn('Stop',closeAll)+btn('Tap on the beat',()=>pulse700(o),'primary grow',false,'bolt'),'narrow','key')
};
function debug700(c,quick){
 const k=find652('car',c.id);if(!k)return '';
 return group371('Ignition keys',esc(whereIs652(k))+(pass700.get(c)?.seated?' · Temporary access':''),action371(quick('Return keys',()=>{k.at=me652('pocket:0');pass700.delete(c)},'key',on652(k)),quick('Stow keys at home',()=>{k.at='shelf';pass700.delete(c)},'home',!on652(k)||c===car())))
}
