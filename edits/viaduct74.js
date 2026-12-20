// Mesh coordinates are the flat simulation road datum. The river and steel
// structure descend below it, so no fake elevated collision plane is needed.
function span74(q,r,y){const v=side74(q,r);return [v.x,y,v.z]}
function gantry74(q,flow,label,sub){
 const p=side74(q,flow*5.14);tr(p.x,p.z,q.a+(flow===1?0:PI));
 const post='#9ca6a4';box(5.95,.03,0,.26,7.53,.25,post);box(1.03,7.25,-.09,10.19,.27,.23,post);
 box(0,5.04,0,10.03,2.54,.28,'#d8dcd3');box(0,5.12,.17,9.87,2.39,.094,'#155e51');
 box(-3.77,5.81,.235,1.57,1.22,.057,'#fcf3d8');box(-3.77,6.82,.27,1.58,.21,.045,'#ce5144');facadeType(-3.77,6.28,.303,'18',1.25,.571,'#253f68',.24);
 facadeType(.521,6.7,.244,label,6.27,.743,'#fffbe3',.98);facadeType(.521,5.764,.244,sub,6.53,.478,'#f1ead3',.86);
 for(let x of [-3.62,3.95]){box(x,5.36,.28,.072,.63,.061,'#fff8d2',.92);for(const j of [-1,1])link([x,5.29,.27],[x+j*.244,5.61,.27],.049,'#fff8d2',.05,5)}tr()
}
function bridge74(){
 const o=linePos74(length74*.516,1),x=o.x+3.005,z=o.z;
 tr(x,z);flat(0,-.251,0,246,225,'#367880');
 const red='#b64e39',shadow='#733d41',slate='#52565e';
 for(let side of [-1,1]){
  box(0,-2,64*side,25,2,4.36,slate);
  for(let k of [-1,1]){
   const X=k*11.74,Z=side*64;box(X,-.28,Z,2.79,3.14,4.67,'#af9784');
   tapered(X,2.82,Z,2.045,25,3,1.33,2.22,red);box(X,27.82,Z,1.39,.344,2.24,shadow);
   cylinder(X,28.17,Z,.143,.186,'#ff6944',8,.139,1);
   for(let h of [5.2,16,25])box(X,h,Z,2.12,.355,2.87,shadow)
  }
  box(0,10,64*side,23.3,1.46,2.16,red);box(0,24.4,64*side,23.3,1.23,2.06,red);
  for(let s of [-1,1])link([11*s,24.7,64*side],[0,11.15,64*side],.377,shadow,.397,5);
  const cable=t=>abs(t)<=64?4.2+21.2*(t/64)**2:2.07+23.33*((106-abs(t))/42)**1.6;
  let prev=null;
  for(let j=0;j<=42;j++){
   const u=212*j/42-106,X=side*11.13,high=cable(u),v=[X,high,u];
   if(prev)link(prev,v,.181,red,.178,7);prev=v;
   if(high>1)link([X,.78,u],v,.048,'#a96049',.047,5);
   box(X,.46,u,.175,.817,.13,slate);box(X,1.19,u,.163,.08,5.1,slate);
   if(j%4===0)box(X,1.278,u,.18,.13,.19,'#ffcb78',1)
  }
  for(let i=0;i<38;i++)flat(side*(13+mod(i*23,71)),-.214,mod(i*49,201)-101,4.43+i%7,.47,'#57939a')
 }
 tr();chunks.push({x,z,m:finishMesh()})
}
function build74(){
 for(const [i,id] of gates74.entries()){
  const name=i?'Millhaven':'Arroyo Heights',label=i?'South':'North',j=i?7:-7;
  spot(id,'SR 18 · '+label+' entrance',EDGE,j,-22,-47.81,'life','18','Canyon Freeway · '+name,true);
  Object.assign(L[id],{ramp74:name,short:'SR 18',col:'#6ce0c8'})
 }
 const rng74=rng(87741),last=track74.length-1;tr();
 for(let i=1;i<=last;i++){
  const a=track74[i-1],b=track74[i],mid=(a.s+b.s)*.5,u=width74(a.s),v=width74(b.s),near=edge74(mid),bridge=bridgeHere74(mid);
  const strip=(r,w,y,col,shift=r,z=w,glow=0)=>quad(span74(a,r,y),span74(a,w,y),span74(b,z,y),span74(b,shift,y),col,1,glow);
  if(!bridge){
   strip(-u-63,u+63,-.321,near<397?'#a0916c':'#7c865e',-v-63,v+63);
   if(i%2===0&&near>47){
    for(const side of [-1,1]){
     const p=side74(a,side*rng74(18,40));
     if(side===-1&&i%4===0||near<298){
      cylinder(p.x,-.36,p.z,.242,5.4,'#684e4b',6);tapered(p.x,2.26,p.z,5.69,rng74(4,8),5.45,.07,.12,i%3?'#355f4d':'#6a744c')
     }else tapered(p.x,-.39,p.z,16,rng74(3,11),21,8.2,5.42,i%5?'#9f745f':'#835b54')
    }
   }
  }
  strip(-u,u,-.074,i%9===0?'#424454':'#414351',-v,v);
  if(near>31){
   strip(-.36,.36,.66,bridge?'#8a7973':'#ac998a');
   for(const side of [-1,1])quad(span74(a,.36*side,-.07),span74(a,.36*side,.66),span74(b,.36*side,.66),span74(b,.36*side,-.07),'#807574');
  }
  for(const dir of [-1,1]){
   const lane=dir*(.72+lanesWide74(a.s)*.16),next=dir*(.72+lanesWide74(b.s)*.16);
   strip(lane-.084,lane+.084,-.048,'#efbb59',next-.084,next+.084);
   strip(dir*(u-1.59),dir*(u-1.41),-.047,'#f4ead7',dir*(v-1.59),dir*(v-1.41));
   if(near>89&&i%2===1)strip(dir*4.821,dir*4.997,-.044,'#e5ded1');
   const a0=span74(a,u*dir,.463),b0=span74(b,v*dir,.463);
   quad(span74(a,u*dir,-.23),a0,b0,span74(b,v*dir,-.23),bridge?'#927870':'#8b8b86');
   strip(u*dir,(u+.344)*dir,.47,'#c2b09d',v*dir,(v+.344)*dir);
   if(i%2===0)link([a0[0],.52,a0[2]],[a0[0],.86,a0[2]],.093,'#fbca7f',.092,4);
   if(near>160&&!bridge&&i%11===0){
    const p=side74(a,dir*11.4);tr(p.x,p.z,a.a);box(0,-.31,0,.152,8.9,.147,'#454951');box(-dir*.84,8.46,0,1.78,.147,.165,'#4e555a');box(-dir*1.49,8.37,0,.831,.098,.365,'#ffe2a6',1);tr()
   }
  }
  if(i%16===0||i===last){tr();chunks.push({x:a.x,z:a.z,m:finishMesh()})}
 }
 bridge74();
 for(const d of [1,-1]){
  const at=n=>linePos74(d===1?n:length74-n,d),gate=d===1?'MILLHAVEN':'ARROYO HTS';
  for(const [q,label,sub] of [[34,gate,'FREEWAY'],[296,'CANYON BR','KEEP RIGHT'],[length74-308,gate,'CITY STREETS']]){
   const p=at(q),base=side74(p,-3.25+.245*lanesWide74(p.s));base.a=p.a;gantry74(base,1,label,sub)
  }
  for(const [t,limit] of [[62,'40'],[213,'55'],[length74-213,'40'],[length74-62,'30']]){
   const p=at(t),m=side74(p,width74(t)-2.68);tr(m.x,m.z,p.a);box(0,-.13,0,.086,2.9,.086,'#474451');box(0,1.58,0,1.052,1.39,.154,'#fff4d9');facadeType(0,2.724,.086,'LIMIT',.83,.245,'#222431',0);facadeType(0,2.104,.086,limit,.874,.689,'#252530',0)
  }
  tr();const q=at(18);chunks.push({x:q.x,z:q.z,m:finishMesh()})
 }
}
function map74(ctx,s,big,x,w){
 if(x-w*.76>gateX74)return;
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 const middle=linePos74(length74*.516,1);
 ctx.fillStyle='#495549';ctx.fillRect(west74,road(-7)-48,WORLD_MIN-west74,14*SPAN+96);
 ctx.fillStyle='#295062';ctx.fillRect(west74,middle.z-106,WORLD_MIN-west74,212);
 ctx.beginPath();ctx.moveTo(road(EDGE),road(-7));for(const q of track74)ctx.lineTo(q.x,q.z);ctx.lineTo(road(EDGE),road(7));
 for(const [k,col] of [[21,'#273042'],[16,'#c99e64'],[1.56,'#745758']]){ctx.strokeStyle=col;ctx.lineWidth=k===1.56?1.56:Math.max(k,(k===21?10:6)/s);ctx.stroke()}
 if(big){const p=linePos74(length74*.517);ctx.translate(p.x,p.z);ctx.scale(1/s,1/s);ctx.fillStyle='#166250';ctx.strokeStyle='#e7e1ca';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-17,-15,34,30,7);ctx.fill();ctx.stroke();ctx.fillStyle='#f8f4eb';ctx.font='800 19px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('18',0,1)}ctx.restore()
}