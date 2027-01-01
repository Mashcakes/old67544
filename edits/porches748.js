const housePaint748=[['#98b6ad','#245354'],['#fece89','#904332'],['#ebe1c6','#285775'],['#e69c78','#60434d'],['#a6b6c5','#424d78'],['#d9dab3','#586742']];
function streets748(store){
 for(const b of lanes748){
  const {x,z}=b.gate;tr();
  flat(x+59,-.089,z,101,47,b.i===1?'#768153':'#b4a57a');
  flat(x+55,-.014,z,105,8.44,'#5c5d62');flat(x+103,-.005,z,12,15,'#5c5d62');
  flat(x+9,.011,z-1.9,.184,3.76,'#f3d7a8');
  for(const s of [-1,1]){
   flat(x+56,-.017,z+s*5.21,95,1.76,'#d3bea5');flat(x+55,.01,z+s*3.94,99,.09,'#e7dccb');
   const a=x+12.4,c=z+s*7.5;
   tr(a,c,PI/2);box(0,.04,0,3.82,1.68,.43,'#735347');box(0,.25,.08,3.95,1.16,.39,b.i===2?'#405881':'#265a4c');
   facadeType(0,1.11,.304,b.n.toUpperCase(),3.38,.29,'#fff0cb',.53);facadeType(0,.634,.313,'10   /   SLOW',2.22,.167,'#f2bf79',.44);
   tr();addSolid(a,c,.52,3.98,1.73,'scenery');
   for(let i=0;i<3;i++){
    const px=x+19.3+i*29,pz=z+s*9.37;
    flat(px,-.011,pz,5.94,9.62,'#8c8779');
    for(const dir of [-1,0,1])flat(px+dir*2.88,.004,pz,.084,6.42,'#f4eace');
    for(const dir of [-1,1])box(px+dir*1.44,.007,pz+s*3.33,1.85,.086,.187,'#d3c7a9');
    const tx=px+(i%2?1:-1)*1.4,tz=pz+s*7.94;
    cylinder(tx,-.094,tz,.14,3.71,'#655046',7,.097);oval(tx,3.69,tz,1.35,1.51,1.52,i%2?'#698349':'#637855',7);oval(tx+.68,4.23,tz+.22,1.06,1.02,1.14,'#879052',7);addSolid(tx,tz,.32,.32,3.55,'scenery');
    cylinder(px,.002,pz+s*3.92,.081,4.35,'#384044',7);box(px,4.21,pz+s*3.71,.32,.19,.91,'#535559');box(px,4.17,pz+s*3.47,.28,.069,.43,'#ffda85',.94);addSolid(px,pz+s*3.92,.18,.18,4.34,'scenery')
   }
  }
  store(b.stop);
  for(const l of b.sites){house748(l,b);store(l.bounds)}
 }
}
function house748(l,b){
 const {x,z,w,d}=l.bounds,side=l.v,front=l.front185,shop=l===b.shop,slim=b.i!==1&&!shop;
 const depth=d/2,h=shop?4.85:slim?3.52:3.87,paint=front?.wall||'#ded7ba',stripe=front?.door||l.retail357?.tint||'#347168',white='#f8ecd6',glass='#486774';
 const hit=(u,r,w,d,h=1)=>addSolid(x+u*side,z+r*side,w,d,h,'scenery');
 tr(x,z,side<0?PI:0);box(0,-.132,0,w,.52,d,'#807a6f');box(0,.36,0,w,h-.36,d,paint);
 // Siding, roof cap, vents, porch rail, number plaque and the actual door.
 box(0,h-.03,0,w+.43,.16,d+.55,stripe);
 tapered(0,h+.13,0,w+.19,slim?.38:.91,d+.38,w-(slim?1.9:3),.41,slim?'#dbd2c2':'#744a3d');
 if(slim){
  box(4.8,h+.442,.25,1.56,.48,1.42,'#aaa99f');box(4.8,h+.791,.25,1.74,.17,1.52,'#777e7a');
  for(let t=0;t<9;t++)box(0,.56+t*.327,depth+.017,w,.027,.04,tint(paint,.85));
  box(0,.76,depth+.046,w,.155,.061,stripe);box(0,2.99,depth+.053,w,.085,.11,white)
 }
 for(const s of [-1,1]){
  box(s*(w*.5-.066),.14,depth+.056,.15,h-.19,.14,white);
  for(const j of [0,1]){
   const u=s*(2.89+j*(shop?3.64:slim?3.69:2.76)),n=shop?3.22:slim?2.19:1.55,y=shop?.62:1.19;
   box(u,y,depth+.092,n,shop?2.37:1.42,.13,white);
   box(u,y+.099,depth+.18,n-.18,shop?2.16:1.22,.091,mod(l.seq+j+(s>0?2:0),7)?glass:'#d4a860',.13);
   box(u,y+.07,depth+.23,.082,shop?2.18:1.29,.068,white);box(u,y+.74,depth+.243,n,.058,.04,white);
   if(!shop)box(u,2.68,depth+.26,n+.21,.09,.68,stripe)
  }
 }
 box(0,.12,depth+.131,1.53,2.77,.21,white);box(0,.192,depth+.248,1.29,2.59,.071,stripe);box(0,1.78,depth+.305,.906,.66,.044,glass);box(.49,1.29,depth+.344,.135,.089,.099,'#dbbe79');
 flat(0,-.005,depth+2.86,1.92,6.7,'#cbbaa1');box(0,.001,depth+.472,2.38,.129,1.22,'#ae9281');
 if(shop){
  box(0,3.28,depth+.199,w-.68,1.33,.36,stripe);facadeType(0,4.077,depth+.413,(l.short||l.n).toUpperCase(),w-1.94,.614,white,.67);
  for(let j=-12;j<=12;j++)box(j*.733,3,depth+.61,.715,.28,1.41,j%2?stripe:white);
  for(const s of [-1,1]){box(s*8.97,-.04,depth+.93,.155,3.2,.155,stripe);hit(s*8.97,depth+.93,.19,.19,3.2)}
 }else{
  const k=l.unit748%2?1:-1;
  for(const s of [-1,1]){const u=s*1.63;box(u,-.061,depth+1.21,.118,3.06,.124,white);hit(u,depth+1.21,.139,.139,3)}
  box(0,2.87,depth+.763,3.76,.19,1.83,stripe);
  box(-1.21,1.68,depth+.197,.638,.379,.135,stripe);facadeType(-1.21,1.962,depth+.282,String(l.unit748),.529,.21,white,.27);
  box(1.18,2.13,depth+.19,.142,.353,.177,'#ffe69b',.93);
  const u=4.14*k;box(u,-.04,depth+3.56,.1,1.16,.12,'#724e35');box(u,1.04,depth+3.53,.428,.36,.65,stripe);box(u+.224,1.18,depth+3.57,.046,.21,.19,'#bd4531');hit(u,depth+3.56,.44,.65,1.4);
  for(const n of [-1,1]){const tx=n*(w*.5-1.04);box(tx,.045,depth+.518,1.92,.52,.61,'#99654d');for(let i=0;i<4;i++)oval(tx-.686+i*.46,.68,depth+.501,.37,.38,.31,i===2?'#bdae50':'#526d42',7);hit(tx,depth+.518,1.92,.61,.98)}
 }
 tr();addSolid(x,z,w,d,h+.54)
}
