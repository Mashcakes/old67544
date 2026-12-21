function lineCheck102(q){
 const v=q.live,venue=p.lot,club=L[venue]?.template==='club',session=venue==='airwave',theater=venue==='theater';
 if(!venue||!v.onStage&&!v.rehearsal102&&!session)return false;
 const coordinates=club?[[5,5],[6,5]]:session?[[4,3],[5,3]]:theater?[[5,1],[6,1]]:[[5,3],[4,3],[6,3],[3,4],[4,5],[6,5],[7,4]];
 for(const [i,j] of coordinates){
  const end={k:'rug',i,j,r:0},u=cellCenter(i,j),x=u.x,z=club?.12:theater?u.z-.29:u.z;
  const yaw=PI,y=club?.182:theater?.19:.042;
  if(!roomPath(p,end,end)||!club&&(indoorBlocked(x,z,.37)||indoorBlocked(x,z+.45,.26)||[-.54,.54].some(k=>indoorBlocked(x+k,z+.5,.19))))continue;
  q.floor102={x,z,a:yaw,y,end,club,session,theater};return true
 }
 return false
}
function liveTime102(song,time){
 return {pulse:time*song.bpm*TAU/60,vocal:!!song?.studio98?.sing103?.mode,amount:.5+.5*sin(time*13.7)}
}
function playPose102(a,q){
 const v=q.live,f=q.floor102,t=q.elapsed+(v.idle||0),u=q.elapsed/q.total,d=Math.min(q.elapsed,q.total-q.elapsed),motion=liveTime102(v.gig49,t);
 const ease=easeBody(d/(f.club?1.04:.71)),step=f.club?sin(ease*PI)*.45:0,pulse=motion.pulse,keys=!motion.vocal;
 const x=f.x+(keys?0:.239*sin(pulse*.236)+.043*sin(pulse*.56)),z=f.z+(keys?0:.073*sin(pulse*.497));
 const target=PI+(keys?0:.176*sin(pulse*.184)),lift=.32+.68*easeBody(portion(d,.43,1.2))*(motion.words||!motion.pos?1:.36),tap=sin(pulse);
 return {x:mix(a.x,x,ease),z:mix(a.z,z,ease),a:a.a+ad(a.a,target)*ease,y:f.y*ease,drop:-.011*(1+tap)*ease,bend:0,tilt:ease*(keys?.057+.027*tap:.023+.038*tap),roll:ease*(keys?.009:.046)*sin(pulse*.5),move:step,kind:'set102',u,t,ease,action:'set102',band101:keys?'keys':'mic',pulse101:pulse,lift101:lift,songMouth:keys?0:motion.amount*lift}
}
function offStage102(a){
 const q=p?.q?.[0],f=q?.floor102;if(!f||!q.elapsed||!p.lot||a.lot&&a.lot!==p.lot)return false;
 // Avoid a guest stepping between the house camera and the performer.
 const dx=abs(a.x-f.x),z=a.z-f.z;
 if(dx<(f.club?2.04:.98)&&z>-(f.club?1.319:.595)&&z<(f.club?1.31:.93))return true;
 const [cx,cy,cz]=CAM.eye;if(cz<f.z+.8||z<=0||z>=cz-f.z||cy>4.9||a.seated)return false;
 const t=z/(cz-f.z);return abs(a.x-mix(f.x,cx,t))<.59&&mix(1.09,cy,t)<1.93
}
function stageCamera102(q){
 if(!q.elapsed||camMode===2||!opt.autocam||calm95.matches||rate>2)return false;
 if(camHold>.12||lookOn())q.manualCam=true;
 if(q.manualCam)return false;
 const f=q.floor102,t=q.elapsed+(q.live.idle||0),wide=H/W,mid=sin(t*.353),crest=cos(t*.525),h=p.f.height;
 const n=(f.session?3.58:f.theater?3.86:4.26)+.483*crest;
 const a=(f.theater?.215:.352)*mid,span=cl(Math.max(n,2.76*wide)*camZoom,2.85,f.theater?4.54:5.44);
 camera({x:f.x+.121*mid,z:f.z,y:1.036*h+f.y},a,(f.theater?.33:.133)+.045*crest,span,1.91);return true
}
function stageKit102(q){
 const f=q.floor102,t=q.elapsed+(q.live.idle||0),v=q.live,s=liveTime102(v.gig49,t),tone=f.session?'#55efd6':f.theater?'#ffb071':p.lot==='club'?'#64e6ff':p.lot==='lyric'?'#ef7eb4':'#b999ff';
 tr(f.x,f.z,0,f.y);
 if(f.club||f.theater){
  const w=f.club?3.79:4.37,depth=f.club?2.188:1.71;box(0,-f.y+.021,0,w,f.y-.021,depth,'#262534');
  box(0,-.067,depth*.5,w,.03,.027,tone,.87);
  for(let a of [-1,1]){box(a*w*.489,.003,0,.033,.014,depth,tone,.82);for(let i=0;i<5;i++)flat(a*(.982+.141*i),.007,-.047,.065,.14+.524*abs(sin(s.pulse*.57+a*i)),tone,.71)}
  if(f.theater){box(0,.182,-1.17,7.54,2.321,.03,'#251934');facadeType(0,2.271,-1.132,'ORCHID LIVE',3.07,.29,tone,.91);
   for(let i=-17;i<=17;i++)box(.2*i,.216,-1.13,.121,.39+.947*abs(sin(s.pulse*.32+i*.564)),.043,i%3?'#90508b':tone,.62)}
  if(f.club){for(const a of [-1,1]){amp101(f.x+a*1.536,f.y,f.z-.622,tone,.839);tr(f.x,f.z,0,f.y);box(a*1.72,0,-.973,.063,2.746,.063,'#333143');box(a*1.72,.04,-.935,.052,2.56,.043,tone,.93);for(const j of [0,1])oval(a*1.72,2.46+j*.215,-.843,.112,.106,.114,j?tone:'#ffc885',8,.9)}}
 }else if(f.session){disc(0,-.017,0,1.237,1.048,'#363745',28);ring(0,-.011,0,1.037,.031,tone,28,.76);
  const label=v.onStage?'ON AIR':v.rehearsal102?'REHEARSE':'RECORD';
  box(-1.25,1.98,-1.65,1.56,.426,.086,'#171c2b');facadeType(-1.25,2.19,-1.59,label,1.31,.251,v.rehearsal102?tone:'#fe8072',1);
  box(-1.65,0,-1.65,.055,2.06,.057,'#39404c');box(-1.65,0,-1.65,.403,.045,.31,'#34374b')}
 disc(0,.012,0,.442,.227,'#252333',15);
 if(!s.vocal)keys101(f,f.y,p.f.height,s.pulse,tone);
 else if(artist49().biz99.gear[3]&&v.onStage){box(-.594,.013,.437,.43,.074,.202,'#373d4c');for(let k=0;k<4;k++)box(-.742+k*.092,.089,.437,.064,.021,.103,k%2?tone:'#f0916e',.92)}
 tr()
}
function pavilion102(h,t){
 const list=parkEnsemble(),q=p.q[0],m=q?.live?.concert&&q.elapsed?liveTime102(q.live.gig49,q.elapsed):{pulse:t*10,vocal:false,amount:0};
 for(let i=0;i<4;i++){
  const band=i===1||i===2,keys=i===2||!m.vocal&&i===1,x=h.x+[-4.24,-1.23,1.43,4.016][i],z=h.z-[10.9,9.7,10.33,10.88][i],a=PI+(band?keys?0:.151*sin(t*2):.197*sin(t+i));
  tr();disc(x,monarchDeck58+.012,z,.43,.32,'#604253',10);
  const pose=band?{t,ease:1,band101:keys?'keys':'mic',pulse101:m.pulse+i*.19,songMouth:keys?0:m.amount,drop:0,bend:0,tilt:.03,roll:(keys?.015:.04)*sin(t*5)}:null;
  if(keys)keys101({x,z,a},monarchDeck58,list[4+i].height,pose.pulse101,'#54e6c9');
  humanoid(list[4+i],x,z,a,t*6.25+i*.71,0,monarchDeck58,1,band?'':'dance',false,pose)
 }
 tr()
}