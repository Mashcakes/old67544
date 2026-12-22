// Temporary, like a live match: the return position in the save is always
// a walkable point next to the seats, never a point inside the concrete.
const bench413=()=>watching?null:p?.q?.[0]?.bench413;
const seatOpen413=f=>serviceOpen(L[f.id])||event409(f.id);
function sit413(f,level){
 const s=nearStand409(f.id);
 if(!s||!ready409()||f.day!==G.day||!seatOpen413(f)||barred411(f))return;
 if(gamePhase(f)==='live')return watchLeague(f,false,false,level);
 const m={f,owner:p.id,seat409:seat409(s,level),track:false};
 startStep({kind:'notes',label:'Spectator seating',day:G.day,where:'',index:-1,fee:0,duration:0,total:1,elapsed:1,bench413:m});
 if(bench413()!==m)return;
 saveRow409(m);resetKeys();stride113=null;runAnim=0;p.a=camYaw=angle(p,s.center);camHold=1.6;
 if(rate>1)rate=1;matchHUD()
}
function up413(m){
 if(bench413()!==m)return;
 p.q.shift();resetKeys();hudTimer=0;matchHUD()
}
function rest413(m,dt){
 const {f,seat409:seat}=m;
 if(m.owner!==p.id||p.lot||p.ride||p.down||p.ward||G.heat||G.accident||G.surrender||scene?.target||!nearStand409(f.id)||p.q.length>1){up413(m);return true}
 const h=cheats.clock?0:cityStep408(dt);
 if(h){advance(h);if(bench413()!==m)return true;recover198(h,'sit',{})}
 if(G.over||f.day!==G.day||!seatOpen413(f)){up413(m);if(!G.over)toast('The stands have closed.');return true}
 if(gamePhase(f)==='live'){
  up413(m);
  if(ready409())watchLeague(f,false,false,seat.level);
  return true
 }
 look410(m,dt);return true
}
function view413(m){
 const b=parkBalls368.get(G)?.[m.f.id];
 const target=m.track&&b&&worldTime-b.at<.35?b:{...m.seat409.s.center,y:.83};
 camera410(m,{elapsed:worldTime},target)
}
function benchKey413(m,k){
 if(k==='x'||k==='e'){
  up413(m);if(k==='e')show('seats409',{id:m.f.id,level:m.seat409.level});return
 }
 seatKey410(m,k)
}
function hud413(m){
 const seat=m.seat409,f=m.f,el=$('match-hud'),clock=usClock44(G.h),done=gamePhase(f)==='final';
 $('hud').classList.add('match-active','spectating63');el.hidden=false;el.classList.toggle('clean410',!!m.clean410);
 const stamp=['bench',f.id,clock,seat.row,m.pan410,m.track,m.clean410].join('|');if(el.last===stamp)return;
 el.last=stamp;
 const button=(k,t)=>`<button type="button" data-key="${k}"><kbd>${keyHint(k)}</kbd>${t}</button>`;
 const line=done?'Final · '+boxScore(f).score.join(' – '):'Today · '+usClock44(f.hour);
 el.innerHTML=`<div class="match-bar at410"><div class="row410"><span>${bench409}${seat.s.name} · Row ${seat.row}</span><div><span>${clock}</span><button data-key="h" aria-label="Hide controls">${ic('eye',16)}</button></div></div><b>${esc(f.names.join(' vs '))} · ${line}</b><small>${esc(L[f.id].n)}</small><div class="box-control">${button('r','Row')}${button('v',m.pan410?'Recenter':m.track?'Wide':'Focus')}${button('e','Game info')}${button('x','Stand up')}</div></div>${m.clean410?`<button class="reveal410" data-key="h" aria-label="Show controls">${ic('eye',18)}</button>`:''}`
}
