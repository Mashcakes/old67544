// Neighborhood leagues share the game's pedestrian pool, workout log and action queue.
const isBallpark=l=>l===L.flagField||l===L.diamonds;
const fieldReady=()=>!needsCrutches(p)&&!p.ward&&!careOf(p)&&(!G.flags.biology||p.bio.stamina>9&&p.bio.injury<3&&p.bio.load<91)&&(!G.flags.motives||p.need.water>=13&&p.need.energy>=13);
function pitchCenter(l){return {x:center(l.i),z:center(l.j)}}
function pickupTeams(){
 for(const id of ['diamonds','flagField']){
  const o=pitchCenter(L[id]);
  for(let i=0;i<7;i++){
   const wid=walkers.length,r=rng(971*wid+G.seed*3),gender=r()<.48?'woman':'man';
   const f=profile({name:pickSeed(r,firstNames[gender])+' '+pickSeed(r,familyNames),age:int(r(19,49)),gender,look:i%2?61:60,hair:pickSeed(r,[1,2,4,7,8,19,22,29]),pal:{skin:pickSeed(r,swatches.skin),shirt:i%2?'#3463af':'#dc6944',pants:i%2?'#e7dcc6':'#2c344a',accent:'#ffdf8d',shoes:'#232c41'},likes:['Sports','Music','Travel']});
   const st=fieldPosition(id,i,0),q=freeFoot(st),a={f,wid,...q,a:angle(q,o),hp:100,horizontal:true,lo:o.x-19,hi:o.x+19,base:q.z,s:r(1.3,1.53),dir:i%2?1:-1,ph:r(0,5),field:{id,i}};
   const loss=G.casualties[wid];if(loss){a.hp=loss.hp;if(loss.fatal||loss.until>now()){a.recover=loss.until;a.gone=a.down=true;a.dead=!!loss.fatal}}
   walkers.push(a)
  }
 }
}
function fieldPosition(id,i,t){
 const o=pitchCenter(L[id]),base=id==='diamonds';let x,z;
 if(base){const a=TAU*(i-1)/4;if(!i){x=0;z=.2}else if(i<=4){x=13*sin(a)+(i===1?1.55:0);z=13*cos(a)}else{x=(i===5?-17:17)+3*sin(t+i);z=-16+2*cos(t)}x+=.7*sin(t*1.7+i);z+=.63*cos(t*1.57+i)}
 else{x=(i-3)*4.8+sin(t*.69+i)*2;z=13*sin(t*.36)+cos(i*2+t*.54)*4.6+(i%2?1.91:-2.04)}
 return {x:o.x+x,z:o.z+z}
}
function playPickup(a,dt){
 const {id,i}=a.field,l=L[id];a.fieldAct='';
 if(!serviceOpen(l)||G.weather==='Rain')return false;if(dist(l,p)>95)return true;
 const b=fieldPosition(id,i,worldTime),d=dist(a,b),sp=cl(d*2,.53,5.9);
 if(d>.165){a.a=angle(a,b);const v=Math.min(sp*dt,d);moveActor(a,sin(a.a)*v,-cos(a.a)*v);a.motion=cl(sp*.22,.3,1);a.ph+=dt*(4.7+sp*1.5)}
 else{a.motion=0;a.a=angle(a,l);a.fieldAct=mod(worldTime*.55+i,4)<.47?'wave':''}return true
}
function matchPlan(l,v){
 v.field=l.id;v.seconds=l===L.diamonds?22:17;v.start=coords(p);
 v.parts=['Join the team',l===L.diamonds?'Bottom of the ninth':'Fourth down','Cool down'];
 v.detail=l===L.diamonds?'The Pelicans need a run. Join the batting order or cover right field?':'Huddle up. Should we run a route or play coverage?';
 v.replies=l===L.diamonds?['The ball gets through. Round the bases!','The hit is headed for right field.']:['The pass is coming your way.','Stay with the receiver.']
}
const fieldStep=()=>p?.q[0]?.elapsed&&p.q[0].live?.field?p.q[0]:null;
function fieldCue(q){
 const u=q.elapsed/q.total,base=q.live.field==='diamonds';return [q.live.speaker,u<.4?'Warm up with the team':u>.94?'Good game. Cool down.':base?q.live.answer?'Relay the ball back to the infield.':'Keep running. Head for home plate.':q.live.answer?'A clean flag pull ends the play.':'You make the catch. Head for the end zone.',[]]
}
function playerRoute(q){
 const v=q.live,origin=v.start,l=L[v.field],u=q.elapsed/q.total,o=pitchCenter(l),defense=v.answer===1;
 const local=(x,z)=>({x:o.x+x,z:o.z+z});
 const bases=l===L.diamonds?defense?[local(0,13),local(8,4),local(15,-3),local(11,-1),local(5,5),local(0,13)]:[local(0,13),local(13,0),local(0,-13),local(-13,0),local(0,13),local(0,13)]:defense?[local(0,0),local(-4,-5),local(-7,-8),local(-3,-14),local(-1,-8),local(0,0)]:[local(0,0),local(6,-5),local(7,-14),local(4,-22),local(1,-32),local(3,-35)];
 let n=cl((u-.445)/.472,0,.99999)*5,i=Math.floor(n),k=n-i,a=bases[i],b=bases[i+1];
 if(u<.405){a=origin;b=bases[0];k=cl(u/.26,0,1)}
 if(u>.922){a=bases.at(-1);b=origin;k=cl((u-.922)/.078,0,1)}
 const x=mix(a.x,b.x,k),z=mix(a.z,b.z,k),jog=dist(a,b)>.35&&k>.001&&k<.998;
 return {x,z,a:jog?angle(a,b):angle({x,z},o),jog,u}
}
function drawRunner(){
 const q=fieldStep();if(!q)return false;const runner=playerRoute(q),u=runner.u;
 humanoid(p.f,runner.x,runner.z,runner.a,q.elapsed*12.8,runner.jog?1:0,0,1,runner.jog?'':u<.26?'wave':u<.43?'talk':'');return true
}
function fieldCamera(){
 const q=fieldStep();if(!q||camMode===1)return false;
 const runner=playerRoute(q),home=pitchCenter(L[q.live.field]),wide=cl(1.1*H/W,1,1.42);
 const target={x:mix(home.x,runner.x,.72),y:.6,z:mix(home.z,runner.z,.72)};
 camera(target,camYaw,camMode===2?1.28:cl(camPitch+.26,.21,1.06),(camMode===2?30:13.8)*wide*camZoom,1.82);return true
}
function drawPickup(){
 for(const id of ['diamonds','flagField']){
  const l=L[id];if(!serviceOpen(l)||G.weather==='Rain'||dist(l,p)>85||!visible(l,52))continue;
  const team=walkers.filter(a=>a.field?.id===id&&!a.gone&&!a.ride&&!a.down&&!a.ward&&!isSceneActor(a));if(team.length<2)continue;
  const base=id==='diamonds',step=fieldStep(),tick=worldTime*(base?.56:.42),i=Math.floor(tick);let a=team[i%team.length],b=team[(i+1)%team.length],t=cl((tick-i)*1.27,0,1),up=1.4;
  if(step?.live.field===id){
   const r=playerRoute(step),field=step.live.answer===1;
   if(r.u>=.4){
    const f=base?(field?team[1]:team[3%team.length]):team.at(-1);
    if(base&&r.u>.54){a=field?team[1]:team[0];b=field?r:f;t=cl((r.u-.54)/.15,0,1);if(r.u>.69){a=b;b=team[0];t=cl((r.u-.69)/.17,0,1)}}
    else{a=team[0];b=base&&!field?team[1]:field?f:r;t=cl((r.u-.415)/(base?.09:.19),0,1);if(!base&&r.u>.61)up=1}
   }
  }
  const x=mix(a.x,b.x,t),z=mix(a.z,b.z,t),y=up+Math.sin(PI*t)*(base?2.12:3.37);tr();
  if(base)oval(x,y,z,.128,.128,.128,'#fff4d6',9);else{oval(x,y,z,.225,.135,.13,'#98482b',9);box(x,y+.12,z,.131,.013,.025,'#f8e9df')}
 }
}
function drawFieldMap(ctx,s,big,cx,cz,span){
 for(const l of [L.diamonds,L.flagField]){
  const o=pitchCenter(l);if(abs(cx-o.x)>span*.7+42||abs(cz-o.z)>span*.7+42)continue;
  ctx.save();ctx.translate(o.x,o.z);ctx.fillStyle='#4d885e';ctx.fillRect(-44,-44,88,88);ctx.strokeStyle='#eee7c1';ctx.lineWidth=Math.max(.48,1/s);
  if(l===L.diamonds){ctx.beginPath();ctx.arc(0,0,20,0,TAU);ctx.fillStyle='#c38957';ctx.fill();ctx.rotate(PI/4);ctx.fillStyle='#659e64';ctx.fillRect(-9,-9,18,18);ctx.strokeRect(-9,-9,18,18)}
  else{ctx.strokeRect(-21,-39,42,78);for(let z=-30;z<=30;z+=6){ctx.beginPath();ctx.moveTo(-21,z);ctx.lineTo(21,z);ctx.stroke()}ctx.fillStyle='#cc7847';ctx.fillRect(-21,-39,42,5);ctx.fillStyle='#3672a9';ctx.fillRect(-21,34,42,5)}ctx.restore()
 }
 if(big&&s<.96)return;
 for(const l of washBays){ctx.fillStyle='#5cabd0';ctx.fillRect(l.x-3.4,l.z-6,6.8,12);ctx.fillStyle='#23394c';ctx.fillRect(l.x-2,l.z-6,4,12)}
 for(const l of [L.dealer,L.motorCo,L.torqueCo,L.pedalCo])for(const q of l.plinths||[]){ctx.fillStyle=l.col;ctx.fillRect(q.x-1.8,q.z-3,3.6,6)}
}