// A reusable, thickness-free lane stencil. The projection is supplied by
// the surface so all seven corners follow the same curvature and slope.
function paintArrow104(project,size=1,color='#e8e4d6',light=.09){
 const p=(x,z)=>project(x*size,z*size);
 quad(p(-.142,-2.074),p(.142,-2.074),p(.142,.78),p(-.142,.78),color,1,light);
 for(const s of [-1,1])quad(p(0,2.17),p(.796*s,.682),p(.633*s,.536),p(0,1.268),color,1,light);
 quad(p(-.142,.78),p(.142,.78),p(.142,1.272),p(-.142,1.272),color,1,light)
}
const wall104=s=>camMode===1||CAM.eye[2]*s<(camMode===0?ROWS*TILE*.5-.17:1.5);
function path104(l,face){
 const a=l.apron;if(!a||l.villa)return;
 const x=l.bounds.x,start=a.front+face*.59,edge=shift94(run94(l.i,l.j+Number(face>0),false),x-road(l.i));
 const end=road(l.j+Number(face>0))-face*9.92+edge,len=(end-start)*face;
 if(len<1.4||len>30)return;
 const n=Math.ceil(len/2.64),w=l.id==='home'?3.56:2.05;
 tr(x,start,face<0?PI:0);flat(0,.022,len*.5,w,len,'#9f998a');
 for(let i=0;i<n;i++)flat(0,.028,(i+.5)*len/n,w,len/n-.039,l.seq%3?'#beb4a3':'#ccbaa3');tr()
}
function porch104(l,w,h,face,up){
 const n=l.seq,style=mod(n*19+Math.floor(n/4),4),county=l.i===-9||l.j===-9;
 const side=l.apron?-face*Math.sign(l.apron.x-l.bounds.x):1;
 const trim=['#46615a','#964c3e','#544659','#455676'][style],light=up?'#f0e0be':'#d5c2a6';
 const u=side*w*.282,ww=Math.min(5.63,w*.208),r=ww*.5;
 // A single bay with a recessed sash, sill and a different shade by block.
 box(u,1.01,.071,ww+.28,1.666,.16,trim);
 quad(pt(u-r,1.123,.158),pt(u+r,1.123,.158),pt(u+r,2.56,.158),pt(u-r,2.56,.158),n%3?'#436072':'#52667b',1,n%7===0?2:0);
 box(u,.92,.143,ww+.56,.14,.433,light);
 for(const s of (style===2||ww>5?[-1,1]:[0]))box(u+r*.375*s,1.06,.186,.078,1.58,.09,light);
 if(style===1||style===2)box(u,2.17,.183,ww,.077,.082,light);
 if(style<2){for(const s of [-1,1])box(u+s*(r+.31),1.04,.081,.367,1.549,.193,trim)}
 else box(u,2.624,.215,ww+.566,.153,.663,light);
 if(!county){
  if(style%2){box(0,3.1,.727,4.95,.211,1.69,trim);box(0,3.31,.082,4.74,.085,.243,light)}
  else tapered(0,2.993,.571,4.9,.642,1.44,4.5,.42,trim);
  const gap=Math.min(2.035,w*.278-2.884);
  for(const s of [-1,1]){box(s*gap,.026,1.014,.177,3.079,.197,light);propBounds(s*gap,1.014,.18,.204,3.16)}
  if(up&&h>8.2){box(0,3.731,.48,w*.67,.22,1.97,light);box(0,4.862,1.39,w*.65,.081,.108,trim);for(let j=-4;j<=4;j++)box(w*.081*j,3.932,1.39,.082,.969,.09,trim)}
 }
 if(up){
  const u0=side*w*.284;planted(u0,1.067,ww*.687,'#c7ae92',n%3===0);
  const lo=2.89,span=w*.45-lo;propBounds(side*(lo+span*.5),5.3,span,.51,1.23);
  box(side*(lo+span*.5),.031,5.3,span,.546,.376,'#b59e89');box(side*(lo+span*.5),.57,5.3,span,.111,.49,light);
  box(side*(lo+span*.5),.68,5.3,span-.35,.54,.51,n%3?'#477558':'#628539');box(lo*side,.04,5.31,.46,1.44,.46,trim);box(lo*side,1.47,5.31,.37,.27,.37,'#ffe4b1',2)
 }else{
  // Mail belongs on the footpath side, never in a garage or under a post.
  const px=side*(2.677+mod(n,3)*.25);box(px,.008,4.69,.107,1.145,.106,trim);box(px,1.134,4.69,.351,.284,.513,style%2?'#984736':'#324153');box(px,1.249,4.951,.222,.048,.024,light);propBounds(px,4.69,.25,.32,1.42)
 }
}
function entry104(l,x,z,face,shop){
 tr(x,z,face<0?PI:0);
 const housing=l.private||l.id==='home',fill=housing?['#673e36','#474e57','#2d5b57','#4c3443'][l.seq%4]:'#365465';
 box(0,.059,.071,2.064,2.944,.201,'#2e3946');box(0,.087,.181,1.732,2.729,.096,fill);
 if(shop&&!housing){
  for(const s of [-1,1]){
   const u=.426*s;
   quad(pt(u-.366,.362,.235),pt(u+.366,.362,.235),pt(u+.366,2.689,.235),pt(u-.366,2.689,.235),'#638493');
   box(.114*s,1.048,.284,.051,.607,.088,'#f0d6a6');
  }
  box(0,.12,.238,.052,2.644,.029,'#182b3c');
 }else{
  for(const j of [0,1])box(0,.279+1.198*j,.237,1.383,1.03,.028,j===1?'#65818a':tint(fill,.831));
  box(.632,1.233,.27,.191,.066,.096,'#ffce82',.55);
  const side=l.apron?-face*Math.sign(l.apron.x-x):1;
  box(1.318*side,2.03,.083,.228,.448,.163,'#574743');box(1.318*side,2.087,.188,.17,.302,.102,'#ffd593',2)
 }
 tr()
}
function display104(l,x,z,w,face,color){
 const shade=l.shade104=['cafe','diner','bodega','market','studio','exhibit','salon'].includes(l.template);
 tr(x,z,face<0?PI:0);
 for(const s of [-1,1]){
  const a=s*w*.255;
  if(l.id==='home'&&s===face*Math.sign((x<center(l.i)?1:-1)))continue;
  const ww=w*.337,r=ww*.5,tone=l.seq%2?'#406171':'#354f60';
  box(a,.668,.015,ww,2.307,.089,tone);box(a,.579,.056,ww+.18,.121,.217,'#cbbfaf');
  box(a,2.27,.082,ww,.081,.068,'#c7bba8');
  const count=Math.max(2,Math.round(ww/2.997));
  for(let i=1;i<count;i++)box(a-r+ww*i/count,.671,.078,.071,2.251,.069,'#93a6a9');
  if(!shade)box(a,2.977,.265,ww+.447,.188,.766,color);
  if(!l.extra&&!l.forecourt&&!l.agency&&!l.campus){
   for(let i=0;i<count;i++){
    const u=a-r+(i+.5)*ww/count;
    if(l.template==='outfit'){
     const fabric=['#ffb682','#8bbdab','#d99ab7','#9caacf'][mod(l.seq+i+(s<0?2:0),4)];
     link([u,2.26,.115],[u,2.107,.115],.018,'#d2cabb',.018,4);
     quad(pt(u-.404,1.91,.119),pt(u-.207,2.068,.119),pt(u+.207,2.068,.119),pt(u+.404,1.91,.119),fabric);
     quad(pt(u-.254,1.31,.119),pt(u+.254,1.31,.119),pt(u+.248,1.91,.119),pt(u-.248,1.91,.119),fabric)
    }else{
     quad(pt(u-.479,2.678,.063),pt(u+.479,2.678,.063),pt(u+.369,2.719,.063),pt(u-.372,2.719,.063),'#fac081',1,2)
    }
   }
  }
 }
 tr()
}