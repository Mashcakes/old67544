// Render proxies in room coordinates. Never move the owned record, spawn a
// traffic duplicate, or write the garage camera into the outdoor steering.
function followBay212(){
 const pitch=cl(camPitch,.16,.9),len=camZoom*4.46;
 let high=pitch;
 for(const v of bays212())for(let t=.32;t<len;t+=.18){
  if(1.25+t*sin(high)>CAR[v.c.type].h+.17)break;
  if(gap212(v,{x:p.x-sin(camYaw)*t*cos(high),z:p.z+cos(camYaw)*t*cos(high)})<.16)high=Math.max(high,.85)
 }
 camera({x:p.x,y:1.25,z:p.z},camYaw,high,len,1.7)
}
function motorRoom212(){
 tr();const ink='#243141',sand='#efbd69',cream='#f0e8d9',steel='#506378',teal='#397b7a',slab='#777c83',wall='#d6cbc0';
 const bays=bays212(),litUp=outage114()!==1,tall=camMode===1;
 const back=wall104(-1),front=wall104(1),lamp=litUp?'#fff6df':'#717579';
 lit=litUp?[1.01,.99,.965]:[.58,.62,.71];
 box(0,-.22,0,14.42,.22,10.52,ink);flat(0,.004,0,14.27,10.38,slab);
 for(let i=-3;i<=3;i++)flat(i*2,.009,0,.018,10.3,steel);
 for(let i=-2;i<=2;i++)flat(0,.01,i*2,14.2,.018,steel);
 for(const s of [-1,1]){
  const x=s*2.75,b=bays.find(a=>a.x===x),long=b&&b.d>=3.9;
  for(const j of [-1,1])flat(x+1.71*j,.022,0,.094,8.02,'#ece2c7');
  for(const z of [-4,4])flat(x,.022,z,3.52,.09,'#ece2c7');
  for(const j of [-1,1]){box(x+j*.721,.04,3.84,.67,.11,.132,ink);box(x+j*.721,.14,3.84,.42,.019,.14,sand)}
  for(let z=-3.83;z<3.95;z+=.58)flat(s*5.67,.018,z,.101,.37,sand);
  const side=tall||CAM.eye[0]*s<3.5;
  if(side){
   box(7.124*s,0,0,.15,3.57,10.48,wall);box(7.015*s,0,0,.083,1.22,10.45,steel);
   box(7.015*s,1.255,0,.085,.146,10.45,teal);
   for(let j=-2;j<=2;j++){box(7.023*s,.17,j*2.27,.162,3.26,.151,ink);box(6.977*s,2.76,j*2.27,.245,.135,.92,lamp,litUp?1:0)}
  }
  if(back){
   box(3.99*s,0,-5.15,6.32,3.57,.154,wall);box(3.99*s,0,-5.044,6.33,1.23,.094,steel);
   box(3.99*s,1.27,-5.024,6.33,.144,.092,teal);
   box(x,2.11,-5.013,2.18,.59,.094,teal);tr(x,0);facadeType(0,2.414,-4.947,s<0?'BAY 01':'BAY 02',1.824,.28,cream,.58);tr();
   box(x,2.89,-4.91,2.31,.072,.23,lamp,litUp?.98:.12)
  }
  if(!long){
   for(let j=0;j<3;j++){
    const u=s*(1.99+j*1.12);box(u,.061,-4.63,1.099,.84,.779,j===1?'#a14937':ink);
    for(let k=0;k<3;k++){box(u,.119+k*.25,-4.221,1.066,.225,.055,j===1?'#d86144':steel);box(u,.281+k*.25,-4.179,.74,.026,.032,cream)}
   }
   box(s*3.11,.898,-4.61,3.59,.086,.896,'#b08b63');
   for(let k=0;k<4;k++){const u=s*(4.238-k*.197);cylinder(u,.987,-4.55,.074,.234+k*.026,k%2?cream:teal,9);cylinder(u,1.221+k*.026,-4.55,.061,.05,ink,9)}
   box(s*2.04,.98,-4.57,.65,.327,.47,'#b83b29');box(s*2.04,1.28,-4.57,.671,.045,.496,ink);
   if(back){box(s*3.244,1.17,-4.95,2.96,.812,.058,'#8b6449');for(let i=0;i<9;i++){const u=s*(2.14+i*.269);box(u,1.44,-4.891,.038,.34,cream);box(u,1.313,-4.88,.089,.179,i%2?ink:'#ea8c32')}}
  }
  for(let i=0;i<3;i++){
   const z=-2.6+i*1.75;
   for(const j of [-1,1])for(const k of [-1,1])box(s*6.522+j*.406,0,z+k*.819,.065,2.3,.062,ink);
   for(let j=0;j<4;j++){
    box(s*6.522,.065+j*.696,z,.872,.088,1.738,steel);
    if(j===3)continue;
    if(!i&&j<2)for(const k of [-1,1])cylinder(s*6.522,.168+j*.695,z+k*.406,.396,.37,ink,14);
    else for(const k of [-1,1]){const y=.167+j*.696,u=z+k*.385;box(s*6.53,y,u,.678,.461,.704,j%2?'#b3835b':teal);box(s*6.53,y+.452,u,.7,.042,.735,j%2?'#d2a374':ink);box(s*6.18,y+.21,u,.013,.11,.28,cream)}
   }
  }
  box(6.38*s,.05,3.53,.71,1.16,.62,ink);box(6.38*s,1.211,3.53,.749,.49,.66,cream);box(6.38*s,1.36,3.875,.47,.236,.05,teal);
  box(6.377*s,1.66,3.53,.741,.071,.653,litUp?'#85e4cf':steel,.81);
  if(front){
   box(5.971*s,0,5.158,2.37,3.57,.136,wall);
   for(let i=0;i<10;i++)box(x,.04+.299*i,5.094,4.32,.281,.109,i===4?teal:'#455364');
   for(let i=0;i<4;i++)box(x+i*.942-1.41,1.93,5.022,.781,.242,.078,'#accccf',.64);
   box(.312*s,0,5.1,.66,3.16,.23,ink);box(x,3.02,5.11,4.63,.58,.169,steel)
  }
  if(!b)continue;
  const c=b.c,copy={...c,x,z:b.z,a:PI,s:0,ai:false,door:0,steer:0,stand:false,braking:false};
  if(c.coach175)manualCoach175(copy,false);else bodyCar88(copy,false);
  tr();if(connected212(c)){
   const path=[[s*6.38,1.33,3.89],[s*5.97,.24,3.69],[s*5.21,.067,3.015],[s*4.65,.062,1.66],[x+s*(b.w+.23),.39,b.z-b.d*.49],[x+s*(b.w-.079),.847,b.z-b.d*.57]];
   for(let i=1;i<path.length;i++)link(path[i-1],path[i],.041,'#142434');
   link(path.at(-1),path.at(-2),.068,litUp?'#60c6b4':'#cf8a51')
  }
 }
 if(back){
  box(0,2.32,-5.139,1.849,1.25,.175,wall);box(0,.026,-5.141,1.732,2.312,.129,ink);box(0,.066,-5.024,1.432,2.16,.135,'#98583a');
  box(0,1.368,-4.953,.943,.578,.042,'#8dabb0');box(.523,.923,-4.902,.189,.052,.11,cream);
  box(0,2.394,-4.999,1.75,.46,.14,teal);facadeType(0,2.623,-4.912,'HOME',1.39,.205,cream,.92)
 }
 flat(0,.03,-4.34,1.49,.817,'#384349');
 for(let i=-3;i<=3;i++)flat(i*.18,.036,-4.34,.048,.588,'#847560');
 if(tall){box(0,3.59,0,14.37,.157,10.39,'#938e89');for(let j=-1;j<=1;j++){box(0,3.39,j*3.18,14.1,.165,.183,ink);for(let s of [-1,1])box(s*3.36,3.312,j*3.18,3.06,.087,.373,lamp,litUp?1:.1)}}
 tr()
}
