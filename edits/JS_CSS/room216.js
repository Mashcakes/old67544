// One measure for the slab, the trim, both faces of every door, vehicles
// and walkable space. Only the camera-facing walls are cut away.
function motorRoom212(){
 const a=unit216(),w=a.half,d=a.deep,litUp=outage114()!==1,eye=camMode===1;
 const blue='#243441',wall=a.shared?'#a09589':'#d7cec5',steel='#556774',teal=a.shared?'#336c71':tint(a.paint,.82),pale='#f4ecd6',lamp=litUp?'#fff4dd':'#707980';
 const back=eye||CAM.eye[2]>-d+.35,front=eye||CAM.eye[2]<d-.35;
 const bays=bays212();lit=litUp?[1.01,.985,.956]:[.54,.607,.659];tr();
 box(0,-.205,0,2*w+.084,.207,2*d+.094,blue);flat(0,.008,0,2*w,2*d,a.shared?'#787e84':'#908d86');
 for(let i=-Math.floor(w/1.9);i<=Math.floor(w/1.9);i++)flat(i*1.9,.014,0,.016,2*d,steel);
 for(let j=-2;j<=2;j++)flat(0,.015,j*1.89,2*w,.017,steel);
 for(const s of [-1,1]){
  if(eye||s*CAM.eye[0]<w-.25){
   box(s*w,0,0,.15,3.38,2*d,wall);box(s*(w-.084),.02,0,.095,1.17,2*d,steel);box(s*(w-.095),1.214,0,.075,.146,2*d,teal);
   for(let i=-2;i<=2;i++){
    box(s*(w-.125),.106,i*d*.463,.156,3.216,.103,blue);
    if(abs(i)===1)box(s*(w-.141),2.813,i*d*.463,.213,.102,1.187,lamp,litUp?.97:.06)
   }
   if(s===1){
    const x=w-.219;
    box(x,1.168,1.93,.211,.54,.57,blue);box(x-.075,1.219,1.93,.126,.435,.484,pale);box(x-.153,1.525,1.93,.048,.053,.255,litUp?'#5bffb8':'#69908e',litUp?.93:.08);
    if(!bays.some(v=>connected212(v.c)))for(const r of [.25,.28])for(let j=0;j<11;j++){
     const point=k=>[x-.062, .826+r*cos(k*TAU/11),1.94+r*sin(k*TAU/11)];link(point(j),point(j+1),.033,blue)
    }
   }
  }
  if(front)box(s*(w+a.width*.5)*.5,0,d,w-a.width*.5,3.38,.162,wall);
  if(back){
   box(s*(w+.779)*.5,0,-d,w-.779,3.38,.158,wall);box(s*(w+.779)*.5,.074,-d+.085,w-.779,1.12,.086,steel);
   box(s*(w+.779)*.5,1.214,-d+.086,w-.779,.15,.091,teal)
  }
  const x=s*(w-.815),z=-d+.37;
  box(x,.043,z,1.268,.887,.528,s===1?'#a74c36':blue);
  for(let i=0;i<3;i++){
   box(x,.09+.274*i,z+.281,1.2,.249,.069,s===1?'#bf5236':steel);box(x,.24+.274*i,z+.322,.79,.027,.038,pale)
  }
  box(x,.923,z,1.302,.069,.59,'#b58357');
  if(back){
   box(x,1.2,z-.249,1.22,.798,.069,'#91664c');
   for(let j=-2;j<=2;j++){
    const u=x+j*.209;box(u,1.447,z-.172,.048,.37,.056,blue);box(u,1.367,z-.172,.089,.223,.068,j%2?'#e7924e':pale)
   }
  }
  for(let j=-1;j<=1;j++){
   cylinder(x+j*.302,.993,z,.092,.242, j===0?'#db9545':pale,8);cylinder(x+j*.302,1.231,z,.062,.043,blue,8)
  }
 }
 if(front){tr(0,d+.638,PI);doorSection216(a,true);tr();box(0,3.24,d,a.width,.14,.19,teal)}
 for(let i=0;i<a.count;i++){
  const x=across216(a.count,i)*a.pitch,b=bays.find(v=>v.i===i),half=a.count===1?1.411:a.pitch*.48;
  for(const j of [-1,1]){
   flat(x+j*half,.025,0,.057,2*d-1.86,pale);flat(x,.026,j*(d-.97),half*2,.054,pale);
   box(x+j*.716,.038,-d+1.203,.62,.074,.105,blue);box(x+j*.716,.116,-d+1.203,.36,.018,.103,'#ffbe58')
  }
  if(back){
   tr(x,0);box(0,2.427,-d+.12,1.416,.399,.117,teal);facadeType(0,2.61,-d+.207,'BAY 0'+(1+i),1.163,.207,pale,.75);tr()
  }
  if(!b)continue;
  const c=b.c,copy={...c,x,z:b.z,a:PI,s:0,ai:false,door:0,steer:0,stand:false,braking:false};
  bodyCar88(copy,false);tr();
  if(connected212(c)){
   const s=b.i===a.count-1?1:-1,q=x+s*(b.w+.133);
   const path=[[w-.36,1.397,1.93],[w-.45,.12,2.76],[w-.661,.052,d-.741],[q,.056,d-.741],[q,.064,1.6],[q,.374,-b.d*.416],[x+s*(b.w-.071),.849,-b.d*.532]];
   for(let j=1;j<path.length;j++)link(path[j-1],path[j],.043,'#162030');
   link(path.at(-1),path.at(-2),.071,litUp?'#57c6ae':'#e09a4d')
  }
 }
 if(back){
  box(0,2.315,-d,1.62,1.064,.185,wall);box(0,0,-d,1.6,2.32,.214,blue);box(0,.059,-d+.072,1.394,2.141,.141,'#935737');box(.526,.976,-d+.191,.194,.053,.111,pale);
  box(0,1.352,-d+.152,.92,.527,.046,'#8fb1b7');box(0,2.441,-d+.112,1.38,.391,.141,teal);facadeType(0,2.622,-d+.211,'HOME',1.14,.21,pale,.91)
 }
 flat(0,.036,-d+.568,1.427,.674,'#323f46');for(let j=-3;j<=3;j++)flat(j*.16,.043,-d+.56,.043,.534,'#8f7961');
 if(eye){
  box(0,3.381,0,2*w,.15,2*d,'#9e9c94');
  for(let j=-1;j<=1;j++){
   box(0,3.232,j*d*.635,2*w,.137,.23,blue);
   for(let i=0;i<a.count;i++)box(across216(a.count,i)*a.pitch,3.176,j*d*.635,1.798,.067,.285,lamp,litUp?1:0)
  }
 }
 tr()
}
function overview216(){
 const a=unit216(),pitch=camMode===2?1.42:lookOn()?cl(camPitch+.57,.42,1.22):.836;
 const c=abs(cos(camYaw)),s=abs(sin(camYaw));
 const k=a.half*c+a.deep*s,j=a.deep*c+a.half*s;
 const len=cl(Math.max(1.81*j,1.88*k*H/W+j*.49),8.3,29);
 camera({x:p.x*.08,y:.77,z:p.z*.083},camYaw,pitch,len*camZoom,1.634)
}
