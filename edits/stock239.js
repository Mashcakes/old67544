// Shop, kitchen and workshop stock. Coordinates are local to a countertop.
function boxKit239(open=false){
 const iron='#768397',black='#263543',sun='#f8c16c';
 if(open){
  box(0,0,.05,1.48,.12,.94,iron);box(0,.116,.05,1.37,.034,.81,black);box(0,.08,-.411,1.48,.658,.075,'#dc693e');
  for(let j=-2;j<=2;j++){const x=j*.253;box(x,.19,-.359,.156,.38,.04,'#9a4128');cylinder(x,.207,-.329,.063,.301,iron,6)}
  for(const side of [-1,1]){const x=side*.294;box(x,.075,.526,.16,.088,.039,sun);link([x-.14,.189,.337],[x+.12,.189,-.205],.042,'#bdc7cb');link([x-.14,.189,.337],[x-.044,.189,.137],.074,'#df6034')}
 }else{
  box(0,.005,0,1.405,.388,.761,black);tapered(0,.393,0,1.46,.233,.81,1.21,.68,'#e57239');
  box(0,.141,.392,.683,.087,.034,'#a8b5b1');box(0,.766,0,.59,.089,.132,black);
  for(const side of [-1,1]){box(side*.25,.608,0,.085,.185,.122,black);box(side*.481,.264,.396,.165,.193,.046,sun)}
 }
}
function bolt239(x,z,r){
 cylinder(x,.012,z,r,.165,'#949eac',8);for(let j=0;j<8;j++){const a=PI*j/4;link([x+.77*r*cos(a),.09,z+.77*r*sin(a)],[x+r*1.139*cos(a),.09,z+1.139*r*sin(a)],.087,'#8995a5',.105,4)}
 ring(x,.176,z,.82*r,.252*r,'#48576a',8,.06);cylinder(x,.161,z,r*.38,.076,'#bdc8ce',7);disc(x,.24,z,.23*r,.23*r,'#33414a',7)
}
function stock239(n){
 const cream='#fff1cc',red='#e44e34',aqua='#2a9892',gold='#efb754',ink='#3b475a';
 if(n===34){boxKit239();return}
 if(n===35){bolt239(-.261,.031,.383);bolt239(.449,-.179,.256);for(let k=0;k<3;k++)cylinder(.238+k*.141,.01,.354,.064,.158-k*.024,'#e2a752',6);return}
 if(n>=23)return plate239(n-24);
 if(n===1)return plate239(4);if(n===6)return plate239(5);
 if(n===11||n===20){fruit239(.161,.393,-.179,.395,'#ff8f24');fruit239(-.35,.298,.146,.341,'#d3382c');fruit239(.341,.256,.224,.266,'#a3bb36');return}
 if(n===10||n===17){
  if(n===10){tapered(0,0,0,1.12,.533,.742,1.32,.882,'#b77a44');box(0,.315,.416,1.291,.142,.055,'#d69b52')}
  const y=n===10?.57:.047;
  fruit239(.032,y+.136,.174,.239,'#e74730');fruit239(-.397,y+.178,.231,.199,'#e67127');
  for(let j=0;j<5;j++){const a=PI*.4*j;oval(.4+.18*cos(a),y+.197,.05+.163*sin(a),.196,.299,.17,j%2?'#62983d':'#83bc4b');oval(-.374+.157*cos(a),y+.29,-.136+.121*sin(a),.125,.19,.15,'#3e793b')}
  if(n===10){link([-.043,.569,-.245],[.12,1.216,-.38],.123,gold,.162);for(let j=0;j<3;j++)box(.088,1+j*.078,-.225,.151,.019,.054,'#f8cf81')}
  return
 }
 if(n===16){const h=ware239(true,'#b56037');oval(0,h-.012,0,.649,.253,.644,'#edd098',13);for(let j=0;j<71;j++){const u=Math.sqrt((j+1)/72),t=j*2.399;oval(.582*u*cos(t),h+.242*Math.sqrt(1-.85*u*u),.582*u*sin(t),.063,.045,.038,j%2?cream:'#e5b96d',5)}return}
 if(n===19){
  for(let k=0;k<2;k++){const x=k?.21:-.252,y=k?.82:.606;
   cylinder(x,.012,-.095,.206,y,cream,12);cylinder(x,y,-.095,.206,.121,cream,12,.115);cylinder(x,y+.121,-.095,.122,.076,aqua,10);cylinder(x,y*.22,-.095,.21,.264,k?aqua:'#688db7',12)}
  tapered(.016,.003,.293,.581,.24,.265,.44,.215,gold,0,-.069);return
 }
 if(n===22){for(let j=0;j<3;j++){const x=j===1?0:j?-.474:.474,z=j===1?.29:-.19;
  cylinder(x,.01,z,.209,.24,ink,12,.308);oval(x,.25,z,.277,.104,.277,[red,'#e9971d','#85a145'][j],10);scatter239(x,.316,z,14,.195,.036,[['#ff7d36'],[gold],['#b4b854']][j])}return}
 if(n===12||n===15){
  for(let j=0;j<(n===12?3:1);j++){const x=n===15?.357:.429*(j-1),h=[.88,.568,.716][j],z=j?.087:-.19;
   box(x,.01,z,.394,h,.413,[cream,aqua,'#c88e77'][j]);box(x,h,z,.191,.121,.178,ink);box(x,h*.291,z+.213,.291,.284,.021,[aqua,cream,cream][j]);if(!j)box(x-.082,h+.131,z,.322,.05,.092,ink)}
  if(n===15)for(let j=0;j<3;j++){box(-.264,.19*j,.15,.8,.185,.604,[aqua,cream,'#a3c0ce'][j]);box(-.054,.19*j,.15,.073,.191,.608,'#7697a0')}
  return
 }
 if(n===13){
  box(0,.02,-.377,1.052,.787,.087,cream);box(0,.033,-.334,1.036,.347,.032,'#679997');disc(-.231,.093,.132,.561,.326,'#d89c54');for(let j=0;j<5;j++){const t=PI*j/4;disc(-.224+.412*cos(t),.098,.083+.209*sin(t),.083,.076,[red,'#6a4d91',gold,'#4b8aba',cream][j]);link([.531,.014,.162],[.304+j*.084,.927-.043*j,.08],.029,ink);link([.304+j*.084,.92-.043*j,.08],[.289+j*.091,1.05-.043*j,.08],.048,gold,.018)}cylinder(.525,.012,.172,.207,.426,aqua);return
 }
 if(n===14){cylinder(-.083,0,0,.606,.364,red,11,.501);disc(-.083,.369,0,.454,.454,'#633529');scatter239(-.077,.378,0,45,.384,.098,['#974931','#bc6834','#965022']);oval(.529,.193,.273,.192,.192,.192,'#bcd64d');return}
 const h=ware239();
 if(n===21){for(let k=0;k<2;k++)salmon239(0,h,.473*k-.236,1.18);return}
 if(n===18){for(let i=0;i<3;i++){const x=.315*i-.296;oval(x,h+.109,i%2?.165:-.164,.29,.19,.281,'#be5947',8);disc(x,h+.299,i%2?.165:-.164,.062,.075,cream)}return}
 if(n===0){
  cylinder(0,h,0,.484,.116,'#df8c40',12,.521);cylinder(0,h+.113,0,.55,.043,'#83ad3c',11);cylinder(0,h+.157,0,.53,.163,'#794128',12);box(0,h+.321,0,.893,.05,.905,gold);cylinder(0,h+.37,0,.5,.056,red,11);oval(0,h+.485,0,.539,.199,.549,'#da8034',12);for(let j=0;j<17;j++){const t=j*2.4,r=.399*Math.sqrt(j/17);oval(r*cos(t),h+.68-.37*r*r,r*sin(t),.025,.019,.04,cream,5)}
 }else if(n===3){
  for(const side of [-1,1]){const x=side*.306;for(let j=0;j<12;j++){const t=PI*j/6,b=x+.212*cos(t),z=side*.113+.218*sin(t);oval(b,h+.095,z,.139,.124,.124,'#c46a37',5);oval(b,h+.179,z,.132,.061,.121,side>0?'#f1849f':'#753428',5);box(b,h+.237,z,.038,.026,.082,j%2?cream:gold)}}
 }else if(n===4||n===8){
  const y=n===8?.862:.495,c=n===8?'#ffbc48':aqua;
  cylinder(0,h,0,.27,y,c,14,.389);disc(0,h+y+.008,0,.345,.345,n===8?'#ffdc70':'#9c5431',14);
  if(n===8){link([.093,h+.847,.025],[.254,h+1.153,-.04],.031,red)}else{
   for(let j=0;j<3;j++)ring(0,h+y+.017,0,.086+j*.072,.025,cream,10,.03);
   for(let k=0;k<7;k++){const at=t=>[.356+.223*sin(t),h+.27+.163*cos(t),0];link(at(k*PI/7),at((k+1)*PI/7),.042,c)}
  }
 }else if(n===5){for(let j=0;j<3;j++){box(0,h+.18*j,0,.798,.115,.78,'#da8e40');if(j<2)box(0,h+.122+.18*j,0,.868,.074,.8,j?red:'#90ae46')}}
 else if(n===7){for(let j=0;j<5;j++)cylinder(.012*j,h+.084*j,0,.514,.089,j%2?'#de994a':'#c57836',12);disc(.06,h+.458,0,.378,.384,'#9c511f');box(.043,h+.468,0,.254,.077,.188,'#ffdf73')}
 else if(n===9){for(const j of [-1,1]){cylinder(j*.279,h,j*.116,.298,.24,'#e2984c',8,.328);disc(j*.279,h+.25,j*.116,.271,.271,'#f1b761',7)}}
 else for(let i=-1;i<=1;i++){const a=[i*.288,h+.149,i%2*.216];link(a,[i*.263,h+.372,.27],.168,'#c26926',.212,9);link(a,[i*.282,h+.063,-.502],.093,cream,.064);oval(i*.282,h+.063,-.506,.124,.082,.096,cream,6)}
}
