// A lightweight, isolated street simulation. Render the same people, gestures,
// clothing and traffic as the city, without creating a player, clock or save.
const screenings=[['Sunset Boulevard',23],['City Hall',20],['Midnight Diner',22]];
const reel={shot:0,time:0,stamp:0,last:0,round:0,hold:matchMedia('(prefers-reduced-motion: reduce)').matches,dirty:true,cast:[]};
function returnCanvas(){const c=renderCanvas();if(c.parentElement!==$('stage'))$('stage').insertBefore(c,ink)}
function filmPerson(gender,look,hair,colors,extra={}){
 const [skin,shirt,pants,hue,accent='#f8ae4a']=colors;
 const f=profile({gender,look,hair,shades:false,body:gender==='woman'?1:3,expression:1,eyes:2,pal:{skin,shirt,pants,hair:hue,eyes:'#4c352e',accent,shoes:'#302233'},...extra});
 f.onFilm=true;return f
}
function cutScene(id){
 reel.shot=mod(id,screenings.length);reel.time=0;reel.last=0;reel.dirty=true;reel.cast=[];reel.round++;
 for(const [i,img] of [...$('cinema').querySelectorAll('img')].entries())img.hidden=i!==reel.shot;
 $('live-place').textContent=screenings[reel.shot][0];$('cinema').style.opacity='1'
}
function reelControls(){
 const b=$('live-toggle'),label=(reel.hold?'Play':'Pause')+' city scenes';b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML=`<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="${reel.hold?'M6 4l14 8-14 8z':'M5 4h5v16H5zM14 4h5v16h-5z'}"/></svg>`;
 $('spectator').classList.toggle('paused',reel.hold);$('spectator').querySelector('.live-mark span').textContent=reel.hold?'Paused':'Live'
}
$('live-toggle').onclick=()=>{reel.hold=!reel.hold;reel.stamp=0;$('cinema').style.opacity=1;reelControls()};
$('live-next').onclick=()=>cutScene(reel.shot+1);reelControls();
function makeCast(){
 const rows=[
  [filmPerson('woman',42,20,['#d6946a','#e64031','#bb2730','#371f29','#ffc462'],{jewel:2,wrist:3,shoes:8,lip:3,makeup:2,height:.947,gesture:'open',personality:[7,9,5,8,8]}),filmPerson('man',49,22,['#be7852','#1f3851','#222137','#271a27','#f47e32'],{height:1.048,beard:3,shades:true,wrist:1,size:59,gesture:'steady'})],
  [filmPerson('woman',43,18,['#935135','#19737e','#25354c','#231e27','#ffe1b2'],{height:1.01,jewel:9,shoes:7,body:5,gesture:'open'}),filmPerson('man',34,27,['#bd7450','#3d405a','#262941','#201621','#ea9851'],{height:.989,shades:false,wrist:1,gesture:'subtle'})],
  [filmPerson('man',59,10,['#cb835f','#973446','#252f54','#32192c','#ffde9a'],{height:.993,wrist:2,gesture:'quick'}),filmPerson('woman',50,29,['#a86544','#ffac45','#932b53','#211829','#e55369'],{height:.963,jewel:2,shoes:3,gesture:'open',expression:7})]
 ];
 const [a,b]=rows[reel.shot];reel.cast=[a,b];reel.phase='hello';reel.wait=1.52;reel.who=0;reel.event=0;reel.cue=0;reel.flash=0;reel.amused=0;
 reel.people=Array.from({length:7},(_,i)=>filmPerson(i%2?'woman':'man',[33,36,14,39,0,24,6][i],[3,15,27,20,1,7,22][i],['#b77850',['#449989','#f3ac47','#e9dbce','#e44b68','#273859','#ed8343','#3c4454'][i],'#322635','#211827']));
 reel.cars=[16,9,14,10,5,1].map((n,i)=>Object.assign(makeCar(970+i,n,0,0,PI/2,['#176675','#ffb944','#ecddd6','#9f333b','#345679','#685b81'][i]),{onFilm:true}));
 if(reel.shot===2){reel.cars[0].type=9;reel.cars[0].col='#ffab31';reel.cars[1].type=6;reel.cars[1].col='#474660'}
}
function filmBehaviors(dt){
 const r=reel,t=r.time;r.wait-=dt;r.amused=Math.max(0,r.amused-dt);r.flash=Math.max(0,r.flash-dt*4.2);
 if(r.wait<0){
  const last=r.phase;r.who=1-r.who;r.event++;
  if(last==='hello')r.phase='talk';else if(last==='photo'){r.phase='laugh';r.flash=1}
  else if(r.event===3)r.phase=['photo','offer','music'][r.shot];else if(last==='laugh')r.phase='talk';
  else if(last==='offer'||last==='music'||r.event%4===2)r.phase='laugh';else r.phase=Math.random()<.21?'photo':'talk';
  r.wait={photo:2.25,talk:2.45,laugh:1.67,music:3.7,offer:2.8}[r.phase]+Math.random()*.41;
  if(r.phase==='laugh')r.amused=2.2
 }
 if(r.phase==='hello')return ['wave',t>.55?'wave':''];
 if(r.phase==='music')return ['dance',r.wait<3.1?'dance':'laugh'];
 if(r.phase==='offer')return r.wait>1.36?['paper','accept']:['accept','paper'];
 if(r.phase==='laugh')return ['laugh',r.wait<1.35?'laugh':'talk'];
 if(r.phase==='photo')return r.who?['wave','photo']:['photo','wave'];
 const act=['',''];act[r.who]='talk';if(r.wait<.59)act[1-r.who]='talk';return act
}
function filmShadow(g,x,z,length,height,alpha,slope=0){
 const q=project(x,0,z);if(!q)return;const k=CAM.scale/q.d;
 g.save();g.translate(q.x,q.y);g.rotate(slope);g.scale(k*length,k*height);const c=g.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,'rgba(17,10,30,'+alpha+')');c.addColorStop(.58,'rgba(20,10,28,'+alpha*.64+')');c.addColorStop(1,'rgba(22,11,28,0)');g.fillStyle=c;g.fillRect(-1,-1,2,2);g.restore()
}
function filmRoad(g,x,z,i,angle,brake=false){
 const c=reel.cars[i];Object.assign(c,{x,z,a:angle,braking:brake});const d=CAR[c.type],v=project(x,0,z),k=CAM.scale/v.d;
 if(v.x<-3*k||v.x>W+k*3)return;
 filmShadow(g,x,z,d.l*.72,.28,.96);filmShadow(g,x,z,d.l*.54,.125,.84);vehicle(c);
 tr(x,z,c.a);for(const s of [-1,1]){
  const tint=reel.shot===2?'#fa6189':'#ffab6b';box(s*d.w*.48,.771,.032,.018,.022,d.l*.84,tint,.35);
  if(i===0){box(s*d.w*.47,.361,.09,.02,.069,d.l*.72,'#161626');box(s*d.w*.477,.421,.058,.016,.021,d.l*.75,'#dfb689');}
  if(!reel.shot||reel.shot===2){const spot=pt(s*d.w*.32,.64,-d.l*.505),h=project(...spot),radius=k*.57;if(!h)continue;let glow=g.createRadialGradient(h.x,h.y,1,h.x,h.y,radius);glow.addColorStop(0,'#ffeda6d9');glow.addColorStop(1,'#ffad4400');g.fillStyle=glow;g.fillRect(h.x-radius,h.y-radius,radius*2,radius*2)}
 }tr()
}
function filmLighting(){
 if(!glReady)return;
 const dusk=reel.shot===0,neon=reel.shot===2;
 // Accentuate the silhouettes facing the evening sun and neon signs.
 for(let i=0;i<verts.length;i+=21){
  const x=verts[i+7]-verts[i],y=verts[i+8]-verts[i+1],z=verts[i+9]-verts[i+2],u=verts[i+14]-verts[i],v=verts[i+15]-verts[i+1],w=verts[i+16]-verts[i+2];
  let a=y*w-z*v,b=z*u-x*w,c=x*v-y*u,inv=1/Math.sqrt(a*a+b*b+c*c+1e-12);if(c<0)inv=-inv;
  const rim=cl((-a*.8+b*.74-c*.28)*inv,0,1),shade=cl((.92-verts[i+1])*.16,0,.14),light=neon?.23:dusk?.35:.17;
  for(let j=i+3;j<i+21;j+=7){const mix=1-shade;verts[j]=verts[j]*mix+light*rim+.025;verts[j+1]=verts[j+1]*mix+rim*(neon?.027:light*.58);verts[j+2]=verts[j+2]*mix+rim*(neon?.2:light*.22)+.048}
 }
}
function filmSky(g,t){
 const day=reel.shot===1;
 if(reel.shot!==2){
  g.strokeStyle=day?'#263a54b0':'#231526ce';g.lineWidth=Math.max(1,H*.0016);g.lineCap='round';
  for(let i=0;i<6;i++){
   const x=W*(.48+i*.025+t*.011),y=H*((day?.12:.165)+sin(i*3.85)*.019+sin(.7*t+i)*.0055),h=H*.0036*(1.3+sin(t*4.5+i));g.beginPath();g.moveTo(x-H*.006,y-h);g.quadraticCurveTo(x-H*.002,y-h,x,y);g.quadraticCurveTo(x+H*.003,y-h,x+H*.006,y-h*.9);g.stroke()
  }
  if(!day){for(let i=0;i<55;i++){const x=W*(.536+.066*sin(i*11.2+t*.1)),y=H*(.428+.084*(i/56));g.fillStyle='rgba(255,218,141,'+(.24+.22*sin(i+4*t))+')';g.fillRect(x,y,H*(.003+.007*(1+sin(i))),1.5)}}
 }
}
function cityFilm(ts){
 const el=$('cinema'),cv=renderCanvas(),ground=$('ambient-light'),w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
 if(reel.last===w+':'+h&&cv.parentNode===el&&!reel.dirty&&(ui.length||reel.hold||ts-reel.stamp<(glReady?32:75)))return;
 const dt=reel.stamp&&!ui.length&&!reel.hold?cl((ts-reel.stamp)/1000,0,.12):0;reel.stamp=ts;reel.dirty=false;reel.time+=dt;
 if(reel.time>=screenings[reel.shot][1])cutScene(reel.shot+1);
 if(!reel.cast.length)makeCast();const t=reel.time,shot=reel.shot,day=shot===1,nightOut=shot===2,miniature=innerHeight>=innerWidth;
 if(cv.parentElement!==el)el.appendChild(cv);W=w;H=h;reel.last=w+':'+h;
 const density=cl((devicePixelRatio||1)*1.32,.97,Math.min(2.2,2180/W));
 for(const c of [ground,cv]){if(c.width!==Math.round(W*density)||c.height!==Math.round(H*density)){c.width=Math.round(W*density);c.height=Math.round(H*density)}}
 const g=ground.getContext('2d');g.setTransform(density,0,0,density,0,0);g.clearRect(0,0,W,H);
 const fade=Math.min(t,screenings[shot][1]-t);el.style.opacity=!reel.hold&&fade<.34&&reel.round?cl(fade/.34,0,1):1;
 const sweep=sin(t*.22+shot),ratio=W/H;
 el.querySelector('img:not([hidden])').style.transform=`translateX(${sweep*-.75}%) scale(1.02)`;
 const field=miniature?Math.min(2.57,3.17*ratio):Math.min(2.57,ratio*1.9),horizon=day?.414:.393,eye=miniature?cl(1.38+(825-innerHeight)*.0013,1.36,1.71):1.4;
 const aim=miniature?.497:.736,depth=(miniature?4.02:4.22)+sweep*.145;
 const centerX=(aim-.5)*ratio*depth/(field*.5),drift=.065*sweep;
 camera({x:drift,y:eye,z:0},0,Math.atan((1-2*horizon)/field),0,field);
 lit=day?[1.09,1.04,.99]:nightOut?[1.02,.90,1.12]:[1.12,.942,.88];night=nightOut?.64:.11;fog=day?[.82,.89,.91]:nightOut?[.25,.15,.34]:[.92,.45,.34];farPlane=48;
 filmSky(g,t);
 if(!day){
  for(let i=1;i<5;i++){const dir=i%2?1:-1,z=dir===1?-9.04:-7.01,x=dir*(mod(11*i+(t*.85+shot)*(.4*i+3.7),39)-19.5);filmRoad(g,x,z,i,dir*PI/2)}
  const away=Math.max(0,t-16.8);filmRoad(g,centerX-.42+(nightOut?1:-1)*away*away*.73,-5.71-away*.1,0,(nightOut?1:-1)*(1.86-Math.min(.26,away*.16)),nightOut&&t>14&&away===0)
 }
 for(let i=0;i<(day?7:4);i++){
  const dir=i%2?1:-1,z=day?-7.48-i*1.24:nightOut?-12.9:-12.2,x=dir*(mod(i*8.39+t*(.87+.084*i),33)-16.5),v=project(x,0,z);if(!v||v.x<-.15*W||v.x>W*1.15)continue;
  const react=abs(x-centerX)<3.1&&(day?reel.amused>0:reel.phase==='music'||reel.flash>0);
  filmShadow(g,x,z,.46,.10,.76);humanoid(reel.people[i],x,z,react?PI:dir*PI/2,t*7.31+i,react?.4:.72,0,1,react?'wave':'',!day)
 }
 const acts=filmBehaviors(dt);
 for(let i=0;i<2;i++){
  const s=i?1:-1,act=acts[i],turn=act==='talk'?.13:act==='photo'?.26:reel.phase==='offer'?.69:act==='laugh'?-.084:0;
  const facing=reel.facing??=[0,0];facing[i]=mix(facing[i],turn,cl(dt*4,0,1));
  const x=centerX+s*(miniature?.575:.643)+sin(t*.88+i)*.019,z=-depth+(i?.053:-.17),f=reel.cast[i],ang=PI+s*(.77+.087*sin(t*1.2+i)+facing[i]);
  filmShadow(g,x+.12,z,.63,.094,.79);filmShadow(g,x+.68,z,1.22,.149,.43,.17);
  const pose=act==='photo'?{u:cl(1-reel.wait/2.7,0,.81),t,ease:1,tilt:.072,roll:0,bend:0,drop:0,action:'photo'}:null;
  humanoid(f,x,z,ang,t*3,0,0,1,act||(reel.amused?'laugh':''),false,pose)
 }
 filmLighting();renderMeshes([finishMesh(true)]);ground.style.filter=reel.flash?'brightness('+(1+reel.flash)+')':''
}
