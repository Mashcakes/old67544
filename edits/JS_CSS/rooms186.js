// Furnish the same tile footprints in occupied homes and visiting rooms.
// Nothing decorative changes the standing targets, collision or exit cells.
function residential186(){
 const l=L[p.lot];return !!(l&&(l.parent67||l.front185?.house||l.parcel?.type==='house'||['residence','loft','suite'].includes(l.template)))
}
function floor186(a,i,j,k){
 const c=floors[k],n=mod(i*17+j*13,19),s=TILE;
 if(k===2||k===5){
  flat(a.x,.01,a.z,s,s,tint(c,1.25));
  for(const x of [-1,1])for(const z of [-1,1])flat(a.x+x*s*.25,.014,a.z+z*s*.25,s*.5-.014,s*.5-.014,tint(c,.976+.011*mod(n+x+z,6)));
  return
 }
 if(k>=6){flat(a.x,.01,a.z,s,s,tint(c,1+n*.0018));return}
 // Stagger the end joints rather than subdividing into a grid of square tiles.
 const rows=5;
 for(let r=0;r<rows;r++){
  const seam=mod(r*5+j*3,9)*.115-.46,join=(i*2+r+j)%3===0,grain=mod(13*i+29*j+r*5,13);
  const tone=.949+.009*grain,z=a.z+((r+.5)/rows-.5)*s;
  if(join){
   flat(a.x-s*.25+seam*.5,.013,z,s*.5+seam-.007,s/rows-.006,tint(c,tone));
   flat(a.x+s*.25+seam*.5,.013,z,s*.5-seam-.007,s/rows-.006,tint(c,1.032-grain*.006))
  }else flat(a.x,.013,z,s,s/rows-.006,tint(c,tone));
  if(grain===1||grain===7)flat(a.x-.16,.016,z+.074,.69,.008,tint(c,.9))
 }
}
function hanging186(where){
 const pieces=[];
 for(const id of G.house){const a=G.people[id];if(!a?.linen79)continue;
  for(const [k,t] of Object.entries(a.linen79.pieces)){
   if(!t.damp183||t.busy184||t.track183!==where)continue;
   const item=piece97(a,+k);if(item)pieces.push(item.colors);
   if(pieces.length===4)return pieces
  }
 }
 return pieces
}
function hangMesh186(items,x,y,z,outside){
 if(!items.length)return;
 const span=.581*items.length;
 box(x,y,z,span+.22,.026,.023,'#414f59');
 for(const s of [-1,1])box(x+s*(span*.5+.1),outside?.045:y-.12,z,.05,outside?y+.04:.15,.055,'#78644e');
 for(let j=0;j<items.length;j++){
  const v=x+.581*(j+.5-items.length*.5),a=outside?.116*sin(j*1.3+worldTime*2):.008,c=items[j][0];
  quad(pt(v-.174,y,z),pt(v+.174,y,z),pt(v+.192,y-.587,z+a),pt(v-.192,y-.587,z+a),tint(c,.91));
  const end=z+a*.365;
  for(const s of [-1,1]){
   quad(pt(v+.17*s,y,z),pt(v+.267*s,y-.081,z+.01),pt(v+.237*s,y-.236,end),pt(v+.17*s,y-.216,end),c);
   box(v+s*.139,y-.037,z,.029,.084,.046,'#e0b17c');
   box(v+s*.176,y-.509,z+.036,.023,.065,.026,items[j][1])
  }
 }
}
function washLine186(w,side){
 const items=hanging186('line');if(!items.length)return;
 hangMesh186(items,w*.291*side,1.928,2.144,true)
}
function trim186(w,d,wall,home){
 tr();const l=L[p.lot],f=homeLot().front185,day=G.h>=6.45&&G.h<19.6,shut=home&&air182().mode!=='open';
 const wood=home?['#774638','#7a5342','#685848','#926445','#4b625d','#815855','#514153','#874536'][G.room.wall]:(l.front185?.trim||'#764b3c'),cream='#f0dfc6';
 const z=-d*.5+.102;
 for(const s of [-1,1]){
  if(wall104(s)){
   box(0,.03,-s*z,w,.151,.05,cream);box(0,2.84,-s*z,w,.065,.077,cream)
  }
  if(camMode===1||s*CAM.eye[0]<(camMode===0?w*.5-.17:1.6)){
   box(s*(w*.5-.103),.034,0,.061,.151,d,cream);box(s*(w*.5-.118),2.843,0,.093,.069,d,cream)
  }
 }
 if(wall104(-1)){
  if(home)for(const x of [-5.2,.72,5.13]){
   if(!clearSill87(x,-1,2.85))continue;
   const fabric=f?.type===3?'#568283':blend(wood,'#cb8158',.39);
   box(x,2.748,z+.147,3.13,.041,.04,'#4c3b36');
   for(const s of [-1,1])for(let i=0;i<3;i++){
    const a=x+s*(1.199+.099*i),off=shut?0:sin(worldTime*1.4+x*6)*.047;
    tapered(a,1.353,z+.178+off,.123,1.393,.083,.121,.084,tint(fabric,i%2?.85:1.08),0,0,-off)
   }
   for(let i=0;i<(day?3:shut?15:5);i++)box(x,2.624-.079*i,z+.131,2.273,.052,.025,cream);
   if(!shut)box(x,1.659,z+.159,2.27,.066,.048,cream)
  }
  // Framed prints in the narrow wall bays clear of the glazing.
  for(const s of [-1,1]){
   const x=s<0?-2.811:2.899;if(!clearSill87(x,-1,1.06))continue;
   box(x,1.553,z,.925,.875,.069,wood);panel185(x,1.604,z+.041,.84,.771,cream);
   panel185(x,1.687,z+.044,.686,.604,s<0?'#c48962':'#5c9091');
   polygon([pt(x-.342,1.689,z+.052),pt(x+.086,2.117,z+.052),pt(x+.341,1.689,z+.052)],s<0?'#597966':'#e5b785');
   panel185(x,1.694,z+.059,.69,.082,'#384a58')
  }
 }
 if(wall104(1)&&!l.up67&&!l.parent67){
  const u=d*.5-.113;
  box(0,.022,u,1.319,2.385,.061,cream);box(0,.028,u-.055,1.137,2.281,.053,wood);
  for(const h of [.24,1.194])for(const s of [-1,1]){
   box(s*.235,h,u-.088,.411,.845,.017,tint(wood,.84));box(s*.235,h+.038,u-.105,.337,.758,.023,tint(wood,1.09))
  }
  box(.471,.977,u-.15,.086,.238,.075,'#af9475');box(.405,1.026,u-.188,.185,.062,.048,'#eed1a0');
  box(0,1.552,u-.13,.04,.046,.027,'#d9c19c');
  if(home&&clearSill87(-1.16,1,.6)){
   tr(-1.16,u-.092,PI);box(0,1.417,0,.446,.328,.076,cream);panel185(0,1.464,.042,.358,.226,'#2b393b');
   if(outage114()!==1)facadeType(0,1.577,.051,degrees182(air182().room),.306,.105,'#97f0dc',1);tr()
  }
 }
 if(home){
  const items=hanging186('rack');
  if(items.length){
   const len=items.length*.581+.33;
   for(const s of [-1,1]){
    if(!(camMode===1||s*CAM.eye[0]<(camMode===0?w*.5-.17:1.6)))continue;
    const key=[-2.51,-.46,2.75].find(x=>(s<0||x<.4)&&clearSill87(x,s,len,true));if(key==null)continue;
    tr(s*(w*.5-.182),key,s*PI/2);hangMesh186(items,0,2.11,0,false);break
   }
  }
 }
 tr()
}
function fixture186(f,k,w,d,c){
 const eggshell='#f6e6cc',steel='#515961',warm='#cb8954',edge=d*.5;
 if(k==='bed'||k==='bed2'){
  box(0,.946,-d*.456,w,.11,.169,'#98674c');
  for(let i=-4;i<=4;i++)box(i*w*.104,.665,-d*.424,w*.09,.255,.027,'#875541');
  for(const s of [-1,1]){
   box(s*w*.369,.662,-d*.32,.034,.013,.47,'#d4c5af');
   box(s*(w*.5-.06),.509,.29,.096,.102,d-.682,tint(c,.86))
  }
  for(const z of [-.475,-.391,.813,1.08])flat(0,.659,z,w-.083,.042,eggshell);
  flat(0,.63,-.314,w-.07,.109,tint(c,1.39));
  for(let j=0;j<4;j++)flat(0,.626,-.105+j*.234,w-.132,.013,tint(c,1.18))
 }else if(k==='divider'){
  box(0,1.702,0,w+.128,.091,.222,tint(c,1.25));box(0,.023,0,w+.14,.16,.197,tint(c,.67));
  for(const s of [-1,1])for(let j=-2;j<=2;j++)panel185(.218*j,.228,s*.083,.191,1.428,tint(c,1.09+mod(j,2)*.095))
 }else if(k==='sofa'){
  for(const s of [-1,1]){
   tapered(s*w*.207,.542,-d*.285,w*.397,.41,.273,w*.395,.217,tint(c,1.08),0,0,-.044);
   tapered(s*w*.337,.529,-.097,.312,.316,.193,.297,.145,s<0?'#cc9b5b':'#ecdac4',0,.046*s,-.075);
   box(s*w*.43,.061,.437,.129,.111,.098,'#634034')
  }
 }else if(k==='fridge'){
  const z=d*.467;
  box(-.359,1.484,z,.049,.332,.057,steel);
  for(const [i,j,x,y,col] of [[.131,1.029,.28,.246,eggshell],[.258,1.533,.214,.185,'#6a9c98'],[-.129,1.115,.196,.123,'#e6bb64']]){
   panel185(i,j,z,x,y,col);box(i,j+y-.041,z+.009,.066,.055,.014,'#985143')
  }
  for(let j=0;j<3;j++)panel185(.128,1.07+j*.043,z+.007,.174,.009,steel)
 }else if(k==='sink'){
  for(const s of [-1,1]){
   box(s*w*.242,.111,edge+.019,w*.467,.698,.028,tint(c,1.18));
   box(s*w*.242,.157,edge+.038,w*.382,.583,.013,c);box(s*.059,.655,edge+.066,.034,.124,.042,'#e3c68a')
  }
  cylinder(.458,.958,-.434,.061,.179,'#86afa9');box(.467,1.145,-.434,.079,.03,.041,eggshell)
 }else if(k==='stove'){
  const z=edge+.022;
  box(0,.733,z,w*.92,.146,.051,'#41454a');box(0,.688,z+.051,.749,.052,.072,'#bcb6a8');
  for(let x of [-.407,-.259,.259,.407])box(x,.767,z+.04,.076,.072,.038,eggshell);
  box(0,.762,z+.037,.218,.056,.03,'#74dbbe',.33);
  box(-.156,.362,z+.098,.34,.379,.034,'#dd985d');for(let i=0;i<3;i++)box(-.156,.393+i*.049,z+.117,.34,.02,.01,eggshell)
 }else if(k==='shower'){
  box(0,2.217,edge-.104,w,.066,.062,'#738994');box(-.32,.879,-.379,.387,.043,.173,eggshell);
  for(let i=0;i<3;i++)cylinder(-.429+i*.12,.923,-.344,.045,.143+.041*i,[warm,'#649487',eggshell][i],6);
  for(let i=0;i<4;i++)box(-.463+i*.083,.215,edge-.128+.039*(i%2),.096,2.011,.04,i%2?'#8fa9ae':'#dae6d7')
 }else if(k==='desk'){
  cylinder(-.759,.84,-.039,.083,.158,eggshell);disc(-.759,1,-.039,.072,.072,'#623d29',8);
  for(let j=0;j<3;j++)box(.832,.831+j*.038,.076,.344,.037,.491,[steel,warm,'#eae0c5'][j]);
  box(.498,.84,.221,.111,.062,.15,'#545259')
 }else if(k==='rug'){
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
   const x=i*.337,z=j*.337,t=.11;quad(pt(x-t,.054,z),pt(x,.054,z+t),pt(x+t,.054,z),pt(x,.054,z-t),mod(i+j,2)?tint(c,1.095):'#d9a977')
  }
 }
}