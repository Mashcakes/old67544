function interiorProp(f,w,d,c){
 let k=f.prop||f.k,steel='#667488',sand='#efd6b6',inkC='#222b40',accent=L[p.lot].col;
 if(k==='model'){
  cylinder(0,.04,0,.46,.12,inkC,12);let model=profile({body:f.i<4?1:0,hair:-1,gender:f.i<4?'woman':'man',shades:false,look:f.i<4?13:6,pal:{skin:'#e2c999',shirt:f.i<4?'#da6242':'#2e4f70',pants:'#243450'}}),q=furnPos(f);humanoid(model,q.x,q.z,PI+Math.sign(f.i-5)*.4,0,0,.16,.94,'',true)
 }else if(k==='rack'){
  box(0,.07,0,w,.12,.5,steel);for(let s of [-1,1])cylinder(s*1.03,.15,0,.038,1.59,sand,6);
  link([-1.12,1.72,0],[1.12,1.72,0],.042,sand,.042,6);
  for(let i=0;i<8;i++){let x=-.86+i*.242,col=paints[(i+f.i*f.j)%paints.length];box(x,1.52,0,.031,.188,.037,sand);tapered(x,.44+i%3*.13,0,.168,1.08-i%3*.13,.59,.116,.415,col);box(x,1.33,0,.154,.129,.664,col);box(x,1.39,.333,.137,.034,.018,tint(col,1.38))}
 }else if(k==='fit'){
  box(0,.08,0,w,2.29,.82,'#382d48');for(let i=0;i<6;i++)box(-w*.439+i*w*.173,.21,.446,w*.171,2.03,i%2?.15:.1,i%2?'#915770':'#b57178');box(0,2.26,0,w,.09,1,sand)
 }else if(['till','bar'].includes(k)){
  box(0,.06,0,w,.92,.91,'#6a4f44');box(0,.93,0,w+.04,.117,1,sand);box(0,.75,.46,w,.093,.015,accent,1);box(.84,1.03,0,.48,.38,.267,inkC);box(.84,1.12,.143,.366,.213,.02,'#559aa3',.65);for(let i=0;i<5;i++)cylinder(-1.39+i*.21,1.048,0,.076,.208,paints[i],7)
 }else if(['grocery','drinks','supply','mail','vault','tools'].includes(k)){
  box(0,.05,-.21,w,1.874,.28,k==='vault'?inkC:steel);for(let j=0;j<4;j++){
   box(0,.146+j*.395,0,w,.07,.72,'#b5b2aa');for(let i=0;i<4;i++){
    let m=-.403+i*.266,y=.22+j*.395,col=paints[(i*4+j+f.i)%paints.length];
    if(k==='drinks'||k==='supply'){cylinder(m,y,.19,.092,.225,k==='drinks'?col:'#e0deda',6);cylinder(m,y+.215,.19,.05,.069,col,6)}
    else if(k==='vault'||k==='mail'){box(m,y,.11,.245,.308,.47,k==='vault'?'#939cab':'#cca77b');box(m,y+.14,.35,.111,.043,.017,'#423235')}
    else {box(m,y,.134,.211,.28,.292,col);box(m,y+.106,.292,.177,.074,.025,sand)}
   }
  }box(0,1.765,0,w,.16,.737,accent,.44);
 }else if(k==='produce'||k==='pallet'){
  for(let j=0;j<5;j++)box(0,.09,j*.21-.43,w,.12,.17,'#ad875a');
  for(let i=0;i<3;i++){let X=i*.78-.78;box(X,.21,0,.739,k==='produce'?.53:.84+(i%2)*.44,.93,'#a7774c');if(k==='produce'){for(let j=0;j<6;j++)oval(X+(j%3-1)*.222,.771,(j%2-.5)*.395,.14,.143,.16,['#ecb242','#79ad60','#c74033'][i],5)}else{box(X,.258,.476,.27,.27,.021,sand);box(X,.22,0,.064,.85+(i%2)*.44,.958,'#6b493b')}}
 }else if(k==='screen'){
  box(0,.14,0,8.2,2.79,.25,inkC);box(0,.35,.135,7.74,2.357,.027,'#8aafb7',.46);box(0,.4,.157,7.65,.76,.03,'#385478');for(let s of [-1,1])box(s*4,.06,.187,.5,2.95,.38,'#963d43');
 }else if(k==='cot'){
  box(0,.14,0,1.35,.42,2.35,steel);box(0,.58,0,1.4,.21,2.38,'#eee9db');box(0,.796,.35,1.4,.091,1.68,'#5eacbb');box(0,.799,-.81,1.15,.169,.45,'#f5f1dc');cylinder(-.94,.04,-.84,.034,1.772,steel,6);box(-.94,1.39,-.84,.497,.427,.154,inkC);box(-.94,1.489,-.75,.41,.23,.03,'#63d69d',.83)
 }else if(k==='lesson'||k==='seat'||k==='booth'){
  box(0,.72,0,w*.67,.098,.7,k==='lesson'?'#ab794b':sand);box(0,.05,0,.21,.67,.21,steel);for(let s of [-1,1]){let x=k==='lesson'?s*.44:0,z=k==='lesson'?.486:s*.485;let w1=k==='booth'?1.62:.55;box(x,.13,z,w1,.385,.4,k==='booth'?'#b85040':steel);box(x,.34,z+(k==='lesson'?.16:s*.193),w1,.55,.12,k==='booth'?'#cd6757':'#41657e');if(k==='lesson')box(x,.826,0,.35,.044,.262,sand);else cylinder(s*.22,.824,.004,.097,.144,'#ed9647',8)}
 }else if(k==='faculty'||k==='lab'||k==='case'||k==='dispatch'||k==='chart'||k==='hiring'||k==='stylist'){
  box(0,.73,0,w,.11,.883,sand);for(let s of [-1,1])box(s*w*.4,.04,0,.32,.714,.781,steel);if(k==='stylist'){for(let i of [-.6,.6]){box(i,.842,-.26,.91,1.026,.15,'#ae736a');box(i,.895,-.184,.78,.898,.061,'#9abad0',.23);cylinder(i,.11,.41,.21,.55,'#522f38',9,.32)}}
  else{box(-.55,.852,0,.9,.601,.145,inkC);box(-.55,.913,.078,.8,.476,.022,'#4e919d',.3);for(let i=0;i<3;i++)box(.57,.842+i*.078,.099,.49,.075,.341,paints[i])}
 }else if(k==='demo'||k==='bay'){
  box(0,.05,0,w,.114,d,steel);let q=furnPos(f);vehicle({...makeCar(-1,k==='demo'?10:2,q.x,q.z,PI+.21,f.i<3?'#e36032':'#397daa'),showroom:true},false)
 }else if(k==='tire'){
  for(let j=0;j<4;j++){cylinder(0,.08+.358*j,0,.467,.329,'#212631',12);cylinder(0,.41+.358*j,0,.277,.018,steel,10)}
 }else if(k==='kennel'){
  box(0,.04,0,w,.14,.91,'#6da098');box(0,.085,-.486,w,1.142,.09,sand);for(let i of [-1,1]){box(i*.534,.19,0,.399,.423,.632,'#a9795f');box(i*.534,.49,.204,.476,.416,.41,'#c39469');for(let s of [-1,1]){box(i*.534+s*.116,.89,.215,.09,.175,.103,'#764433');box(i*.534+s*.101,.719,.418,.049,.058,.025,inkC)}}
 }else if(k==='stage'||k==='disco'||k==='yoga'){
  if(k==='yoga'){flat(0,.061,0,w,.91,'#569998');flat(0,.064,0,w-.145,.7,'#6fbca9')}
  else for(let i=0;i<4;i++)for(let j=0;j<4;j++)flat((i-1.5)*.599,.062,(j-1.5)*.599,.565,.568,['#cf4387','#5c6bc9','#56c1aa','#e09648'][mod(i+j+Math.floor(worldTime*1.17),4)],.741);
 }else if(k==='washer'){
  box(0,.05,0,w,1.27,1,'#c3c9d1');box(0,1.02,.507,w-.1,.232,.026,steel);box(.31,1.06,.54,.23,.12,.022,'#78d7ac',.6);link([0,.56,.455],[0,.56,.58],.399,steel,.41,16);link([0,.56,.572],[0,.56,.61],.327,'#314b62',.314,16)
 }else if(k==='atm'||k==='cabinet'){f.k='arcade';return false}
 else if(k==='art'||k==='window'){f.k=k==='art'?'easel':'shelf';return false}
 else if(k==='espresso'||k==='coffeemaker'){
  box(0,.05,0,w,.79,.94,'#815240');box(0,.842,0,.956,.86,.524,'#39424e');box(0,.969,.242,.712,.34,.136,steel);box(0,1.5,.27,.593,.132,.034,accent);cylinder(0,.851,.376,.091,.149,sand,8)
 }else if(k==='bike'){
  link([-.66,.446,-.14],[-.66,.446,.14],.416,inkC,.416,10);link([.6,.42,0],[-.6,.408,0],.119,steel,.083,7);for(let s of [-1,1]){box(.59*s,.055,0,.154,.131,.783,steel);link([.56*s,.13,0],[.66*s,1.16,0],.081,steel,.052,6)}box(.61,1.12,0,.416,.13,.326,inkC);box(-.65,1.14,0,.18,.118,.71,inkC)
 }else if(k==='speakers'){for(let i of [-1,1]){box(.603*i,.071,0,.905,1.85,.773,inkC);for(let j=0;j<2;j++)link([i*.603,.55+j*.815,.36],[i*.603,.55+j*.815,.442],.328,steel,.32,10)}}
 else return false;return true
}
function interiorTrim(t,w,d,col){
 tr();let z=-d*.5+.2,accent=L[p.lot].col;
 if(CAM.eye[2]>-1.45){
  box(0,.069,z,w,.116,.11,tint(col,.66));box(0,2.81,z,w,.096,.1,accent,.42);
  if(t==='college'){
   box(0,1.024,z,5.68,1.648,.117,'#b28956');box(0,1.09,z+.08,5.504,1.504,.056,'#244944');for(let j=0;j<5;j++)for(let i=0;i<3;i++)box(-1.685+1.65*i,2.314-j*.231,z+.137,1.021+sin(i*2+j)*.42,.026,.023,'#e9dbc3');
   for(let i of [-5.97,5.97]){box(i,1.082,z,.878,1.873,.071,'#23385e');box(i,1.436,z+.042,.598,.546,.04,'#f4b675')}
  }else if(t==='clinic'){
   box(0,1.495,z,.386,1.112,.146,'#f54c45',1);box(0,1.844,z,1.1,.379,.148,'#f54c45',1);
  }else if(t!=='theater'){
   for(let i of [-2,-1,0,1,2]){let h=t==='club'?1.126+sin(worldTime*2+i)*.44:.764;box(i*.73,1.87,z,.647,h,.07,i%2?tint(accent,.52):accent,t==='club'?1:.265)}
  }
 }
 flat(0,.062,door.z-.69,2.24,.18,accent,.485);
 if(t==='outfit'||t==='club'||t==='dealer'||t==='bank')for(let s of [-1,1])flat(s*1.579,.036,0,.062,d-.18,accent,.7)
}