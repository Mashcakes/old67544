// A fading material tag, never geometry around the body. This tag is only
// live during generation of the selected actor's original clothing faces.
let veil304=0,pattern304;
function coverage285(q,m,a=p){
 const change=q.kind==='styleUp'&&q.changing&&(q.changing.copy96??q.changing.look)!==worn96(a);
 const span=bath123(q.kind)?[.048,.976,2]:q.kind==='toilet'?[.038,.951,1]:change?[.064,.932,2]:null;
 if(!span)return 0;
 const [begin,end,part]=span;
 m.privacy304=easeBody(Math.min(m.u-begin,end-m.u)/.043);
 return m.privacy304>0?part:0
}
function level304(m){
 const depth=Math.max(.7,(m.x-CAM.eye[0])*CAM.F[0]+(m.y+1.04-CAM.eye[1])*CAM.F[1]+(m.z-CAM.eye[2])*CAM.F[2]);
 const scale=glReady?(exposing209?H:view.height)/H:1;
 const pixels=Math.round(cl(CAM.scale*.057/depth,3,cl(H*.017,8,18))*scale);
 return -3-cl(pixels,2,28)-(.05+.88*m.privacy304)
}
function soft304(g,tag){
 if(!pattern304){
  const cv=document.createElement('canvas');cv.width=cv.height=48;
  const paint=cv.getContext('2d');
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   paint.fillStyle=cssRGB(tint('#a4b8b9',.8+mod(j*5+i*19+i*j,11)/26));paint.fillRect(i*6,j*6,6,6)
  }
  pattern304=g.createPattern(cv,'repeat')
 }
 g.save();g.globalAlpha=(tag%1)*.55;g.fillStyle=pattern304;g.fill();g.restore()
}
function foam304(m){
 const foam=easeBody(portion(m.u,.122,.235))*easeBody(portion(1-m.u,.107,.19));
 for(let i=0;i<47*foam;i++){
  const z=-.354+mod(i*1.379,.722),x=-.96+mod(i*.793,1.90),r=.088+.063*cos(i*3.32)**2;
  if(abs(x-.39)<.21&&abs(z)<.217)continue;
  oval(x,.636+.015*sin(m.t*2.1+i),z,r*1.21,r*.59*foam,r,i%4?'#e4f2ed':'#b1d5da',6,.07)
 }
}
