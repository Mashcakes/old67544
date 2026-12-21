// Marks and camera blocking are functions of the scene, not the wall clock.
// A resumed episode must not restart an entrance or move a speaking actor.
function filmMarks56(m,c){
 const t=m.at,arrival=1-easeBody(portion(t,0,.156)),leave=m.alternate&&(m.id===0||m.id===3)?easeBody(portion(t,.848,.995)):0;
 return m.actors.map((f,i)=>{
  const s=i?1:-1,steps=i?arrival:leave,beat=cl(t*6-c.beat,0,1);
  const voice=(!m.waiting&&c.i===i)?easeBody(beat/.12)*easeBody((1-beat)/.16):0;
  const turn=-s*(1.99-.22*steps+.045*voice)-(!i?PI*easeBody(portion(leave,0,.51)):0);
  const x=s*(.86+steps*.94+.026*sin(t*9+i)),z=i?-.08-.38*steps:-.52*steps;
  const moving=sin(steps*PI)*.49;
  return {x,z,turn,moving,voice,height:f.height*(1.65+hairRise(f))+heelGain(f)*.01}
 })
}
function filmCamera56(m,c,marks){
 const t=m.at,s=c.i?1:-1,actor=marks[c.i],aspect=W/H,close=m.angle?1:0;
 const dt=cl(realTime-(m.lastFrame??realTime),0,.08);m.lastFrame=realTime;
 m.zoom=mix(m.zoom??close,close,1-Math.exp(-dt*12));
 if(abs(m.zoom-close)<.002)m.zoom=close;
 const h=Math.max(...marks.map(v=>v.height)),a=marks[0],b=marks[1];
 const floor=H<495?.35:m.filming?.414:.456,span=b.x-a.x;
 const pull=.36*(1-easeBody(portion(t,0,.24)))+.21*easeBody(portion(t,.81,1));
 const focal=1.88,wide=Math.max(h*(H<495?2.48:1.94)+pull,(span+1.36)/aspect);
 const tight=Math.max(1.9,actor.height*1.03,1.01/aspect),len=mix(wide,tight,m.zoom);
 const x=mix((a.x+b.x)*.5+.12*sin(t*7),actor.x-s*Math.min(.28,aspect*.35),m.zoom);
 const y=mix(h*.51+(floor-.5)*wide*2/focal,actor.height-tight*(H<495?.292:.347),m.zoom);
 const yaw=mix(.136*sin(t*6.42)-.06,s*.55+.046*sin(t*4),m.zoom);
 camera({x,y,z:mix(0,actor.z,m.zoom)},yaw,mix(.052,.013,m.zoom),len,focal)
}
function filmLight56(m,day){
 const id=m.id,sea=id===1,desert=id===3;
 lightState();lit=day?[1.08,1,.96]:sea?[.83,.96,1.13]:[1.07,.91,1.05];night=day?.08:.39;farPlane=90;fog=day?[.95,.71,.62]:[.25,.22,.38];
 const g=sky2,w=sky.width,h=sky.height;
 g.setTransform(1,0,0,1,0,0);
 const skyColors=desert?['#6b5689','#fc9268','#ffdfa5']:day?['#4178a8','#81bac9','#ffe1b8']:sea?['#121b44','#37628c','#88acc0']:['#252040','#9f4a6d','#ffac69'];
 const bg=g.createLinearGradient(0,0,0,h*.54);skyColors.forEach((v,i)=>bg.addColorStop(i*.5,v));g.fillStyle=bg;g.fillRect(0,0,w,h);
 if(sea||desert||id===0){
  const x=w*(sea?.34:.72)-h*(CAM.a*.59),y=h*(desert?.274:.225),size=h*(desert?.081:.038);
  const halo=g.createRadialGradient(x,y,size*.67,x,y,size*3.85);halo.addColorStop(0,sea?'#c5effe61':'#ffbc6966');halo.addColorStop(1,'#fff7bf00');g.fillStyle=halo;g.fillRect(0,0,w,h);
  g.fillStyle=sea?'#fff3d4':'#ffe1a0';g.beginPath();g.arc(x,y,size,0,TAU);g.fill();
  if(!desert){const r=rng(19527);g.fillStyle='#fff7e995';for(let i=0;i<72;i++)g.fillRect(r(0,w),r(0,h*.39),1.6,1.6)}
 }
}
function pictureCar56(id,approach){
 const bus=id===0,x=bus?1.15+1.05*(1-approach):1.63,z=-3.45,c={...makeCar(-6,bus?18:16,x,z,-PI/2,bus?'#eaa452':'#b63530'),showroom:true,displaySize:1};
 vehicle(c,false);tr();
 // Film-set cars stay off the traffic and save lists. Dress the audience side.
 if(!bus){flat(x,.027,z,4.83,2.14,'#352738');return}
 box(x+.4,.94,z+1.133,7.99,1.29,.044,'#453b4a');
 for(let i=0;i<8;i++){
  const cx=x-3.045+.984*i;
  box(cx,1.088,z+1.16,.859,.994,.04,i===2||i===6?'#735650':'#56434d');
  box(cx,1.777,z+1.186,.855,.31,.021,'#ffc878',.72);
  if(i>1){box(cx-.17,1.14,z+1.191,.39,.268,.02,'#343146');box(cx-.184,1.35,z+1.19,.35,.092,.019,'#4b3947')}
 }
 box(x+.39,2.235,z+1.129,8.13,.128,.034,'#ffdd96',.7);box(x,.64,z+1.16,9.04,.12,.055,'#873c37');
 box(x-2.02,.22,z+1.214,1.06,2.12,.085,'#302634');
 for(const s of [-1,1]){box(x-2.02+s*.255,.43,z+1.266,.43,1.71,.04,'#98716a');box(x-2.02+s*.255,1.39,z+1.292,.42,.72,.022,'#ffca7c',.52)}
 for(const s of [-1,1])box(x+s*4.29,2.39,z+1.05,.14,.081,.091,'#ffe4ab',1)
}
function dressSet56(m){
 const id=m.id,t=m.at;
 // Close the diner and stage at both ends for the reverse angles.
 if(id===2||id===4){
  const diner=id===2;
  box(0,3.84,0,10,.18,11,diner?'#5b6575':'#302236');
  for(const s of [-1,1]){
   box(4.97*s,0,0,.21,4.02,10.66,diner?'#527183':'#51273d');
   box(4.85*s,2.73,0,.04,.19,10.57,m.d[4],.88);
   for(let j=-2;j<=2;j++){
    box(4.83*s,.17,j*1.95,.14,2.21,1.71,diner?'#28344b':'#782c51');
    box(4.74*s,.17,j*1.95,.09,2.21,.13,diner?'#bb9d8b':'#b0525c');
    box(4.69*s,2.4,j*1.95,.16,.055,1.89,'#ffcc9b',.68)
   }
  }
 }
 if(id===0){
  for(let j=-8;j<=8;j++){flat(j*1.6,.027,4.85,1.587,11.05,j%2?'#746478':'#7c697a');flat(j*1.6,.029,-.71,1.588,.15,'#d3a06d')}
  const x=-2.45;
  tr(0,0,0,-.67);cylinder(x,0,-.97,.055,3.07,'#27354a');box(x,2.22,-.97,.76,.85,.11,'#17324e');box(x,2.33,-.9,.65,.62,.03,'#badaca');box(x,2.44,-.878,.45,.29,.03,'#326087');box(x,2.54,-.852,.38,.12,.04,'#ceead9');
  for(const s of [-1,1])box(x+s*.132,2.396,-.856,.088,.066,.04,'#295076');
  tr(.065,.02,.19);box(0,.037,0,.55,.356,.204,'#814235');box(0,.392,0,.186,.049,.056,'#342336');
  for(const s of [-1,1]){box(s*.18,.03,0,.033,.377,.217,'#ca8950');box(s*.093,.324,.104,.058,.043,.029,'#f9d38c')}
  box(.126,.219,.115,.092,.119,.016,'#d0dbc4');tr()
 }else if(id===1){
  for(let j=-6;j<24;j++)flat(0,.018,j*.423,25,.413,j%2?'#705866':'#776273');
  for(let j=-5;j<=5;j++){box(j*2,.025,-1.9,.172,1.21,.17,'#534653');box(j*2,1.21,-1.9,.202,.072,.202,'#bdaf93')}
  const flash=.5+.49*cos(PI*12*t),x=2.4;
  oval(3,-.12,-19,5,.82,3,'#3d5064',10);cylinder(x,.36,-19,.87,4.89,'#e0daca',10,.53);cylinder(x,2,-19,.79,1.1,'#a54642',10,.73);
  cylinder(x,5.19,-19,.84,.24,'#2f3746');cylinder(x,5.43,-19,.53,.58,'#ffe8a3',8,.53,flash);cylinder(x,6,-19,.89,.78,'#cb5543',8,.05);
  for(let i=0;i<3;i++)oval(-5+i*1.67,.44,-10,.125,.128,.12,'#ffe194',6,.5+.49*cos(PI*(t*24+i*.4)));
  for(let i=0;i<45;i++)flat(sin(i*1.77+t*2)*10,.014,-5.7-i*.44,1.45,.125,i%3?'#34789a':'#5ba5ad');
 }else if(id===2){
  for(let i=-9;i<=9;i++)for(let j=-2;j<=17;j++)flat(i*.54,.019,j*.54,.535,.535,(i+j)%2?'#e4d4b8':'#4c4255');
  for(let i=-4;i<=4;i++){
   const x=i*1.73;box(x,1.72,-5,.84,.98,.08,'#f6cd9d');for(let j=0;j<4;j++)box(x,1.84+j*.13,-4.941,.58-.04*j,.05,.06,'#ad4c4b');
   link([x,3.81,-2.5],[x,2.82,-2.5],.022,'#443141');cylinder(x,2.54,-2.5,.297,.331,'#d84746',9,.124);cylinder(x,2.52,-2.5,.232,.035,'#ffe48b',9,.232,1)
  }
  cylinder(0,.99,-2.23,.376,.055,'#d4f3f2');cylinder(0,1.041,-2.23,.309,.102,'#c76936',12,.34);cylinder(0,1.14,-2.23,.306,.028,'#f7c675');
  for(const s of [-1,1])for(let i=0;i<3;i++)cylinder(s*(1.5+i*.194),.99,-2.17,.07,.23,i===1?'#f6ce62':'#d3444a',6,.044)
 }else if(id===3){
  for(let i=-10;i<=10;i++){let y=1.66+2.46*(1+sin(i*7.45+1.72));tapered(i*5.5,-.09,-21,10,y,8,2.76,2,i%3?'#aa6558':'#995558',0,1);tapered(i*5.5+2,-.09,-13,11,.59*y,4,1.8,2,'#784355',0,-1)}
  for(let j=0;j<3;j++){cylinder(-2.42,.03+j*.29,-.99,.391,.27,'#211e30',12);cylinder(-2.42,.104+j*.29,-.99,.397,.051,'#423646',12)}
  for(const s of [-1,1]){const x=4.71*s;cylinder(x,0,-6,.185,3.23,'#384640');for(const side of [-1,1]){const dx=x+.468*side;link([x,1.33,-6],[dx,1.65,-6],.104,'#384640');cylinder(dx,1.58,-6,.116,.75+side*.23,'#384640')}}
 }else if(id===4){
  const gold='#ffd290';for(let i=-14;i<32;i++)flat(0,.016,i*.313,15,.309,i%2?'#774059':'#703959');
  for(let i=-12;i<=12;i++){
   const x=i*.43,h=2.36+x*x*.049;link([x,h,-2.5],[x+.43,2.36+(x+.43)**2*.049,-2.5],.012,'#35283b');oval(x,h-.062,-2.5,.054,.087,.054,gold,7,.92)
  }
  for(let s of [-1,1]){const x=s*2.11,z=-1.08;cylinder(x,.031,z,.238,.034,'#211f32');cylinder(x,.059,z,.018,1.33,'#241e32');link([x,1.395,z],[x-s*.23,1.49,z],.032,'#34293b');oval(x-s*.23,1.49,z,.065,.057,.061,'#abb6cb')}
  tr(0,-2.63,.099);oval(0,.29,0,.254,.287,.116,'#e3864b');oval(0,.61,0,.185,.21,.112,'#e3864b');oval(0,.566,.106,.076,.076,.023,'#311e31');box(0,.725,0,.075,.764,.088,'#4a2d39');box(0,1.42,0,.122,.228,.081,'#bb6747');tr()
 }else{
  for(let i=-6;i<=6;i++)for(let j=0;j<6;j++)box(i*1.75+.65*j%1.75,.69*j+.65,-11.66-j,.314,.38,.33,(i+j)%3?'#2a4768':'#ebaa56');
  box(0,3.24,-10,3.61,1.55,.2,'#15304d');for(let j=-3;j<=3;j++)box(j*.431,4.37,-9.85,.31,.16,.057,'#ffe698',.81);
  for(let s of [-1,1]){box(.785*s,3.59,-9.85,1.19,.56,.044,s<0?'#a54847':'#33837d');for(let j=-2;j<=2;j++)box(6*s+j*.55,7.62,-5.83,.42,.39,.14,'#ffd490',1)}
  for(let i=-6;i<=6;i++)flat(i*1.19,.033,-1.89,.056,.365,'#e6e7d8');
  box(0,.419,-1.43,3.63,.081,.448,'#d9ccb6');for(let s of [-1,1])box(1.4*s,.01,-1.43,.114,.41,.39,'#566980');
  oval(.14,.608,-1.388,.192,.125,.126,'#99402a');box(.14,.674,-1.29,.117,.025,.023,'#ffe7b2')
 }
}
function performCast56(m,c,marks){
 tr();for(let i=0;i<2;i++){
  const a=marks[i],f=m.actors[i],power=a.voice*(c.bold?1:.74),z=a.z;
  f.onScreen56={emotion:c.emotion,force:.17+power*.72,speaking:power>.08,power,beat:m.at*6-c.beat,side:i?-1:1,bold:c.bold};
  disc(a.x+.094,.035,z-.046,.42,.232,'#3c3045',12);
  humanoid(f,a.x,z,a.turn,m.at*42+i,a.moving,.034,1,'',false)
 }
}
function screenArms56(d,side,elbow,hand,y,wide){
 const k=d.power*(d.side===side?1:d.bold?.7:.18);if(k<.001)return;
 const beat=sin(PI*d.beat),arc=cos(3*PI*d.beat+side)*.049;
 const e=[side*.335*wide,1.068+y+arc,-.188],h=[side*wide*(d.bold?.345:.24),1.068+y+.216*beat+arc,-.39-.068*beat];
 for(let j=0;j<3;j++){elbow[j]=mix(elbow[j],e[j],k);hand[j]=mix(hand[j],h[j],k)}
}