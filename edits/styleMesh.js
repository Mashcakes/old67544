const faceActors=new WeakMap(),faceCache=new WeakMap();
function rememberActor(a,f){if(a.bio&&a.need&&a.moods&&f)faceActors.set(f,a);return f}
function faceState(f,act,preview,pose){
 const a=faceActors.get(f),demo=preview?current()?.arg?.pose:null;
 let e='',force=0;
 if(preview){e=({smile:'happy',tense:'angry',sad:'sad',greet:'happy'})[demo];force=e?.94:0}
 else if(a){let state=faceCache.get(a);if(!state||realTime-state.at>.18||abs(state.hour-now())>.09){state={at:realTime,hour:now(),m:mood(a)};faceCache.set(a,state)}e=state.m.e;force=cl((state.m.v-9)/52,0,.92)}
 if(act==='laugh'){e='happy';force=1}else if(act==='hands'||act==='boundary'||act==='stumble'){e='worried';force=.88}else if(act==='down'){e='tired';force=1}
 const face=[.04,.56,-.19,.22,.16,.31][f.expression||0];
 const amount=({happy:.96,affectionate:.79,energized:.67,content:.17,inspired:.47,calm:.43,confident:.55,focused:0,angry:-.53,tense:-.36,sad:-.85,lonely:-.48,worried:-.58,uncomfortable:-.52,unwell:-.55,embarrassed:-.27,tired:-.14,bored:-.12})[e]??face;
 const clock=realTime+(f.name?.length||0)*.23+(f.personality?.[0]||0)*.31;
 const closed=pose?.eyesShut||act==='down'||mod(clock,3.58+(f.expression||0)*.17)<.117||act==='laugh'&&sin(clock*6)>.76;
 const talk=['speak','talk','laugh','dial','call'].includes(act);
 return {e,closed,smile:mix(face,amount,force),force,talk:talk?.5+.5*sin(clock*16)*cos(clock*4):0,gaze:.0051*sin(clock*.96),clock}
}
function expressFace(f,y,v){
 const c=['#914941','#c96a77','#9f345a','#af3436','#a96559','#702843'][f.lip||0],mouth=y-.084,open=.023*v.talk;
 const tintLip=f.lip?.011:.008,smile=v.smile;
 if(open>.005)box(0,mouth-open*.47,-.154,.074,open,.021,'#602f39');
 if(smile>.65||open>.011)box(0,mouth-.002,-.168,.069,.011,.013,'#fbe4d4');
 for(const s of [-1,1]){
  const delta=smile*.025+(f.expression===5&&s===1?.012:0);
  link([0,mouth+open*.21,-.172],[s*.035,mouth+.002,-.168],tintLip,c,tintLip,5);
  link([s*.035,mouth+.002,-.168],[s*.059,mouth+delta,-.158],tintLip,c,.006,5);
  link([0,mouth-tintLip-open*.59,-.165],[s*.041,mouth+delta*.5-open*.3,-.158],tintLip*.79,c,.005,5);
  if(v.e==='embarrassed'||v.e==='affectionate'||f.makeup===4)oval(s*.11,y-.03,-.152,.033,.012,.008,blend(f.pal.skin,'#c24857',.43),6)
 }
 if(f.shadow>10&&f.beard!==2){const col=blend(f.pal.skin,f.pal.hair,.28+f.shadow*.003);
  for(const side of [-1,1])for(let i=0;i<Math.floor(f.shadow*.126);i++){
   const a=i%4,b=Math.floor(i/4);const x=side*(.019+a*.024);
   box(x,y-.13+b*.009+a*.004,-.132-b*.004,.008,.007,.016,col)
  }
 }
 if(f.jewel===7)for(let i=0;i<6;i++){const x=i*PI/6;link([.022*cos(x),y-.022*sin(x)-.037,-.197],[.022*cos(x+PI/6),y-.022*sin(x+PI/6)-.037,-.197],.004,'#f5c771',.004,5)}
 for(const s of [-1,1]){
  if(f.jewel===5){link([.167*s,y-.019,-.03],[.177*s,y-.115,-.045],.006,'#deb368');oval(s*.177,y-.122,-.045,.022,.033,.022,'#f2e2d2',7)}
  if(f.jewel===8)for(let j=0;j<2;j++)oval(s*.17,y+.005+j*.028,-.028,.018,.009,.023,'#f6ce80',6);
  if(f.jewel===6)for(let j=0;j<2;j++)link([.128*s,y-.19,-.13],[0,y-.326-j*.064,-.203],.008,j?'#dda956':'#f5dd98',.008,5)
 }
}
function expressiveEyes(f,y,v){
 const {e,force}=v,brow=blend(f.pal.hair,'#362537',.21),color=f.pal.eyes;
 for(const s of [-1,1]){
  const x=s*.071,angry=['angry','tense','focused'].includes(e),low=['tired','sad','worried','lonely','unwell'].includes(e);
  const lid=cl(.027+(f.expression===3?.008:0)-(e==='tired'?.017*force:angry?.009*force:0),.012,.035);
  const slope=angry?.023*force:low?-.021*force:0,arch=f.brows===1?.014:f.brows===3?0:.006;
  if(v.closed)link([x-s*.031,y+.021,-.169],[x+s*.032,y+.021,-.166],.006,brow,.007,5);
  else{
   box(x,y+.024-lid*.5,-.164,.067,lid,.016,'#faf1df');box(x+v.gaze,y+.025-lid*.55,-.174,.031,lid*1.04,.014,color);box(x+v.gaze,y+.024-lid*.46,-.183,.015,lid*.77,.006,'#2a2530');
   box(x+v.gaze-.005,y+.029,-.188,.008,.008,.004,'#ffffff');
   if(f.makeup){const ink=['','#3a2834','#211827','#754857','#995548'][f.makeup];
    link([x-s*.03,y+.025+lid*.44,-.181],[x+s*.032,y+.025+lid*.51,-.179],.004,ink,f.makeup===1?.006:.011,5);
    if(f.makeup>1)link([x+s*.031,y+.025+lid*.51,-.179],[x+s*.056,y+.026+lid*.79,-.174],.01,ink,.002,5)
   }
  }
  const h=y+.067+(f.expression===3&&s===1?.021:0)+.003*sin(v.clock*2.87+s),w=f.brows===2?.013:.009;
  link([x-s*.037,h-slope*.63,-.173],[x+s*.014,h+arch,-.173],w,brow,w,6);link([x+s*.014,h+arch,-.173],[x+s*.044,h+slope*.5,-.168],w,brow,.005,5)
 }
}
function signatureHair(f,y,sw,simple){
 const h=f.hair,c=f.pal.hair,accent=f.pal.accent;
 if(h===16){
  for(let j=-3;j<=3;j++){
   const x=j*.051;link([x,y+.18,.099],[x*1.17,y-.043,.173],.063,c,.061,6);link([x*1.17,y-.043,.173],[x*1.35,y-.266+.032*cos(j*1.81),.197+.045*sw],.064,c,.055,6)
  }
  for(const s of [-1,1])for(let j=0;j<3;j++){
   const z=-.091+j*.08;link([.143*s,y+.179,z],[.189*s,y-.021,z-.021],.06,c,.053,6);link([.189*s,y-.021,z-.021],[.169*s,y-.209+j*.013,z+.027+sw*.024],.052,c,.043,6)
  }
  for(let j=0;j<4;j++)link([-.046+j*.037,y+.208,-.104],[.113+j*.022,y+.109,-.146],.061,c,.039,6)
 }else if(h===17){
  for(let j=0;j<5;j++)link([.142-j*.039,y+.186,-.018-j*.021],[-.153,y+.082+j*.026,-.147],.065,c,.021,6)
 }else if(h===18){
  for(let i=0;i<10;i++){const a=i*TAU/10;
   oval(.16*sin(a),y+.186+.039*cos(i*2),.138*cos(a)+.028,.097,.108,.093,c,7);
   if(i<4||i>=7)oval(.185*sin(a),y+.038,.149*cos(a)+.025,.075,.108,.092,c,7)
  }oval(0,y+.22,0,.189,.102,.152,c,8)
 }else if(h===19){
  for(let s of [-1,1]){
   let tip=[s*.122,y+.17,.056];for(let j=0;j<9;j++){let next=[s*(.17+.021*(j%2)),y+.175-.066*j,.103+.111*Math.min(1,j*.21)+sw*j*.004];link(tip,next,.049-j*.002,c,.042-j*.001,7);tip=next}
   cylinder(tip[0],tip[1],tip[2],.039,.035,accent,7)
  }
 }else if(h===20){
  oval(0,y+.233,.124,.106,.086,.105,c,8);box(0,y+.22,.196,.153,.072,.086,accent);
  link([0,y+.212,.2],[.012*sw,y+.023,.314],.086,c,.104,8);link([.012*sw,y+.023,.314],[.097*sw,y-.322,.339+.044*sw],.106,c,.052,8)
 }else if(h===21){
  for(let j=-3;j<=3;j++){
   const x=j*.04;link([x,y+.113,-.151],[x,y+.227,-.08],.017,tint(c,1.35),.018,6);link([x,y+.227,-.08],[x,y+.225,.107],.018,c,.018,6);link([x,y+.225,.107],[x,y-.114,.172],.018,c,.012,6)
  }
 }else if(h===22){
  for(let j=-2;j<=2;j++)link([.061*j,y+.155,-.132],[.048*j-.036,y+.246-.014*abs(j),-.047],.051,c,.063,7)
 }else if(h===23){
  for(let i=0;i<11;i++){
   let a=(i-5)*.431,x=.176*sin(a),z=.16*cos(a),v=[x,y+.171,z],w=[x*1.09,y-.064,z+.071],tip=[x*1.13,y-.336+.067*sin(i*3),z+.176+sw*.033];
   link(v,w,.039,c,.038,6);link(w,tip,.039,c,.027,6);if(i%3===0&&!simple)cylinder(tip[0],tip[1]+.033,tip[2]-.009,.032,.033,'#e6b768',6)
  }
 }
}
function hairFinish(f,y){
 if(!f.streak)return;
 const c=['','#e4b56f','#c6bdba','#bb5b3b',f.pal.accent][f.streak];
 if(f.streak===2){for(let s of [-1,1]){link([s*.146,y+.157,-.122],[s*.17,y+.005,-.062],.016,c,.013,5);link([s*.159,y+.146,-.11],[s*.178,y+.107,.051],.017,c,.015,6)}return}
 if(f.hair===5)return;
 for(let j=0;j<2;j++){const x=.076+.029*j;link([x-.035,y+Math.min(.243,hairRise(f)),0],[x,y+.171,-.156],.013,c,.014,6);link([x,y+.171,-.156],[.14+j*.013,y+.106,-.151],.013,c,.009,6)}
}
function wristMesh(f,e,h,wide){
 const t=dim=>h.map((k,i)=>mix(k,e[i],dim));
 const color=['','#674532','#202837','#efbd65',f.pal.accent][f.wrist];
 link(t(.075),t(.225),.072*wide,color,.075*wide,8);
 if(f.wrist===3)link(t(.25),t(.305),.075*wide,color,.074*wide,8);
 if(f.wrist<3){const [x,y,z]=t(.18);box(x-.047*wide,y-.026,z-.011,.069,.07,.071,f.wrist===1?'#efcf95':'#52b8c6')}
}
function limbHair(f,a,b,s,leg,w,hem){
 const value=leg?f.calves:f.forearms;if(!(value>9))return;
 const color=blend(f.pal.skin,f.pal.hair,.33+.0025*value);
 const n=Math.floor(value*.135);
 for(let i=0;i<n;i++){
  const t=.112+.719*mod(i*.384,1),angle=-.72+mod(i*.66,1)*1.61,r=leg?.085-.032*t:w*(.084-.027*t);
  let [x,y,z]=a.map((v,d)=>mix(v,b[d],t));if(leg&&y>hem-.013)continue;
  x+=s*sin(angle)*r;z-=cos(angle)*r;link([x,y,z],[x+.005*s,y-.013-value*.00009,z+.001],.0038,color,.0013,4)
 }
}
function heelMesh(f,foot,w,rise,simple){
 const [x,h,z]=foot,shoe=f.pal.shoes,c=tint(shoe,.62),heel=f.shoes,platform=heel===10,block=heel===7||platform;
 const ground=h-.109-rise,sole=platform?.045:.016,heelWidth=block?.103:.031;
 tapered(x,ground,z+.039,heelWidth*w,rise+.021,block?.091:.035,block?.116*w:.055*w,.106,c);
 tapered(x,ground,z-.126,.158*w,sole,.138,.151*w,.121,c);
 // Keep the toe and heel planted while raising only the ankle and body.
 for(let s of [-1,1]){
  const a=s*.073*w,b=s*.081*w;
  quad(pt(x+a,ground+sole,z-.148),pt(x+b,h-.079,z+.05),pt(x+b,h-.022,z+.063),pt(x+a,ground+sole+.043,z-.147),shoe);
  if(!simple||s>0)link([x+s*.047*w,ground+sole+.041,z-.14],[x+s*.052*w,h-.039,z+.02],.027,shoe,.027,6)
 }
 tapered(x,ground+sole,z-.137,.158*w,.04,.131,.132*w,.111,shoe);
 tapered(x,h-.083,z+.02,.17*w,.077,.133,.149*w,.129,shoe);
 if(heel===8||block){cylinder(x,h-.004,z,.077*w,.025,shoe,8);box(x+.067*w,h-.006,z-.012,.024,.026,.03,'#f6c478')}
}
function fashionMesh(f,w,waist,should,shoulder,hip,hem,seated,simple,sw){
 const k=f.look,{shirt:s,pants:p,accent:a}=f.pal,gold='#e3bb78',trim=tint(s,.69);
 if([42,44,48,50].includes(k)){
  const belt=k===48?gold:a;
  tapered(0,waist-.021,0,.498*w,.063,.355,.461*w,.339,belt);
  if(k===50){
   cylinder(0,should-.028,0,.141,.127,s,9,.13);
   if(!seated)for(let i=0;i<4;i++){let t=(i+.45)/4;clothBand(mix(hem,hip,t),mix(hem,hip,t)+.018,mix(.355,.269,t)*w,.225-.019*t,mix(.355,.269,t+.03)*w,.224-.019*t,a,.02*sw)}
  }else{
   for(let j of [-1,1]){link([j*shoulder*.74,should+.032,-.15],[0,k===42?should-.146:should-.071,-.187],.015,belt,.021,5);if(k===42)link([j*shoulder*.74,should+.03,.141],[-j*.152*w,waist+.064,.169],.014,a,.016,5)}
   if(k===48)for(let j=0;j<6;j++)oval(0,should-.102-.043*j,-.175,.012,.014,.012,gold,5);
   if(k===44)for(let j=-1;j<=1;j++)link([0,waist,-.18],[j*.084*w,waist+.044,-.183],.031,trim,.046,6)
  }
 }else if(k===43||k===46||k===52){
  tapered(0,hip-(k===52?.242:.079),0,.57*w,k===52?.432:.245,.393,.502*w,.334,s);
  polygon([pt(-.14*w,should+.031,-.163),pt(.14*w,should+.031,-.163),pt(0,waist+.039,-.198)],'#fae8cf');
  for(const side of [-1,1]){
   link([side*.16*w,should+.032,-.149],[0,waist+.06,-.19],.05,k===46?tint(s,.57):a,.022,4);
   for(let j=0;j<3;j++)box(side*.091*w,waist-.066+j*.089,-.182,.022,.022,.02,gold);
   if(k===46)link([0,should-.053,-.192],[side*.079,should-.043,-.187],.024,a,.05,5)
  }
  if(k===52){cylinder(0,should-.036,0,.181,.102,a,9);box(.105*w,waist+.15,-.194,.098,.237,.058,a)}
 }else if(k===45){
  for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)if((i||j%2)&&!simple){let x=i*.135*w,z=-.158;oval(x,waist+.05+j*.096,z,.031,.03,.014,a,5)}
  box(0,waist+.016,-.169,.024,.406,.016,trim)
 }else if(k===47||k===51){
  box(0,waist-.052,0,shoulder*1.875,.086,.352,trim);
  for(let side of [-1,1]){
   box(side*.133*w,should-.171,-.163,.142*w,.131,.045,k===51?a:trim);box(side*.135*w,should-.091,-.191,.158*w,.051,.028,s);
   if(k===51)link([side*shoulder*.75,should+.032,-.124],[side*.083*w,waist,-.195],.03,trim,.052,4)
  }
 }else if(k===49){
  box(0,should-.18,0,shoulder*1.91,.116,.341,a);box(0,waist,-.183,.017,.408,.033,trim);box(0,waist-.114,0,.524*w,.112,.373,s);cylinder(0,should-.037,0,.176,.103,trim,9)
 }else if(k===53){box(0,waist-.045,0,.507*w,.088,.334,a);for(let j of [-1,1])link([j*shoulder*.75,should+.042,-.113],[j*.082*w,waist+.17,-.159],.016,p,.039,5)}
}
