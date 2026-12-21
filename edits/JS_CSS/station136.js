// A local, moving frame avoids long-distance tunnel z-fighting. The bays,
// lighting and sleepers move by the distance actually covered, not a timer.
function tunnel136(pos){
 tr();const lit='#c7d9d7';box(0,-.439,0,19,.39,152,'#242935');
 for(const x of [-1.021,1.021,-5.118,-3.079])box(x,.063,0,.112,.11,152,'#78848f');
 const tread=mod(pos,1.55);for(let j=-19;j<=19;j++)box(-2.13,-.042,j*1.55+tread,7.114,.11,.29,'#3a3e45');
 box(0,5.466,0,22,.184,151,'#202738');
 for(const x of [8.822,-9.23]){
  box(x,-.038,0,.304,6.1,152,'#303342');
  for(let j=-8;j<=8;j++){
   const u=j*8+mod(pos,8);box(x*.921,-.12,u,.448,5.793,.374,'#292d36');box(x*.941,3.717,u,.374,.275,1.866,lit,.891)
  }
 }
}
function subwayPlatform136(z,id,r,b,main){
 if(abs(z)>65)return;
 const c=r.color,steel='#264a59',navy='#142638',sand='#e1dfcd';tr(0,z);
 box(5.131,-.11,0,7.096,1.154,44,'#575968');box(5.167,1.023,0,7.141,.044,44,'#bbb9a9');box(8.576,1.063,0,.15,4.302,44,'#ded9c8');
 box(1.862,1.066,0,.483,.027,43.99,'#f6b52e');box(2.243,1.068,0,.056,.024,43.99,navy);
 box(8.465,2.689,0,.102,.809,43.95,c);box(8.464,1.134,0,.106,.314,43.95,navy);
 for(let j=-15;j<=15;j++){
  const t=j*1.395;box(5.42,1.067,t,6.45,.005,.023,'#908e83');box(8.477,1.467,t,.065,1.215,.024,'#a6a69e');
  if(main)for(let k=-2;k<=2;k++)box(1.868,1.093,t+k*.264,.299,.009,.041,'#b87824')
 }
 for(const a of [-1,1]){
  box(5.43,.01,a*22.09,7.12,5.453,.683,navy);box(-7.496,.01,a*22.09,3.012,5.453,.683,navy);
  box(-2.032,4.192,a*22.09,8.03,1.277,.657,navy);
 }
 for(let j=-3;j<=3;j++){
  const t=j*6.36;
  box(0,5.103,t,17.55,.362,.356,steel);box(2.61,4.931,t,.681,.147,5.865,'#e0e8e1',.78);box(6.285,4.974,t,.505,.124,5.58,'#e5eadc',.9);
  for(const x of [-2.093,5.577]){
   box(x,.093,t,.44,5.01,.512,steel);box(x-.218,1.102,t,.079,.861,.548,'#324855');box(x-.092,2.324,t,.349,.61,.529,c,.44);box(x,4.937,t,.763,.19,.674,'#426775')
  }
  if(j%2!==0){
   box(7.563,1.096,t,1.033,2.167,3.053,'#728383');box(6.976,1.138,t,.158,2.114,2.82,'#3b505b');
   for(let k=0;k<11;k++)box(6.311,1.154+k*.218,t+k*.183-1.143,.954,.109,.318,'#bebdb7');
   box(6.33,3.585,t,1.733,.366,2.506,navy);tr(6.325,z+t);facadeType(0,3.754,1.261,'EXIT  >',1.38,.193,'#ffcd64',1);tr(0,z)
  }else{
   box(7.415,1.469,t,.643,.121,3.592,steel);box(7.698,1.501,t,.121,.539,3.59,steel);
   for(const k of [-1,1])box(7.464,1.079,t+k*1.162,.128,.496,.118,navy);
   tr(8.351,z+t,-PI/2);box(0,2.375,0,5.28,.907,.138,navy);facadeType(0,2.906,.084,place134(id).toUpperCase(),4.83,.339,sand,.83);tr(0,z)
  }
 }
 for(const k of [-1,1]){
  tr(3.771,z-4.3,k===1?0:PI);box(0,3.693,0,2.924,.804,.17,navy);box(0,3.674,.095,2.914,.053,.036,c,1);
  for(const v of [-1,1])box(v*1.136,4.481,0,.054,.54,.055,steel);
  box(-1.071,3.863,.105,.633,.489,.052,c,.67);facadeType(-1.071,4.122,.143,r.id,.412,.343,navy,.17);
  facadeType(.333,4.229,.104,place134(id).toUpperCase(),2.044,.225,sand,.91);facadeType(.308,3.963,.11,'PLATFORM  '+(r.reverse?2:1),1.955,.126,'#d3e6ea',.83)
 }
 if(main)for(let j=0;j<4;j++){
  const t=(j-2)*4.26+2.293,x=2.92+.3*cos(j*9)+.6*(j%2);
  humanoid(extra136(1+mod(id+j*3,37)),x,z+t,-1.499+j*.203,0,0,1.083,1,j===1?'notes':'listen',true)
 }
 tr()
}
function subwayCar136(b,code,session,detail){
 const r=lines134[b.key],c=r.color,dark='#152e3c',metal='#b6c3c9',floor=b.floor,offset=code*14.66;
 tr(0,offset);box(0,.31,0,2.626,.69,13.933,'#303746');tapered(0,3.389,0,2.938,.372,14.143,2.566,13.965,metal);
 box(0,3.741,0,1.967,.193,9.463,'#71818d');
 for(const k of [-1,1]){
  const end=k*7.022;
  for(const v of [-1,1]){
   box(k*1.343,.56,v*5.329,.173,.431,.95,dark);link([k*1.217,.412,v*5.274],[k*1.423,.412,v*5.274],.356,'#68757e',.342,10)
  }
  box(0,1.034,end,2.933,.779,.115,metal);box(0,1.776,end,2.877,1.355,.096,code===0&&k===-1?'#263646':'#1b2b39');
  box(0,3.12,end,2.871,.359,.097,dark);box(0,1.472,end+k*.067,2.881,.191,.033,c);
  if(k===-1&&code===0){
   for(const v of [-1,1]){box(v*.989,1.727,end-.062,.382,.153,.09,'#fff7ca',1);box(v*1.35,1.774,end,.098,1.399,.152,metal)}
   tr(0,offset,PI);facadeType(0,3.286,7.095,r.id+'  '+place134(r.stops.at(-1)).toUpperCase(),2.535,.184,'#ffc35c',1);tr(0,offset)
  }else{
   box(0,floor,end+.093*k,1.72,2.381,.492,'#2c3a49');box(0,1.119,end-.056*k,1.117,2.19,.132,metal);box(0,1.887,end-.135*k,.633,1.126,.047,'#1a3448')
  }
  const x=k*1.427;box(x,3.116,0,.109,.301,14.044,metal);
  const gap=k>0?b.door:0;
  for(const z of [-4.14,0,4.14])doors136(k,1.501,z,gap,floor,c,true);
  for(const [start,last] of [[-6.955,-4.808],[-3.465,-.661],[.661,3.465],[4.808,6.965]]){
   const size=last-start,mid=(last+start)/2;
   box(x,.702,mid,.096,1.16,size,metal);box(x+k*.057,1.224,mid,.029,.244,size,c,.18);box(x+k*.059,1.482,mid,.036,.074,size,dark);
   box(x+k*.067,1.769,mid,.031,.091,size,dark);
   if(!detail)box(x,1.809,mid,.076,1.319,size,'#365261');
   for(const z of [start,mid,last])box(x,1.799,z,.103,1.32,.109,dark)
  }
 }
 if(detail){saloon136(b,true,session);boarder136(b,true,session)}tr()
}
function railway136(s,h){
 const r=lines134[h.key],l=leg134(h),age=sec134()-departed134(h),v=glide134(l,age),run=v.metres;
 const on=s.platform,offset=age<=-r.dwell?-.73*(age+r.dwell)**2:on&&age>0?.73*age*age:0;
 const b={...pos134(h),x:0,z:0,y:0,floor:1.087,a:0};if(on&&age>0)b.door=0;
 const to=l.length-run,z=run+Math.max(-47,offset),arrive=to<z||age>l.seconds;
 const wait=on||age<-3.42||age>l.seconds+.075;
 const view=s.view;
 if(wait){
  const track=arrive?-to:z;
  if(view===2)camera({x:3.24,y:2.55,z:track+2.195},-.415,.091,0,1.321);
  else if(view===1)camera({x:5.49,y:2.62,z:track-10.584},-2.443,.087,0,1.465);
  else camera({x:4.139,y:2.72,z:track+3.861},-.247,.073,0,cl(W/H*1.17,1.06,1.86))
 }else if(view===0)camera({x:.044,y:2.564+sin(run*.27)*.013,z:3.035},.032,.047,0,cl(W/H*1.096,.963,1.492));
 else if(view===1)camera({x:-.233,y:2.505,z:-4.861},PI-.063,.061,0,cl(W/H*.93,.962,1.365));
 else camera({x:4.873,y:2.738,z:-13.45},-PI+.43,.062,0,cl(W/H*1.13,1.084,1.642));
 const step=z;
 night=.112;lit=[.938,.987,1.034];farPlane=73;fog=[.035,.053,.101];
 sky2.setTransform(1,0,0,1,0,0);sky2.fillStyle='#111520';sky2.fillRect(0,0,sky.width,sky.height);markers=[];
 tunnel136(step);subwayPlatform136(z,l.from,r,b,!arrive);subwayPlatform136(-to,l.to,r,b,arrive);
 if(z>-46.99){subwayCar136(b,0,s,true);subwayCar136(b,1,s,false);subwayCar136(b,2,s,false)}
 if(on||age<-4.53){humanoid(p.f,3.66,z-3.046,-1.791,0,0,1.082,1,'listen')}
 tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)
}