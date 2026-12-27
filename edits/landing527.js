// Both rooms share one stair. As the local origin changes on the half
// landing, the supporting tread, rail, view target and gait stay aligned.
let held527=false;
function level527(u){
 const high=i=>i<=0?0:i<=8?(i-.5)*.16:i<=10?1.28:i<=18?1.28+(i-10.5)*.16:2.56;
 const i=Math.floor(u);return mix(high(i),high(i+1),easeBody(u-i))
}
function drawClimb527(a,v){
 const m=pose484(a,{live:v}),u=m.stair527&&(v.t*run484-.525)/.31;
 // A routine's generic reach would put both hands in front of the chest.
 m.move=v.moving??.78;m.phase527=m.stair527?(v.seg==='up'?u:19-u)*PI:v.clock*9;
 humanoid(careLook(a),m.x,m.z,m.a,m.phase527,m.move*.73,m.y,1,'',false,m);return true
}
function resume527(v,n){
 const l=L[p.lot];
 if(n==null)n=v.seg==='in'?0:v.seg==='up'?1:-1;
 const goal=n?stairDest484(l,n):l;
 if(!goal||n>0&&!hasAccess(l))return;
 v.auto={lot:p.lot,id:goal.id};v.exit527=false;hudTimer=0
}
function options527(v){
 const l=L[p.lot],out=[['e','Enter '+(l.level246+1)+'F',()=>resume527(v,0)]];
 if(stairDest484(l,1)&&hasAccess(l))out.push(['v','Upstairs',()=>resume527(v,1)]);
 if(stairDest484(l,-1))out.push(['r','Downstairs',()=>resume527(v,-1)]);
 return out
}
function buttons527(q){
 const v=q?.live;
 if(!v?.manual484||v.auto||v.moving||v.enter527)return '';
 return options527(v).map(([k,label])=>`<button data-stair527 data-key="${k}" title="${label} · ${keyHint(k)}">${label}</button>`).join('')
}
function view527(q){
 const v=q.live,t=pose484(p,q),room=framing449(),follow=camMode===0,top=camMode===2;
 const amount=v.seg==='in'?.22*easeBody(v.t):.22+.78*easeBody(v.t/.86);
 const pitch=follow?cl(camPitch,.08,.81):top?1.42:lookOn()?cl(camPitch+.59,.38,1.18):room.pitch;
 const far=follow?4.5:room.range,near=follow?4.5:top||calm95.matches?far:cl(4.9*H/W,3.95,9.3);
 const a=follow?1:amount;
 camera({x:mix(p.x*.2,t.x,a),z:mix(p.z*.18,t.z,a),y:mix(room.y,t.y+(follow?1.23:.87),a)},camYaw,mix(pitch,follow||top||calm95.matches?pitch:.34,amount),mix(far,near,amount)*camZoom,follow?1.7:1.78)
}
function flight527(s,up,z,oak,trim,rail,near){
 const dir=up?1:-1,full=p?.q[0]?.live?.manual484&&p.q[0].live.seg===(up?'up':'down');
 for(let j=1;j<=(full?18:9);j++){
  const x=s*(.525+j*.31),y=dir*level527(j);
  box(x,y-.188,z,.312,.172,1.08,trim);box(x,y-.028,z,.313,.042,1.108,j%2?oak:tint(oak,1.075));
  if(j%2||j===8||j===18)box(x,y,z+.48,.036,.826,.036,rail)
 }
 const panel=near?-1:1;
 for(const [start,end] of (full?[[1,8],[8,9],[9,10],[10,11],[11,18]]:[[1,8],[8,9]])){
  const point=(n,h,depth)=>[s*(.525+n*.31),dir*level527(n)+h,z+depth];
  link(point(start,.817,.48),point(end,.817,.48),.047,oak,.047,7);
  if(full)link(point(start,.91,-panel*.367),point(end,.91,-panel*.367),.039,oak,.039,7)
 }
 if(full){
  // Identical backing on each side of the room change. Cut away the
  // camera-facing wall, not the feet or the handrail.
  box(s*run484,-(up?1:3.56),z-panel*.51,run484*2-1.37,7,.115,trim);
  for(const i of [3,9.5,16]){
   const x=s*(.525+i*.31),y=dir*level527(i)+1.98;
   box(x,y,z-panel*.43,.245,.33,.055,rail);box(x,y+.044,z-panel*.391,.162,.24,.033,'#ffe6ac',.76)
  }
 }else if(near)box(s*2.075,-(up?0:1.28),z+.59,2.79,4.3,.13,trim)
}
