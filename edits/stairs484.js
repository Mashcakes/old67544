// Stairs are walked, not watched. The stair hall behind a floor's door has
// three parts: the doorway (door to hall), the flight up on one side and the
// flight down on the other. The player moves along them with the same stick
// or keys as anywhere else, at a walk or a run, can stop on a step, turn
// round, or change their mind in the hall. The floor changes at the half
// landing with no fade and no loss of control. "Upstairs" and "Downstairs"
// buttons now walk the same route; touching the stick takes over.
const pad484={fw:0,lr:0},hall484=1.21,run484=2.79,rise484=1.271;
let auto484=null;
function stairDest484(l,step){
 const root=house246(l);
 return l?.floors246&&root?.floors246?.includes(l.id)?L[root.floors246[l.level246+step]]||null:null
}
function start484(auto){
 const l=L[p.lot];
 if(!l?.floors246||p.q.length||p.ride||inBay212()||G.heat||G.rideJob||G.access?.forced||G.surrender)return false;
 if(!stairDest484(l,1)&&!stairDest484(l,-1))return false;
 const q={kind:'listen',label:'Stairs',duration:0,fee:0,index:-1,option:'service',day:G.day,where:p.lot,path:[],elapsed:1e-4,total:1,
  live:{stairs67:true,manual484:true,seg:'in',t:0,clock:0,face:PI,moving:0,auto,title:'Stairs',category:'solo',seconds:1,parts:['Stairs']}};
 p.q.unshift(q);walkTarget=null;stride113=null;Object.assign(p,{x:door.x,z:door.z});hudTimer=0;return true
}
function swap484(dest){
 Sound.play('move');p.lot=dest.id;G.access={...G.access,id:p.lot};guests=[];residentSteps.clear();walkTarget=null;jump=jumpV=0;
 syncPerspective();populateRoom();syncNPCs(true);hudTimer=0;saveTimer=38
}
function leave484(q){
 const v=q.live,i=p.q.indexOf(q);if(i>=0)p.q.splice(i,1);
 Object.assign(p,{x:door.x,z:door.z,a:0});runAnim=0;hudTimer=0;
 const a=v.auto;if(!a||p.lot!==a.id)return;
 if(a.arrive){if(!ui.length&&!p.q.length)a.arrive()}
 else{const l=L[p.lot];toast(l.level246?(l.level246+1)+'F · '+l.short:'1F · Main floor')}
}
function climb484(q,dt){
 const v=q.live,l=L[p.lot];runAnim=0;
 if(!l?.floors246||G.heat||G.surrender||p.ride){leave484(q);return false}
 q.where=p.lot;q.elapsed=Math.max(q.elapsed,1e-4);
 const side=l.wing246||1,up=stairDest484(l,1),down=stairDest484(l,-1);
 const mag=Math.min(1,Math.hypot(pad484.fw,pad484.lr));
 let dx=0,dz=0;
 if(mag>.12&&!ui.length){const h=camYaw+Math.atan2(pad484.lr,pad484.fw);dx=sin(h)*mag;dz=-cos(h)*mag;v.auto=null}
 else if(v.auto){
  const goal=L[v.auto.id],step=goal?Math.sign(goal.level246-l.level246):0,toHall=v.seg==='up'?side:-side;
  if(!step){if(v.seg==='in')dz=-1;else dx=toHall}
  else if(v.seg==='in'){if(v.t<1)dz=1;else dx=step>0?-side:side}
  else dx=v.seg===(step>0?'up':'down')?-toHall:toHall
 }
 const tired=needsCrutches(p)||p.bio.stamina<3||legPain120(p)>55,run=!!key.shift&&mag>.12&&!tired;
 const pace=(v.seg==='in'?1.5:v.seg==='down'?1.22:1.08)*(run?1.8:1)*(needsCrutches(p)?.5:1);
 let adv=0;
 if(v.seg==='in'){
  adv=dz;v.t+=adv*pace*dt/hall484;
  if(v.t>=1){
   v.t=1;const want=-dx*side;
   if(want>.35&&up){
    if(hasAccess(l)){v.seg='up';v.t=0;return true}
    if(!v.told){v.told=true;toast('The stairs aren’t available right now.')}
   }else if(want<-.35&&down){v.seg='down';v.t=0;return true}
  }
  if(abs(adv)>.05)v.face=adv>0?PI:0;
  if(v.t<=0&&adv<-.05){leave484(q);return false}
  v.t=Math.max(0,v.t)
 }else{
  const sign=v.seg==='up'?-side:side;adv=dx*sign;v.t+=adv*pace*dt/run484;
  if(abs(adv)>.05)v.face=adv*sign>0?PI/2:-PI/2;
  if(v.t>=1){
   const dest=v.seg==='up'?up:down;v.t=1;
   if(dest&&(v.seg==='down'||hasAccess(l))){swap484(dest);v.seg=v.seg==='up'?'down':'up';q.where=p.lot}
  }else if(v.t<=0){v.seg='in';v.t=1}
 }
 v.moving=abs(adv)>.05?run?1:.83:0;
 if(v.moving){v.clock+=dt*(run?1.5:1);if(run&&G.flags.biology)p.bio.stamina=cl(p.bio.stamina-dt*(v.seg==='up'?2.2:.9),0,100)}
 return true
}
function pose484(a,q){
 const v=q.live,side=L[a.lot]?.wing246||1,on=v.seg!=='in',t=on?v.t:0;
 const x=v.seg==='up'?-side*t*run484:v.seg==='down'?side*t*run484:0,y=v.seg==='up'?t*rise484:v.seg==='down'?-t*rise484:0;
 return {x,y,z:door.z+(on?1:v.t)*hall484,a:v.face,drop:0,bend:0,tilt:on&&v.moving?.05:0,roll:0,move:v.moving,eyesShut:false,kind:'walk',u:v.t,t:v.clock,beat:sin(v.clock*8),ease:1,f:null,other:false,action:'walk',sit:0}
}
function stairsTick484(){
 if(!p.lot||p.q.length||p.ride){if(auto484&&auto484.lot!==p.lot)auto484=null;return}
 const l=L[p.lot];if(!l?.floors246){auto484=null;return}
 const near=dist(p,door)<.62;
 if(auto484){
  const a=auto484;
  if(a.lot!==p.lot||!walkTarget&&!near){auto484=null;return}
  if(near){auto484=null;start484(a)}
  return
 }
 if(!near||ui.length||p.z<door.z-.45)return;
 const mag=Math.hypot(pad484.fw,pad484.lr);
 if(mag>.3&&-cos(camYaw+Math.atan2(pad484.lr,pad484.fw))>.55)start484(null)
}
