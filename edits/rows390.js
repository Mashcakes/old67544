// Narrow market garden behind the farm stand. Retain the access aisle and
// the driveways of 84–87. Fixed trellises and tree trunks have colliders.
function layout390(){
 const l=L.orchard;tr(l.x,l.z);
 flat(0,.029,-21,13.1,21.2,'#819453');flat(0,.035,-20,3.88,23.4,'#cfb28a');
 for(let i=0;i<3;i++){
  const s=i===1?1:-1,z=-14-i*7;
  for(let m=0;m<2;m++){
   const x=s*(3.14+2.17*m),wood='#aa6941';flat(x,.054,z,1.75,5.49,'#825131');
   for(const a of [-1,1]){
    box(x+a*.87,.035,z,.091,.216,5.53,wood);box(x,.035,z+2.71*a,1.81,.217,.108,wood);
    box(x+a*.785,.238,z,.07,.045,5.37,'#363c32');
    for(let j=-2;j<3;j++)box(x+a*.811,.253,z+j,.139,.046,.083,'#4b7f7a');
    if(i===2){box(x,0,z+a*2.55,.105,1.62,.12,wood);for(let r=0;r<3;r++)box(x,.75+r*.37,z,.035,.029,5.12,'#c5bfaf')}
   }
   propBounds(x,z,1.786,5.53,.33)
  }
  const sign=3.04*s;box(sign,.013,z+2.84,.105,1.1,.1,'#94613e');box(sign,.815,z+2.9,.73,.58,.11,'#1e5745');facadeType(sign,1.098,z+2.961,rowNames390[i],.35,.379,'#fff2d2',.37);
  for(let n=-1;n<=1;n++){
   const x=-s*(4.44+.38*n),d=z+n*2.32;disc(x,.061,d,.916,.926,'#97644a',9);
   cylinder(x,.03,d,.154,2.4,'#864e33',7,.091);propBounds(x,d,.362,.362,2.48);
   oval(x,2.43,d,1.41,1.527,1.378,i===0?'#598445':'#43783c',7);oval(x-.31,3.31,d,1.018,.88,1.036,'#79a343',7);
   for(let a=0;a<7;a++){let t=3*i+n+TAU*a/7;oval(x+cos(t)*1.34,2.24+.26*sin(t*5),d+sin(t)*1.34,.121,.142,.125,i===1?'#db523a':'#ffaf3d',5)}
  }
 }
 tr()
}
function plants390(){
 for(let i=0;i<3;i++){
  const pos=field390(i),v=G.farm390?.rows?.[i];if(!v||dist(p,pos)>46||!visible(pos,6))continue;
  tr(pos.x,pos.z);const s=i===1?1:-1,size=.14+.84*Math.min(v.age/days390[i],1),dying=dead390(v,i),near=dist(p,pos)<24;
  const leaf=dying?'#a9974b':v.wet<28?'#969651':'#498c39',light=dying?'#b9aa69':'#89b74e';
  for(let r=0;r<2;r++){
   const dx=2.17*s*r;flat(dx,.089,0,1.64,5.3,v.mulch?'#57412e':v.wet<28?'#aa7146':v.wet<72?'#815031':'#653c28');
   for(let j=0;j<12;j++){
    const x=dx+(j%2?1:-1)*.382,z=Math.floor(j*.5)*.86-2.15,h=(i===2?1.23:.439)*size*(dying?.4:1),w=.35*size;
    if(i===2)box(x,.147,z,.052,h,.06,leaf);
    if(i===1&&ready390(v,i))oval(x,.221,z,.21,.167,.21,'#cc4453',5);
    oval(x,h+.143,z,w,.71*w,w,leaf,5);
    if(near){oval(x+w*.4,h+.142+w*.33,z-.066,.648*w,w,.71*w,light,5);if(i===2&&ready390(v,i))oval(x+.22,h,z+.207,.084,.183,.075,'#afd860',5)}
   }
  }tr()
 }
}