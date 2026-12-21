function pave94(){
 tr();
 for(const l of malls94.values()){
  const {i,j,x,z,name}=l,plaza=zoneCode(i,j)!=='R',style=mod(i+j,3);
  tr(x,z);flat(0,.035,0,15.68,SPAN-22,plaza?'#b29a86':['#6f8b59','#819661','#719569'][style]);
  for(let k=0;k<24;k++){
   const a=(k/24-.5)*(SPAN-22),b=((k+1)/24-.5)*(SPAN-22),path=(t,r)=>pt(r+(plaza?0:2.2*sin(TAU*t/89+style)),.047,t);
   quad(path(a,-2),path(a,2),path(b,2),path(b,-2),'#d2b994')
  }
  flat(0,.054,0,15.7,5.83,'#c2ab8b');
  for(let side of [-1,1]){
   for(let k=0;k<4;k++){let t=side*(10.85+k*8.68),s=side*(k%2===0?-1:1);tr(x+s*5.84,z+t,s*PI/2);
    if(plaza){planted(0,0,4.28,'#ae806c',true)}else{cylinder(0,.047,0,.209,3.57,'#775240',7);oval(0,3.92,0,1.92,2.26,1.96,'#4a7048',8);oval(0,5,0,1.6,1.78,1.66,'#69914e',8);propBounds(0,0,.42,.42,3.48)}
    tr(x-s*6,z+t,-s*PI/2);if(k%2)streetBench(0,0,2.38,.68)
   }
   tr(x,z+side*43,side===1?0:PI);
   for(let k=-3;k<=3;k++){cylinder(k*2.26,.04,0,.121,.94,'#39505a',7);cylinder(k*2.26,.81,0,.131,.12,'#ffd598',7);propBounds(k*2.26,0,.23,.23,.94)}
   box(-4.6,1.12,-.06,3.73,.86,.16,'#214f49');facadeType(-4.6,1.8,.05,name.toUpperCase(),3.34,.4,'#fff3cc')
  }
  tr();chunks.push({x,z,m:finishMesh()})
 }
 for(const r of runs94.values()){
  const {x,z,v,main}=r,steps=32;
  const at=(t,w,h)=>{const a=w+shift94(r,t);return [x+(v?a:t),h,z+(v?t:a)]};
  const edge=(t,w,h)=>at(t,w,h);
  for(let i=0;i<steps;i++){
   const a=11+(SPAN-22)*i/steps,b=11+(SPAN-22)*(i+1)/steps;
   const stripe=(lo,hi,y,c,glow=0)=>quad(edge(a,lo,y),edge(b,lo,y),edge(b,hi,y),edge(a,hi,y),c,1,glow);
   for(const sign of [-1,1]){
    // Cover only the old band between the new sidewalk and its counterpart.
    const fill=t=>at(t,sign*10.83+sign*Math.max(0,-sign*shift94(r,t)),.008);
    quad(at(a,sign*9.8,.008),at(b,sign*9.8,.008),fill(b),fill(a),main?'#a69a89':'#7a945c');
    stripe(sign*7.08,sign*10.66,.016,main?'#b4aca0':'#b2a797');
    stripe(sign*7.01,sign*7.31,.021,'#d8cfc2');
    if(!main)stripe(sign*4.35,sign*7.045,.013,'#62636a');
    if(!main&&i%3===1){const p=at(a,sign*5.78,.02);tr(p[0],p[2],(v?0:PI/2)+(v?-1:1)*Math.atan(shift94(r,a+.5)-shift94(r,a-.5)));flat(0,.022,0,1.92,.08,'#c5bda7');tr()}
    if(main&&i%3===1)stripe(sign*3.94,sign*4.076,.021,'#eee8cf',.16);
    if(main||i<3||i>28)stripe(sign*.106,sign*.213,.021,'#d7a952',.16);
    if(main)stripe(sign*6.67,sign*6.78,.021,'#ecddbf')
   }
   stripe(main?-7.04:-4.355,main?7.04:4.355,.012,main?'#414451':'#4e5056');
  }
  for(const side of [-1,1]){
   const n=side*r.offset<0?4:2;
   for(let i=0;i<n;i++){
    const t=SPAN/2+(i-(n-1)/2)*11.73,b=shift94(r,t),pos=side*Math.max(11.64,11.17-side*b*.62),[X,Y,Z]=at(t,pos,.031);
    if(solid(X,Z,1.85)||places.some(l=>l.entry&&dist({x:X,z:Z},l.entry)<3.5))continue;
    if(!main&&i===0){tr(X,Z);cylinder(0,.05,0,.139,3.26,'#6b5039',6);oval(0,3.63,0,1.54,1.76,1.47,side<0?'#608546':'#708b4d',7);tr()}
    else if(side*b<0){tr(X,Z);oval(0,.21,0,.86,.53,.87,'#537440',6);oval(.424,.32,.41,.65,.59,.78,'#749450',6);tr()}
   }
  }
  chunks.push({x,z,m:finishMesh()})
 }
 for(const l of courts94.values()){
  const {v,x,z}=l;tr(x,z,v?0:PI/2);
  flat(0,.034,0,5.62,SPAN-14.7,'#716e6a');flat(0,.038,0,4.96,SPAN-15.62,'#5b575a');
  for(let side of [-1,1]){
   for(let j=0;j<6;j++)flat(2.18*side,.042,side*(j*14-33),.37,.94,'#31343d');
   for(let u of [-1,1])flat(1.1*u,.046,side*46.74,1.84,.286,'#e5e1d1');
   const s=2.85*side;box(s,.043,side*41,.153,2.973,.101,'#585c60');box(s,.32,side*41,.189,.658,.162,'#dc934b');box(s,2.42,side*41,.924,.869,.109,'#eae1d0');facadeType(s,3.143,side*41+.06,'10',.652,.48,'#24293b')
  }
  tr();chunks.push({x,z,m:finishMesh()})
 }
}
function mapStreet94(ctx,s,cx,cz,span){
 const skip=(x,z)=>abs(x-cx)>span*.76+75||abs(z-cz)>span*.76+75;
 ctx.save();ctx.lineCap='butt';ctx.lineJoin='round';
 for(const {x,z,name} of malls94.values())if(!skip(x,z)){
  ctx.fillStyle='#54805e';ctx.fillRect(x-10,z-SPAN/2+9,20,SPAN-18);
  if(s>.65){ctx.fillStyle='#b8ba86';ctx.fillRect(x-1.6,z-SPAN/2+9,3.2,SPAN-18)}
  if(s>2){ctx.save();ctx.translate(x,z);ctx.rotate(-PI/2);ctx.scale(1/s,1/s);ctx.textAlign='center';ctx.fillStyle='#f7f6d9';ctx.font='600 14px Arial';ctx.fillText(name,0,5);ctx.restore()}
 }
 for(const r of runs94.values()){
  const {x,z,v,main}=r;if(skip(x,z))continue;
  ctx.beginPath();ctx.moveTo(x+11,z+11);ctx.moveTo(x+(v?0:11),z+(v?11:0));ctx.lineTo(x+(v?0:SPAN-11),z+(v?SPAN-11:0));ctx.lineWidth=16.2;ctx.strokeStyle=main?'#464959':'#43564d';ctx.stroke();
  ctx.beginPath();for(let t=8;t<=SPAN-7;t+=2.91){const b=shift94(r,t);ctx.lineTo(x+(v?b:t),z+(v?t:b))}
  ctx.lineWidth=main?15.91:12.41;ctx.strokeStyle='#596068';ctx.stroke();ctx.strokeStyle=main?'#cfb274':'#8a9a9e';ctx.lineWidth=main?2.75:1.48;ctx.stroke()
 }
 if(s>.38)for(const l of courts94.values()){
  const {x,z,v}=l;if(skip(x,z))continue;ctx.beginPath();ctx.moveTo(x-(v?0:48),z-(v?48:0));ctx.lineTo(x+(v?0:48),z+(v?48:0));ctx.lineWidth=5.52;ctx.strokeStyle='#63696e';ctx.stroke();
  if(s>2.06){ctx.save();ctx.translate(x,z);if(v)ctx.rotate(-PI/2);ctx.scale(1/s,1/s);ctx.textAlign='center';ctx.fillStyle='#e1e2db';ctx.font='600 14px Arial';ctx.fillText(l.name,0,5);ctx.restore()}
 }
 ctx.restore()
}