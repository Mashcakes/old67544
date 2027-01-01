// Floor limits and fixtures use the normal 11 x 8 room coordinates, so the
// two doorways, staff, tools, cargo and shift activities share one scene.
function follow710(){
 if(camMode!==0){const top=camMode===2;return camera({x:.14*p.x,y:.61,z:.12*p.z},camYaw,top?1.435:.79,Math.max(top?11.3:13.81,12.64*H/W)*camZoom,1.62)}
 const yaw=camYaw,len=4.37*camZoom;let pitch=cl(camPitch,.12,.95);
 for(const c of [occupant710(p.lot,1),occupant710(p.lot,2)])if(c){
  const v={x:c.x,z:c.z,w:CAR[c.type].w*.5,d:CAR[c.type].l*.5};
  for(let t=.38;t<len;t+=.2){if(1.2+t*sin(pitch)>CAR[c.type].h+height702(c)+.24)break;
   if(gap212(v,{x:p.x-sin(yaw)*t*cos(pitch),z:p.z+cos(yaw)*t*cos(pitch)})<.16){pitch=Math.max(pitch,.86);break}
  }
 }
 camera({x:p.x,y:1.24,z:p.z},yaw,pitch,len,1.68)
}
function rollOffset710(s){
 const k=s.phase==='out'?easeBody(portion(s.t,1,4.49)):1-easeBody(portion(s.t,-.51,3.38));
 return (s.phase==='out'?6.6:5.38)*k
}
function lens710(c){
 if(c){
  const view=bay658,d=CAR[c.type],h=H>W;
  const gap=(4.43+d.l*.48)*view.zoom,scale=cl((H-221)/H,.39,.75)*cl(W/(H*.84),.51,1);
  const focal=cl(Math.min(2.51*scale,W/H*2.52),.535,1.84);
  const y=d.h*.47+height702(c)-gap/focal*cl((view.work?144:204)/H,.145,h?.33:.455);
  return camera({x:c.x,z:c.z,y},view.yaw,cl(view.pitch,.062,.67),gap,focal)
 }
 const s=roll710,a=s.c;
 if(s.phase==='open'){
  const b=L[s.id].bay701;return camera({x:mix(a.x,s.door.x,.46),y:1.48,z:mix(a.z,s.door.z,.37)},b.yaw+(s.lane===1?-.39:.39),.268,8.96,cl(1.97*W/H,.85,1.57))
 }
 const off=rollOffset710(s);
 camera({x:a.x*.93,y:1.05,z:a.z+off*.68},PI+Math.sign(a.x)*(.846+.065*off),.259,6.42+off*.41,cl(1.88*W/H,.81,1.56))
}
function room710(){
 const id=p.lot,b=L[id].bay701,paint=id==='paint',{ink,rib,stripe}=b,metal=paint?'#397477':'#426493',wall=paint?'#bdc5bb':'#bbc6cc';
 const W0=7.15,D=5.2,inspect=inspecting710(),moving=rolling710()&&roll710,eye=camMode===1&&!inspect&&!moving;
 // Cut away foreground fixtures during inspection, including when the
 // player orbits past the counter. The walkable room itself never changes.
 const subject=inspect||moving?.c;
 const blocks=(x,z,r)=>{
  if(!subject)return false;
  const dx=x-subject.x,dz=z-subject.z,near=-dx*CAM.F[0]-dz*CAM.F[2];
  return near>.2&&abs(dx*CAM.R[0]+dz*CAM.R[2])<2.38+r
 };
 const high=CAM.eye[1]>4.53,litUp=serviceOpen(L[id])&&outage114()!==1;
 lit=litUp?[1.067,1.038,.998]:[.69,.73,.81];fog=[.29,.34,.41];tr();
 const light=litUp?'#fff8dc':'#969793';
 box(0,-.27,0,14.46,.27,10.57,'#303945');flat(0,.005,0,14.29,10.39,paint?'#898a84':'#7b8289');
 for(let i=-5;i<=5;i++)flat(i*TILE,.009,0,.019,10.38,'#5e6666');
 for(let j=-3;j<=3;j++)flat(0,.011,j*TILE,14.32,.019,'#606765');
 const back=eye||CAM.eye[2]>-D+.27,front=eye||CAM.eye[2]<D-.27;
 if(back){
  box(0,0,-D,14.46,4.62,.142,wall);box(0,.03,-5.096,14.23,1.66,.091,ink);box(0,1.706,-5.073,14.18,.18,.085,stripe);
  box(0,2.12,-5.072,5.62,2.09,.094,ink);facadeType(0,3.47,-4.997,paint?'TESSA':'HARBOR',4.6,.811,rib,.55,true);
  facadeType(0,2.592,-4.994,paint?'COLOR STUDIO':'AUTO SERVICE',4.18,.324,stripe,.51);
  for(let i=-1;i<=1;i++)box(i*1.56,2.016,-5.031,1.524,.045,.09,'#ecddca');
  for(let i=-3;i<=3;i++){
   const x=-4.62+i*.363;
   box(x,1.28,-5.015,.313,1.284,.105,metal);
   if(paint){for(const h of [1.42,1.78,2.14])box(x,h,-4.943,.287,.263,.025,['#a45844','#e6a945','#e0d3b4','#429890','#527f99','#35536c','#302734'][i+3])}
   else{box(x,1.901,-4.919,.082,.514,.09,'#dae0df');box(x,1.452,-4.923,.117,.47,.094,i%2?stripe:ink)}
  }
 }
 for(const sign of [-1,1]){
  const n=sign<0?1:2,x=liftX710(n),v=occupant710(id,n),d=b.doors[n-1];
  if(eye||sign*CAM.eye[0]<W0-.18){
   box(sign*W0,0,0,.155,4.62,10.47,wall);box(sign*7.049,.05,0,.11,1.398,10.37,ink);box(sign*7.044,1.52,0,.105,.184,10.31,stripe);
   for(let j=-2;j<=2;j++){
    box(sign*7.019,.07,2.32*j,.157,4.55,.133,metal);
    if(j<2){box(sign*7.026,2.29,j*2.32+1.16,.117,1.19,2.02,'#49616d');
     for(const u of [-.51,.51])box(sign*6.966,2.409,j*2.32+1.16+u,.075,.931,.932,daylight710(),.27)
    }
   }
   if(paint)for(let j=0;j<16;j++)for(const k of [0,1])box(sign*6.976,1.779+k*.245,4.02-j*.249,.081,.232,.24,(j+k)%2?ink:rib)
  }
  flat(x,.018,.494,4.15,8.77,'#4c565c');flat(x,.021,.35,3.626,7.8,'#636869');
  for(const s of [-1,1]){
   flat(x+s*.843,.022,.42,.41,7.87,'#323b3e');flat(x+s*2.01,.023,1.09,.094,8.187,stripe);
   for(let j=-3;j<=3;j++)flat(x+s*1.82,.024,.51+j*1.18,.071,.546,'#e2dccb');
   const a=x+s*2.24,obscure=blocks(a,.19,.27);
   box(a,.023,.19,.538,.106,.65,ink);
   if(obscure||!eye&&abs(CAM.eye[0]-a)<.81&&abs(CAM.eye[2]-.19)<1.7)continue;
   box(a,.101,.19,.303,3.395,.37,metal);box(a,3.314,.19,.384,.16,.419,ink);
   box(a,1.187,.416,.278,.654,.118,ink);box(a,1.56,.493,.17,.124,.041,v?.order702?stripe:'#8de1bc',.49);
   for(let j=0;j<5;j++)box(a,.16+j*.149,.391,.316,.066,.038,j%2?ink:stripe);
   if(!high){box(x+s*1.57,4.35,0,.12,.184,10.36,ink);box(x+s*1.57,4.297,.242,.143,.056,7.92,light,litUp?.97:.02)}
  }
  if(!high){box(x,3.437,.189,4.818,.285,.366,metal);box(x,3.447,.412,1.643,.244,.09,ink);facadeType(x,3.57,.474,'LIFT 0'+n,1.214,.158,rib,.48)}
  flat(x,.027,-2.82,3.97,.119,stripe);flat(x,.026,4.23,3.971,.068,rib);
  for(let i=-7;i<=7;i++)flat(x+i*.21,.028,4.339,.154,.049,'#252a31');
  if(front){
   const gap=3.61*d.open;
   box(x,3.58,5.17,5.66,1.02,.151,ink);
   for(let i=0;i<10;i++){
    const y=.012+i*.357+gap;if(y>=3.58)continue;
    box(x,y,5.17,5.418,.348,.148,i===0?ink:'#9da8af');box(x,y+.28,5.079,5.41,.032,.049,'#d4dbd9');
    if(i===5)for(let w=-2;w<=2;w++)box(x+1.031*w,y+.012,5.066,.92,.239,.074,daylight710(),.21)
   }
   if(gap>.01){box(x,.014,6.89,5.83,4.78,.12,daylight710(),.6);flat(x,.004,6.486,5.84,2.754,'#757675')}
   for(const r of [-1,1])box(x+r*2.823,0,5.131,.163,4.48,.214,metal);
   box(sign*6.794,0,5.142,.747,4.46,.19,ink);
   tr(x,5.05,PI);facadeType(0,4.01,.032,'BAY 0'+n,1.95,.344,rib,.61);tr()
  }
 }
 if(front){
  box(0,0,5.162,1.75,4.64,.17,wall);box(0,.013,5.055,1.43,2.81,.12,ink);box(0,1.12,4.981,1.224,1.44,.037,daylight710(),.34);
  box(0,1.017,4.939,1.261,.091,.084,rib);tr(0,4.945,PI);facadeType(0,3.106,.006,'EXIT',.976,.263,'#4f9b79',.49);tr()
 }
 if(!high){
  box(0,4.628,0,14.49,.219,10.54,'#566070');
  for(let i=-2;i<=2;i++){box(0,4.33,i*2.48,14.34,.241,.156,ink);box(0,4.24,i*2.48,2.6,.071,.25,light,litUp?.92:0)}
 }
 for(const f of roomFurniture()){
  const q=furnPos(f);if(!blocks(q.x,q.z,Math.max(...furnSize(f))*TILE*.64))furniture3(f)
 }
 for(const a of guests)if(!subject||dist(a,subject)>2.1&&!blocks(a.x,a.z,.38))renderLocal(a);
 for(let i=1;i<=2;i++){
  const c=occupant710(id,i);if(!c)continue;
  const edit=inspect===c&&!c.order702&&bay658.o,gliding=moving&&moving.c===c;
  const display=edit?{...c,col:edit.col||c.col,build:{...rig(c),wheel:edit.rim??rig(c).wheel}}:gliding?{...c,z:c.z+rollOffset710(moving),wheel:(c.wheel||0)-rollOffset710(moving)/.34}:c;
  bodyCar88(display,false)
 }
 if(G.orders702?.length)workers702();tr()
}
function daylight710(){return G.h>6&&G.h<19?'#a2cdde':'#33435e'}
function labels710(){
 if(!opt.bubbles)return;
 for(let i=1;i<=2;i++){
  const c=occupant710(p.lot,i);if(!c||dist(c,p)>6.8)continue;
  const j=c.order702;screenLabel(c,CAR[c.type].h+height702(c)+.34,CAR[c.type].n,'#9cdcc5',j?stage702(j)+' · '+left702(j):'Bay 0'+i,()=>j?openOrder702(c):show('reception701',{id:p.lot}),42)
 }
}
