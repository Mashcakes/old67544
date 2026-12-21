function cotView202(){
 if(!onWard202()||walking202()||camMode===2||camMode===0||camHold>.01)return false;
 if(camMode===1){camera({x:4.55,y:1.35,z:.61},PI+camYaw,-.08,.08,1.48);return true}
 const len=cl(3.18*H/W+1,4.29,7.81)*camZoom;
 camera({x:4.16,y:1.06,z:1.28},camYaw-.87,.55,len,1.75);return true
}
function wardMesh202(){
 tr();
 if(suite202()){
  for(const side of [-1,1]){
   const x=side*3.75;box(x,.13,-5.02,3.41,.54,.32,'#624b3c');box(x,.65,-5.02,3.55,.066,.37,'#c7ae82');
   for(let i=0;i<3;i++){const u=x+(i-1)*.86;cylinder(u,.717,-4.99,.16,.25,'#e1c598',10,.21);for(let j=-1;j<2;j++)oval(u+.118*j,1.02-.044*j,-4.98,.113,.18,.099,j?'#51865b':'#77a768',7)}
  }
  flat(0,.03,1.78,2.66,3.47,'#dad0a7');for(const i of [-1,1])flat(i*1.22,.035,1.78,.041,3.42,'#77928b');
  if(p.q[0]?.live?.speaker==='Peer circle')for(let i=0;i<2;i++)humanoid(extra136(17+i),-4.23+i*1.01,.74,.15-i*.25,worldTime,0,.084,1,'seat');
  tr();return
 }
 if(p.lot!=='clinic')return;
 for(const x of [-3.96,3.96]){box(x,1.28,-5.06,1.07,.74,.11,'#243451');for(let i=0;i<8;i++)box(x-.39+i*.108,1.67+(i===3?.15:i===4?-.1:0),-4.99,.1,.035,.03,'#61e9b4',.9)}
 const beds=roomFurniture().filter(f=>f.prop==='cot').reverse();
 const list=[...activeMedical].filter(k=>careOf(k)?.stay&&!detained(k)&&!recordOf(k)?.rescue201).sort((a,b)=>Number(b===personalId())-Number(a===personalId()));
 for(const [i,bed] of beds.entries()){
  const pt=furnPos(bed),k=list[i],a=k&&actorFor(k),f=a?.f||a?.driver||(k&&recordOf(k)?.face),me=a===p;
  tr(pt.x,pt.z,0);
  const bright='#b2c7ca';
  for(const s of [-1,1]){
   for(const d of [-1,1]){cylinder(s*.593,.024,d*.992,.043,.197,'#425264',7);oval(s*.593,.091,d*.992,.08,.086,.04,'#202b37',6)}
   box(.712*s,.883,.186,.045,.052,1.55,bright);for(const d of [-.55,.94])box(.712*s,.491,d,.048,.421,.05,bright)
  }
  box(0,.06,-1.208,1.41,1.115,.085,'#639391');box(0,.118,1.17,1.39,.54,.088,'#567788');
  box(-.937,1.433,-.755,.439,.324,.022,'#173235');
  for(let t=0;t<13;t++){
   const n=mod(t-Math.floor(worldTime*6),13),y=n===0?.107:n===1?-.05:n===3?.029:0;
   box(-1.111+t*.029,1.57+y,-.739,.033,.021,.014,'#6cf4be',.84)
  }
  box(.94,.07,-.926,.454,.826,.484,'#6c929e');box(.94,.883,-.926,.484,.064,.494,'#d4dbcf');
  cylinder(.956,.945,-.932,.07,.152,'#f0f4ff',9,.083);box(.829,.942,-.773,.139,.023,.114,'#e7b18e');
  if(!f||a?.dead||me&&walking202())continue;
  const q=me&&p.q[0],rest=!me||q?.live?.sleep,lower=rest?1:q?.live?.round202===2?.26:.62;
  const x={...f,shades:false,look:1,shoes:5,pal:{...f.pal,shirt:'#bbdbdc',pants:'#699ba8'}};
  const pose={tilt:-PI*.5*lower,roll:0,bend:1-lower,drop:0,eyesShut:!!rest,u:.5,t:worldTime,sit:1,action:'rest',ease:1};
  if(!me||camMode!==1)humanoid(x,pt.x,pt.z+.037,PI,worldTime,0,1.046-.86*x.height,1,'rest',false,pose);
  tr(pt.x,pt.z,0);box(0,.966,.634,1.221,.208,1.057,'#76a8b0');box(0,1.14,.181,1.25,.062,.147,'#ebeee4');
  if(q?.live?.round202===2){
   box(0,1.311,.498,1.21,.065,.53,'#d2b192');cylinder(.3,1.38,.51,.081,.141,'#e4e7e5',8);
   if(q.live.answer!=null){
    const cold=!!q.live.answer;cylinder(-.128,1.38,.49,.118,.1,'#f2f4ea',14,.195);disc(-.128,1.483,.49,.179,.179,cold?'#fadacd':'#cb7237',14);
    for(let j=0;j<3;j++)oval(-.128+.069*(j-1),1.494,.489+.052*sin(j*3.7),.034,.021,.027,cold?j?'#cb4150':'#3b3764':'#88a452',6);
    if(!cold)oval(-.397,1.43,.41,.08,.054,.12,'#ffc57b',8)
   }
  }
  if(needsCrutches(k)){tr(pt.x+1.02,pt.z+.57,.55);crutches3(0)}
 }
 tr()
}
