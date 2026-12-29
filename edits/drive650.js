// 650 · A bus is a vehicle. It used to be a wall that swallowed every hit:
// no damage, no sound, no injury. It keeps its timetable and its ten tonnes;
// your car takes the crash.
const coaches650=new Map();
function coachHit650(c,x,z,a){
 for(const t of near136){
  if(abs(t.x-x)>10||abs(t.z-z)>10)continue;
  const hit=overlap(boundsFor(c,x,z,a),t.shell);if(!hit)continue;
  const old=overlap(boundsFor(c),t.shell);if(old&&hit.depth<old.depth-1e-6)continue;
  const id=token134(t);let b=coaches650.get(id);
  if(!b){if(coaches650.size>40)coaches650.clear();coaches650.set(id,b=makeCar(-8000-coaches650.size,18,t.x,t.z,t.a,'#3f7f8c'))}
  Object.assign(b,{x:t.x,z:t.z,a:t.a,s:t.speed||0,hp:100,coach175:true,ai:true,vacant:false,panels290:null,skin435:null});
  return {...hit,other:b}
 }
 return null
}
// Warning lights as a car shows them: drawn symbols, lit only when true.
const lamp650=(d,c,t)=>`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${t}"><title>${t}</title>${d}</svg>`;
const G650='#5fe08a',B650='#6db4ff',A650='#ffb648',R650='#ff6b61';
const signs650={
 low:['<path d="M13 5c5 0 8 3 8 7s-3 7-8 7z"/><path d="M10 6l-7 2M10 11l-7 2M10 16l-7 2"/>',G650,'Low beams on'],
 high:['<path d="M13 5c5 0 8 3 8 7s-3 7-8 7z"/><path d="M10 6H3M10 10H3M10 14H3M10 18H3"/>',B650,'High beams on'],
 belt:['<circle cx="12" cy="5" r="2.6"/><path d="M6 21v-6c0-3 2.500-5 6-5s6 2 6 5v6M8 11l9 9"/>',R650,'Fasten your seat belt'],
 bag:['<circle cx="8" cy="6" r="2.4"/><path d="M6 21l1-9 4 5 4 4"/><circle cx="17" cy="11" r="4"/>',R650,'Airbag deployed'],
 park:['<circle cx="12" cy="12" r="7"/><path d="M10.500 15.500v-7h2a2 2 0 0 1 0 4h-2M3 6a11 11 0 0 0 0 12M21 6a11 11 0 0 1 0 12"/>',R650,'Parking brake set'],
 engine:['<path d="M4 10v7M4 13h3v-3h3V7h5v3h3l2 2h1v5h-1l-2 2h-8l-2-2H7v-4M9 5h7"/>',A650,'Check engine'],
 tire:['<path d="M6 5c-3 5-3 9 0 13h12c3-4 3-8 0-13M12 7v6M12 16v.2M8 21v-3M12 21v-3M16 21v-3"/>',A650,'Tire warning'],
 fuel:['<path d="M5 20V5h8v15M4 20h10M7 8h4M13 11h2a2 2 0 0 1 2 2v3a1.500 1.500 0 0 0 3 0V9l-3-3"/>',A650,'Low fuel'],
 charge:['<path d="M4 8h16v10H4zM7 8V6M17 8V6M12 10l-2 3h4l-2 3"/>',A650,'Low charge'],
 oil:['<path d="M3 11l4-2h7l6-3-5 9H7zM7 9V6h4M21 13v2"/>',R650,'Oil service due'],
 bulb:['<circle cx="12" cy="10" r="5"/><path d="M10 15v4h4v-4M4 4l16 16"/>',A650,'A lamp is out'],
 off:['<path d="M12 4v8M7 7a7 7 0 1 0 10 0"/>',R650,'Engine off']
};
function tells650(c){
 if(!atWheel()||!driving||driving.id!==c.id)return '';
 const list=[],foot=footPowered(c),k=contact295(c).worst;
 if(driving.off)list.push('off');
 if(c.bag385)list.push('bag');
 if(!beltOn(c))list.push('belt');
 if(controlsFor(c).gear==='park')list.push('park');
 if(!isOpenRide(c)&&(c.hp<45||(c.service??100)<20))list.push('engine');
 if(k>=0||alignment435(c)>.22)list.push('tire');
 if(!foot&&c.fuel<12)list.push(electric(c)?'charge':'fuel');
 if(c.service<30&&!electric(c)&&!foot)list.push('oil');
 if(!isOpenRide(c)&&[-1,1].some(k=>brokenLight290(c,false,k)||brokenLight290(c,true,k)))list.push('bulb');
 const words=(badge559(c)||'').trim();
 const row=tellRow656(c);
 return row+(list.length||words?`<small class="drive-dot tells650">${list.map(n=>lamp650(...signs650[n])).join('')}${words?`<span>${words}</span>`:''}</small>`:'')
}
// Low beams: wide, short, cut off below eye level. High beams: about three
// times as far, narrower, and up into signs and trees. A dead lamp gives none.
const high650=c=>!!c?.high650&&beams(c);
let glare650=0,said650=-99;
function beam650(){
 const c=G&&playing&&!p?.lot?car():null;
 if(!c||night<.12||!beams(c)||driving?.off||footPowered(c)){gl.uniform3f(loc.cast650,0,1,0);return}
 const lost=isOpenRide(c)?0:Number(brokenLight290(c,false,-1))+Number(brokenLight290(c,false,1)),hi=high650(c);
 const f=CAR[c.type].l*.46;
 gl.uniform4f(loc.lamp650,c.x+sin(c.a)*f,c.z-cos(c.a)*f,sin(c.a),cos(c.a));
 gl.uniform3f(loc.cast650,cl(night*1.25,0,1)*(1-lost*.5)*(hi?1.3:1),hi?92:33,hi?1:0)
}
function high_650(){
 const c=car();if(!c||!atWheel()||footPowered(c))return false;
 if(!beams(c)&&!c.high650){toast(rig(c).lamps==='off'?'Turn the headlights on first.':'High beams work once the headlights are on.');return true}
 c.high650=!c.high650;Sound.play('action');toast(c.high650?'High beams on':'Low beams on');hudTimer=0;return true
}
// Drivers coming the other way flash you when you forget to dim.
function courtesy650(dt){
 const c=car();if(!c||night<.2||!high650(c)||p.lot){glare650=0;return}
 const o=G.cars.find(b=>b.ai&&!b.removed&&!b.vacant&&!isOpenRide(b)&&dist(b,c)<85&&dist(b,c)>9&&cos(ad(c.a,b.a))<-.85&&cos(ad(c.a,angle(c,b)))>.94&&clearLine(c,b,.2));
 glare650=o?glare650+dt:0;
 if(glare650>1.1){glare650=-6;o.flash650=worldTime+.9;if(worldTime-said650>45||worldTime<said650){said650=worldTime;toast('An oncoming driver flashed you · '+(keyHint('/')||'Drive controls')+' dims your lights')}}
}
const lampGlow650=c=>c.flash650>worldTime?mod(worldTime,.3)<.15?.99:.15:beams(c)?.99:.32;
// Brake-stand: throttle against the brake with Easy drive off. The driven
// wheels spin and smoke; steering swings the tail of a rear-drive car.
function burn650(c,dt,fw,lr,hand){
 const d=driving;if(!d||d.id!==c.id)return;
 const pull=CAR[c.type].acc*power563(c),axle=axle44(c),dry=G.weather!=='Rain'&&(G.air182?.street||0)<.25;
 const on=hand&&fw>.6&&abs(c.s)<1.2&&!isOpenRide(c)&&!limiterOn()&&pull>=(axle==='RWD'?14:18)&&c.fuel>0&&c.hp>0&&!d.off&&['asphalt','deck'].includes(pavement439(c));
 d.burn650=cl((d.burn650||0)+(on?dt*1.8:-dt*3),0,1);
 if(!on||d.burn650<.25)return;
 const g=layout434(c),front=axle==='FWD',sn=sin(c.a),cs=cos(c.a);
 const bank=set295(c);for(const i of front?[0,1]:axle==='RWD'?[2,3]:[0,1,2,3])bank[i].life=Math.max(8,bank[i].life-dt*.9);
 if(dry&&glReady&&!calm95.matches&&!(d.puff650>worldTime)){
  d.puff650=worldTime+.05;
  for(const side of [-1,1]){
   if(vapor539.length===54)vapor539.shift();
   const b=front?g.front:g.rear,w=sin(worldTime*31+side*3);
   vapor539.push({x:c.x+side*g.track*cs-b*sn,z:c.z+side*g.track*sn+b*cs,at:worldTime,dx:cs*side*(.6+.4*w)-sn*.5,dz:sn*side*(.6+.4*w)+cs*.5,height:.75+.25*w,density:d.burn650*(.34+.08*w),length:1.15+.25*w})
  }
 }
 if(!front&&abs(lr)>.15){
  const da=lr*dt*1.15*d.burn650,L=g.base*.5;
  moveVehicle(c,L*(sin(c.a)-sin(c.a+da)),-L*(cos(c.a)-cos(c.a+da)),da)
 }
}
// Notices keep off the minimap, the needs and the cash box. The usual spot is
// used while it is free; otherwise the notice moves into the gap beside them.
function place650(){
 const box=$('toast');if(!box.children.length){box.classList.remove('aside650');return}
 if($('hud').hidden||ui.length||box.classList.contains('aside650'))return;
 const R=e=>e.getBoundingClientRect(),see=e=>e&&!e.hidden&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&R(e).width>0;
 const rows=[...box.children].map(R),hits=r=>rows.some(x=>x.left<r.right+2&&x.right>r.left-2&&x.top<r.bottom+2&&x.bottom>r.top-2);
 if(!['radar-wrap','state443','tr'].map($).filter(see).some(e=>hits(R(e))))return;
 const left=Math.max(...['status','rate'].map($).filter(see).map(e=>R(e).right),0)+10,right=Math.min(...['tr'].map($).filter(see).map(e=>R(e).left),innerWidth)-10;
 const help=$('helpbar'),top=see(help)&&R(help).height>4&&R(help).bottom<innerHeight*.35?R(help).bottom+8:R($('status')).top,width=Math.min(320,right-left);
 if(width<130)return;
 box.style.setProperty('--x650',left+'px');box.style.setProperty('--y650',top+'px');box.style.setProperty('--w650',width+'px');box.classList.add('aside650')
}
