// The two marks, not the viewing camera, define a conversation's eye line.
function eyeline223(m,c,marks,i){
 const lead=marks[i],other=marks[1-i],d=dist(lead,other);
 if(m.filming&&!m.direct224||!(d>=.33))return;
 // Desk marks have no framing height. Derive eye level from the same
 // seated/standing hinge as humanoid, never from hair or camera padding.
 const eye=(k,t)=>{
  const f=m.actors[k];return (t.y200||0)+f.height*(t.sit200?1.2:1.59)+(t.sit200?0:heelGain(f)*.01)
 };
 if(m.news100)return deskLook274(m,c,lead,i);
 const a=ad(lead.turn,angle(lead,other));if(abs(a)>1.23)return;
 const beat=cl(beat192(m)-c.beat,0,1),t=m.at*(m.seconds191||32);
 const glance=lead.prop111&&c.i!==i?.24*sin(PI*beat):0;
 const react=calm95.matches?0:sin(PI*beat)*sin(TAU*beat)*(c.i===i?.029:.067);
 return {yaw:lead.turn+cl(a*.77,-.58,.58)+.022*sin(t*1.57+i),pitch:cl(Math.atan2(eye(i,lead)-eye(1-i,other),d)+react+glance,-.21,.31),gaze:cl(a*.014,-.011,.011)}
}
function turnHead223(v,x,z,y,Y,h){
 if(!Number.isFinite(v.yaw)||!Number.isFinite(v.pitch))return;
 // Preserve the animated neck joint, including body roll, walking and
 // the seated lean. Reorienting the face must not move the joint.
 const [X,B,Z]=pt(0,Y-.12,0),k=(Y-.12-.86)*h,dx=k*sin(v.pitch);
 tr(X-dx*sin(v.yaw),Z+dx*cos(v.yaw),v.yaw,B-.86*h-k*cos(v.pitch),h);leanPose=v.pitch
}
function continuity223(m,s,d,i){
 const act=s.act,t=s.v,wave=Math.sin(PI*t);
 const piece=(prop,owner=0,hold=.25)=>{
  if(i===owner)d.prop111={prop,hold:hold+.22*wave,u:t};else delete d.prop111
 };
 if(m.id===0)piece('case',act===2?1:0,.071);
 if(m.id===1&&m.ep<2){
  const photo=m.ep?ending56(program43(takeKey43(1,0,m.week)),false):act===2&&m.alternate;
  piece(photo?'snapshot223':'radio',photo?1:0,act===2?.68:.39)
 }
 if(m.id===2&&!m.ep){if(act===2)piece('cake',m.alternate?1:0);else delete d.prop111}
 if(m.id===3)piece(act===2?'key':'map',act===1?0:1,.27);
 if(m.id===5)piece(m.ep===1?'paper':'ball',act===2&&m.alternate?1:0,.11)
}
// A location shoot borrows the real vehicle meshes. Neither the coach nor
// the picture car registers on the road, buys fuel, or affects parking.
function traffic223(m,q,s){
 if(m.lines)return;
 if(q.id==='bus1'&&s.act===2){
  const settle=1-easeBody(portion(s.v,0,.35)),door=easeBody(portion(s.v,.36,.59));
  const x=q.x+2.86+4.2*settle,leg=legAt(L.bus1,3),z=lanePoint(leg,alongLeg(leg,L.bus1),curbLane).z;
  coach136({x,z,a:-PI/2,key:'B1',index:0,door,age:0,unit:m.seed%4,picture223:true,speed:6*settle,metres:5-4.2*settle,steer:0},false,false);tr()
 }else if(q.id==='gasPort'){
  const pos=L.gasPort.entry,c=makeCar(-6,16,pos.x+.42,pos.z+2.64,-PI*.473,'#c73328');
  c.showroom=true;c.displaySize=1;vehicle(c,false);tr()
 }
}
function pie223(){
 cylinder(0,.791,.028,.186,.026,'#e4e3d6',16);cylinder(0,.817,.028,.128,.065,'#b05734',16,.158);
 cylinder(0,.882,.028,.164,.017,'#e39a4b',16);cylinder(0,.899,.028,.144,.01,'#942e3c',16);
 for(const s of [-1,0,1]){box(s*.077,.909,.028,.022,.011,s?.228:.272,'#ffbe6e');box(0,.92,.028+s*.077,s?.228:.272,.011,.022,'#e9aa60')}
}
// Check the fixed dialogue floor, not the changing camera ray: dressing
// cannot pop in and out between a reverse and a master of the same scene.
function crossMark223(f,q){
 const a=furnPos(f),[w,d]=furnSize(f);
 return abs(a.x-q.x)<w*TILE*.5+1.48&&a.z>q.z-d*TILE*.5-.63&&a.z<q.z+4.47
}
