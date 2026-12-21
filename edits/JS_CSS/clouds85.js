function skyBody(state){
 const s=state.solar||solar85(),lunar=s.u<0||s.u>1,u=lunar?mod(G.h-s.set,24)/(24-s.set+s.rise):s.u;
 const fade=easeBody(portion(u,0,.041))*(1-easeBody(portion(u,.959,1)));
 const opacity=fade*cl(1-.5*state.mist-.46*state.cloud-.76*state.shower,0,1);
 if(opacity<.002)return null;
 const q=skyPixel(PI*.5+u*PI+.21*s.season*cos(u*PI),sin(u*PI)*(lunar?.535:.695+.077*s.season)-.013,H*.74);
 return q&&{...q,lunar,opacity}
}
function cloudDeck72(g,t,s){
 const {cloud,mist,day,sunset,water,shower}=s,phase=G.seed%89;
 const pearl=blend(blend('#70759b','#fffdf4',day),'#ffc49c',sunset*.88);
 const lower=blend(blend('#252541','#c1d6e8',day),'#c56772',sunset*.87);
 const rim=blend(pearl,blend('#47526f','#a7bbcf',day),water*.86),base=blend(lower,blend('#1d2338','#485e7c',day),water*.79);
 const wind=9*sin((now()+phase)*.217)+1.75*sin(t*.073),direction=PI*(.5+s.solar.u);
 // Far cirrus and nearby cumuliform banks. Paths are fixed in bearing,
 // while lower banks drift faster. No new cloud rolls at a weather change.
 for(let layer=0;layer<2;layer++)for(const [a,b,w,h,drift,k] of skyCatalog.clouds){
  const high=k<3.8;if(high!==(layer===0))continue;
  const axis=a+drift*(t*(high?.51:1.1)+wind)+phase*.084;
  const q=skyPixel(axis,b*(1-cloud*.17),W*.89);if(!q)continue;
  const x=q.x,y=q.y,ww=q.d*w*(high?1.6:1.23+cloud*.93),hh=q.d*(.009+h)*(high?.83:2.08+cloud*3.73);
  if(y-hh>H||x+ww<0||x-ww>W||y+hh*.5<0)continue;
  const catchLight=.5+.5*cos(direction-axis),alpha=(1-mist*.44)*(.36+.43*cloud)*(.54+.36*day+.1*sunset)*(high?.58:.91);
  if(ww<3||alpha<.018)continue;
  const profile=(j,n)=>{const f=j/n;return Math.pow(Math.max(0,sin(f*PI)),.68)*(.78+.17*sin(f*15+k*1.41)+.083*cos(f*27+k*.64)+.058*sin(f*39+k))};
  const path=(factor,below)=>{
   const n=high?10:18;
   g.beginPath();g.moveTo(x-.52*ww,y);
   let px=x-.52*ww,py=y;
   for(let j=1;j<=n;j++){
    const f=j/n,cx=x+(f-.52)*ww,cy=y-hh*profile(j,n)*factor+(f-.5)*hh*.08;
    g.quadraticCurveTo(px,py,(px+cx)*.5,(py+cy)*.5);px=cx;py=cy
   }g.lineTo(px,py);
   for(let j=6;j>0;j--)g.lineTo(x+(j/7-.52)*ww,y+hh*below*sin(j*PI/7)*(.91+.14*sin(2*j+k)));
   g.closePath();g.fill()
  };
  const fill=g.createLinearGradient(0,y-hh,0,y+.25*hh);
  fill.addColorStop(0,cssRGB(rim,alpha));fill.addColorStop(.47,cssRGB(blend(rim,base,.35+shower*.46),alpha*.87));
  fill.addColorStop(.91,cssRGB(base,alpha*(.37+shower*.43+.17*catchLight)));fill.addColorStop(1,cssRGB(base,0));
  g.fillStyle=fill;path(1,high?.12:.225)
 }
}
function skyBelt85(g,s,h){
 if(h<4)return;
 const sun=skyBody(s);
 if(sun&&!sun.lunar){
  const r=H*.82,glow=g.createRadialGradient(sun.x,sun.y,0,sun.x,sun.y,r);
  glow.addColorStop(0,cssRGB(blend('#fff9d2','#ffbf78',s.sunset),sun.opacity*(.19+.31*s.sunset)));glow.addColorStop(1,'#ffcb9500');g.fillStyle=glow;g.fillRect(0,0,W,h)
 }
 if(s.day>.28&&s.trail>.04&&s.shower<.57){
  const pt=skyPixel(PI*(1.5+s.solar.u),.033,H*.9);
  if(pt){g.save();g.globalAlpha=cl((.57-s.shower)*s.trail*s.day*.57,0,.36);g.lineWidth=Math.max(1,H*.005);for(const [i,c] of ['#ff7864','#ffd774','#92d686','#7ccced','#a699ef'].entries()){
   g.beginPath();g.arc(pt.x,h+H*.178,H*(.45-i*.005),PI,2*PI);g.strokeStyle=c;g.stroke()
  }g.restore()}
 }
 if(s.mist>.07){const v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,cssRGB(fog,0));v.addColorStop(.76,cssRGB(fog,.18*s.mist));v.addColorStop(1,cssRGB(fog,.89*s.mist));g.fillStyle=v;g.fillRect(0,0,W,h)}
}