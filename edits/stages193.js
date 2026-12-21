// Scenery stays in film coordinates and never registers a world collider.
function studio193(m,act,t){
 const day=m.season===1,stacks=act===1,dark='#16182c',cherry='#a64646',wood='#994b38';
 lit=day?[1.2,1.06,1]:[1.22,.96,1.18];night=day?.04:.23;fog=[.097,.123,.247];
 skyline69(m,t);tr();flat(0,.012,1,32,15,'#342738');
 for(let j=-8;j<=8;j++)flat(.53*j,.019,0,.514,8,j%2?'#62414b':'#684350');
 const hot=day?'#ffc768':'#fc3552',blue='#45d9ed';
 for(let j=-3;j<=3;j++)box(j*1.69,0,-3.53,.078,4.2,.13,dark);
 box(0,2.54,-3.53,19,1.8,.21,'#382d41');box(0,.017,-3.53,19,.58,.22,wood);
 box(0,.55,-3.32,16,.073,.26,dark);box(0,.604,-3.19,16,.022,.029,blue,.66);
 for(const side of [-1,1]){
  const x=2.84*side;
  for(let j=0;j<12;j++){
   box(x+side*(j*.18-.91),0,-2.88,.147,4.1,.276,j%2?'#552f37':'#492936');
   box(x+side*(j*.18-.91),2.39,-2.729,.154,.064,.046,hot,.93)
  }
  box(x,0,-2.68,1.21,2.24,.43,dark);
  for(let n=0;n<3;n++){
   const y=.58+.59*n;box(x,y-.257,-2.4,1,.503,.116,'#302e41');
   oval(x,y,-2.314,.216,.216,.057,'#131326',10);oval(x,y,-2.268,.084,.084,.031,n===1?cherry:'#585062',9)
  }
  box(side*2.07,.06,-1.78,.089,2.25,.102,blue,.87)
 }
 if(stacks){
  box(0,0,-2.8,4.78,3.38,.51,'#291e2c');
  for(let row=0;row<5;row++){
   const y=.235+row*.593;box(0,y,-2.483,4.85,.073,.22,wood);
   for(let j=0;j<37;j++){
    const x=(j-18)*.124,h=.38+.112*sin(j*11+row*.47);
    if(abs(x)<.59&&row===2)continue;
    box(x,y+.072,-2.435,.106,h,.195,['#d69752','#b34a54','#e3c9aa','#85475d','#6b9da7','#563f50'][mod(j*7+row*11,6)])
   }
  }
  box(0,1.48,-2.24,1.07,.56,.34,'#838ca2');
  for(let s of [-1,1]){const x=.242*s,y=1.77;oval(x,y,-2.05,.217,.217,.03,dark,12);for(let i=0;i<3;i++){const a=t*1.45+i*TAU/3;link([x,y,-2.01],[x+.163*sin(a),y+.163*cos(a),-2.01],.019,'#e7c397',.023,5)}}
 }else{
  box(0,2.12,-3.109,1.68,.52,.241,dark);box(0,2.155,-2.974,1.59,.443,.03,'#9b1c38',.46);
  facadeType(0,2.37,-2.943,'ON AIR',1.32,.244,'#fff0d2',1);
  for(const s of [-1,1]){box(1.24*s,2.28,-3.19,.66,.051,.078,hot,.92);box(1.18*s,2.4,-3.19,.55,.023,.078,hot,.82)}
  box(0,.07,-2.015,4.42,.93,.95,'#392638');box(0,1,-2.02,4.57,.102,1.06,'#af6251');
  panel69(0,1.173,-2.161,1.16,.57,'#06263f');
  for(let j=0;j<18;j++){const x=(j-8.5)*.053,h=.078+.28*(.5+.5*sin(j*.7+t*4));box(x,1.25,-2.07,.038,h,.017,j%5?blue:'#ffae46',.8)}
  for(let s of [-1,1]){
   cylinder(1.38*s,1.132,-1.91,.412,.088,dark,18);cylinder(1.38*s,1.218,-1.91,.106,.021,hot,12);
   link([1.69*s,1.244,-2.25],[1.48*s,1.264,-1.86],.021,'#efdaca');
   box(s*1.67,.231,.442,.16,.792,.24,dark);
   link([s*1.67,1,.438],[s*1.21,1.67,.423],.032,dark);link([s*1.21,1.67,.423],[s*.562,1.448,.39],.029,dark);
   oval(s*.53,1.433,.376,.084,.105,.085,'#202331',9);box(s*.527,1.38,.43,.115,.019,.072,hot,.88)
  }
  // Desk, faders, three incoming lines. The last lamp follows the call.
  box(0,.077,.813,3.5,.704,.661,'#742f3a');box(0,.776,.808,3.71,.068,.711,'#be6652');
  box(0,.826,.771,1.78,.073,.542,dark);
  for(let j=-6;j<=6;j++){
   box(j*.119,.901,.746,.041,.013,.308,'#555468');box(j*.119,.911,.721+.084*sin(j),.064,.035,.05,'#dcceb5');
   box(j*.119,.9,.993,.081,.023,.054,j%3?hot:blue,.94)
  }
  for(let j=0;j<3;j++)box(-1.48+j*.113,.844,.84,.082,.049,.099,j!==2?'#f0c377':sin(t*4)>.1?'#ff2249':'#852333',.82);
  box(0,.723,1.101,3.49,.029,.107,hot,.82)
 }
}
function palm193(x,z,t,h){
 const top=x-Math.sign(x)*.49;
 link([x,0,z],[top,h,z],.104,'#875741',.072,7);
 for(let j=0;j<9;j++){
  const a=j*TAU/9,dx=cos(a),dz=sin(a),mid=[top+dx*.75,h+.27+.07*sin(t+j),z+dz*.65];
  link([top,h,z],mid,.082,'#306346',.17,5);link(mid,[top+dx*1.8,h-.4+.21*cos(j*3+t),z+dz*1.78],.173,'#4c9655',.009,5)
 }
}
function jetty193(m,act,t){
 const shack=act===1;lit=[1.19,1.06,.93];fog=[.21,.63,.78];night=.024;
 flat(0,.012,1.82,52,10.28,'#e8b674');flat(0,-.076,-28,140,56,'#2f99b6');
 for(let j=0;j<18;j++){
  const x=(j-9)*1.48,z=-3.46+.077*sin(j*.87+t*1.2);
  flat(x,.01,z,1.49,.18,'#a4e3cc');flat(x,.013,z-.13,1.49,.074,'#ffefbf')
 }
 for(let i=0;i<17;i++){
  const z=-3.63-1.81*i+.26*sin(t*.52+i),x=4.18*sin(i*63.129+t*.21);
  flat(x,.002,z,4.3+.71*cos(i),.18,i%2?'#ffd493':'#8dddd7');flat(-x,.002,z-.61,2.844,.089,'#c0eac8')
 }
 for(let j=0;j<3;j++){
  const x=mod(t*.35+j*7,30)-15,z=-13-j*.46;
  box(x,.063,z,1.66,.23,.57,'#883836');link([x,.21,z],[x,2.22,z],.023,'#614450');
  quad([x,.42,z],[x,2.18,z],[x+.818,.42,z],[x,.42,z],'#fff0bd')
 }
 if(shack){
  for(let i=-19;i<20;i++)box(i*.333,0,-2.332,.327,4.78,.146,i%2?'#3c7067':'#447874');
  for(let i=-9;i<=9;i++)flat(.501*i,.018,.12,.49,4.83,i%2?'#c1815c':'#be825a');
  for(let y of [.73,1.44,2.13]){
   box(0,y,-2.008,4.16,.083,.483,'#c2884b');
   for(let j=-6;j<=6;j++){
    const h=.233+.10*cos(j*4+y*3),x=j*.292;
    cylinder(x,y+.084,-1.976,.088,h,'#92cece',8,.087);cylinder(x,y+.084,-1.976,.09,h*.44,j%2?'#d8a862':'#a37957');cylinder(x,y+h+.076,-1.976,.087,.048,'#955f3d');box(x,y+.17,-1.89,.082,.063,.014,'#fdf7bf')
   }
  }
  box(0,2.66,-2.12,3.28,.48,.17,'#30404c');facadeType(0,2.89,-2.023,'SOUTH JETTY',2.92,.263,'#ffe992',.5)
 }else{
  for(let x of [-3.34,3.32])palm193(x,-2.825,t,3.16);
  for(let j=0;j<3;j++){
   const x=mod(t*.82+j**2*1.551,22)-11,z=-11-j*1.52,y=2.4+.29*j;
   for(let s of [-1,1])link([x,y,z],[x+s*.297,y+.189*sin(t*3.13+j),z+.072],.037,'#704d4f',.01,4)
  }
  const x=-1.836;box(x,.02,-1.45,1.191,.536,.69,'#b57146');box(x,.57,-1.45,1.208,.041,.72,'#dd945b');
  if(!act){box(x,.6,-1.49,.715,.416,.522,'#bb7e51');box(x,.602,-1.49,.091,.426,.543,'#ffcf80')}
 }
 for(let s of [-1,1]){
  const x=s*(shack?2.24:1.96),z=shack?-1.65:-.969;
  oval(x,1.254,z,.328,1.255,.107,s<0?'#f8b527':'#49ddc4',12);oval(x,1.254,z+.008,.049,1.238,.112,'#fffae3',11);
  for(let j=0;j<3;j++)box(x,.64+j*.094,z+.095,.441,.043,.024,s<0?'#b7403c':'#276697')
 }
}
function motel193(m,act,t){
 const pink='#ed746e',mint='#53bbbd',cream='#fff4cb',navy='#28485d',inside=act!==1;
 lit=[1.2,1.012,.956];night=.078;fog=[.987,.548,.43];
 flat(0,.012,.344,36,22,'#d79c7e');
 for(let j=-4;j<=4;j++){
  const x=j*2.89;box(x,.017,-7.39,2.89,5.12,.374,j%2?pink:'#ea8669');
  for(let h of [0,2.68]){
   box(x+.686,h,-7.12,.862,1.926,.202,mint);box(x+.893,h+.923,-6.997,.065,.088,.049,cream);
   box(x-.516,h+.65,-7.124,1.285,1.087,.21,navy);box(x-.49,h+.65,-6.996,.048,1.073,.044,cream);
   box(x,h+2.326,-6.752,2.893,.127,1.373,cream)
  }
 }
 if(inside){
  for(let j=-9;j<=9;j++)flat(j*.613,.024,0,.587,8.41,j%2?'#f6cd9e':'#fce1b9');
  box(0,0,-2.916,32,6,.165,pink);box(0,.009,-2.773,32,.57,.152,mint);
  box(0,3.16,-2.74,32,.215,.28,cream);box(0,3.07,-2.73,32,.067,.261,mint);
  for(let s of [-1,1]){
   const x=s*1.813;box(x,.84,-2.711,1.586,1.889,.198,navy);
   for(let j=-2;j<=2;j++)for(let i=0;i<4;i++){
    const k=x+.294*j,y=.977+.403*i;
    box(k,y,-2.585,.257,.37,.053,'#764243');box(k,y+.218,-2.533,.109,.046,.06,cream);
    if(i+j!==m.ep)oval(k,y+.135,-2.522,.054,.079,.019,'#ffd85c',6)
   }
  }
  box(0,1.55,-2.637,1.875,1.15,.142,'#30797d');facadeType(0,2.26,-2.559,'LIDO',1.64,.427,cream,1);facadeType(0,1.839,-2.559,'MOTOR INN',1.53,.132,'#fff0a5',.75);
  box(0,.019,.936,5,.782,.566,'#388189');box(0,.78,.925,5.145,.091,.734,cream);
  box(0,.65,1.227,4.934,.035,.034,'#ffce68',.89);
  cylinder(-.322,.87,.839,.147,.039,navy,13);oval(-.322,.912,.839,.125,.083,.125,'#eab568',11);cylinder(-.322,.971,.839,.036,.045,cream);
  for(let i=0;i<3+m.ep;i++)box(1.482+i*.013,.873+i*.092,.856,.483,.096,.325,i%2?mint:cream)
 }else{
  box(0,4.355,-5.983,4.61,.99,.212,navy);facadeType(0,4.832,-5.866,'LIDO MOTOR INN',4.19,.403,'#ffdda4',.86);
  flat(0,.024,-4.08,13.1,4.97,cream);flat(0,.031,-4.08,12.8,4.675,mint);
  for(let j=0;j<15;j++)flat(sin(j*17.64+t*.52)*5.61,.034,-6.14+j*.29,.813,.076,'#c5ffec');
  for(let x of [-3.54,3.54])palm193(x,-1.163,t,3.16)
 }
}
function mars193(m,t,g,w,h){
 const x=w*.52-h*CAM.a*.914+sin(t*.055)*.05*h,y=h*.205,r=.241*h;
 const glow=g.createRadialGradient(x,y,0,x,y,r*1.36);glow.addColorStop(0,'#ffc07e99');glow.addColorStop(1,'#ff885200');g.fillStyle=glow;g.fillRect(0,0,w,h);
 g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();
 const grad=g.createRadialGradient(x+r*.72,y-r*.72,.02*r,x+r*.62,y-r*.64,r*1.938);
 ['#ffe8b4','#e26e45','#913240','#301e3e','#121125'].forEach((c,i)=>grad.addColorStop(i/4,c));g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r);
 const random=rng(m.root);g.fillStyle='#73222a44';for(let j=0;j<22;j++){g.beginPath();g.ellipse(x+random(-r,r),y+random(-r,r),random(.02,.22)*r,random(.024,.12)*r,-.524,0,TAU);g.fill()}
 g.restore()
}
function relay193(m,act,t){
 const sky='#9eb1d5',glow='#79ddea',hull='#26334c',orange='#ec8944';lit=[1.15,1.037,1.24];night=.205;fog=[.122,.075,.17];
 flat(0,.012,1,29,12,hull);
 for(let j=-9;j<=9;j++)flat(.91*j,.019,0,.885,7.431,j%2?'#3e4b61':'#465264');
 box(0,.024,-2.91,22,.734,.473,hull);box(0,.752,-2.91,22,.058,.494,glow,.91);
 for(let s of [-1,1])for(let j=0;j<4;j++){
  const x=s*(1.87+j*2.043);
  link([x,0,-2.784],[x+.7*s,3.4,-2.784],.155,sky);link([x,.67,-2.623],[x+.46*s,2.862,-2.623],.034,glow,.031,6,1)
 }
 // Cal is on a return feed rather than standing in the cabin with Ana.
 box(.96,.044,-1.01,1.484,2.175,.189,'#2e6876');
 for(let i=0;i<21;i++)box(.961,.08+.101*i,-.905,1.342,.023,.016,'#367e91',.09);
 for(let s of [-1,1])box(.96+.729*s,.028,-.741,.067,2.206,.564,hull);
 for(let h of [.042,2.109])box(.96,h,-.741,1.508,.124,.578,hull);
 box(.96,1.976,-.782,1.458,.201,.088,hull);facadeType(.96,2.074,-.73,'PALMERA',1.127,.103,glow,1);
 box(.361,2.073,-.716,.064,.065,.041,orange,.88);
 for(let j=0;j<5;j++){const h=.046+.035*cos(t*5+j);box(1.227+j*.086,.084,-.445,.063,h,.064,glow,.91)}
 const x=-1.72+.055*sin(t*.45),y=1.025+.121*sin(t*.678);
 tr(x,-.988,t*.164);box(0,y,0,.46,.361,.42,'#da9959');box(0,y-.003,0,.073,.37,.434,'#f7d482');box(0,y+.084,.22,.274,.144,.013,'#f8dcb9');tr();
 if(act===1)for(let j=0;j<7;j++){
  const a=j*.877+t*.074;tr(-.914+sin(a)*1.18,-1.442,-.218+j*.167);
  box(0,.945+.796*cos(a),0,.251,.159,.023,j%3?'#eeb991':'#99e5c9');tr()
 }
}
