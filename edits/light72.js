let wetSurface72=0;
function lightState(){
 const h=G.h,[cloud,haze,water]=airMix72(),time=now();
 const sunHeight=sin((h-6.12)*PI/12),day=easeBody(portion(sunHeight,-.18,.383));
 const golden= Math.exp(-(((h-17.99)/1.51)**2))+Math.exp(-(((h-6.38)/1.28)**2));
 const twilight=easeBody(portion(sunHeight,-.185,.126));
 const dawn=h<12,low=golden*(1-haze*.24)*(1-cloud*.42)*(1-water*.48);
 const mist=haze*.74+(.15+.29*haze)*Math.exp(-(((h-6.6)/1.9)**2)),swell=cl(.79+.16*sin(time*4.8+G.seed%13)+.109*sin(time*13.52),.53,1);
 const shower=water*swell;
 night=cl(1-day*.96-low*.23,0,1);
 let light=blend('#515881','#fff9ed',day);
 light=blend(light,blend('#a37fa2',dawn?'#ffd3ab':'#ffb080',twilight),low*.755);
 lit=blend(light,blend('#424b6c','#c3cfe0',day),cloud*.34+shower*.45);
 let top=blend('#10132d','#3886ba',day),edge=blend('#343854','#c6dfed',day);
 const pink=blend('#30234f',dawn?'#745583':'#763864',twilight),rim=blend('#724372',dawn?'#ffb088':'#ff9b5d',twilight);
 top=blend(top,pink,low*.79);edge=blend(edge,rim,low*.93);
 top=blend(top,blend('#42384e','#b9ada2',day),mist*.67);
 top=blend(top,blend('#1a2237','#6f829c',day),cl(cloud*.51+shower*.62,0,.98));
 fog=blend(edge,blend('#5e4d60','#f3d7b7',day),mist*.89);
 fog=blend(fog,blend('#303447','#8e9fb0',day),shower*.85+cloud*.13);
 farPlane=glReady?cl(362-mist*147-cloud*24-109*shower,179,355):128;
 const prev=G.front72,trail=prev&&!watching?prev.air[2]*(1-easeBody(portion(time-prev.at,.46,1.75))):0;
 wetSurface72=Math.max(water,trail);
 return {day,sunset:low,rain:shower>.44,shower,water,top,cloud,mist,twilight}
}
function rainSheet72(g,state){
 const r=state.shower;if(!r||r<.004)return;
 const nx=Math.min(1.45,W/1180),t=worldTime,wind=(breeze72(now())+13)*cos(CAM.a-.71)*4.7;
 g.save();g.lineWidth=Math.max(.82,H*.00131);g.strokeStyle='#d1edff';
 for(let band=0;band<2;band++){
  g.globalAlpha=(band?.36:.22)*r;g.beginPath();
  for(let i=0;i<Math.floor((band?86:151)*nx);i++){
   const v=band?1.22:.835,y=mod((i+34)*98.75+t*(435+i%7*27)*v,H+20)-20;
   const x=mod(i*173.3+wind*t*v+77*band,W+20)-10;
   g.moveTo(x,y);g.lineTo(x+wind*.022*v,y+v*13)
  }
  g.stroke()
 }
 g.restore();if(state.rain)cabinRain(g)
}