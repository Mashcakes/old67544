// Each phase is computed in field coordinates from the exact possession used
// by the clock, score and box score. A replay never rolls a second outcome.
const portion=(n,a,b)=>cl((n-a)/(b-a),0,1);
function sportFrame(s,ux=0,uz=0){
 const old=s.positions;if(old&&old.ux===ux&&old.uz===uz)return old;
 const {play:v,beat:t,d,f,box,index}=s,id=f.id,att=v.side,def=1-att,dir=v.dir,prev=box.plays[index-1],ice=id==='icePark',hoop=id==='court';
 const teams=[[],[]],floor=ice?.083:hoop||id==='pitch'?.067:.05,reach=ice?.85:.43;
 const put=(side,i,x,z,gait=0,pose='',yaw=null)=>{
  const wp=worldField(id,x,z,floor);teams[side][i]={...wp,fx:x,fz:z,gait,pose,yaw};return teams[side][i]
 };
 const ballAt=(p,y,h=0,z=0)=>({x:p.fx+h,z:p.fz+z,y});
 const toss=(a,b,k,h=0)=>({x:mix(a.x,b.x,k),z:mix(a.z,b.z,k),y:mix(a.y,b.y,k)+sin(k*PI)*h});
 let ball,ringTarget;
 if(s.pitch){
  const label=s.pitch.label,hit=['','Single','Double','Triple','Home run'].indexOf(label),walk=label==='Walk',ground=label==='Ground out',fly=label==='Fly out',miss=label==='Strikeout'||walk;
  const bags=[[-.86,13],[13,0],[0,-13],[-13,0],[0,13]],side=v.wide,landX=side*(fly?16:ground?8:hit===1?11:19),landZ=fly?-20:ground?-5:hit===1?-10:hit===4?-43:-26;
  for(let i=0;i<4;i++){
   if(i&&!(s.pitch.was&(1<<(i-1))))continue;
   const forced=walk&&((s.pitch.was&((1<<i)-1))===(1<<i)-1),advance=Math.min(4-i,hit>0?hit:forced||ground&&!i?1:0);
   const p=i+advance*portion(t,.423,.961),j=Math.floor(p),k=p-j,a=bags[j],b=bags[Math.min(4,j+1)];
   const running=advance&&t>.423&&t<.97;
   put(att,i,mix(a[0],b[0],k),mix(a[1],b[1],k),running?(walk?.59:.96):0,running?'':!i&&t>.27&&t<.5?'reach':'',running?Math.atan2(b[0]-a[0],a[1]-b[1]):i?null:1.38)
  }
  // The rest of the batting order stays in the dugout, not on the diamond.
  for(let i=4;i<9;i++)put(att,i,(att?-1:1)*22,8+1.25*(i-4),0,hit>0&&t>.69?'wave':'',att?PI/2:-PI/2);
  const field=[[0,0],[12.2,.78],[3,-11.85],[-12.11,-.74],[-6.78,-7.6],[0,14.33],[-16,-18],[0,-25],[16,-18]],fielder=ground?(side>0?2:4):side>0?8:6;
  field.forEach(([x,z],i)=>{
   const go=i===fielder&&!miss?portion(t,.401,.77):0,wind=sin(PI*portion(t,.08,.32));
   if(!i)z+=.55*wind;
   if(i===1&&ground){x+=.65*portion(t,.48,.72);z-=.48*portion(t,.48,.72)}
   put(def,i,mix(x,landX,go),mix(z,Math.max(-29,landZ),go),go>0&&go<1?.92:0,!i&&wind>.12||go>.86||i===5?'reach':'',i===0?PI:i===5?0:null)
  });
  const pitch=ballAt(teams[def][0],1.51,0,.45),plate={x:0,y:1.12,z:13};
  ball=toss(pitch,plate,portion(t,.179,.405),.15);
  if(t>.405){
   const end=miss?{x:0,y:1.1,z:13.98}:{x:landX,z:landZ,y:fly?1.56:hit===4?5:.29};
   ball=toss(plate,end,portion(t,.405,miss?.461:ground?.679:.771),miss?.04:ground?.28:hit===4?9.5:fly?7.74:3.64);
   if(ground&&t>.679)ball=toss(end,{x:12.86,z:.27,y:1.25},portion(t,.69,.9),.9);
   if(t>.845&&hit!==4)ball=toss(ball,pitch,portion(t,.845,1),1.26)
  }
 }else if(id==='flagField'){
  const routes=(play,side,i,b)=>{
   const off=side===play.side,hand=play.wide,line=play.at,run=easeBody(portion(b,.18,.805)),lead=play.complete?play.to:Math.min(76,line+18),deep=play.style;
   const set=[[line-1.6,hand*(deep?10:3)],[line-4.9,0],[line-.24,0],[line-.83,-hand*13],[line-1.26,hand*16.2]][i];
   const end=[[lead,hand*(deep?6.65:2.45)],[line+1,-hand*2.5],[line+5.5,-hand*5.8],[line+13.2,-hand*9.4],[line+18,hand*13]][i];
   let x=mix(set[0],end[0],run),z=mix(set[1],end[1],run);
   if(!off){x+=i===0?mix(4.5,1.08,run):i===1?mix(6.4,1.9,run):4.55;z+=i===0?hand*mix(1.4,.51,run):i%2?-1.72:1.72}
   return [play.dir*cl((x-40)*.834,-36.6,36.6),z]
  };
  for(let a=0;a<2;a++)for(let i=0;i<5;i++){
   let [x,z]=routes(v,a,i,t);const open=easeBody(portion(t,.03,.22));
   if(prev&&open<1){const prevSpot=routes(prev,a,i,1);x=mix(prevSpot[0],x,open);z=mix(prevSpot[1],z,open)}
   if(!a&&!i){x+=ux*sin(PI*t)*.62;z+=uz*sin(PI*t)}
   const stiff=i===1&&a===att;
   put(a,i,cl(x,-37.45,37.45),z,(!prev&&t<.16)||t>.82?0:stiff?.37:.95,(stiff&&t<.39||!i&&t>.47&&t<.63)?'reach':t>.81&&v.td&&a===att?'wave':'',a?0:PI)
  }
  const center=ballAt(teams[att][2],.78),qb=ballAt(teams[att][1],1.36),receiver=ballAt(teams[v.pick?def:att][0],1.14,dir*.24);
  ball=toss(center,qb,portion(t,.15,.234),.14);
  if(t>.32){if(!v.complete&&!v.pick){receiver.y=.21;receiver.x=cl(dir*((Math.min(76,v.at+18)-40)*.834+2.9),-37.8,37.8);receiver.z=v.wide*6.65}
   ball=toss(qb,receiver,portion(t,.32,v.style?.681:.435),v.style?3.26:.34)
  }
 }else{
  // Shape the offense around a lane, a blue line or a pair of wide players.
  // The opposing keeper stays in the crease; nobody follows the ball as a pack.
  const [width,depth]=d.area,keeper=i=>!hoop&&i===d.count-1;
  const positions=(play,team,i,b)=>{
   const off=team===play.side,w=play.wide,gain=easeBody(portion(b,.22,.572)),close=easeBody(portion(b,.56,.81));
   if(keeper(i))return [(team?1:-1)*(width-(ice?.81:1.1)),w*(off?.16:play.points?-.67:1.08)*close];
   const target=hoop?[[play.style?.49:.811,play.style?.6:.1],[.29,-.61],[.72,-.69],[.65,.55],[.04,.16]]:
    ice?[[.62,.11],[.43,-.69],[.72,.62],[-.06,-.38],[.06,.49]]:
    [[.54,.08],[.31,-.72],[.51,.7],[.04,-.13],[-.33,-.6],[-.46,.47]];
   let [a,z]=target[i];
   if(!off){a+=!i?.126:hoop?.12:ice?.17:.21;z=z*.81+(i%2?-.05:.08)}
   if(i===1&&off&&play.style&&!hoop)z=-.84;
   if(!i){a+=play.lost?-.146*gain:.02*gain;z+=play.zone*.39*(1-close);if(!off&&play.lost)z-=.132*gain}
   if(hoop&&!off&&i===2){a=mix(a,.89,close);z=mix(z,-.18,close)}
   return [play.dir*width*cl(a,-.92,.94),w*depth*cl(z,-.89,.89)]
  };
  const shape=(side,i)=>{
   const a=prev?positions(prev,side,i,1):[(side?1:-1)*(keeper(i)?width-1:width*(.25+(i%3)*.176)),(i===0||keeper(i)?0:(i%2?-1:1)*(i<3?.33:.73))*depth];
   const b=positions(v,side,i,t),u=easeBody(portion(t,0,.48+i*.017)),moving=sin(PI*u);
   let x=mix(a[0],b[0],u),z=mix(a[1],b[1],u);
   if(!keeper(i))z+=moving*(side?1:-1)*(i%2?-1:1)*1.65;
   if(i===0&&!side){const control=sin(PI*portion(t,0,.955));x+=ux*control*.74;z+=uz*control*.76}
   return [cl(x,1-width,width-1),cl(z,.75-depth,depth-.75),moving]
  };
  for(let side=0;side<2;side++)for(let i=0;i<d.count;i++){
   const [x,z,go]=shape(side,i),holding=side===att&&!i&&t>.31&&t<.536;
   put(side,i,x,z,keeper(i)?.09:ice?.12+go*.42:go*.97,holding&&hoop||keeper(i)&&t>.63?'reach':v.points&&t>.879&&side===att?'wave':'',holding?dir*PI/2:null)
  }
  // Separate crossing lanes in tight mid-court transitions.
  const list=teams.flat();for(let i=0;i<list.length;i++)for(let j=0;j<i;j++){
   const a=list[i],b=list[j],d=dist(a,b);if(d>=1.04)continue;
   const shift=(1.04-d)*.51*(a.fz<b.fz?-1:1);a.fz=cl(a.fz+shift,.5-depth,depth-.5);b.fz=cl(b.fz-shift,.5-depth,depth-.5);a.z=L[id].z+a.fz;b.z=L[id].z+b.fz
  }
  const forward=teams[att][0],feed=teams[att][1],lost=teams[def][0],goalie=teams[def].at(-1),level=hoop?1.16:ice?.17:.29;
  const carry=(a,sign=dir)=>ballAt(a,level,sign*reach);
  const rebound=teams[att][hoop?2:d.count-1],from=prev?.lost?carry(forward):carry(rebound);
  ball=toss(from,carry(feed),portion(t,0,.233),hoop?.55:.018);
  if(t>.233)ball=v.lost?toss(carry(feed),carry(lost,-dir),portion(t,.233,.467),hoop?.33:.012):toss(carry(feed),carry(forward),portion(t,.233,.379),hoop?.61:ice?.018:v.style?1.82:.12);
  if(!v.lost&&t>.38){
   const y=hoop?.29+.97*abs(cos((t-.38)*PI/.135)):level;
   const start=ballAt(forward,y,dir*reach),wide=v.text==='Wide of the net';
   const end=hoop?{x:dir*14.32,z:v.points?0:v.wide*.486,y:3.12}:
    v.points||wide?{x:dir*(width+.35),z:v.wide*(wide?(ice?3.07:4.1):ice?1.22:1.91),y:ice?.22:.61}:ballAt(goalie,ice?.21:1.11,-dir*.55);
   if(hoop)start.y=mix(y,1.82,portion(t,.476,.518));
   ball=toss(start,end,portion(t,.518,.764),hoop?v.style?2.81:1.37:ice?.095:v.style?1.19:.33);
   if(t>.764){const dest=hoop?carry(teams[def][2],-dir):carry(goalie,-dir);
    if(hoop&&v.points){const drop={...end,y:.27};ball=t<.882?toss(end,drop,portion(t,.764,.882)):toss(drop,dest,portion(t,.882,1),.48)}
    else ball=toss(end,dest,portion(t,.764,1),hoop?.61:.038)
   }
  }
 }
 const spot=teams[0][0];if(!s.pitch){const grid=id==='flagField',move=sin(PI*(grid?t:portion(t,0,.955)));
  ringTarget=worldField(id,cl(spot.fx-ux*move*(grid?.62:.74)+dir*1.3,-d.area[0]+1,d.area[0]-1),cl(spot.fz-uz*move*(grid?1:.76)+v.wide*2.43,-d.area[1]+.7,d.area[1]-.7),.123)
 }
 return s.positions={teams,ball:worldField(id,ball.x,ball.z,ball.y),ringTarget,ux,uz}
}
