// Camera-space rail rendering. The car's origin and every trackside object
// use the same signed distance. All three door groups meet the platform.
function railMotion282(h,r,age,b){
 if(age>=-r.dwell)return b.metres;
 if(!h.index){
  const inbound=train281(r.id,number281(h));
  if(inbound.key===h.key||leg134(inbound).to!==leg134(h).from)return -150;
  return inbound.metres-leg134(inbound).length
 }
 const prev=r.links[h.index-1];return glide134(prev,age+r.dwell+prev.seconds).metres-prev.length
}
function platformSet282(z,id,r,b){
 const c=r.color,navy='#142134',cream='#f8f5de';tr(0,z);
 // Model the far platform rather than terminating the opposite track at a wall.
 box(-7.51,-.11,0,3.036,1.15,43.82,'#696c74');box(-7.51,1.038,0,3.04,.04,43.82,'#bfbeb3');
 box(-6.236,1.059,0,.414,.032,43.62,'#eda946');box(-8.54,1.04,0,.22,4.05,43.82,'#b6b7b5');box(-8.42,2.69,0,.087,.81,43.74,c);
 for(const v of [-1,0,1]){
  const y=z+v*14.66;
  tr(-8.22,y,PI/2);box(0,2.42,0,5.86,1.06,.167,navy);facadeType(0,3.033,.102,place134(id).toUpperCase(),5.17,.42,cream,.9);
  tr(0,y);
  for(const sign of [-1,1]){
   const x=sign<0?-6.99:4.95;
   box(x,4.956,0,.356,.065,9.15,'#f3ffe9',.91)
  }
  if(v!==0){
   tr(3.56,y-(v>0?3.1:-3.1),v>0?0:PI);box(0,3.58,0,3.29,.82,.167,navy);
   for(const j of [-1,1])box(j*1.25,4.385,0,.065,.88,.058,'#395d71');
   box(0,3.58,.09,3.29,.073,.03,c,.89);facadeType(0,4.094,.121,r.id+'  '+place134(id).toUpperCase(),2.99,.244,cream,.91);
   facadeType(0,3.825,.118,'PLATFORM  '+(r.reverse?2:1),2.88,.157,'#80fce1',1)
  }
  const who=1+mod(3*id+v*7,34);
  for(const sign of [-1,1]){
   const x=sign<0?-7.023:2.69,u=y+(v>0?-1:1)*(sign<0?3.1:5.76);
   if(Math.hypot(CAM.eye[0]-x,CAM.eye[2]-u)>1.55)humanoid(extra136(who+sign+1),x,u,-sign*1.49,0,0,1.082,1,sign>0?'notes':'listen',true)
  }
 }
 for(const x of [-11.8,10.3]){
  tr(8.235,z+x,-PI/2);box(0,1.848,0,3.71,1.714,.131,navy);box(0,1.914,.072,3.56,1.56,.023,x<0?'#234c61':'#984733');
  facadeType(0,2.89,.113,x<0?'SEABREEZE':'QUICKCART',3.19,.411,cream,.74);facadeType(0,2.41,.114,x<0?'SOFTWARE':'ORDER AHEAD',2.983,.18,'#f7d899',1);
  box(0,3.57,0,3.56,.06,.105,'#eaf0cd',1)
 }
 tr()
}
function dress282(b,code,detail){
 const route=lines134[b.key],c=route.color;
 tr(b.x,b.z,b.a);box(0,.298,0,2.6,.064,14.157,'#313b45');
 if(code===2)for(const v of [-1,1])box(v*1.148,1.68,7.109,.209,.18,.112,'#ff3e40',1);
 if(!code){
  box(0,1.05,-6.719,2.76,.82,.446,'#263c45');box(0,1.898,-6.62,2.52,.092,.441,'#365364');
  cushion136(-.46,-6.124,b.floor,'#28546a');
  for(let j=-3;j<=3;j++)box(j*.146-.45,2,-6.611,.077,.026,.132,j===-3?'#f89050':'#93e6d8',.88);
  rider136(b,extra136(0),-.458,-6.122,0,true,true)
 }
 if(detail){
  tr(b.x,b.z,b.a-PI/2);box(-2.14,3.145,1.516,2.553,.236,.063,'#0f1729');
  facadeType(-2.14,3.307,1.554,route.id+'  '+place134(route.stops.at(-1)).toUpperCase(),2.32,.129,'#ffd061',1);
  box(2.08,1.539,1.521,1.132,.21,.038,'#152434');facadeType(2.08,1.698,1.556,number281(b)+'-'+carriage281(b,code),1.02,.127,'#f7f8f1',.86)
 }
 tr(b.x,b.z,b.a)
}
function riders282(b,s){
 const l=leg134(b),idx=b.car282,through=s&&s.hops[s.i-1]?.key===b.key;
 const go=(f,x,z,yaw,v)=>rider136(b,f,x,z,yaw,false,false,v);
 const entry=through?-100:s?.entry282??-4.53,walk=portion(b.age,entry,entry+1.62);
 const leave=s&&(s.exit||s.hops[s.i+1]?.key!==b.key)?portion(b.age-l.seconds,.43,2.25):0;
 if(s&&!s.platform){
  const a=walk<1?walk:1-leave;
  if(a>0&&a<1)go(p.f,mix(3.37,.46,portion(a,0,.76)),mix(0,-1.72,portion(a,.61,1)),walk<1?-PI/2:PI/2,.7);
  else if(a>=1)rider136(b,p.f,1.072,-1.862,-PI/2,true)
 }
 const seats=[[-1,-2.49],[1,1.14],[-1,1.74],[1,2.36],[-1,2.98],[1,-3.1]];
 const next=load281(b,idx),unit=number281(b),seed=carSeed281(b,idx,0);
 const prior=b.index?2+carSeed281(b,idx,b.index-1)%5:0;
 const stop=b.age<0?b.index:b.age>=l.seconds+3?b.index+1:b.index;
 for(let i=0;i<Math.max(next,b.age<0?prior:0);i++){
  const stays=i<2&&prior>0;
  const prev=b.age>=-11&&b.age< -7&&!stays;
  const step=prev?stop-1:stop,actor=extra136(1+mod(seed+unit+5*i+(i>1?step*11:0),36));
  const [x,z]=seats[i];
  if(prev&&i<prior){
   const t=portion(b.age,-9.8+(i%3)*.45,-8.1+(i%3)*.45);
   if(t>0&&t<1){go(actor,mix(.18,2.99,t),z<0?-4.14:4.14,PI/2,.63);continue}
   if(t===1)continue
  }else if(!stays&&b.age<0){
   if(i>=next)continue;
   const t=portion(b.age,-6.9+(i%3)*1.13,-5.22+(i%3)*1.13);
   if(t<1){go(actor,mix(2.77+i*.098,.3,t),(z<0?-4.14:4.14)+(1-t)*(i*.338-.42),-PI/2,t>0?.67:0);continue}
  }else if(i>=next)continue;
  rider136(b,actor,x*1.072,z,-x*PI/2,true)
 }
}
function railway136(s,h){
 const r=lines134[h.key],l=leg134(h),b=pos134(h),age=b.age,run=railMotion282(h,r,age,b),on=!!s.platform;
 const id=number281(h),car=s.car282??1,at=offset282(car),door=s.walk282??at;
 const first=!s.i||s.hops[s.i-1]?.key!==h.key,last=s.exit||s.hops[s.i+1]?.key!==h.key;
 const entry=s.entry282??-4.53,waiting=on||first&&age<entry+1.23,gettingOff=last&&age>=l.seconds+.18;
 const z=waiting?cl(run,-38,38):run,arrive=z>l.length/2,station=gettingOff?z-l.length:z;
 const view=s.view,ratio=W/H;
 if(waiting||gettingOff){
  const u=station+(on?door:at);
  if(view===2)camera({x:3.15,y:2.667,z:u+.39},-1.182,.08,0,cl(ratio*1.16,.93,1.52));
  else if(view===1)camera({x:5.046,y:2.79,z:u-5.35},-PI+.484,.127,0,cl(ratio*1.14,.98,1.58));
  else camera({x:4.66,y:2.842,z:u+5.17},ratio<.8?-.373:-.489,.126,0,cl(ratio*1.13,1.02,1.667))
 }else if(view===0)camera({x:.044,y:2.564+sin(run*.27)*.013,z:at+3.035},.032,.047,0,cl(ratio*1.096,.963,1.492));
 else if(view===1)camera({x:-.233,y:2.505,z:at-4.861},PI-.063,.061,0,cl(ratio*.93,.962,1.365));
 else camera({x:4.813,y:2.629,z:-26.99},-PI+.594,.079,0,cl(ratio*1.024,.932,1.471));
 night=.112;lit=[.938,.987,1.034];farPlane=91;fog=[.035,.053,.101];
 sky2.setTransform(1,0,0,1,0,0);sky2.fillStyle='#111520';sky2.fillRect(0,0,sky.width,sky.height);markers=[];
 tunnel136(z);subwayPlatform136(z,l.from,r,b,!arrive);subwayPlatform136(z-l.length,l.to,r,b,arrive);
 const line=train281(r.id,id);
 if(run> -106){
  for(let i=0;i<3;i++){
   const shift=z-run+offset282(i),near=i===car||abs(shift-CAM.eye[2])<13;
   const body={...b,car282:i,x:0,y:0,z:shift,a:0,floor:1.087,door:line.key===r.key?line.door:0};
   subwayCar136(body,i,i===car?s:null,near)
  }
 }
 for(const other of fleet281(r)){
  if(other.number281===id)continue;
  const here=passing281(other,r,h.index,z);
  if(here===undefined||abs(here-CAM.eye[2])>83)continue;
  for(let i=0;i<3;i++)subwayCar136({...other,x:-4.099,z:here-offset282(i),a:PI,y:0,floor:1.087,car282:i},i,null,false)
 }
 if((on||first&&age<=entry)&&view!==2){
  const diff=at-door,moving=abs(diff)>.05;
  humanoid(p.f,3.37,z+door,moving?diff>0?PI:0:-1.59,worldTime*10.1,moving?.84:0,1.082,1,moving?'':'listen')
 }
 tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)
}