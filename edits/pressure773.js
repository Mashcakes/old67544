// Escalation is picked once when an actual fire starts. A tire bursting is
// much smaller than a flash fire. Low-speed collisions don't explode.
const title773={tyre:'Tire burst',cell:'Battery vent',flare:'Vehicle fire flare-up',oven:'Kitchen flash fire'};
function risk773(q){
 if(q.kind==='drill'||!G.flags.accidents)return;
 const c=car289(q),r=rng(mix69(G.seed,q.number,773));r();
 if(c){
  const roll=r();
  if(roll<.25)q.burst773='tyre';
  else if(roll<.51&&(electric(c)||c.fuel>0))q.burst773=electric(c)?'cell':'flare'
 }else if(q.k==='stove'&&r()<.33)q.burst773='oven';
 if(q.burst773)q.due773=r(8.7,14.3)
}
function origin773(q){
 if(q.kind==='home'){const f=appliance289(q);return f?furnPos(f):null}
 const c=car289(q);if(!c)return null;
 const m=CAR[c.type];return localPoint(c,q.burst773==='tyre'?.47*m.w:0,q.burst773==='cell'?0:m.l*.3)
}
function advance773(q){
 if(!q.burst773||q.popped773||q.phase>2||!G.flags.accidents)return;
 const src=origin773(q);if(!src)return;
 if(!q.warn773&&q.time>q.due773-4.8){
  q.warn773=true;
  if(nearFire289()===q){toast('Popping sounds near the fire. Get clear.','#ffb56c');Sound.play('alert')}
 }
 if(q.time<q.due773)return;
 q.popped773=true;
 const kitchen=!!q.home,small=q.burst773==='tyre',r=small?2.83:kitchen?3.25:5.63,lot=q.home||'';
 const visible=p.lot===lot,observer=visible?p:outside(),near=visible?dist(p,src):dist(observer,q)+14;
 if(near<92){
  const d=visible?src:q,pan=cl(((d.x-observer.x)*cos(camYaw)+(d.z-observer.z)*sin(camYaw))/Math.max(2,near),-1,1);
  const behind=!visible||!(lot?roomLine213(src,p):clearLine(src,p,.14));
  const gain=cl(1/(1+near*.042)*(behind?.53:1)*(small?.68:1),0,1);
  Sound.play('burst773:'+gain+':'+pan+':'+(behind?1:0));
  if(opt.shake&&!calm95.matches&&visible)shake=Math.max(shake||0,gain*(small?.24:.69));
  if(near<25&&visible)banner(title773[q.burst773],'Keep back · Fire & Rescue '+(q.phase?'responding':'notified'),2200)
 }
 if(!q.phase)notify289(q);
 // Only the first pulse has gameplay consequences. Walls stop debris.
 for(const a of new Set([p,...people(),...(kitchen?guests:walkers),...G.officers])){
  if(!a?.f||a.dead||a.gone||a.ward||a.down||a.deck88||sceneLot(a)!==lot||dist(a,src)>19)continue;
  const open=kitchen?visible&&roomLine213(src,a):clearLine(src,a,.14),gap=dist(a,src);
  if(!open)continue;
  if(a!==p&&!a.unit&&!isSceneActor(a)&&!a.ride){a.flee=worldTime+7;a.shout='Get away from the fire!';a.react='hands';a.reactUntil=worldTime+1.22;a.pause=worldTime+.5;if(lot){a.target=coords(door);a.path=null}}
  if(knownActor(a))stress(gap<r?12:4,a);
  if(gap>=r||minor662(a)||a.unit||!G.flags.biology)continue;
  const shield=a.ride&&a.ride!==q.car?.42:1;
  const loss=Math.round((small?8:kitchen?16:27)*(1-gap/r)**1.28*shield);
  if(!loss)continue;
  if(a===p){if(!cheats.safe){p.hp=Math.max(1,p.hp-loss);injury120(p,loss,'Fire');p.bio.injury=cl(p.bio.injury+loss*.18,0,100);moodlet('unwell','Caught near the fire.',5,52)}}
  else hurtCivilian(a,loss)
 }
 if(kitchen){
  for(const f of G.room.fs){
   const d=dist(furnPos(f),src);if(d<.1||d>2.94||!f.condition||['wall','door','divider'].includes(f.k))continue;
   if(visible&&!roomLine213(src,furnPos(f)))continue;
   f.condition=Math.max(0,f.condition-Math.round((3-d)*11));q.spread=true
  }
 }else for(const c of G.cars){
  if(!c||c.id===q.car||c.deck88||c.stored||c.removed||!c.hp||dist(c,src)>r+1.35||!clearLine(c,src,.1))continue;
  const hit=Math.min(c.hp-1,Math.floor((r+1.35-dist(c,src))*2.6));
  if(hit>0){c.hp-=hit;if(c.own)vehicleLoss358(c,hit,'Fire damage')}
 }
 saveTimer=39;hudTimer=0
}
function draw773(q){
 if(!q.burst773||q.phase>=4||(q.home||'')!==p.lot)return;
 const t=q.time-q.due773;if(t< -3||t>4.6||t>=0&&!q.popped773||t<0&&q.phase>2)return;
 const src=origin773(q);if(!src||dist(src,p)>105)return;
 const inside=!!q.home,soft=calm95.matches,cell=q.burst773==='cell',pop=q.burst773==='tyre',scale=(pop?.51:inside?.67:1)*(soft?.73:1);
 const t0=cl(t,0,4.6),y0=inside?.87:pop||cell?.41:.72;
 tr(src.x,src.z,0,y0,scale);
 // One advancing front, tapered off-axis jets then rolling, cooling smoke.
 const r=rng(Math.imul(q.number,93337)+774);r();
 for(let i=0;i<18;i++){
  const phi=i*2.399,b=r(.31,1),x=sin(phi),z=cos(phi),u=t0-r(0,.16),j=cl(u/.35,0,1);
  const length=(cell?2.48:1.67)*b*(.076+easeBody(j));
  if(!pop&&u>0&&u<.8&&i<13){
   const rad=.08+(.74+.41*b)*Math.pow(sin(PI*u/.8),.7);
   oval(x*length*.72,.12+u*(1.31+b)+.22*sin(phi),z*length*.72,rad,rad*1.29,rad,soft?'#d58a49':j<.67?'#ffda75':i%2?'#ef6c29':'#ff9d32',8,soft?.36:.96)
  }
  const size=(.46+b*.5)*Math.min(1,Math.max(0,u*2.54))*(1-cl((u-1.23)/3,0,1));
  if(size>.04&&u>.26&&i<12){const height=Math.min(inside?2.51:8,u*(1.21+b)+b*.31);oval(x*length+.45*u,height,z*length,size,size*1.32,size,cell?'#abb0ac':i%3?'#4b4848':'#73655d',7,.039)}
 }
 if(!soft)for(let i=0;i<39;i++){
  const spark=i%4===0,age=t<0?mod(t+r(0,.6),.55):t-r(.01,.19);
  if(t<0&&!spark||age<0||age>1.31)continue;
  const phi=i*2.399,d=(t<0?1.17:r(1.2,5.1))*(1-Math.exp(-age*1.9)),x=d*sin(phi),z=d*cos(phi),y=age*(t<0?2.02:r(1.86,6.38))-5.43*age*age;
  if(y<-.41||inside&&y>2.9)continue;
  link([x,y,z],[x*1.05,y+.08,z*1.05],.018,spark?'#e3ae77':'#ffc665',.006,4,.93)
 }
 if(t>0&&t<.54&&!soft&&!pop)oval(0,.55+.82*t,0,.43,.82,.52,'#ffe297',9,1);
 tr()
}
function debug773(quick){
 const q=G.fire289?.call,c=q&&car289(q),enable=q?.kind==='home'?q.k==='stove':!!c;
 return group371('Fire response',q?esc(title289(q)+' · '+stage289(q)):'No active fire.',timeFact('Escalation',q?.burst773?title773[q.burst773]+(q.popped773?' · occurred':q.phase<3?' · pending':' · suppressed'):'None')+action371(quick('Escalate current fire',()=>{q.burst773=c?(electric(c)?'cell':'flare'):'oven';q.due773=q.time+6;q.warn773=false;saveTimer=39;closeAll();rate=1},'alert',!enable||q.phase>2||q.popped773||!G.flags.accidents)))
}
