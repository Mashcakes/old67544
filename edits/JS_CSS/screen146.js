 const tube=k==='tube82',big=k==='vista82',h=tube?.466:big?1.646:k==='panel82'?.83:1.018,base=tube?.564:.565;
 const e=tube?w:Math.min(w*.972,h*1.87),steel='#282831',grain=tint(wood,.77);
 // The media unit stands on feet rather than floating over its footprint.
 for(const s of [-1,1]){
  box(s*w*.401,.035,0,.093,.096,tube?.73:.533,grain);
  box(s*w*.307,.137,.306,w*.351,.271,.047,wood);
  box(s*w*.307,.338,.338,Math.min(.281,w*.185),.016,.028,'#b19c7c')
 }
 box(0,.105,0,w,.343,tube?.823:.596,grain);
 box(0,.443,0,w+.022,.058,tube?.904:.694,tint(wood,1.19));
 if(!tube){
  box(0,.14,.306,w*.23,.276,.023,'#1a1920');
  box(0,.244,.334,w*.238,.026,.087,wood);
  box(0,.274,.334,w*.19,.061,.09,steel)
 }
 if(tube){
  box(0,.506,0,w,.666,.756,wood);box(-.077,.551,.385,w*.745,.558,.032,shadow);
  for(const y of [.841,.993])oval(.449,y,.389,.048,.048,.042,'#d2c3a6',9);
  for(let j=0;j<5;j++)box(.459,.61+j*.032,.388,.12,.012,.022,shadow);
  for(const u of [-1,1])link([0,1.157,0],[.36*u,1.61,-.05],.014,'#aca5a4',.01,6)
 }else{
  for(const s of [-1,1]){
   box(s*e*.337,.505,0,.078,.031,.421,steel);
   box(s*e*.337,.531,-.061,.066,.156,.078,shadow)
  }
  box(0,base,0,e,h+.091,.098,'#191b22');
  box(0,base+.014,-.074,e*.718,h*.59,.065,'#282830');
  box(0,base+.022,.051,.084,.011,.008,'#797a80')
 }
 const x=tube?-.077:0,z=tube?.406:.057,m=tube?w*.684:e-.071,lo=base+.053;
 const power=lamp&&!fault114(k),q=p.q[0],b=q?.live?.beacon;
 const show=power&&q?.elapsed&&q.kind==='tv'&&(b?.air100?roomFurniture()[b.air100.index]===f:q.station===f||!screenKeys82.includes(q.station?.k)&&closestFixture(screenKeys82)===f);
 const music=power&&smart82.includes(k)&&Sound.tv146(f),active=show||music;
 if(power)box(x+.425*m,base+.017,z,.014,.011,.008,active?'#9cdfc1':'#a84238',.41);
 const face=(u,v,d=.001)=>pt(x+u*m,lo+v*h,z+d);
 quad(face(-.5,0),face(.5,0),face(.5,1),face(-.5,1),active?'#162231':tube?'#282b30':'#10141c',1,active?.29:0);
 if(!active){
  // A dim sheen with no light output. No static color bars in standby.
  quad(face(-.5,.628,.004),face(.27,1,.004),face(-.355,1,.004),face(-.5,.934,.004),tube?'#303337':'#171c24');return
 }
 if(music){
  for(let j=-11;j<=11;j++){
   const size=h*(.062+.239*(1+sin(j*.762+worldTime*6))*.5);
   box(x+j*m*.032,lo+(h-size)*.5,z+.005,m*.021,size,.005,'#67d9bf',.89)
  }
 }else{
  // A lit set only during use; the full program uses the broadcast camera.
  const sky=b?.news100?'#284766':'#9b6053';
  quad(face(-.5,.16,.004),face(.5,.16,.004),face(.5,.96,.004),face(-.5,.96,.004),sky,1,.65);
  for(let j=0;j<10;j++)box(x+(j-4.5)*m*.094,lo+h*.14,z+.009,m*.091,h*(.19+mod(13*j,7)*.05),.006,'#203349',.42)
 }
