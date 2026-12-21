function skyBody(state){
 const h=G.h,lunar=h<5.35||h>18.98,hr=lunar?mod(h+12,24):h;
 const u=portion(hr,lunar?6.94:5.51,lunar?17.24:18.87);
 const fade=easeBody(portion(u,0,.048))*(1-easeBody(portion(u,.952,1)));
 const opacity=fade*cl(1-.47*state.mist-.35*state.cloud-.77*state.shower,0,1);
 if(opacity<.002)return null;
 const q=skyPixel(1.68+u*3.16,sin(u*PI)*(lunar?.57:.65)-.028,H*.71);
 return q&&{...q,lunar,opacity}
}
function cloudDeck72(g,t,s){
 const {cloud,mist,day,sunset,water,shower}=s;
 const rim=blend(blend('#868bb7','#fffaf1',day),'#ffd3aa',sunset),shadow=blend(blend('#2a3150','#dae6f3',day),'#ed7a6c',sunset);
 const wind=1.16*sin((now()+G.seed%17)*.27);
 // Two wind layers share stable world directions. Each cloud has a lit rim
 // and a separate lower shelf that darkens as the front passes.
 for(let deck=0;deck<2;deck++)for(const [a,b,w,h,drift,k] of skyCatalog.clouds){
  if((k<4?0:1)!==deck)continue;
  const q=skyPixel(a+drift*(t+wind*6),b,W*.74);if(!q)continue;
  const x=q.x,y=q.y,ww=q.d*w*(1+cloud*.81),hh=q.d*h*(1.41+cloud*3.73);
  const alpha=(1-mist*.41)*(.28+.36*cloud)*(.61+.26*day+.13*sunset);
  const edge=j=>sin(j*PI/14)*hh*(1.25+.3*sin(j*1.7+k)+.27*cos(j*.93+5*k));
  const band=(shift,col,opacity)=>{
   g.fillStyle=cssRGB(col,alpha*opacity);g.beginPath();g.moveTo(x-ww*.5,y);
   for(let j=1;j<=14;j++)g.lineTo(x+ww*(j/14-.5),y-edge(j)*shift);
   g.lineTo(x+ww*.16,y+.151*hh);g.lineTo(x-ww*.276,y+.223*hh);g.fill()
  };
  band(1,blend(rim,'#455671',water*.74),.93);
  if(ww>52)band(.71,blend(shadow,'#293950',shower*.87),.94)
 }
}
function drawHorizon(g,state,horizon,top){
 if(horizon<1)return;
 const {day,sunset,shower,mist,twilight,cloud}=state,t=worldTime,hr=G.h,dusk=sunset>.29;
 g.save();g.beginPath();g.rect(0,0,W,horizon+1);g.clip();
 const haze=cl(1-cloud*.53-shower*.79-mist*.44,0,1);
 if(sunset>.018){
  const gradient=g.createLinearGradient(0,0,0,Math.max(horizon,12));
  const tones=[blend('#191638','#4f2e66',twilight),blend('#493070','#af4768',twilight),blend('#985476','#ff7d44',twilight),blend('#dd7366','#ffd89a',twilight)];
  tones.forEach((c,i)=>gradient.addColorStop([0,.366,.734,1][i],cssRGB(c)));
  g.globalAlpha=easeBody(portion(sunset,.018,.88));g.fillStyle=gradient;g.fillRect(0,0,W,horizon+1);g.globalAlpha=1
 }
 if(shower<.41)skyVisitors(g,t,day);
 if(night>.09){
  g.fillStyle='#fff6e3';for(const [a,b,l,s] of skyCatalog.stars){
   const q=skyPixel(a+now()*.052,b);if(!q)continue;
   g.globalAlpha=haze*l*easeBody(portion(night,.09,.94))*(.88+.12*sin(2*t+a*103));g.fillRect(q.x,q.y,s,1.17)
  }g.globalAlpha=1
 }
 const sun=skyBody(state);
 if(sun){
  const {x,y,lunar,opacity}=sun,r=Math.min(W,H)*(lunar?.029:.037+.026*sunset);
  g.save();g.globalAlpha=opacity;
  const glow=(size,c)=>{const grad=g.createRadialGradient(x,y,.03,x,y,size);grad.addColorStop(0,c);grad.addColorStop(1,lunar?'#c2ccff00':'#ff933b00');g.fillStyle=grad;g.fillRect(x-size,y-size,size*2,size*2)};
  glow(r*5.6,lunar?'#cfddff50':cssRGB(blend('#fff4c6','#ffab42',sunset),.55+.32*sunset));glow(r*2.3,lunar?'#d2deff43':'#ffbc50b4');
  g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=lunar?'#e1e7ff':'#fff5c6';g.fill();
  if(lunar){
   g.clip();g.fillStyle='#adbde279';for(let i=0;i<6;i++){g.beginPath();g.arc(x+r*.62*sin(i*4.2),y+r*.49*cos(i*5.17),r*(.074+.061*sin(i)),0,TAU);g.fill()}
   const phase=mod((now()+12)/24+G.seed%28,28)/28;g.fillStyle=cssRGB(blend(top,'#283259',.39),.92);g.beginPath();g.arc(x+sin(PI*phase)*r*2.06,y,r,0,TAU);g.fill()
  }
  g.restore()
 }
 cloudDeck72(g,t,state);