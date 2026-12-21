// Short actions use the animation clock, not the accelerated city clock.
// A paused menu can show a live phone; the last action also plays on return.
let handMotion=null;
function useHands(kind,duration=2){if(playing&&p)handMotion={id:p.id,kind,start:realTime,duration,menu:!!ui.length}}
function phoneMode(){
 const u=current();if(!u)return '';
 if(u.id==='talk'&&u.arg.phone)return 'dial';
 if(['phone','messages','contact','contacts','plans','rides','reports'].includes(u.id)||ui.some(m=>m.id==='phone'))return 'texting';
 return ''
}
function currentHands(){
 const h=handMotion;
 return h&&h.id===p.id&&realTime<h.start+h.duration?h.kind:phoneMode()
}
function endHandMenu(){
 const using=phoneMode();
 if(handMotion&&handMotion.id===p?.id&&(handMotion.menu||realTime-handMotion.start<.08))handMotion.start=realTime;
 else if(using)useHands(using,using==='dial'?2.4:1.46);
 if(handMotion)handMotion.menu=false
}
function itemHands(k){
 if(['tea','water','coffee','soda'].includes(k))useHands('sip',2.15);
 else if(['meal','fruit','snack'].includes(k))useHands('bite',2.2);
 else if(['fish','groceries','parts','detergent','petfood'].includes(k))useHands('packUp',1.39)
}
function routinePose(){
 const hands=currentHands();if(hands)return hands;
 const q=p.q[0];
 if(q?.elapsed){
  if(q.option==='upgrade'||q.option==='repair')return 'packUp';
  if(['shelf','book','desk'].includes(q.k))return q.k==='desk'?'typing':'reading';
  if(['stove','fridge','sink','washer','easel','plant','bench'].includes(q.k))return 'packUp';
  if(q.k==='coffeemaker')return 'sip';
  if(q.k==='phone')return 'dial'
 }
 return ''
}
function everydayArm(act,side,elbow,hand,bob,wide){
 const t=realTime,h=handMotion,playingNow=h&&h.kind===act&&t<h.start+h.duration;
 let u=playingNow?(t-h.start)/h.duration:.5;
 if(act==='sip'||act==='bite'){const q=p.q[0];if(!playingNow&&q?.elapsed)u=q.elapsed/q.total}
 const blendIn=cl(Math.min(u,1-u)*5,0,1),lift=blendIn*blendIn*(3-2*blendIn),beat=sin(t*9),sx=side*wide;
 let e,b;
 if(act==='dial'){
  if(side<0)return;
  e=[sx*.357,1.205+beat*.009,-.197];b=[.244,1.57+beat*.009,-.044]
 }else if(act==='texting'){
  e=[sx*.35,1.064,-.087];b=side>0?[.088,1.232+.016*sin(t*3),-.353]:[-.047+.019*beat,1.272+.018*cos(t*11),-.317-.014*sin(t*14)]
 }else if(act==='sip'||act==='bite'){
  if(side<0)return;
  e=[.32*wide,1.24+.014*beat,-.23];b=[.065,1.406+.019*sin(t*6),-.294]
 }else if(act==='reading'){
  e=[sx*.354,1.12,-.105];b=[side*.184,1.21+.015*beat,-.37]
 }else if(act==='packUp'||act==='typing'){
  e=[sx*.333,1.15,-.12];b=[side*.156,1+(act==='typing'?.026:.104)*side*beat,-.421+.07*cos(t*7+side)]
 }else return;
 for(let i=0;i<3;i++){elbow[i]=mix(elbow[i],e[i]+(i===1?bob:0),lift);hand[i]=mix(hand[i],b[i]+(i===1?bob:0),lift)}
 if(side<0||lift<.06)return;
 let [x,y,z]=hand;
 if(act==='dial'){
  box(x-.044,y-.082,z,.044,.182,.099,'#172539');box(x-.02,y-.062,z,.01,.133,.082,'#85deec',.87);box(x-.02,y+.04,z,.014,.025,.025,'#16263e')
 }else if(act==='texting'){
  box(x-.078,y-.034,z-.043,.143,.216,.029,'#161f30');box(x-.078,y-.021,z-.027,.122,.174,.009,'#7acfe8',.82);
  for(let i=0;i<3;i++)box(x-.078,y+.112-i*.04,z-.02,.08+.016*sin(i*4),.015,.004,i===1?'#235985':'#f2fcff',.49)
 }else if(act==='sip'){
  cylinder(x-.046,y-.07,z,.058,.191,'#4892ad',9,.074);cylinder(x-.046,y+.104,z,.077,.022,'#f1ddc0',9)
 }else if(act==='bite'){
  box(x-.052,y+.01,z,.145,.095,.116,'#ecbb70');box(x-.052,y+.036,z,.154,.021,.126,'#817c44')
 }else if(act==='reading'){
  for(const s of [-1,1]){box(s*.09,y-.018,z,.18,.042,.242,'#a55735');box(s*.089,y+.02,z,.167,.013,.214,'#ffeecc')}
 }
}
function carriedBag(f,wide,hip,should,sw){
 const wear=G.carry.wear,ink='#202a39',zip='#efc587',fabric=wear==='trail'?'#4a7366':'#364766';
 if(wear==='none')return;
 if(wear==='belt'){
  tapered(0,hip+.086,0,.522*wide,.065,.368,.53*wide,.372,ink);
  box(.075,hip+.018,-.203,.308,.163,.117,'#90563f');box(.075,hip+.128,-.264,.254,.014,.008,zip);box(.156,hip+.094,-.27,.025,.048,.017,zip);return
 }
 if(wear==='tote'){
  const x=-.279*wide,z=.135+.052*sw;
  link([.183*wide,should+.018,-.12],[x,hip+.206,z-.148],.029,'#573929',.03,4);link([.18*wide,should+.023,.112],[x,hip+.206,z+.12],.032,'#573929',.03,4);
  tapered(x,hip-.13,z,.177,.32,.348,.139,.28,'#9b5042');box(x,hip+.113,z,.18,.086,.32,'#71393a');box(x-.092,hip+.079,z,.02,.066,.047,zip);return
 }
 const tall=wear==='trail',h=tall?.52:.434,cx=.407*wide;
 for(let s of [-1,1]){
  link([s*.195*wide,should+.015,.206],[s*.175*wide,should+.034,-.098],.052,ink,.056,5);
  link([s*.175*wide,should+.034,-.098],[s*.213*wide,hip+.143,-.124],.05,ink,.036,5);
  link([s*.213*wide,hip+.143,-.124],[s*.196*wide,hip+.117,.231],.038,ink,.045,5)
 }
 const bottom=hip+(tall?-.016:.052);
 tapered(0,bottom,.237,cx,.1+h*.66,.234,cx*.95,.216,fabric);
 tapered(0,bottom+.1+h*.66,.237,cx*.95,h*.29,.216,cx*.76,.163,fabric);
 box(0,bottom+.041,.353,cx*.82,.196,.068,ink);box(0,bottom+.198,.393,cx*.68,.009,.01,zip);box(cx*.212,bottom+.157,.397,.018,.045,.018,zip);
 box(0,bottom+h*.72,.36,.092,.052,.015,f.pal.accent);
 if(tall)for(let s of [-1,1])box(s*cx*.5,bottom+.041,.228,.077,.224,.153,'#355649')
}
