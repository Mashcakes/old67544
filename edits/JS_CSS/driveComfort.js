// Drive controls stay contextual. New shortcuts are deliberately unassigned.
const coastLevels={coast:'Coast',normal:'Standard',high:'High recovery'};
const bladeModes={auto:'Automatic',off:'Off',slow:'Intermittent',fast:'Continuous'};
function toggleMotor(c){
 if(footPowered(c)||lessonFor(c))return;
 const d=controlsFor(c);if(abs(c.s)>.16)return toast('Stop before switching power.');
 if(d.off&&(c.fuel<=0||c.flooded||c.hp<=0))return toast('Vehicle unavailable · see Vehicles');
 d.off=!d.off;d.speed=0;c.s=0;if(d.off&&c.cargo)c.cargo.air=false;hudTimer=0;
 toast((electric(c)?'Power':'Engine')+(d.off?' off':' on'))
}
function cycleExtra(c,key){
 const d=controlsFor(c),u=rig(c),next=(m,k)=>{const list=Object.keys(m);return list[(list.indexOf(k)+1)%list.length]};
 if(key==='power')toggleMotor(c);
 else if(key==='wipers'&&!isOpenRide(c)){u.wipers=next(bladeModes,u.wipers);toast('Wipers · '+bladeModes[u.wipers])}
 else if(key==='regen'&&electric(c)){u.recovery=next(coastLevels,u.recovery);toast('Regeneration · '+coastLevels[u.recovery])}
 else if(key==='trip'){d.distance=d.used=d.elapsed=d.top=0;toast('Trip reset')}
 else return toast('Not available on this vehicle.');hudTimer=0
}
function driveUtilities(c,d,u,refresh){
 const power=footPowered(c)?'':`<div class="actions">${btn((d.off?'Start ':'Switch off ')+(electric(c)?'power':'engine'),()=>refresh(()=>toggleMotor(c)),'grow',abs(c.s)>.16||!!lessonFor(c),'power')}</div>`;
 const blades=isOpenRide(c)?'':select('Windshield wipers',u.wipers||'auto',bladeModes,k=>refresh(()=>u.wipers=k));
 const recovery=!electric(c)?'':select('Regenerative braking',u.recovery||'normal',coastLevels,k=>refresh(()=>u.recovery=k));
 const units=G.modern.miles,km=d.distance||0,average=km/Math.max(.01,d.elapsed||0)*3600;
 return power+blades+recovery+`<details class="note"><summary>Trip · ${(km/(units?1.609344:1)).toFixed(2)} ${units?'mi':'km'}</summary><div class="listrow">Moving average <b>${speedText(average)}</b></div><div class="listrow">Top speed <b>${speedText(d.top||0)}</b></div>${!footPowered(c)?`<div class="listrow">${electric(c)?'Net charge used':'Fuel used'} <b>${(d.used||0).toFixed(2)}%</b></div>`:''}${btn('Reset trip',()=>refresh(()=>cycleExtra(c,'trip')),'small')}</details>`
}
function tripTick(c,dt,old,fuel){
 const d=controlsFor(c),v=abs(c.s),r=rig(c).recovery;
 if(v>.035){d.elapsed+=dt;d.distance+=v*dt*.001;d.top=Math.max(d.top,v*3.6)}
 if(!d.off&&electric(c)&&!c.flooded&&old>v&&old-v<=dt*17&&r!=='coast'&&d.gear!=='neutral'){
  const recover=(old*old-v*v)*(r==='high'?.000178:.000093);c.fuel=Math.min(100,c.fuel+recover)
 }
 d.used+=fuel-c.fuel
}
function cabinRain(g){
 const c=car();if(!c||isOpenRide(c)||camMode!==1||!atWheel()||!driving)return;
 const w=rig(c).wipers||'auto',t=worldTime,active=w!=='off'&&!driving.off,cycle=mod(t,w==='slow'?3.6:w==='fast'?.92:1.64),r=Math.min(W*.55,H*.88);
 const sweep=active&&cycle<.92,theta=-.18-2.03*Math.sin(Math.min(1,cycle/.92)*PI);
 g.save();g.strokeStyle='#e1f4ff70';g.lineWidth=1.45;g.beginPath();
 for(let i=0;i<116;i++){
  const x=mod(i*.618,1)*W,y=mod((i+1)*.329+Math.floor(i/9)*.019+t*.012,.87)*H;
  const cleared=sweep&&[.18,.54].some(q=>Math.hypot(x-W*q,y-H*.97)<r&&Math.atan2(y-H*.97,x-W*q)>theta);
  if(cleared||active&&cycle<1.28&&y>H*.25&&i%3)continue;
  g.moveTo(x,y);g.lineTo(x-.7,y+1.2+i%4)
 }g.stroke();
 if(sweep)for(const s of [.18,.54]){g.save();g.translate(s*W,H*.97);g.rotate(theta);g.strokeStyle='#1b212ac9';g.lineWidth=3.3;g.beginPath();g.moveTo(0,0);g.lineTo(.51*r,0);g.stroke();g.lineWidth=6.2;g.beginPath();g.moveTo(.35*r,0);g.lineTo(r,0);g.stroke();g.restore()}
 g.restore()
}
function campusCrossing(c){return schoolDay()&&((G.h>=8&&G.h<10)||(G.h>=15&&G.h<17))&&abs(c.x-center(2))<63&&abs(c.z-road(2))<13}
function commuteSigns(){
 if(!campusCrossing({x:center(2),z:road(2)})||dist(p,{x:center(2),z:road(2)})>133)return;
 for(const s of [-1,1]){
  tr(center(2)+s*26,road(2)-s*8.64,-s*PI/2);box(0,0,0,.1,3.3,.1,'#8c989f');box(0,1.83,0,1.49,1.74,.16,'#dcec74');facadeType(0,3.28,.11,'CAMPUS',1.32,.23,'#132640');facadeType(0,2.87,.11,'15',.88,.61,'#132640');box(0,3.61,0,.58,.27,.15,'#ffae42',1);tr()
 }
}
function skyVisitors(g,t,day){
 // Camera-space projection and time-based paths keep details fixed as the
 // player turns. Different days have different tracks, never per-frame RNG.
 if(day>.42&&G.weather==='Clear'&&(G.h<10.5||G.h>16)){
  const a=1.37*mod(G.seed+G.day,5)+.0082*t;
  for(let i=0;i<2;i++){
   const q=skyPixel(a+.126*i,.213+i*.087+.017*sin(t*.067+i),49);if(!q)continue;
   const r=cl(q.d/(i?1230:895),.46,1.95);g.save();g.translate(q.x,q.y);g.scale(r,r);g.globalAlpha=.81;
   for(const [w,c] of [[10,i?'#b35a72':'#d57649'],[6.8,'#ffd297'],[3.2,i?'#dc7569':'#b14d48']]){g.fillStyle=c;g.beginPath();g.moveTo(-.34*w,10);g.bezierCurveTo(-1.64*w,-3,-w,-14,0,-14);g.bezierCurveTo(w,-14,1.64*w,-3,.34*w,10);g.fill()}
   g.fillStyle='#5d433f';g.fillRect(-1.94,12.6,3.88,3.23);g.restore()
  }
 }else if(night>.49){
  const u=mod(t+G.seed,38);if(u>1.35)return;const a=t*.013+.429*G.day+.24*u,b=.49-u*.127,p=skyPixel(a,b,60),q=skyPixel(a-.118,b+.061,160);if(!p||!q)return;
  const glow=g.createLinearGradient(q.x,q.y,p.x,p.y);glow.addColorStop(0,'#bdd9ff00');glow.addColorStop(1,'#f6f5ff');g.save();g.globalAlpha=sin(u/1.35*PI);g.strokeStyle=glow;g.lineWidth=1.34;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(p.x,p.y);g.stroke();g.restore()
 }
}