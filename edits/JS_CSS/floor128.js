// The temporary stage uses real game locations at the two public games.
// Rehearsals use a separate mat, with no changes to the player's lot or kit.
function team128(m,b){
 const faces=crew128.map(([name],i)=>profile({name,age:[23,26,22,25,29][i],gender:i===2||i===4?'man':'woman',hair:[7,1,4,22,0][i],body:[2,0,1,3,4][i],height:[.99,.95,1.04,.96,1.026][i],pal:{skin:['#935842','#e0aa80','#734535','#bc764c','#f1bd98'][i],hair:['#211624','#382126','#21191f','#9b4e39','#3b3031'][i]}}));
 const partner=faces.splice(b.partner,1)[0];faces.splice(m.slot===1?1:0,0,partner);faces.splice(m.slot,0,p.f);
 return faces.map((f,i)=>{
  const own=i===m.slot,look=[67,59,64][own?b.uniform:f.gender==='woman'?2:0];
  const kit={...f,look,shades:false,wrist:0,shoes:0,mobility:false,pal:{...f.pal,shirt:own?'#e74936':'#174968',pants:'#212a48',accent:own?'#ffdb79':'#56c7c2',shoes:'#fff7e4'}};
  return own?rememberActor(p,kit):kit
 })
}
const marks128=[[[0,1.07],[-1.78,.03],[1.78,.03],[1.09,-2.55],[-3.18,-1.81],[3.18,-1.81]],[[0,.48],[-1.19,-1.42],[1.19,-1.42],[0,-2.84],[-2.38,.88],[2.38,.88]],[[0,1.13],[-1.94,.91],[1.94,.91],[-1.09,-1.68],[-2.98,-1.62],[2.98,-1.62]]];
function motion128(m,i){
 const own=i===m.slot,t=m.t-(own?0:.04*sin(i*2.27)+(m.kind==='clinic'?.18:0));
 const n=cl(Math.floor((t+.73)/2),0,m.notes.length-1),note=m.notes[n],move=note.k,failed=own&&note.grade===0;
 const cue=t-note.t-(own?(note.delta||0)*.45:0),turn=(n%3===1?-1:1),last=n===m.notes.length-1,beat=sin(t*PI),hop=move===3&&!note.special&&!m.grounded&&!failed;
 const hit=easeBody(portion(cue,-.563,.086))*(last?1:1-easeBody(portion(cue,.83,1.31)))*(failed?.2:1);
 const bounce=hop?sin(portion(cue,-.042,.873)*PI):0,dip=hop?(Math.max(0,sin(PI*portion(cue,-.65,.012)))+.86*Math.max(0,sin(PI*portion(cue,.82,1.32))))*.156:.05*Math.max(0,-beat);
 const phrase=cl(Math.floor((t+1.47)/8),0,m.phrases.length-1),prev=marks128[mod(phrase-1,3)][i],next=marks128[phrase%3][i],to=phrase?easeBody(portion(t,8*phrase-1.47,8*phrase+.24)):1;
 const group=m.lift?easeBody(portion(t,m.feature-2.36,m.feature-.086))*(1-easeBody(portion(t,m.feature+4.24,m.feature+5.68))):0;
 const raise=m.raised?easeBody(portion(m.t,m.feature+.47,m.feature+1.68))*(1-easeBody(portion(m.t,m.feature+3.06,m.feature+4.34))):0;
 const shift=move===2?turn*.143*hit:move===3&&m.grounded?turn*.157*hit:0;
 let x=mix(prev[0],next[0],to)+shift,z=mix(prev[1],next[1],to),y=bounce*.372,a=PI+.117*shift+.044*sin(PI*t/2+i);
 const pod=[[0,.23],[-.638,.182],[.638,.182],[0,-.464],[-2.03,.15],[2.03,.15]][i];
 x=mix(x,pod[0],group);z=mix(z,pod[1],group);
 const support=i===1||i===2||i===3,flyer=i===0;
 if(support)a=mix(a,i===1?PI/2:i===2?PI*1.5:PI,group);
 if(flyer)y+=raise*1.525;
 const balance=raise>.02,back=i===3,lock=support?group:0;
 const travel=cl(sin(PI*to)+sin(PI*group),0,1),march=sin(PI*t*2.22)*travel;
 return {x,z,y,a,own,move,hit,turn,t,group,raise,lock,back,inv:1/m.team[i].height,bounce,step:m.grounded,march,
  dip:(1-group)*dip+(support?.156:flyer?.105:0)*group*(1-raise),lean:dip*.69*(1-group)+lock*.084*(1-raise),
  roll:(1-group)*(move===2?.078*turn*hit:.018*beat),
  poms:!m.lift||i>3,raised:balance&&flyer}
}
function arms128(v,s,e,h,bob,w){
 const {move,turn,lock,raise,back}=v,base=1.35+bob,vpose=move===0||v.raised,diag=move===2&&!v.raised,clap=move===1&&!v.raised;
 let hit=v.raised?1:v.hit;
 const idle=[.374*w,base-.452,-.135],prep=[.471*w,base-.192,-.081];
 let pos=vpose?[.566*w,base+.478,-.092]:clap?[.064,base+.017,-.37]:diag?[.631*w,base+.329*turn*s,-.05]:[.778*w,base+.036,-.111];
 const elbow=clap?[.356*w,base-.24,-.282]:[.5*(pos[0]+.24*w),base+(pos[1]-base)*.48,pos[2]*.57];
 for(let k=0;k<3;k++){
  const dir=k===0?s:1;
  h[k]=dir*mix(idle[k],pos[k],hit);e[k]=dir*mix(prep[k],elbow[k],hit)
 }
 if(lock){
  const top=(back?1.795:1.505)*v.inv,lh=mix(base-.38,top,raise);
  const target=back?[s*.157,lh,-.53]:[s*.119,lh,-.481];
  const hinge=[s*.308,mix(base-.27,top-.202,raise),-.212];
  for(let k=0;k<3;k++){h[k]=mix(h[k],target[k],lock);e[k]=mix(e[k],hinge[k],lock)}
 }
 if(v.poms)pom128(h,v,s,clap)
}
function feet128(v,s,k,f){
 const {turn,hit,move,step,bounce,group}=v,active=turn===s,split=move===3&&!step?bounce:0;
 const out=(move===2||move===3&&step)&&active?hit*.19:0,spread=(.069+out+split*.43)*(1-group);
 const lift=Math.max(0,s*v.march)*(1-bounce);
 k[0]+=s*spread*.57;k[1]+=split*.165+.062*lift;k[2]-=v.dip*.85+split*.119+lift*.101;
 f[0]+=s*spread;f[1]+=split*.296+.117*lift;f[2]+=(1-group)*(s*.062*sin(PI*v.t/2)-out*.52)-.137*lift
}
function pom128(h,v,s,clap){
 const small=clap&&v.hit>.42,r=small?.119:.173,me=v.own,base=me?'#f77628':'#16a2ae',light=me?'#ffef83':'#cdf7e7';
 const [x,y,z]=h,u=x+s*.018,b=y-.018,c=z-.032,turn=.392*sin((v.t+3*s)*6.3);
 oval(u,b,c,r,.89*r,.86*r,base,6);
 for(let i=0;i<14;i++){
  const a=turn+i*TAU/14,tip=r*(1.04+.24*sin(2.935*i+turn));
  polygon([pt(u+r*.43*cos(a-.36),b+r*.43*sin(a-.36),c-.81*r),pt(u+tip*cos(a),b+tip*sin(a),c-.275*r),pt(u+.46*r*cos(a+.39),b+.46*r*sin(a+.39),c-.846*r)],i%3===0?'#fff5e1':i%2?light:base,1,.21)
 }
}
function trim128(f,hip,waist,w,should){
 const cream='#fff3d8',a=f.pal.accent;
 for(const s of [-1,1]){
  const x=s*.24*w;
  for(const [y,col] of [[-.027,cream],[-.093,a]])link([x,should-.021+y,-.158],[0,should-.154+y,-.184],.036,col,.036,5);
  link([s*.163*w,should+.04,-.119],[0,should-.043,-.163],.02,cream,.021,5)
 }
 tapered(0,waist-.075,0,.481*w,.047,.356,.477*w,.35,a);
 if(f.look===64)clothBand(hip-.276,hip-.242,.361*w,.233,.343*w,.232,cream)
}
function bleachers128(m){
 const f=m.half;if(f&&glReady)cheeringFans(f);
 const c=cl(m.chain/8,0,1),origin=m.site?worldField(m.site,0,0):{x:0,z:0};
 tr(origin.x,origin.z,m.site==='stadium'?PI/2:0);
 const dark='#1c2d47',orange='#ee6040',white='#fff1d4',teal='#268585';
 if(!m.site){
  flat(0,.022,0,44,38,'#ae8059');
  for(let k=-16;k<=16;k++)flat(k,.032,0,.033,38,'#946846');
  box(0,-.1,-8.6,49,19,.36,'#29334b');box(0,.03,-8.26,49,1.83,.49,'#1c2439');
  for(let i=-8;i<=8;i++){
   const x=i*2.99;box(x,1.93,-8.36,2.88,6.42,.36,i%2?'#3e4a66':'#434d69');
   if(abs(i)>1){box(x,3.24,-8.121,2.42,2.08,.125,'#93becf',.56);for(const y of [3.46,4.22,5.14])box(x,y,-8.017,2.48,.075,.079,'#2c3551')}
   box(x+1.46,.03,-8.02,.11,10,.151,'#252b40');box(x,6.48,-8.013,2.31,.134,.19,white,.93)
  }
  for(const side of [-1,1]){
   box(side*11,.07,-2,.26,13,13,'#414963');
   for(let j=-2;j<=2;j++)box(side*10.82,.06,j*3, .22,1.9,2.86,dark);
   box(side*3.63,1.325,-8.061,.62,4.13,.083,orange);box(side*3,1.32,-8.036,.171,4.14,.089,'#fec671')
  }
  box(0,1.54,-7.97,5.32,3.68,.18,dark);facadeType(0,4.525,-7.839,'PALMERA',4.39,.69,white,.45);facadeType(0,3.47,-7.824,m.kind==='meet'?'COASTAL CUP':'PULSE',4.4,.82,'#ffb355',.55);
  for(let j=-5;j<=5;j+=2){
   const x=j*1.16;box(x,.06,-6.085,2.132,.309,.615,'#795547');box(x,.364,-6.03,2.16,.095,.626,'#c28b57');
   if(!m.crowd){cylinder(x+.44,.47,-6.1,.074,.29,teal);box(x+.44,.76,-6.1,.079,.042,.074,white);box(x-.324,.455,-6.034,.518,.284,.394,'#283048')}
  }
 }
 if(m.crowd){
  const far=m.site==='stadium',dist=far?-9.85:-5.513;
  for(let side of [-1,1]){
   const x=side*5.11;
   box(x,.1,dist,.096,3.42,.12,white);box(x,1.37,dist,.955,2.03,.086,side===1?orange:teal);
   for(let j=0;j<3;j++)link([x-.448,1.765+j*.633,dist+.06],[x+.45,1.49+j*.633,dist+.06],.075,white,.075,4)
  }
  if(!m.site){
   for(let row=0;row<3;row++)for(let j=-10;j<=10;j++){
    const x=j*.765,z=-5.97-row*.651,u=m.t*3.14-j*.671+row,dy=cl(sin(u),0,1)*(.072+.14*c),y=.499+row*.488+dy;
    const skin=['#935439','#fab685','#bf8262'][mod(row+j,3)];
    box(x,.01,z,.742,.49+row*.488,.65,dark);box(x,y,z,.37,.49,.271,[teal,white,orange,'#4096d0'][mod(j,4)]);box(x,y+.482,z,.238,.245,.242,skin);
    if(j%2===0)for(let s of [-1,1])link([x+s*.18,y+.4,z],[x+s*.35,y+.696+.11*sin(u),z+.072],.052,skin)
   }
  }
 }
 // The travel mat is raised just above the real painted court lines.
 box(0,.092,-.64,9.77,.083,7.99,dark);flat(0,.177,-.64,9.49,7.69,'#26476a');
 for(let i=-4;i<5;i++)flat(1.036*i,.18,-.641,1.021,7.69,i%2?'#235474':'#235075');
 for(const side of [-1,1]){
  flat(side*4.508,.185,-.641,.064,7.261,white);flat(0,.185,-.64+side*3.617,9.066,.066,white);
  flat(side*4.66,.184,-.641,.135,7.587,orange);flat(0,.184,-.64+side*3.761,9.457,.135,orange);
  for(let i=0;i<4;i++){
   const r=side*(3.89-i*.367);quad(pt(r,.19,2.82),pt(r-.194*side,.19,2.82),pt(r+.074*side,.19,2.275),pt(r+side*.269,.19,2.275),i===2?orange:teal)
  }
 }
 ring(0,.184,-.325,1.94,.061,'#568499',36,.05);
 for(let x=-3;x<=3;x++)for(const z of [-1.81,1.752]){flat(x,.19,z,.164,.031,'#e7bb7e');flat(x,.19,z,.033,.166,'#e7bb7e')}tr()
}
function frameTeam128(m,axis,root){
 // Fit the entire motion between the two control strips. Cache their
 // bounds across frames, including phone safe areas and landscape pads.
 const size=m.frameSize;
 if(!size||size.w!==innerWidth||size.h!==innerHeight){
  const el=$('pulse128'),top=el.querySelector('.board128')?.getBoundingClientRect().bottom||0,low=el.querySelector('.rack128')?.getBoundingClientRect().top||innerHeight;
  m.frameSize={w:innerWidth,h:innerHeight,mid:(top+low)/innerHeight*.5,usable:cl((low-top)/innerHeight-.052,.27,.82)}
 }
 const {mid,usable}=m.frameSize,t=m.t,ar=W/H,still=calm95.matches||m.wide;
 const feature=m.lift?still?1:easeBody(portion(t,m.feature-1.1,m.feature+1.39))*(1-easeBody(portion(t,m.feature+3.32,m.feature+5.12))):0;
 const pitch=m.wide?.249:still?.12:.128+.021*sin(t*.249),yaw=axis+(still?0:sin(t*.219+.54)*.084);
 const height=Math.max(1.04,p.f.height)*2.1+.058+feature*1.54,near=1.18-.86*feature;
 const fit=.94*height/usable+near+.36,required=Math.max(5.58,fit,(m.wide?7.55:5.89)/ar)+(m.wide?.98:0);
 // Avoid putting a portrait-format camera behind the front bleachers.
 const distance=Math.min(9.14,required),focal=1.877*distance/required;
 const y=.229+height*.5-Math.min(1,(.5-mid)*(distance-near)*2/focal)-near*sin(pitch);
 camera({x:root.x,y,z:root.z},yaw,pitch,distance,focal)
}
function screen128(m){
 const {site,t}=m,axis=site==='stadium'?PI/2:0,base=site?worldField(site,0,0):{x:0,z:0};
 frameTeam128(m,axis,base);
 const state=lightState();markers=[];const meshes=[];
 if(site){
  lit=lit.map(v=>Math.max(.86,v));night=Math.min(night,.28);drawSky(state);
  for(const z of chunks)if(z.always||inFrame58(z))meshes.push(z.m)
 }else{
  lit=[1.065,1.033,1.062];night=.05;farPlane=75;fog=[.212,.251,.349];
  sky2.setTransform(1,0,0,1,0,0);sky2.fillStyle='#1e2538';sky2.fillRect(0,0,sky.width,sky.height)
 }
 bleachers128(m);
 for(const [i,f] of m.team.entries()){
  const v=f.pulse128=motion128(m,i),q=site?worldField(site,v.x,v.z):v;
  tr();disc(q.x,.195,q.z,.423,.302,'#173652',11);
  if(v.own)ring(q.x,.198,q.z,.526,.052,'#ffc879',24,.89);
  humanoid(f,q.x,q.z,v.a+axis,t*PI,0,.191+v.y,1)
 }
 tr();meshes.push(finishMesh(true));renderMeshes(meshes);ink2.clearRect(0,0,W,H)
}