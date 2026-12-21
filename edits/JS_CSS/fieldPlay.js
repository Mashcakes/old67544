function arenaTrees(x,z){let n=-1;return ()=>{n++;return n<11?[x+(n-5)*7.25,z-38-2*cos(n*3)]:[x+(n%2?39:-39),z-21+Math.floor((n-11)/2)*12]}}
function iceGardens(x,z){
 tr(x,z-12);flat(0,.048,0,56,32,'#59748a');flat(0,.064,0,50,25,'#d8eef2');
 for(const s of [-1,1]){
  flat(7*s,.073,0,.27,24.8,'#4386c2');flat(22*s,.074,0,.12,24.8,'#bb5c5b');
  for(const end of [-1,1]){ring(16*s,.078,7*end,3.23,.125,'#c9716c',26);disc(16*s,.079,7*end,.22,.22,'#a54d61',10)}
  for(let i=-10;i<11;i++)if(abs(i)>1){box(i*2.35,.065,s*12.62,2.35,.85,.23,'#f4f6fb');box(i*2.35,.915,s*12.62,2.36,.12,.27,'#274879');propBounds(i*2.35,s*12.62,2.35,.22,1.04)}
  for(const k of [-1,1]){box(22*s,.07,k*2,.16,1.42,.17,'#e4443d');link([22*s,1.44,k*2],[23.4*s,.12,1.82*k],.046,'#de554f')}
  box(22*s,1.43,0,.17,.15,4.16,'#e4443d');for(let n=-4;n<=4;n++)link([22*s,1.45,n*.5],[23.42*s,.12,n*.46],.033,'#78939e');
  box(s*25,.065,0,.25,.86,25.4,'#f0f4fb');box(s*25,.928,0,.29,.11,25.4,'#305082');propBounds(s*25,0,.25,25.4,1.05);
  if(s<0)for(let i=0;i<4;i++){box(0,.05,-15.1-i,30,.49*(i+1),1.16,i===3?'#f8c671':'#3f5f84');propBounds(0,-15.1-i,30,1,.5*(i+1))}
  box(30*s,0,-12,.32,10,.32,'#56738b');box(30*s,9.78,-12,2.48,.9,.67,'#faf2c1',.95);propBounds(30*s,-12,.36,.36,10)
 }
 flat(0,.081,0,.22,25,'#cf6164');ring(0,.086,0,4,.137,'#447194',28);disc(0,.085,0,1.96,1.96,'#4e8396',20);
 box(0,2,-19.1,25,2,.5,'#193663');facadeType(0,3.06,-18.81,'MONARCH ICE',20,1.1,'#e2f2ff',.96);tr();flat(x,.038,z+9,9,17,'#abaa9f')
}
function iceMap(g,s){const l=L.icePark;g.save();g.translate(l.x,l.z);g.fillStyle='#95b7c7';g.fillRect(-25,-12.5,50,25);g.strokeStyle='#ba5d61';g.lineWidth=Math.max(.5,1/s);g.beginPath();g.moveTo(0,-12.5);g.lineTo(0,12.5);g.stroke();g.strokeStyle='#345795';g.beginPath();g.arc(0,0,4,0,TAU);g.stroke();g.restore()}
function leagueCast(f,personal){
 const d=leagueDefs[f.id],r=rng(f.seed+92994),team=[];
 for(let side=0;side<2;side++){
  const members=[];
  for(let i=0;i<d.count;i++){
   const gender=r()<.5?'man':'woman',base=personal&&!side&&!i?p.f:personal&&G.uni?.team===f.id&&i===1&&!side?studentList().find(a=>a!==p&&!unavailable(a))?.f:null;
   const face=base||profile({name:pickSeed(r,firstNames[gender])+' '+pickSeed(r,familyNames),gender,age:Math.floor(r(19,32)),hair:pickSeed(r,[0,2,5,12,18,20,22]),height:r(.91,1.05),pal:{skin:pickSeed(r,swatches.skin),hair:pickSeed(r,swatches.hair)}});
   const own=personal&&!side&&!i;
   members.push({...face,look:f.id==='diamonds'||f.id==='icePark'?60:61,shades:false,pal:{...face.pal,shirt:own?'#ffbf48':side?'#235db2':'#d95631',pants:side?'#e8edf4':'#282d4b',accent:side?'#8ee5fa':'#ffe1a7',shoes:f.id==='icePark'?'#1c2530':'#fdf7e7'}})
  }
  team.push(members)
 }
 return team
}
function leagueInTown(id){
 if(!G?.league||!leagueDefs[id]||p.lot||dist(p,L[id])>95||fieldStep()?.live.field===id)return false;
 return gamePhase(dayFixture(id))==='live'
}
function leagueScenery(){
 for(const id of leagueIds){if(!leagueInTown(id)||!visible(L[id],48))continue;
  const f=dayFixture(id);f.cast??=leagueCast(f,false);const frame=broadcastSlice(f);drawLeagueTeams(frame,f.cast,false,0,0)
 }
}
function fieldReel(id,look,t,mobile){
 const hockey=id===8,f=dayFixture(hockey?'icePark':'flagField'),s=broadcastSlice(f),frame=sportFrame(s);
 const player=frame.teams[s.play.side][0],ball=frame.ball,origin=L[f.id],x=hockey?ball.x*.76+origin.x*.24:mix(player.x,ball.x,.61),z=hockey?ball.z*.52+origin.z*.48:mix(player.z,ball.z,.73);
 const a=reel.liveLens??={x,z,at:worldTime};
 const k=1-Math.exp(-3*Math.max(0,worldTime-a.at));a.x=mix(a.x,x,k);a.z=mix(a.z,z,k);a.at=worldTime;
 look(a,(hockey?.08:PI/2)+.105*sin(t*.16),1.08,hockey?.39:.51,mobile?24:18,1.72,mobile?.51:.674)
}
function worldField(id,u,v,y=0){
 const l=L[id];if(id==='flagField')return {x:l.x-v,z:l.z+u,y};
 return {x:l.x+u,z:l.z+v-(id==='diamonds'?13:0),y}
}
function drawLeagueTeams(s,cast,personal,ux,uz){
 const id=s.f.id,ice=id==='icePark',base=id==='diamonds',t=s.beat,{ball,teams,ringTarget}=sportFrame(s,ux,uz);
 if(glReady)cheeringFans(s);
 tr();
 if(id==='flagField'&&personal&&t<.42){const l=L.flagField;for(const [u,col] of [[s.play.at,'#6bc8fb'],[s.play.target,'#feda54']])flat(l.x,.067,l.z+s.play.dir*(u-40)*.834,41.85,.135,col)}
 for(let side=0;side<2;side++)for(let i=0;i<s.d.count;i++){
  const a=teams[side][i];if(!a)continue;
  const friend=personal&&!i&&!side,yaw=a.yaw??angle(a,ball);
  humanoid(cast[side][i],a.x,a.z,yaw,t*(base?26:ice?17:37)+i*2.16,a.gait,a.y,1,a.pose,!friend);
  tr(a.x,a.z,yaw);
  if(base&&!i&&side===s.play.side&&t<.48){
   const swing=s.pitch.label==='Walk'?0:easeBody(portion(t,.315,.471)),u=swing*PI-.92;
   link([.04,1.27,-.23],[.04-.86*sin(u),1.22+.69*cos(u+.69),-.28-.69*cos(u)],.033,'#e7ae60',.079,7)
  }
  if(id==='flagField')for(const k of [-1,1])box(k*.249,.79,.085,.057,.306,.112,'#ffeb5c');
  if(ice){link([.24,1.12,-.15],[.57,.15,-.93],.029,'#29374c');box(.36,.132,-.94,.5,.101,.064,'#28354c');for(const k of [-1,1])box(k*.13,.063,0,.044,.083,.34,'#8699a8')}
  if(friend){ring(0,.123,0,.61,.087,'#ffed9f',22,.92);cylinder(0,2.32,0,.037,.224,'#ffda54',5,.15,.93)}
 }
 tr();if(personal&&ringTarget&&s.u<callBy(s.f))ring(ringTarget.x,.12,ringTarget.z,.54,.058,'#9ef8ec',17,.79);
 const {x,y,z}=ball;
 if(ice)oval(x,y,z,.163,.054,.163,'#141a27',10);else if(id==='flagField'){oval(x,y,z,.137,.137,.249,'#934323',9);box(x,y+.12,z,.043,.03,.14,'#ffeddf')}
 else if(id==='court'){oval(x,y,z,.195,.195,.195,'#ef792d',10);ring(x,y,z,.196,.024,'#402220',12,0)}else if(base)oval(x,y,z,.124,.124,.124,'#fff5e6',9,.28);
 else{oval(x,y,z,.19,.19,.19,'#fff5e6',10);for(let i=0;i<5;i++){const a=t*31+i*TAU/5;oval(x+.143*sin(a),y+.144*cos(a),z+.062,.066,.066,.066,'#242739',6)}}
 disc(x,.098,z,.17,.15,'#47545c',9);tr()
}
function cheeringFans(s){
 const l=L[s.f.id],r=rng(s.f.seed+9186),park=s.f.id==='diamonds'||s.f.id==='flagField',hockey=l===L.icePark,basket=l===L.court;
 const fanColors=['#4589ba','#ff8b55','#f3dba4','#ca5390','#adcad1','#354664','#8bbe9b'];
 for(const side of [-1,1]){
  if(hockey&&side>0)continue;
  const count=park?15:hockey?18:basket?7:12;
  for(let row=0;row<3;row++)for(let j=0;j<count;j++){
   if(r()<(s.f.mode==='practice'?.81:.31))continue;
   const delta=(j-(count-1)/2)*1.43+r(-.14,.14),step=park?30+row*1.26:hockey?15.1+row:(basket?11.2:13.8)+row*1.06;
   const x=l.x+(park?step*side:delta),z=l.z+(park?delta:step*side)-(l===L.diamonds?13:0),y=park?.74+row*.61:hockey?.54+row*.49:(basket?.44:.52)*(1+row);
   const shirt=pickSeed(r,fanColors),skin=pickSeed(r,swatches.skin),hair=pickSeed(r,swatches.hair);
   const cheer=s.beat>.73&&(s.pitch?s.pitch.runs>(s.play.swings[s.bat-1]?.runs||0):s.play.points>0)||sin(worldTime*1.41+delta+row)>.91;
   tr(x,z,park?-side*PI/2:side<0?PI:0);box(0,y,0,.48,.59,.32,shirt);box(0,y+.58,0,.31,.34,.29,skin);box(0,y+.84,.032,.33,.128,.28,hair);
   for(const k of [-1,1]){box(k*.125,y-.02,-.14,.185,.19,.51,'#31425c');box(k*.125,y-.28,-.35,.16,.36,.154,'#3e5063');if(cheer)box(k*.325,y+.37,.008,.13,.46+.13*sin(worldTime*6+j),.16,shirt)}
  }
 }
 tr()
}
function matchScreen(m){
 const s=m.slice||phaseAt(m.f,0),id=m.f.id,[width]=s.d.area,center=worldField(id,0,0),{teams,ball}=sportFrame(s,m.ux,m.uz),runner=teams[0][0],target=m.track||!m.playing?ball:{x:mix(runner.x,ball.x,.43),z:mix(runner.z,ball.z,.43)};
 const factor=m.track?.91:id==='flagField'?.78:.36,yaw=id==='flagField'?PI/2:0,scale=Math.max(1,1.05*H/W),length=cl((m.track?14.5:Math.max(21,width*1.12))*scale,11.3,69);
 // Center the play in the unobscured field above the call sheet. Keep
 // home plate in view in wide mode even on the pitcher's turn.
 const rise=length*cl((m.playing?.092:.057)*690/H,.045,.16);
 const x=mix(center.x,target.x,factor)-sin(yaw)*rise,z=id==='diamonds'&&!m.track?center.z+6.35+rise+cl((ball.z-center.z)*.118,-3.8,1.55):mix(center.z,target.z,factor)+cos(yaw)*rise;
 const speed=1-Math.exp(-Math.min(.09,Math.max(0,worldTime-(m.stamp??worldTime)))*(m.track?10:6.4));
 m.stamp=worldTime;m.x=mix(m.x??x,x,speed);m.z=mix(m.z??z,z,speed);
 camera({x:m.x,y:.74,z:m.z},yaw+.045,m.track?.515:cl(.78+.1*(scale-1),.78,1.08),length,1.6);
 const state=lightState();if(night>.27){lit=lit.map(v=>Math.max(.82,v));night=.28}
 drawSky(state);const meshes=chunks.filter(z=>z.always||visible(z,83)).map(z=>z.m);
 markers=[];drawLeagueTeams(s,m.actors,m.playing,m.ux,m.uz);
 meshes.push(finishMesh(true));renderMeshes(meshes);ink2.clearRect(0,0,W,H)
}