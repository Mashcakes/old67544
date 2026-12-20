// Use a disposable city, not an image layer or a copy of the player's save.
// Only its clock, traffic, patrols and residents run. All drawing goes through
// drawWorld, including the software renderer used by the portable game.
let watching=false;
const screenings=[['Sunwheel Beach',25,17.44],['Downtown',21,16.2],['Seabreeze Market',21,18.85],['City Hall',18,10.2],['Monarch Pavilion',20,17.8],['South Break',18,6.9]];
const reel={shot:0,time:0,stamp:0,hold:matchMedia('(prefers-reduced-motion: reduce)').matches,dirty:true,town:null,cut:true};
function returnCanvas(){const c=renderCanvas(),s=$('stage');if(sky.parentElement!==s)s.insertBefore(sky,s.firstChild);if(c.parentElement!==s)s.insertBefore(c,ink)}
function cutScene(id){reel.shot=mod(id,screenings.length);reel.time=0;reel.dirty=true;reel.cut=true;$('cinema').style.opacity=1;$('live-place').textContent=screenings[reel.shot][0]}
function reelControls(){
 const b=$('live-toggle'),label=(reel.hold?'Play':'Pause')+' city scenes';b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML=`<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="${reel.hold?'M6 4l14 8-14 8z':'M5 4h5v16H5zM14 4h5v16h-5z'}"/></svg>`;
 $('spectator').classList.toggle('paused',reel.hold);$('spectator').querySelector('.live-mark span').textContent=reel.hold?'Paused':'Live'
}
$('live-toggle').onclick=()=>{reel.hold=!reel.hold;reel.stamp=0;reel.dirty=true;$('cinema').style.opacity=1;reelControls()};
$('live-next').onclick=()=>cutScene(reel.shot+1);reelControls();
const promenadePeople=[
 ['sunwheel',69.85,9.35,1.46,'Travel'],['moonMarket',2.2,-1.4,.04,'Cooking'],['pavilion',.55,1,.02,'Dance'],['civicHall',0,2,.04,'Work'],['kitePark',0,-2,2.04,'Sports'],['lotusWalk',3.5,1.5,0,'Nature']
];
function streetVisitors(){
 const palette=['#de493b','#1d4659','#f5b358','#479393','#7e3c4a','#ee8554','#31667f','#ae536c','#617766','#cd7647'];
 for(const [j,[id,dx,dz,a,interest]] of promenadePeople.entries()){
  const l=L[id],centerPoint={x:l.x+dx,z:Math.min(l.z,l.entry?.z||Infinity)+dz,a:-a};
  for(let i=0;i<6;i++){
   const wid=walkers.length,rr=rng(G.seed+wid*407),female=i%2===0,g=female?'woman':'man',focus=j===0&&i<2;
   const along=(i%2?1:-1)*([.673,.673,4.78,5.58,11.4,14.64][i]),front=focus?.1:0;
   let q=freeFoot(localPoint(centerPoint,along,front));
   const f=profile({name:pickSeed(rr,firstNames[g])+' '+pickSeed(rr,familyNames),age:int(rr(20,49)),gender:g,look:focus?i?49:42:pickSeed(rr,female?[33,36,37,42,43,54]:[1,20,26,39,45,49,53]),body:female?1:3,shades:focus?!!i:rr()>.76,beard:!female&&i===1?3:0,expression:female?7:1,gesture:female?'open':'steady',height:focus?i?1.042:.958:rr(.92,1.06),hair:focus?i?22:20:pickSeed(rr,female?[2,3,7,14,15,18,20,29]:[1,4,7,19,22,27]),wrist:1,jewel:female?2:0,makeup:female?1:0,shoes:female?8:2,likes:[interest,'Music','Photography'],pal:{skin:focus?i?'#be7e58':'#df9d72':pickSeed(rr,swatches.skin),hair:focus?'#322031':pickSeed(rr,swatches.hair),shirt:palette[(j*2+i)%palette.length],pants:focus&&!i?'#b93730':'#302d46',shoes:'#332638',accent:'#ffb247'},personality:[6,int(rr(5,10)),7,7,6]});
   const sign=i%2?1:-1,evening=id==='moonMarket'||id==='pavilion';
   const horizontal=j!==0,base=horizontal?q.z:q.x,axis=horizontal?q.x:q.z;
   const w={f,wid,x:q.x,z:q.z,hp:100,horizontal,base,lo:axis-9,hi:axis+9,dir:sign,s:rr(.92,1.45),ph:rr(0,5),a:PI-a+sign*.82,prom:{id,index:i,group:j,pair:i<2,interest,evening,anchor:q},beat:id};
   if(!i)w.prom.first=wid;else if(i===1)w.prom.first=wid-1;
   if(i>1){w.dir=-sign;w.a=horizontal?w.dir*PI/2:w.dir<0?0:PI;if(!j){w.x=base-.92;w.base=w.x;w.lo=l.z-19;w.hi=l.z+32}else{w.base=w.z-=1.34+(i%2)*.76;if(!canStand(w)){w.z=base;w.base=base;w.lo=Math.min(axis,q.x)-1;w.hi=w.lo+2}}}
   const loss=G.casualties[wid];if(loss){w.hp=loss.hp;if(loss.fatal||loss.until>now()){w.recover=loss.until;w.gone=w.down=true;w.dead=!!loss.fatal}}
   walkers.push(w)
  }
 }
}
function visitorMotion(a,dt){
 const e=a.prom;a.promAct='';if(dist(a,p)>125)return e.pair;
 if(!e.pair){
  if(e.evening&&G.h>=16&&Math.sin(worldTime*.32+a.wid*7)>.32){a.motion=0;a.promAct='dance';a.a=angle(a,L[e.id]);return true}return false
 }
 const partner=walkers[e.first+(1-e.index)];if(!partner||partner.gone||partner.down||partner.ride||partner.ward||partner.flee>worldTime||isSceneActor(partner))return false;
 if(dist(a,e.anchor)>.27){if(dist(a,e.anchor)>27)return false;walkToward(a,e.anchor,dt,1.56,.18);return true}
 a.motion=0;const t=worldTime,phase=mod(t+e.group*2.17,21),role=e.index,group=walkers[e.first];
 if(!group.chatter||group.chatter.until<t){
  const prev=group.chatter?.act,photograph=e.id==='sunwheel'||e.id==='kitePark';
  const act=!group.chatter?'wave':e.id==='pavilion'&&prev!=='dance'?'dance':prev==='wave'?'talk':prev==='photo'?'laugh':prev==='talk'?(photograph&&Math.random()<.62?'photo':group.f.personality[3]>=6?'laugh':'talk'):pick(['talk','talk','wave']);
  group.chatter={act,speaker:prev==='wave'?0:1-(group.chatter?.speaker||0),at:t,until:t+(act==='wave'?1.7:act==='laugh'?1.83:act==='dance'?5.2:3.1)}
 }
 const v=group.chatter,act=v.act,speaker=role===v.speaker,catchUp=phase>16&&e.id!=='pavilion';
 a.promAct=act==='dance'?'dance':act==='wave'?speaker||t-v.at>.28?'wave':'':act==='photo'?speaker?'photo':'wave':act==='laugh'?speaker||t-v.at>.42?'laugh':'talk':speaker?'talk':'';
 if(a.promAct==='photo')e.camera=cl((t-v.at)/3.15,0,1);
 let yaw=angle(a,partner)+(role?-.51:.51)*(act==='photo'?1.93:1.14)+.093*sin(phase*2+role);
 if(catchUp&&e.id==='sunwheel')yaw=-1.4+(role?-.25:.28);
 if(a.reactUntil>t)yaw=a.alertYaw??yaw;
 a.a+=ad(a.a,yaw)*Math.min(1,dt*4.3);return true
}
function streetReaction(q,horn=false){
 for(const w of walkers){if(w.gone||w.down||w.ride||callerBusy(w)||isSceneActor(w)||dist(w,q)>12.5)continue;
  w.reactUntil=worldTime+1.75;w.react=horn?'wave':'call';w.alertYaw=angle(w,q);if(!w.prom?.pair)w.idleUntil=worldTime+1.25
 }
}
function drawPasserby(a,act){
 const t=a.prom?.camera,pose=act==='photo'&&t!=null?{u:t,t:worldTime,ease:1,action:'photo',bend:0,drop:0,roll:0,tilt:.038}:null;
 const start=verts.length;humanoid(careLook(a),a.x,a.z,a.a,a.ph,a.down?0:a.motion||0,0,1,act,dist(a,p)>16,pose);
 if(watching&&glReady&&dist(p,a)<14)warmEdges(start)
}
function cameraTown(){
 const g=newState(profile({name:'Palmera City'}),'parole',{...opt.flags,traffic:true,lifeSimSchedules:true,streetLife:true,approaches:false},false,51776);G=g;p=g.people.me;g.parole.free=true;
 worldTime=0;camMode=0;police=[];policeNear=999;particles=[];handMotion=null;exchange=null;streetStops.length=0;walkTarget=null;guests=[];
 initCity();applyTitles();residentSteps.clear();resetSurf();resetWalkers();beginConversations();initCommunity();publicRoomsReset();syncNPCs(true);resetBeats();prepareFleet();resetDistricts();
 // Put the spectator's vehicle into an actual marked street bay.
 const parked=G.cars[0],spot=toSea(true,center(4)-bayOffset(0),lastStreet+bayCenter);
 Object.assign(parked,spot,{a:0,type:16,col:'#147a86'});
 reel.town=g;reel.cut=true;reel.time=0;reel.stamp=0
}
function stageBeat(){
 const patrol=G.cars.find(c=>c.patrol&&onBeat(c)),driver=G.cars.find(c=>c.ai&&!c.patrol&&c.type===1&&!c.response&&!c.removed&&!c.pilot);
 if(!driver||!patrol)return;
 // An ordinary traffic car and an existing on-duty officer on the same
 // downtown block. The pair use normal car following, observation and stops.
 const [i,j]=[[5,4],[4,4],[5,3],[6,4],[4,3],[3,4]].find(([x,z])=>!G.cars.some(c=>c!==driver&&c!==patrol&&!c.removed&&c.x>road(x)-105&&c.x<road(x)-18&&abs(c.z-road(z)-4.4)<3.6))||[5,4];
 const aim={x:road(i),z:road(j),a:PI/2};
 for(const [c,offset,speed] of [[patrol,-97,15],[driver,-86,19.5]]){
  Object.assign(c,localPoint(aim,3.24,offset),{a:aim.a,turnTo:null,plan:null,ix:i,iz:j,d:1,vacant:false,s:speed,cruise:14,ai:true,stall:0,stopFor:0,noTicket:0,paceCheck:worldTime+4,hurried:c===driver,fast:c===driver?1.25:0})
 }
 reel.follow=driver
}
function townCamera(){
 const t=reel.time,id=reel.shot,ratio=W/H,mobile=innerWidth<=innerHeight,aim=mobile?.50:cl(.65+ratio*.05,.704,.74);
 const cast=j=>walkers.find(a=>a.prom?.group===j&&!a.prom?.index);
 const look=(at,yaw,y,pitch,len,focal,xP=aim)=>{
  const center=localPoint({...at,a:yaw},-(xP-.5)*ratio*len/(focal*.5),0);camera({...center,y},yaw,pitch,len,focal);camYaw=yaw;
  p.x=at.x;p.z=at.z;p.a=yaw
 };
 const couple=(n,yaw,y,pitch,depth,field,offset=aim)=>{let w=cast(n),b=walkers[w.wid+1];look({x:(w.x+b.x)/2,z:(w.z+b.z)/2},yaw,y,pitch,depth,Math.min(field,ratio*(mobile?3.43:1.88)),offset)};
 if(id===0){
  const sweep=Math.max(0,Math.min(1,(t-12)/11)),d=sweep*sweep*(3-2*sweep);
  couple(0,-1.837+.049*sin(t*.195)-.084*d,(mobile?1.037:1.108)+1.12*d,.039+.122*d,4.28+sin(t*.183)*.138+4.3*d,2.37-.34*d,aim-(mobile?0:.028*d));
 }else if(id===1){
  const v=reel.follow||L.bank,a=streetStops.find(s=>s.driver===v),stopped=a?.o&&!a.o.emerging;
  const zoom=cl((t-7)*.18,0,1);let x=v.x-(1-zoom)*3,z=v.z-.73;
  if(stopped){x=mix(x,a.o.x,.31);z=mix(z,a.o.z,.32)}
  look({x,z},2.51+sin(t*.221)*.25,1.31-.49*zoom,.37-.21*zoom,(14.4-8.38*zoom)*(mobile?1.5:1),1.97,mobile?.5:.698)
 }else if(id===2)couple(1,-.19+.35*sin(t*.17),1.01,.047,5.1+cos(t*.24)*.55,2.21);
 else if(id===3)couple(3,.14+.27*sin(t*.15),1.68,.015,12.7-t*.386,1.71);
 else if(id===4)couple(2,-.18+.44*sin(t*.153),1.36,.089,6.5+1.7*cos(t*.23),2.01);
 else look({x:L.kitePark.x,z:L.kitePark.z-11},-2.75-.027*t,6.05,.004,27.6-t*.39,1.65,mobile?.51:.68)
}
function gradeSky(state){
 const neon=G.h>=18.45;farPlane=glReady?282:109;
 if(neon){lit=[.9,.746,.977];fog=[.307,.19,.371];night=.78}
 else if(state.sunset>.32){lit=[1.095,.842,.789];fog=[.96,.513,.421];night=.29}
 else {lit=[1,.986,.99];fog=[.72,.855,.936]}
}
function warmEdges(start){
 const dir=reel.shot===2?.26:.36;
 for(let i=start;i<verts.length;i+=21){
  const x=verts[i+7]-verts[i],y=verts[i+8]-verts[i+1],z=verts[i+9]-verts[i+2],u=verts[i+14]-verts[i],v=verts[i+15]-verts[i+1],w=verts[i+16]-verts[i+2];
  let a=y*w-z*v,b=z*u-x*w,c=x*v-y*u,inv=1/Math.sqrt(a*a+b*b+c*c+1e-12);
  if(a*CAM.F[0]+b*CAM.F[1]+c*CAM.F[2]>0)inv=-inv;
  const rim=cl(((a*-CAM.R[0]-c*CAM.R[2])*.83+b*.76)*inv-.11,0,1)*dir,shade=cl((.82-verts[i+1])*.13,0,.12);
  for(let j=i+3;j<i+21;j+=7){verts[j]=verts[j]*(1-shade)+rim+.017;verts[j+1]=verts[j+1]*(1-shade)+rim*.62;verts[j+2]=verts[j+2]*(1-shade)+rim*.22+.035}
 }
}
function sunsetSky(state){
 const g=sky2,hr=G.h,t=worldTime,top=H*.5-Math.tan(CAM.b)*CAM.scale;
 if(top<=0||hr>19.22||state.sunset<.32)return;
 const nightOut=hr>18.45,angle=hr<12?1.74:-1.793,delta=ad(CAM.a,angle);
 const x=W/2+Math.tan(delta)*CAM.scale,y=top-H*(.157+(17.44-hr)*.036*(hr>12?1:0)),r=Math.min(W,H)*.074;
 const gradient=g.createLinearGradient(0,0,0,Math.max(top,12));
 const colors=nightOut?['#171634','#433067','#924671','#fe895b']:['#342048','#aa435f','#ff7f43','#ffd18a'];
 for(let i=0;i<4;i++)gradient.addColorStop([0,.38,.739,1][i],colors[i]);g.fillStyle=gradient;g.fillRect(0,0,W,top+1);
 const glow=(x,y,size,color)=>{const c=g.createRadialGradient(x,y,0,x,y,size);c.addColorStop(0,color);c.addColorStop(1,'#ff8b3100');g.fillStyle=c;g.fillRect(x-size,y-size,size*2,size*2)};
 if(abs(delta)<1.5){glow(x,y,r*5.4,'#ffae42cc');glow(x,y,r*2.7,'#ffb33ce0')}
 const rngSky=rng(293);for(let n=0;n<36;n++){
  const x0=mod(rngSky(-W*.08,W*1.6)+t*.97-CAM.a*110,W*1.36)-W*.18,yy=top*rngSky(.082,.92),ww=H*rngSky(.057,.373),ht=H*rngSky(.0013,.012);
  g.fillStyle=n%3?'rgba(246,102,87,.255)':'rgba(255,176,96,.334)';g.beginPath();g.moveTo(x0,yy);for(let j=0;j<15;j++)g.lineTo(x0+ww*j/15,yy-Math.sin(j*PI/15)*ht*rngSky(.4,1.44));g.lineTo(x0+ww,yy-ht*.4);g.closePath();g.fill()
 }
 if(abs(delta)<1.5&&!nightOut){glow(x,y,r*1.36,'#fff386');g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle='#fff3c1';g.fill()}
 g.lineCap='round';g.lineWidth=Math.max(H*.0019,1);g.strokeStyle='#32233dba';
 for(let i=0;i<6;i++){let xx=mod(W*(.43+.04*i)+t*9+H*.03*sin(i*4),W+20),yy=top*(.27+.071*cos(i*1.92))+.004*H*sin(t+4*i),s=H*(.004+sin(t*4+i)*.003);g.beginPath();g.moveTo(xx-H*.007,yy-s);g.quadraticCurveTo(xx-H*.003,yy-s,xx,yy);g.quadraticCurveTo(xx+H*.003,yy-s,xx+H*.007,yy-s);g.stroke()}
}
function lensLight(state){
 const film=$('ambient-light'),g=film.getContext('2d');g.setTransform(film.width/W,0,0,film.height/H,0,0);g.clearRect(0,0,W,H);
 let shade=g.createRadialGradient(W*.63,H*.38,H*.13,W*.59,H*.45,Math.max(W,H)*.71);shade.addColorStop(0,'#30122600');shade.addColorStop(1,'#0c10266b');g.fillStyle=shade;g.fillRect(0,0,W,H);
 if(reel.shot===0){
  const x=W/2+Math.tan(ad(CAM.a,-1.793))*CAM.scale,y=H*(.5-.157)-Math.tan(CAM.b)*CAM.scale;
  const sun=g.createRadialGradient(x,y,H*.044,x,y,H*.48);sun.addColorStop(0,'#ffd75c65');sun.addColorStop(.49,'#f9863e21');sun.addColorStop(1,'#ff863600');g.fillStyle=sun;g.fillRect(0,0,W,H)
 }
 if(night>.28){for(let l of cityLamps){if(dist(p,l)>69)continue;const q=project(l.x,5.7,l.z);if(!q||q.d<2)continue;let r=Math.min(H*.12,1.94*CAM.scale/q.d);const c=g.createRadialGradient(q.x,q.y,0,q.x,q.y,r);c.addColorStop(0,'#ffc76f97');c.addColorStop(1,'#ff803c00');g.fillStyle=c;g.fillRect(q.x-r,q.y-r,r*2,r*2)}}
}
function cityFilm(ts){
 const el=$('cinema'),w=el.clientWidth,h=el.clientHeight,cv=renderCanvas(),lens=$('ambient-light');if(!w||!h)return;
 if(!reel.dirty&&w===W&&h===H&&cv.parentNode===el&&(reel.hold||ui.length||ts-reel.stamp<(glReady?37:94)))return;
 let dt=!reel.hold&&!ui.length&&reel.stamp?cl((ts-reel.stamp)/1000,0,.156):0;
 watching=true;
 try{
  if(!reel.town){cameraTown();dt=0}else{G=reel.town;p=main()}
  if(cv.parentNode!==el||sky.parentNode!==el){el.insertBefore(sky,lens);el.insertBefore(cv,lens)}
  W=w;H=h;const density=Math.min(1.82,Math.max(.68,1800/W),Math.max(1.06,devicePixelRatio||1)*opt.quality);
  for(const c of [sky,cv,lens])if(c.width!==Math.round(W*density)||c.height!==Math.round(H*density)){c.width=Math.round(W*density);c.height=Math.round(H*density)}
  reel.stamp=ts;reel.time+=dt;
  if(reel.time>screenings[reel.shot][1])cutScene(reel.shot+1);
  if(reel.cut){reel.cut=false;if(reel.shot===1)stageBeat();G.h=screenings[reel.shot][2];syncNPCs(true)}
  reel.dirty=false;townCamera();
  while(dt>0){const step=Math.min(dt,.055);dt-=step;worldTime+=step;G.h+=step/122;trafficTick(step);walkerTick(step);roadsideTick(step);residentMotion(step)}
  drawWorld();const fade=screenings[reel.shot][1]-reel.time;el.style.opacity=!reel.hold&&fade<.37?cl(fade/.37,.07,1):1
 }finally{watching=false;G=null;p=null}
}
