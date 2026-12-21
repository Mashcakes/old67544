// Two shots in the sponsor's own neighborhood. The insert is shot with a
// counter-height camera on the same indoor plan used by location shoots.
function commercial208(m){
 const b=m.spot208,t=b.elapsed,u=t/b.length,id=b.id,l=L[id],outside=id==='pier'||id==='orchard';
 const move=calm95.matches?.5:easeBody(u),s={u:move,t},q={id,x:l.x,z:l.z},tone=colors208[b.i];
 let meshes=[];
 if(outside){
  const sea=id==='pier';
  q.x+=sea?11.12:0;
  camera({x:q.x,y:sea?1.06:1.25,z:q.z},(sea?1.46:-.34)+.22*move,.09,Math.max(3.6*H/W,4.18-.58*move),1.83);
  meshes=outside200(m,q,s,false);
  if(sea){
   for(const [i,sign] of [-1,1].entries())humanoid(extra136(3+i),q.x+1.8+.42*t,q.z+.5*sign,PI*.5,t*6.3+i*3,.46,.17,1,'',true)
  }else{
   tr(q.x,q.z,0);box(.94,0,0,1.8,.68,.79,'#925944');box(.94,.68,0,1.9,.085,.89,'#dfad79');
   for(let j=0;j<21;j++)oval(.28+j%7*.22,.838,.24-.23*Math.floor(j/7),.118,.108,.119,['#e49e42','#cf5145','#a3bd56'][j%3])
  }
 }else if(u<.338){meshes=outside200(m,q,s,true)}else{
  const portrait=W/H<.9,x=portrait?0:.236;
  const a=.34-.43*move,space=Math.max(1.29-.18*move,.946*H/W);
  camera({x:-x,y:1.11,z:0},a,.23+.082*move,space,2.16);
  room200(q,m,s);tr();
  box(0,.04,0,2.71,.75,1.21,'#69453e');box(0,.79,0,2.78,.083,1.27,['airwave','laundry','gym'].includes(id)?'#465e70':'#cf9668');
  tr(0,0,0);product208(b,t,tone)
 }
 tr();renderMeshes([...meshes,finishMesh(true)]);ink2.clearRect(0,0,W,H)
}
function product208(b,t,tone){
 const id=b.id,cream='#fff3db',ink='#203040',top=.874;
 if(id==='cafe'||id==='diner'){
  const cafe=id==='cafe';disc(0,.887,0,.371,.329,cream,24);disc(0,.891,0,.302,.259,'#d7bfa6',24);
  if(cafe){
   const mug=b.i?'#527f77':'#994439';cylinder(0,.89,0,.138,.263,mug,22,.182);cylinder(0,1.14,0,.184,.021,cream,24);
   disc(0,1.164,0,.164,.164,'#552e25',24);disc(.027,1.166,.022,.097,.083,'#dc965e',20);
   for(const k of [-1,1])disc(k*.03+.018,1.17,.018,.041,.049,cream,16);
   for(let j=0;j<10;j++){
    const p=k=>[.173+.108*sin(k*PI/10),1.025+.093*cos(k*PI/10),0];link(p(j),p(j+1),.019,mug,.019,6)
   }
   for(let k=0;k<3;k++){
    const p=j=>[.024*cos(t*2+j*.52+k)+k*.06-.06,1.18+.023*j,.003];
    for(let j=0;j<8;j++)link(p(j),p(j+1),.0036,'#eadacb',.0024,4)
   }
  }else if(b.i===3){
   cylinder(0,.899,0,.248,.091,'#c8753c',22,.264);disc(0,.994,0,.249,.249,'#a93538',24);
   for(let i=-3;i<=3;i++){
    const n=i*.065,d=Math.sqrt(.067-n*n);
    box(n,1,0,.033,.018,d*2,'#ffc775');box(0,1.022,n,2*d,.018,.033,'#f2ac59')
   }
   oval(-.021,1.108,.013,.108,.111,.108,'#ffe9ca',14)
  }else{
   for(let j=0;j<4;j++){cylinder(0,.902+.056*j,0,.24,.05,'#d98839',20,.235);cylinder(0,.949+.056*j,0,.227,.009,'#f6bc65',20)}
   disc(.017,1.13,.02,.173,.152,'#ac4f20',18);box(.035,1.135,.018,.119,.038,.117,'#ffe190');
   for(let i=-1;i<2;i++)oval(.115+i*.043,1.167,.104,.033,.036,.035,'#522a50')
  }
 }else if(id==='theater'){
  cylinder(0,top,0,.136,.346,'#c43849',18,.223);
  for(let i=-3;i<=3;i++){const a=i*.626;link([.132*sin(a),top,.132*cos(a)],[.214*sin(a),1.21,.214*cos(a)],.022,cream,.034,5)}
  for(let j=0;j<36;j++){const a=j*2.4,r=.177*Math.sqrt(j/36);oval(cos(a)*r,1.306-.49*r,sin(a)*r,.055,.046,.06,j%2?'#ffdd7d':cream)}
 }else if(id==='gym'){
  link([-.36,1.025,0],[.36,1.025,0],.037,'#c8ccda',.037,10);
  for(const sign of [-1,1])for(let i=0;i<3;i++)link([sign*(.142+.068*i),1.025,0],[sign*(.202+.068*i),1.025,0],.15,i===1?tone:ink,.15,12);
  cylinder(.187,top,-.338,.079,.328,'#416568',13);cylinder(.187,1.202,-.338,.078,.062,tone,9)
 }else if(id==='airwave'){
  cylinder(0,top,0,.176,.031,ink);cylinder(0,.9,0,.017,.207,'#a9aab4');oval(0,1.248,0,.124,.19,.116,'#95acb9',12);
  for(let i=-3;i<=3;i++)box(0,1.242+i*.032,.113,.19,.014,.011,ink);
  box(0,1.096,.088,.292,.114,.085,'#ab2241',.55);facadeType(0,1.16,.135,'PALM',.213,.067,cream,1)
 }else if(id==='library'||id==='college'){
  for(let i=0;i<4;i++){
   tr(0,0,(i%2-.5)*.35);const y=top+i*.086,c=[ink,'#a74e31','#347373','#d89242'][i];
   box(0,y,0,.59,.077,.365,c);box(.005,y+.009,.008,.556,.06,.357,cream);box(0,y+.069,0,.59,.013,.374,c)
  }
 }else{
  const linen=id==='motel',wear=id==='outfit';
  for(let i=0;i<3;i++){
   const y=top+.12*i,w=linen?.384:.292,c=[linen?'#ded8d4':ink,tone,cream][i];
   box(0,y,0,w*2,.096,.391,c);oval(0,y+.06,.182,w*1.032,.066,.067,c,14);box(0,y+.094,0,w*2,.019,.378,c);
   if(wear){box(0,y+.02,.246,.013,.057,.016,'#ae7945');box(.13,y+.02,.239,.072,.041,.021,'#bf653f')}
  }
  if(!linen)for(const i of [-1,1])box(.17*i,top+.356,0,.023,.009,.374,'#ae6038')
 }
 tr()
}