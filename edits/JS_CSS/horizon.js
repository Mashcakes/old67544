// Project directions on the celestial sphere through the same camera basis as the meshes.
// Rotating a full turn returns to precisely the same part of the sky.
const skyCatalog=(()=>{
 const r=rng(51051),make=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 return {stars:make(368,()=>[r(-PI,PI),r(.02,1.25),r(.45,1),r(.9,2.2)]),clouds:make(103,()=>[r(-PI,PI),r(.035,.78),r(.063,.315),r(.002,.017),r(.0008,.0031),r(0,9)]),birds:make(4,i=>[-1.93+i*1.64,r(.117,.359),r(.01,.025),Math.round(r(4,9))])}
})();
function skyPixel(yaw,alt,margin=0){
 const da=yaw-CAM.a,h=cos(alt),v=sin(alt),f=h*cos(da),z=f*cos(CAM.b)-v*sin(CAM.b);
 if(z<.086)return null;
 const d=CAM.scale/z,x=W*.5+sin(da)*h*d,y=H*.5-(f*sin(CAM.b)+v*cos(CAM.b))*d;
 return x < -margin||x>W+margin||y < -margin||y>H+margin?null:{x,y,d}
}
function skyBody(state){
 const lunar=G.h>18.68||G.h<5.9,hr=lunar?mod(G.h+12,24):G.h,span=cl((hr-5.6)/13.3,0,1);
 const q=skyPixel(1.68+span*3.16,sin(span*PI)*.519,H*.48);return q&&{...q,lunar}
}
function drawHorizon(g,state,horizon,top){
 if(horizon<1)return;
 const {sunset,rain,day}=state,t=worldTime,dusk=!rain&&sunset>.22,hr=G.h,late=hr>18.45||hr<6.03;
 g.save();g.beginPath();g.rect(0,0,W,horizon+1);g.clip();
 if(dusk){
  const gradient=g.createLinearGradient(0,0,0,Math.max(horizon,12)),tones=late?['#171634','#433067','#924671','#fe895b']:['#342048','#aa435f','#ff7f43','#ffd18a'];
  tones.forEach((c,i)=>gradient.addColorStop([0,.38,.739,1][i],c));g.globalAlpha=cl((sunset-.22)*2.3,0,1);g.fillStyle=gradient;g.fillRect(0,0,W,horizon+1);g.globalAlpha=1
 }
 if(night>.17&&!rain&&(!watching||late)){
  g.fillStyle='#fff6e3';for(const [a,b,l,s] of skyCatalog.stars){const q=skyPixel(a+hr*.052,b);if(!q)continue;g.globalAlpha=l*cl((night-.17)*1.13,0,1)*(.88+.12*sin(2*t+a*103));g.fillRect(q.x,q.y,s,1.17)}g.globalAlpha=1
 }
 const sun=skyBody(state);
 if(sun&&!rain){
  const {x,y,lunar}=sun,r=Math.min(W,H)*(lunar?.035:dusk?.074:.066);
  const glow=(size,c)=>{const grad=g.createRadialGradient(x,y,.03,x,y,size);grad.addColorStop(0,c);grad.addColorStop(1,lunar?'#c2ccff00':'#ff933b00');g.fillStyle=grad;g.fillRect(x-size,y-size,size*2,size*2)};
  glow(r*5.3,lunar?'#cfddff60':dusk?'#ffad42cc':'#fff5df7e');glow(r*2.31,lunar?'#d2deff43':'#ffbc50b4');
  if(!lunar&&dusk)glow(r*1.38,'#fff486');g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=lunar?'#d8deff':'#fff3c2';g.fill();
  if(lunar){g.fillStyle='#adbde27f';for(let i=0;i<6;i++){g.beginPath();g.arc(x+r*.62*sin(i*4.2),y+r*.49*cos(i*5.17),r*(.074+.061*sin(i)),0,TAU);g.fill()}}
 }
 const cloudier=rain||G.weather==='Clouds';
 for(const [a,b,w,h,drift,k] of skyCatalog.clouds){
  const q=skyPixel(a+drift*t,b,W*.48);if(!q)continue;
  const x=q.x,y=q.y,ww=q.d*w*(cloudier?1.43:1),hh=q.d*h*(cloudier?2.92:1),topEdge=(j)=>Math.sin(j*PI/12)*hh*(1.2+.36*sin(j*1.7+k)+.3*cos(j*.93+5*k));
  g.fillStyle=rain?'#32415963':dusk?k>4?'#fa71533c':'#ffc06045':night>.5?'#bdcae817':cloudier?'#f1f6fb63':'#fffcfa47';
  g.beginPath();g.moveTo(x-ww*.5,y);for(let j=1;j<=12;j++)g.lineTo(x+ww*(j/12-.5),y-topEdge(j));g.lineTo(x-ww*.27,y+hh*.21);g.fill()
 }
 // Wind-blown gulls over the bay, along with scheduled flights and navigation lights at night.
 if(!rain&&hr>5.7&&hr<18.85){g.lineWidth=Math.max(H*.00182,1);g.lineCap='round';g.strokeStyle=dusk?'#3d223b9e':'#2632429e';
  for(const [a,b,v,count] of skyCatalog.birds)for(let j=0;j<count;j++){
   const wing=j%2?-1:1,phase=t*4+j*2.23,q=skyPixel(a+v*t-.024*j,b+.011*wing*j+.004*sin(t+j),28);if(!q)continue;
   const x=q.x,y=q.y,w=q.d*.007,h=q.d*(.0026+.0032*sin(phase));g.beginPath();g.moveTo(x-w,y-h);g.quadraticCurveTo(x-w*.44,y-h-1,x,y);g.quadraticCurveTo(x+w*.55,y-h-1,x+w,y-h);g.stroke()
  }
 }
 if(!rain){
  const a=-2.58+G.seed%9*.17+t*.039,b=.382+.097*sin(a+3),q=skyPixel(a,b,55);
  if(q){
   const tail=skyPixel(a-.128,b-.009,W*.4);if(tail&&day>.3){const line=g.createLinearGradient(tail.x,tail.y,q.x,q.y);line.addColorStop(0,'#fff3df00');line.addColorStop(1,'#ffeed99c');g.strokeStyle=line;g.lineWidth=1.5;g.beginPath();g.moveTo(tail.x,tail.y);g.lineTo(q.x,q.y);g.stroke()}
   g.save();g.translate(q.x,q.y);if(tail)g.rotate(Math.atan2(q.y-tail.y,q.x-tail.x));const scale=cl(q.d/780,.56,1.78);g.scale(scale,scale);g.fillStyle=night>.45?'#c3c9f3':'#fbf3e6';g.beginPath();for(const [i,j] of [[-8,-3],[-6,-3],[-4,-1],[7,-1],[9,0],[7,1],[0,1],[-4,5],[-6,5],[-3,1],[-7,1]])g.lineTo(i,j);g.fill();if(mod(t,1.42)<.22){g.fillStyle='#ff6440';g.fillRect(-7,-3,3,2)}g.restore()
  }
 }
 g.restore();
 for(let j=0;j<2;j++){
  g.beginPath();g.moveTo(0,horizon+55);
  for(let x=0;x<W+12;x+=9){const u=(x-W*.5)/CAM.scale,a=CAM.a+Math.atan(u*cos(CAM.b)),h=abs(sin(7*a+j)*.023+cos(a*19+j)*.009)+.009*j+.009;g.lineTo(x,horizon-CAM.scale*h*Math.sqrt(1+u*u))}
  g.lineTo(W,horizon+64);g.closePath();g.fillStyle=dusk?(j?'#6f344b5c':'#a4525b74'):cssRGB(blend(fog,top,.3+j*.13),.83);g.fill()
 }
}