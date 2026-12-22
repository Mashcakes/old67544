// A spectator turns their head; neither following the ball nor looking away
// moves the camera off this row, changes the tactical input or resamples play.
function camera410(m,s,ball){
 const eye=m.seat409,c=eye.s.center;
 const ratio=W/H,follow=m.track||ratio<.92,focus=follow?1:eye.s.id==='diamonds'?.67:.78;
 const x=mix(c.x,ball.x,focus),z=mix(c.z,ball.z,focus);
 const aim=followPlay68(m,x,z,s,follow?12.6:8.5);
 const yaw=eye.a+cl(ad(eye.a,angle(eye,aim)),-1.4,1.4);
 // Follow the play, not the up/down oscillation of every dribble.
 const h=m.track?cl(ball.y,.8,eye.y+1.5):.84,dt=s.elapsed-(m.time410??-1);
 m.time410=s.elapsed;
 m.height410=m.height410==null||dt<0||dt>.65?h:mix(m.height410,h,1-Math.exp(-dt*6.8));
 const pitch=cl(Math.atan2(eye.y-m.height410,Math.max(3,dist(eye,aim))),-.22,.52);
 if(!m.pan410){m.yaw410=yaw;m.tilt410=pitch}
 const focal=cl(1.16*ratio,1.035,1.82)*(m.track?(banks409[eye.s.id][0]?1.82:1.46):1)*(m.zoom410||1);
 camera(eye,m.yaw410??yaw,m.tilt410??pitch,0,focal)
}
function pan410(m,dx,dy){
 const a=m.seat409.a;
 m.pan410=true;m.yaw410=a+cl(ad(a,m.yaw410??a)+dx,-1.48,1.48);m.tilt410=cl((m.tilt410??.14)+dy,-.5,.83);
 hudTimer=0
}
function look410(m,dt){
 dt/=m.speed||1;
 const dx=Number(!!(key.d||key.arrowright))-Number(!!(key.a||key.arrowleft));
 const dy=Number(!!(key.s||key.arrowdown))-Number(!!(key.w||key.arrowup));
 if(dx||dy)pan410(m,dx*dt*1.45,dy*dt*.81)
}
function seatKey410(m,k){
 if(k==='h')m.clean410=!m.clean410;
 else if(k==='e'){
  if(m.cheer410>worldTime)return true;
  m.cheer410=worldTime+1.65;Sound.play('cheer410')
 }else if(k==='r'){
  m.seat409=seat409(m.seat409.s,(m.seat409.level+1)%3);saveRow409(m);m.pan410=false;m.zoom410=1;Sound.play('move')
 }else if(k==='v'||k==='c'){
  if(!m.pan410)m.track=!m.track;m.pan410=false;m.zoom410=1
 }else return false;
 hudTimer=0;matchHUD();return true
}
function bar410(m,button,progress,line){
 const seat=m.seat409;
 return `<div class="match-bar at410"><div class="row410"><span>${bench409}${seat.s.name} · Row ${seat.row}</span><div>${button('t',m.speed+'×')}${button(' ','Simulate')}<button data-key="h" aria-label="Hide scoreboard">${ic('eye',16)}</button></div></div><b>${esc(line)}</b><small>${esc(progress)}</small><div class="match-progress"><i></i></div><div class="box-control">${button('r','Row')}${button('v',m.pan410?'Recenter':m.track?'Wide':'Track ball')}${button('e',m.cheer410>worldTime?'Cheering':'Cheer',m.cheer410>worldTime)}${button('x','Stand up')}</div></div>${m.clean410?`<button class="reveal410" data-key="h" aria-label="Show scoreboard">${ic('eye',18)}</button>`:''}`
}
