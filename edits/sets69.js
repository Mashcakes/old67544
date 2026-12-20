// Additional miniature sets for the existing in-world Beacon camera and rig.
// Motion uses the program playhead, so a resume lands on the same shot.
const palette69=[['#080f29','#293561','#ae8ec9'],['#594575','#ef7d72','#fecd96'],['#492942','#bb6263','#d4bb9a'],['#110f22','#493962','#ab80a5'],['#100e26','#2d3f6b','#684679'],['#2c729d','#67c9dc','#f2eccc']];
function sky69(m,t){
 const id=m.id,colors=palette69[id],g=sky2,w=sky.width,h=sky.height,r=rng(m.root);
 lightState();lit=[[.84,.98,1.19],[1.14,.93,.91],[1.1,1,.96],[1,.84,1.05],[.87,.95,1.2],[1.1,1.035,.92]][id];night=[.53,.24,.04,.64,.61,.02][id];fog=[.19,.15,.33];farPlane=92;
 g.setTransform(1,0,0,1,0,0);const wash=g.createLinearGradient(0,0,0,h*.56);colors.forEach((c,i)=>wash.addColorStop(i*.5,c));g.fillStyle=wash;g.fillRect(0,0,w,h);
 if(id===0||id===3||id===4){g.fillStyle='#fdf5d9';for(let j=0;j<120;j++){const s=j%9?.9:2;g.fillRect(r()*w,r()*.56*h,s,s)}}
 if(id!==0&&id!==1&&id!==5)return;
 const x=w*(id===0?.59:.78)-h*(CAM.a*.74)+.024*h*sin(t*.2),y=h*(id===0?.24:.297),k=h*(id===0?.143:.054);
 const glow=g.createRadialGradient(x,y,k*.33,x,y,k*2.88);glow.addColorStop(0,id===0?'#699cf88c':'#ffcd8dce');glow.addColorStop(1,'#ffd69100');g.fillStyle=glow;g.fillRect(0,0,w,h);
 g.save();g.translate(x,y);g.rotate(-.32);g.beginPath();g.arc(0,0,k,0,TAU);
 if(id===0){const a=g.createLinearGradient(-k,-k,k*.7,k*.81);a.addColorStop(0,'#ffdaa0');a.addColorStop(.32,'#ab98d5');a.addColorStop(.83,'#5066ad');a.addColorStop(1,'#14264a');g.fillStyle=a;g.fill();g.save();g.clip();g.fillStyle='#f4c2b548';for(let j=0;j<19;j++)g.fillRect(-k,r(-k,k),2*k,k*r(.009,.073));g.restore();for(let j=0;j<4;j++){g.strokeStyle=j%2?'#fae9c996':'#efd3aa77';g.lineWidth=k*(j===1?.062:.02);g.beginPath();g.ellipse(0,0,k*(1.61+j*.109),k*(.22+j*.021),0,-.92,PI+.92);g.stroke()}}
 else{g.fillStyle='#fff0c3';g.fill()}g.restore()
}
function panel69(x,y,z,w,h,tone){
 box(x,y,z,w,h,.14,'#161932');box(x,y+.062,z+.074,w-.124,h-.124,.02,tone,.65)
}
function skyline69(m,t){
 const r=rng(m.root),road=m.id===4;
 for(let j=-9;j<=9;j++){
  const x=j*2.53,z=-r(16,23),h=r(1,7.2),d=road?'#20243d':r()<.55?'#754357':'#493952';
  box(x,-4,z,2.41,4+h,2.11,d);box(x,h,z,1.33,.57,1.21,d);
  for(let n=-1;n<h-.5;n+=.69)for(let v=-1;v<2;v++)if(r()<.62)box(x+v*.61,n,z+1.067,.37,.27,.045,road?(v?'#a6d7ea':'#fa9688'):'#ffd098',.67)
 }
 const x=17-36*mod(t*.04,1);box(x,6.01,-13,1.05,.079,.08,'#483853');box(x+.46,6.01,-13,.08,.1,.1,'#ff8c71',.74+.23*sin(t*8))
}
function orbital69(m,t){
 tr();const tone=m.d[4];flat(0,.008,2,32,11,'#29344b');
 for(let j=-6;j<=6;j++)flat(j*1.6,.02,0,1.57,6.6,j%2?'#45536a':'#51586f');
 for(const s of [-1,1]){
  for(let j=-3;j<4;j++){box(j*1.5,.022,1.82*s,.99,.012,.055,'#a2eee7',.9);box(s*4.834,.04,j*1.7,.46,4.4,.4,'#252c4b')}
  for(const x of [2.42,4.6,7.2]){
   const z=-2.93;link([s*x,0,z],[s*(x+.48),3.25,z],.18,'#39435e');link([s*(x+.48),3.25,z],[s*(x-.25),4.16,z],.18,'#7186ac');link([s*x,.75,z+.15],[s*(x+.37),3.25,z+.15],.045,'#8dfffa',.036,5,.98)
  }
  tr(2.32*s,-1.75,-s*.27);box(0,.04,0,1.34,.93,.76,'#232f4c');tapered(0,.96,0,1.52,.31,.85,1.39,.65,'#59657d');panel69(0,1.19,-.21,1.25,.612,tone);
  for(let j=0;j<5;j++){box(-.43+j*.22,1.33,-.115,.129,.24+.09*sin(t*3+j),.02,'#95e3f7',.9);box(-.43+j*.21,1.28,.21,.134,.06,.095,j%2?'#ff967a':'#83fbea',.81)}tr()
 }
 box(0,3.87,-2.94,24,.74,.62,'#333e5a');box(0,.01,-2.93,24,.72,.68,'#30364d');box(0,.653,-2.53,24,.054,.07,'#e5b991',.78);
 const x=10-20*mod(t*.072,1),y=2.11+.41*sin(t*.68);
 tr(x,-9,.17);tapered(0,y,0,2.48,.61,.56,1.13,.046,'#bfbad3');box(0,y-.17,0,2.41,.28,.644,'#525672');box(-.52,y+.12,.266,1.03,.119,.08,'#8de9fc',.87);box(.57,y,.023,.76,.22,2.92,'#827590');box(1.22,y-.06,0,.54,.14,.54,'#ff9076',1);tr();
 for(let j=0;j<4;j++){
  const p=mod(t*.41+j*2.15,8.6)-4.3;
  box(p,.071,-2.013,.815,.474,.43,j%2?tone:'#c56a42');box(p,.493,-2.01,.34,.166,.124,'#162238');box(p-.19,.073,-1.785,.061,.466,.041,'#ffecaa')
 }
}
function roof69(m,t){
 skyline69(m,t);flat(0,.009,.6,22,12,'#865264');
 for(let j=-13;j<=13;j++)flat(j*.69,.016,0,.674,10.8,j%2?'#946457':'#9f6c5e');
 box(0,.015,-4.69,23,.56,.48,'#53344d');box(0,.56,-4.69,23,.1,.5,'#e4ab7f');
 for(let j=-12;j<=12;j++){
  const x=j*.62,y=2.679+.029*x*x,z=-2.84+.04*cos(t*.67+j);
  link([x,y,z],[x+.62,2.679+.029*(x+.62)**2,z],.018,'#3c2634',.018,4);
  link([x,y,z],[x,y-.136,z],.018,'#392536',.018,4);oval(x,y-.174,z,.061,.091,.061,j%3?'#ffdb9f':'#ffd4a6',6,.87)
 }
 for(const s of [-1,1]){
  tr(s*2.88,-2.13,-s*.51);box(0,.06,0,1.84,.446,.72,'#5c3033');box(0,.452,0,1.94,.078,.83,'#b57358');
  for(let j=-4;j<=4;j++){const x=j*.205,y=.8+.193*cos(j*2.1);oval(x,.57,0,.25,.33,.34,'#477956',6);link([x,.56,0],[x+.017*sin(t+j),y,0],.017,'#48935c');oval(x,y,.086,.112,.127,.119,j%2?'#fab7a3':'#fd8984',6)}
  for(let j=0;j<3;j++){const x=(j-1)*.64;box(x,.06,1.18,.55,.439,.526,'#774348');box(x,.48,.948,.57,.48,.12,'#c56160')}
  tr()
 }
 for(let k=0;k<13;k++){const u=mod(t*.14+k*.314,1),z=-1.12-mod(.173*k,1.41);box(2.9-6*u+.54*sin(3*k),.16+3.09*mod(.29*k-u,1),z,.054,.042,.032,'#ffc6b4')}
}
function bakery69(m,t){
 const c=m.d[4],wall='#35536a',cream='#f3d898';flat(0,.008,0,30,20,wall);
 for(let j=-10;j<=10;j++)for(let k=-4;k<6;k++)flat(j*.686,.019,k*.686,.681,.681,(j+k)%2?'#dab691':'#ebdad2');
 box(0,0,-4.55,23,7,.31,wall);box(0,2.72,-4.31,22,.106,.14,cream,.65);
 for(let j=-10;j<11;j++){
  box(j*.674,.11,-4.3,.649,2.48,.23,'#3d6a7b');oval(j*.493,2.99,-3.89,.065,.066,.072,j%3?'#fff1b7':'#ff8276',5,.97)
 }
 panel69(0,2.12,-3.932,2.286,.66,'#b84644');facadeType(0,2.46,-3.823,'ON AIR',1.76,.329,'#fff9d5',1);
 for(const s of [-1,1]){
  for(const y of [1,1.92]){box(s*2.87,y,-3.824,3.2,.076,.56,'#cc8d5a');for(let j=-2;j<=2;j++){const x=2.83*s+j*.54;const h=.34+.175*cos(j*1.113);cylinder(x,y+.055,-3.781,.189,h,[c,cream,'#eda990'][mod(j,3)],8);cylinder(x,y+h+.063,-3.781,.195,.066,'#ffead0',8)}}
  cylinder(s*2.51,2.51,-1.18,.32,.257,c,10,.135);cylinder(s*2.51,2.43,-1.18,.24,.086,'#fff7ca',9,.24,.74);link([s*2.51,2.79,-1.18],[s*2.51,5.77,-1.18],.031,'#483642')
 }
 box(0,.016,-2.322,12,.905,.868,c);box(0,.883,-2.322,12,.106,.989,cream);box(0,.727,-1.873,12,.065,.056,'#fff1cd',.73);
 for(let j=-10;j<=10;j++)box(j*.45,.054,-1.884,.056,.562,.046,'#9b4040');
 for(let j=0;j<3;j++){
  const r=.447-.091*j,y=1.04+j*.222;
  cylinder(0,y,-2.22,r,.22,j%2?'#b65860':'#f7b183',16);cylinder(0,y+.166,-2.22,r+.021,.079,'#fff4db',16);
  for(let n=0;n<6;n++)oval(cos(n*PI/3+t*.52)*r,y+.218,-2.22+sin(n*PI/3+t*.52)*r,.055,.061,.055,'#c43449',6)
 }
 for(const s of [-1,1]){cylinder(s*1.941,1,-2.06,.22,.339,'#f8e5ba',12,.472);for(let i=0;i<5;i++){const u=mod(t*.493+i*.217,1);oval(s*1.941+.15*sin(t+u*4),1.322+u*.53,-2.06,.06*(1-u),.04,.047,'#fff2dd',4)}}
}
function haunted69(m,t){
 const dark='#402133',gold='#d9aa66',open=easeBody(portion(m.at,.56,.792))*(m.alternate?.54:1),blink=Math.max(0,cos(t*1.13))**38;
 if(blink>.035)lit=lit.map(x=>x+blink*.39);
 flat(0,.008,0,24,19,'#533241');flat(0,.021,-.3,4.1,12,'#932b41');box(0,0,-4.16,22,8,.21,'#403151');
 for(let j=-10;j<11;j++){const x=j*.69;box(x,0,-4.013,.22,5,.051,'#482d52');box(x,.036,-3.957,.676,.728,.091,dark)}
 box(0,0,-3.629,2.47,3.342,.57,dark);box(0,0,-3.319,2.18,2.78,.068,m.alternate?'#3c1c42':'#0b1025');
 for(const s of [-1,1]){
  flat(1.914*s,.026,0,.05,12,gold);const x=s*(.511+.916*open);box(x,.04,-3.241,1.014,2.71,.08,'#77443c');box(x,.21,-3.179,.877,2.331,.038,dark);box(x,.83,-3.142,.39,.881,.038,'#382136');box(x-.34*s,1.076,-3.112,.081,.341,.084,gold);
  box(1.148*s,0,-3.041,.17,3.18,.54,gold);box(1.161*s,.056,-2.911,.138,3.02,.41,'#502839');
  for(let j=0;j<2;j++){
   const X=(2.47+j*1.84)*s;panel69(X,.99,-3.816,1.08,1.847,'#85654e');box(X,1.058,-3.705,.93,1.711,.068,'#2a2a3b');
   oval(X,1.45,-3.625,.426,.386,.065,'#181827',7);oval(X,2,-3.63,.236,.321,.062,'#ba8667',8);
   for(const k of [-1,1])box(X+k*.091+.024*sin(t),2.024,-3.553,.043,.048,.034,'#fffacf',.67)
  }
  tr(1.93*s,-1.752);cylinder(0,.05,0,.16,.117,gold,7);cylinder(0,.14,0,.057,1.16,gold,7);
  for(let j=-1;j<=1;j++){const x=.196*j,y=1.447-.216*abs(j);link([0,.93,0],[x,y-.11,0],.027,gold);cylinder(x,y-.133,0,.06,.27,'#f7d4aa',6);oval(x+.013*sin(t*6),y+.195,0,.036,.112+.027*sin(t*11+j),.04,'#ffb856',6,1)}tr()
 }
 box(0,2.76,-3.041,2.51,.09,.53,gold);oval(0,3.11,-2.94,.34,.34,.067,gold,14);oval(0,3.11,-2.856,.279,.279,.046,'#f8edc1',14,.42);link([0,3.11,-2.781],[.21*sin(-t),3.11+.21*cos(-t),-2.781],.018,dark);
 if(open>.035){const y=1.32+.31*sin(t*1.7);oval(0,y,-3.193,.084,.099,.025,gold,8,1);box(0,y-.218,-3.199,.039,.16,.04,gold,.92);box(.035,y-.21,-3.2,.082,.049,.038,gold,.93)}
}
function platform69(m,t){
 skyline69(m,t);const c=m.d[4];flat(0,.011,1.97,48,8.67,'#344459');flat(0,.017,-1.68,48,.29,'#eabd63');
 for(let j=-9;j<9;j++){flat(j*1.14,.02,0,.017,3.18,'#849fae');box(j*2.29,0,-1.96,.192,3.79,.206,'#2d3952');box(j*2.29,.74,-1.96,.205,.238,.222,'#b75450')}
 box(0,3.67,0,48,.29,5.2,'#202842');box(0,3.484,-1.86,48,.113,.07,'#52bdcf',.92);box(0,3.461,-1.36,48,.091,.19,'#ff9ca7',.91);
 panel69(0,2.351,-1.54,2.446,.652,'#21385e');facadeType(0,2.698,-1.426,'DOWNTOWN',1.915,.26,'#9eefef',1);
 for(const s of [-1,1]){link([s,3.58,-1.56],[s,2.98,-1.56],.026,'#293548');box(2.81*s,.405,-1.131,1.87,.156,.48,'#81454c');box(2.81*s,.111,-1.131,.17,.339,.39,'#536371')}
 for(let j=0;j<5;j++){
  const x=mod(t*3.55+j*7.813,44)-22;
  box(x,-.36,-4.41,7.61,3.22,1.674,'#9fabb4');box(x,.69,-4.41,7.634,.185,1.744,c,.51);box(x,2.454,-4.41,7.63,.051,1.764,'#ff9e77',.74);
  for(let v=-3;v<=3;v++){panel69(x+v,.99,-3.521,.88,1.26,v%2?'#ffe2a7':'#61abca');oval(x+v-.074,1.43,-3.412,.157,.18,.066,'#3e465a',6);box(x+v,1.041,-3.417,.45,.28,.05,'#3e465a')}
 }
 for(let n=0;n<68;n++){const x=mod(n*7.264,13)-6.5,y=mod(57.211*n-t*4.67,3.72);link([x,y,-2.25],[x+.04,y+.126,-2.25],.005,'#aedfea',.005,3,.77)}
}
function holiday69(m,t){
 flat(0,-.12,-27,140,90,'#398eb6');
 for(let i=0;i<30;i++)flat(13*sin(i*7.83+t*.165),-.077,-4-i*.72,1.09,.13,'#92d5e8');
 for(let j=-3;j<4;j++){const x=j*13+t*.22;box(x,.22,-16,.99,.142,.55,'#722f33');quad([x,.45,-16],[x,1.82,-16],[x+.76,.45,-16],[x,.45,-16],'#fff9d3')}
 flat(0,.013,2.35,32,7.74,'#c99469');flat(0,.006,-3.4,25,4.45,'#44bfd3');flat(0,.016,-1.48,28,.19,'#fff2d8');
 for(let j=-16;j<=16;j++){flat(j*.71,.019,1.57,.689,5.7,j%2?'#d69b62':'#d79f77');flat(j*.71,.024,-3.83+.327*cos(j+t),.36,.078,'#89e3e0')}
 for(const s of [-1,1]){
  const x=2.776*s;link([x,.042,-1.137],[x,2.65,-1.137],.04,'#fff4c6');
  for(let i=0;i<12;i++){
   const pt=a=>[x+cos(a)*1.396,2.049,-1.137+sin(a)*1.396],tip=[x,2.62,-1.137];quad(pt(i*PI/6),pt((i+1)*PI/6),tip,tip,i%2?m.d[4]:'#fff1d5')
  }
  box(x,.37,-.92,1.48,.186,.691,'#ede0b1');box(x,.51,-.94,1.05,.07,.68,m.d[4]);box(x,.035,-.94,.22,.36,.23,'#794d4b');
  for(let j=0;j<2;j++){
   const xx=s*(4.39+j*.963),z=-4.62+j*.574;link([xx,.011,z],[xx-.5*s,3.762,z],.167,'#7a5943',.113,7);
   for(let k=0;k<9;k++){const a=k*TAU/9,tall=3.076+.245*cos(t*1.47+k);link([xx-.5*s,3.739,z],[xx-.51*s+cos(a)*1.156,4.027,z+sin(a)*1.16],.186,'#37784e',.256,5);link([xx-.51*s+cos(a)*1.156,4.027,z+sin(a)*1.16],[xx-.5*s+cos(a)*2.43,tall,z+sin(a)*2.43],.256,'#559358',.029,5)}
  }
 }
}
const stage69=[orbital69,roof69,bakery69,haunted69,platform69,holiday69];
function showSet69(m){
 const c=cue43(m),t=m.at*m.beats69*3.9,marks=filmMarks56(m,c);
 filmCamera56(m,c,marks);
 if(!m.angle&&m.zoom<.005){
  // Push in for the twist; pull back for the final exchange. The manual
  // reverse angle always takes priority over this two-shot.
  const a=CAM,v=.15*easeBody(portion(m.at,.12,.6))*(1-easeBody(portion(m.at,.73,.93)));
  camera({x:a.eye[0]+a.F[0]*a.len,y:a.eye[1]+a.F[1]*a.len+.17*v,z:a.eye[2]+a.F[2]*a.len},a.a+.074*sin(t*.21),a.b,a.len*(1-v),a.focal)
 }
 sky69(m,t);markers=[];tr();stage69[m.id](m,t);tr();performCast56(m,c,marks);tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)
}