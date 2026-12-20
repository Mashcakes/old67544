// Pods sweep the same track above and below the surface. The cycle,
// heading and spacing belong to the animals, not to the view frustum.
function pods119(east){
 const along=east?p.z:p.x,t=worldTime,step=t*2.86,block=Math.floor((along-step)/181),rows=[];
 for(let j=block-1;j<=block+1;j++){
  const id=j*13+Number(east),phase=hash86(id,72)*TAU,u=(j+.19+.63*hash86(id,73))*181+step;
  if(abs(u-along)>131||u>422||u<WORLD_MIN)continue;
  for(let k=0;k<2+Number(hash86(id,81)<bay86().fish);k++){
   const n=u-k*3.71,l=phase+t*.168-k*.24,v=28.6+7.26*cos(l)+k*2.52,roll=phase+t*1.73-k*.93;
   const q=surfBand(east,n,v),depth=1.24-1.58*sin(roll)+.4*sin(l+k);
   rows.push({...q,a:(east?PI:PI/2)+.39*sin(l),depth,roll,young:k===2})
  }
 }return rows
}
function dolphin119(v,t,surface){
 if(surface&&v.depth>.33||!surface&&v.depth<.12)return;
 const z=sin(v.roll),flap=cos(v.roll)*.36;
 tr(v.x,v.z,v.a,-v.depth,v.young?.76:1);
 const back='#476779',belly='#a6c6c9';
 link([0,0,-.96],[0,-flap*.6,.41],.259,back,.27,9);oval(0,.015,-.931,.256,.251,.361,back,9);link([0,-.077,-1.064],[0,-.073,-1.521],.12,belly,.063,8);
 link([0,-flap*.57,.38],[0,-flap*1.54,1.193],.271,back,.067,8);
 polygon([pt(0,.13,-.51),pt(0,.63,.075),pt(0,.209,.033),pt(0,.093,.32)],back);
 for(let s of [-1,1]){
  oval(s*.225,.03,-1.04,.027,.028,.037,'#243039',6);
  polygon([pt(.176*s,0,-.72),pt(.576*s,-.29,-.192),pt(.144*s,-.14,-.35)],belly);
  polygon([pt(0,-flap*1.45,.936),pt(.57*s,-flap*1.51,1.346),pt(0,-flap*1.55,1.227)],back)
 }
 if(surface&&z>.51){
  const water=(v.depth+.045)/(v.young?.76:1);
  for(let i of [-1,1]){
   quad(pt(.21*i,water,.35),pt(.35*i,water,.48),pt(.85*i,water,2.18+.33*sin(t*3)),pt(.73*i,water,2.19),'#b8e1d9',.95,.33);
   for(let j=0;j<5;j++){
    const u=mod(t*1.62+j*.2,1);
    oval((.31+u*.38)*i,water+.33*sin(u*PI),.57+u*1.34,.045,.052,.049,'#e8f8ed',4,.36)
   }
  }
 }
 tr()
}
function nearPod119(){return !!surf&&p&&seaDistance(p)>9&&pods119(eastSide(p)).some(v=>dist(p,v)<(surf.depth>.4?11:24)&&abs(v.depth-surf.depth)<(surf.depth>.4?3.7:1.19))}
function logPod119(){
 if(!nearPod119())return toast('The pod just passed.');
 const a=log86();if(a.dolphin119)return toast('Bottlenose dolphins · already in field notes.');
 a.dolphin119=true;skill('logic',.19);changeNeed({fun:9});saveTimer=38;
 logMemory('Watched a pod of dolphins riding the swell.','happy');banner('Bottlenose dolphins','Field notes · surface observation',1810)
}
function reefShark119(v,t){
 const col='#426072',tail=.37*sin(4*t+v.id);tr(v.x,v.z,v.a,-.33-(1-v.up)*1.97);
 oval(0,0,-.36,.46,.383,1.45,col,9);link([0,0,.19],[tail,.03,1.83],.402,col,.089,9);
 for(let s of [-1,1]){polygon([pt(.27*s,0,-.69),pt(1.16*s,-.14,.27),pt(.29*s,-.08,.14)],col);oval(s*.258,.039,-1.46,.041,.037,.043,'#0d2938',5)}
 polygon([pt(0,.19,-.61),pt(0,.92,.31),pt(0,.22,.268)],col);polygon([pt(tail,0,1.45),pt(tail,.8,2.45),pt(tail,.035,1.91),pt(tail,-.62,2.28)],col);tr()
}
function finRoutes86(east){
 const center=east?p.z:p.x,t=worldTime,rows=[],base=Math.floor(center/116);
 for(let j=base-2;j<=base+2;j++){
  const id=2*j+Number(east),seed=hash86(id,119),a=t*.045+seed*TAU*3;
  const along=(j+.51)*116+55*sin(a),d=56+6.21*cos(a*1.6+seed*7)+3.44*sin(t*.116+id);
  if(abs(along-center)>166||along>421||along<WORLD_MIN)continue;
  const q=surfBand(east,along,d),s=cos(a)*2.48,n=-.45*sin(a*1.6+seed*7)+.4*cos(t*.116+id);
  rows.push({...q,id,east,up:cl(.44+.79*sin(t*.41+id*11),0,1),a:east?Math.atan2(n,-s):Math.atan2(s,-n)})
 }return rows
}
function sharks119(east){
 let list=finRoutes86(east);const q=!watching&&surf?.fin;
 if(!watching&&surf?.retired119?.until>worldTime)list=list.filter(v=>v.id!==surf.retired119.id);
 if(q&&q.east===east)return [...list.filter(v=>v.id!==q.id),q];return list
}
function notice119(l){
 const v=bay86(),recent=v.activity119>now()&&v.east119===eastSide(l)&&abs(v.sector119-alongCoast(l))<160;
 return `<div class="note"><b>${recent?'Recent offshore shark sighting':'Bay patrol · swim inside the buoys'}</b><br>${recent?'An advisory is in effect until '+usClock44(v.activity119)+'. ':''}Yellow floats mark the swimming area. ${G.flags.accidents?'Strong currents and occasional shark bites are possible in open water.':'Strong currents offshore. Sharks can approach but won’t bite with Accidents off.'}</div>`
}
function pelagicNotes119(a){return `<div class="box"><strong>Open water</strong><p>${a.dolphin119?'✓ Bottlenose dolphins · A pod surfaced together near the break.':'Watch for a pod of dolphins from inside the buoys.'}</p><small>${a.fins119?'Reef shark · '+a.fins119+' sightings reported to Bay Patrol':'Sharks can be seen offshore. Give them room.'}</small></div>`}
function watchFin119(dt,d,east){
 const h=surf,t=worldTime,v=bay86();let q=h.fin;
 h.beyond119=d>SWIM_LINE+1.36?(h.beyond119||0)+dt:0;
 if(!q){
  if(h.beyond119<1.45||h.sight119||d>RESCUE_ZONE-1.2)return;
  const closest=finRoutes86(east).sort((a,b)=>dist(p,a)-dist(p,b))[0];
  if(!closest||dist(closest,p)>24)return;
  const odds=.19+v.fish*.16+Number(coastInfo().late)*.16+Number(G.weather==='Rain')*.08;
  const investigate=hash86(closest.id+Math.floor(now()*6)*7,624+Math.floor(t/34))<odds;
  q=h.fin={...closest,t:0,phase:'pass',investigate};h.sight119=true;
  const a=log86();a.fins119=(a.fins119||0)+1;v.activity119=now()+2.5;v.sector119=alongCoast(p);v.east119=east;
  saveTimer=38;hudTimer=0;Sound.play('alert');toast('Fin offshore · swim back inside the buoys.','var(--gold)')
 }
 q.t+=dt;q.up=cl(q.up+dt,0,1);
 if(d<=SWIM_LINE+1.1||east!==q.east||h.returning&&d<SWIM_LINE+3||q.t>11.5||!q.investigate&&q.t>3)q.phase='away';
 if(q.phase==='pass'&&q.investigate&&q.t>2.6){q.phase='approach';banner('Shark approaching','Swim ashore',1750);Sound.play('alert')}
 const leave=q.phase==='away',close=q.phase==='approach',distance=dist(q,p);
 const desired=leave?(east?PI/2:PI):close?angle(q,p):angle(q,p)+.87+(distance<5?.91:0);
 q.a+=cl(ad(q.a,desired),-dt*1.91,dt*1.91);
 const speed=leave?3.91:close?4.08:2.36;
 q.x+=sin(q.a)*speed*dt;q.z-=cos(q.a)*speed*dt;
 if(leave){q.fade=(q.fade||0)+dt;q.up=cl(1-q.fade*.32,0,1);if(q.fade>3.13){h.retired119={id:q.id,until:worldTime+19};h.fin=null}return}
 if(close&&distance<1.89&&d>SWIM_LINE+1.1&&q.t>=3.14&&!surf.rescue){
  q.phase='away';if(cheats.safe||!G.flags.accidents)return;
  publish111('Bay patrol','Swimmer rescued offshore','A swimmer was brought ashore after a shark bite. Bay Patrol is asking swimmers to stay inside the marked area.','Swim advisory',swimSites.find(id=>dist(L[id],p)<112)||'');
  rideHome(true,'shark')
 }
}