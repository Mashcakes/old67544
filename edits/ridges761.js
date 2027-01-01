// The front verge in margin312 is +1.49, then 11 cm to the first vertex.
// Sample the same profile at both ends of a block, including the corners.
const foot761=WORLD_MIN+1.60;
const fieldR761=[0,4,10,17,24,32,40,48,56,64,72,80,88,96,102,110,118,126,134,142,150,158,166,174,182,190,198,205];
const fieldGap761=k=>Math.max(0,FLATS617.x0-k,k-FLATS617.x1);
const pasture761=f=>f<10?'#a49a5c':f<25?'#879252':f<55?'#6d814d':f<98?'#5f7950':f<148?'#607760':'#68796e';
function fieldHeight761(x,z,d){
 const a=(1-Math.exp(-d/34))*(16+5*sin(x*.021+z*.013)+3.5*cos(z*.043-x*.017));
 const b=easeBody(portion(d,40,150))*(15+12*sin(x*.017+1.3)+6*cos(x*.061+z*.05));
 return mix(-.13+a+b,-2,easeBody(portion(d,158,205)))
}
function profile761(k,d,west,y){
 if(k>400)return mix(y,-.012,easeBody((k-400)/(sandLine-400)));
 if(west){
  const gap=Math.max(0,NORTH553-32-k,k-NORTH553-560);
  const fade=easeBody(gap/96);
  return mix(-.128,y*(.78+.22*fade),fade)
 }
 const u=fieldGap761(k);if(u>=205)return y;
 const t=1-easeBody(portion(u,0,71)),far=easeBody(portion(d,65,foot761-FLATS617.z0))*(1-easeBody(portion(u,159,205))*(1-easeBody(portion(d,211,foot761-FLATS617.z0))));
 const bank=fieldHeight761(k,foot761-d,u);
 return mix(mix(y,-.13,t),bank,far+(1-far)*easeBody(d/66)*t)
}
function rise326(k,d,west){return profile761(k,d,west,ridge617(k,d,west))}
function column761(k,west){
 const x=k+(west?0:581),shore=easeBody(portion(449-k,0,130));
 const u=.5+.22*sin(x*.031)+.17*cos(x*.053)+.079*sin(x*.161)+.03*cos(.301*x);
 const h=ridge617(k,99,west),rows=[0,3.7,10,21,36,61,99,122+7*sin(.053*x),159+14*cos(.036*x),211];
 const gap=west?Infinity:fieldGap761(k);
 if(gap<=205)rows.push(265,foot761-FLATS617.z0);else rows.push(265);
 if(west)rows.push(355,601);
 const back=[h*.82+shore*(8+7*sin(x*.022)),shore*(16+31*u),shore*(25+19*cos(x*.021)+34*u),-2,-2,-2];
 return rows.map((d,i)=>[d,i<7?rise326(k,d,west):profile761(k,d,west,back[i-7])])
}
function skirt761(i,west,off,dir,length,r,earth,field){
 const a=i===EDGE?foot761-off:west&&i===-4?32:!west&&i===6?30:0;
 const b=i===9?length:west&&i===-9?SPAN-32:!west&&i===3?SPAN-30:SPAN;
 const n=Math.ceil((b-a)/8.4),cuts=Array.from({length:n+1},(_,j)=>mix(a,b,j/n));
 // The last vertex on the north ridge is also the start of the rounded
 // farm rim. Use its actual radial spacing, not a second coincident mesh.
 if(!west&&[2,3,6,7].includes(i)){
  const earlier=i<4,edge=earlier?FLATS617.x0:FLATS617.x1;
  cuts.length=0;
  for(const d of [...fieldR761,213,221,228,234]){
   const t=edge+(earlier?-d:d)-off;
   if(t>=a-.001&&t<=b+.001)cuts.push(cl(t,a,b))
  }
  if(earlier)cuts.reverse()
 }
 const bands=[earth,earth,field?'#a5a36e':'#758550',field?'#a5a36e':'#758550','#607c59','#607c59','#5c7655','#637765','#6a7b78','#77798b','#707b80','#707b80'];
 let prior;
 for(const t of cuts){
  const k=off+t,row=column761(k,west).map(([d,y])=>pt(t*dir,y,.11-d));
  if(prior){
   for(let j=0;j+1<Math.min(prior.length,row.length);j++){
    const a=prior[j],b=row[j],c=row[j+1],e=prior[j+1];
    const depth=foot761-(west?b[0]:b[2]);
    const margin=west?Math.max(0,NORTH553-32-k,k-NORTH553-560):fieldGap761(k);
    const cover=west?1-easeBody(margin/67):easeBody((depth-9)/53)*(1-easeBody((margin-59)/152));
    const earth761=west?(j<4?'#8e895c':j<7?'#a27655':'#856154'):pasture761(margin);
    const col=cover?blend(bands[j],earth761,cover):bands[j];
    const shade=j<6?r(.91,1.034):.95+.065*cos(.098*k+j);
    polygon([a,b,c],col,shade);polygon([a,c,e],col,j<6?r(.88,1.032):shade-.032)
   }
   if(prior.length!==row.length){const more=row.length>prior.length?row:prior,less=more===row?prior:row;
    polygon([more.at(-2),more.at(-1),less.at(-1)],'#707b80')}
  }
  prior=row
 }
}
// Only the far rim is independent. The two wings above are part of the
// county mesh, so they cannot bury trees or end in a vertical curtain.
function hills761(){
 const {x0,x1,z0}=FLATS617,ring=[],r=rng(742761),push=(x,z,nx,nz)=>ring.push({x,z,nx,nz});
 for(let i=0;i<=6;i++){const a=i*PI/12;push(x0,z0,-cos(a),-sin(a))}
 for(let x=x0+12;x<x1;x+=12)push(x,z0,0,-1);
 for(let i=0;i<=6;i++){const a=i*PI/12;push(x1,z0,sin(a),-cos(a))}
 const vertex=(q,d)=>{const x=q.x+q.nx*d,z=q.z+q.nz*d;return [x,fieldHeight761(x,z,d),z]};
 const store=q=>{tr();chunks.push({x:q.x+q.nx*50,z:q.z+q.nz*50,m:finishMesh()})};
 for(let i=1;i<ring.length;i++){
  const a=ring[i-1],b=ring[i];
  for(let j=1;j<fieldR761.length;j++){
   const d=fieldR761[j-1],f=fieldR761[j];
   const A=vertex(a,d),B=vertex(b,d),C=vertex(b,f),D=vertex(a,f);
   const c=pasture761(f);
   polygon([A,B,C],c,r(.93,1.04));polygon([A,C,D],c,r(.9,1.03))
  }
  if(i%2){const [x,y,z]=vertex(a,r(9,49));tree761(x,y,z,r(4,8))}
  if(i%8===0||i===ring.length-1)store(b)
 }
 for(const s of [-1,1]){
  const x=s===1?x1:x0;
  for(let i=0;i<21;i++){
   const u=r(7,33),k=x+s*u,d=28+i*13.4+r(-5,5),col=column761(k,false);
   const j=col.findIndex(v=>v[0]>=d),[a,y]=col[j-1],[b,h]=col[j];
   tree761(k,mix(y,h,(d-a)/(b-a)),foot761-d,r(4.5,8.1))
  }
  // The rail is just beyond the support line, not in the road shoulder.
  fieldRail761(x+s*.11,z0-.11,x+s*.11,foot761);store({x,z:z0+152,nx:s,nz:0})
 }
 fieldRail761(x0-.11,z0-.11,x1+.11,z0-.11);store({x:(x0+x1)/2,z:z0,nx:0,nz:-1})
}
function tree761(x,y,z,h){
 cylinder(x,y-1.6,z,.16,h*.59+1.6,'#5f4a39',6,.117);
 for(const [n,w] of [[.44,.72],[.72,.5]])tapered(x,y+h*n-.2,z,h*w,h*.36,h*w*.92,h*w*.6,h*w*.55,n>.5?'#6f8a4b':'#56743f')
}
function fieldRail761(x,z,u,v){
 const length=Math.hypot(u-x,v-z),n=Math.ceil(length/5.6),step=length/n;
 tr(x,z,u===x?PI*.5:0);
 for(let i=0;i<=n;i++){
  box(step*i,-.19,0,.125,1.19,.126,'#735235');
  if(i<n)for(const y of [.29,.76])box(step*(i+.5),y,0,step,.118,.078,'#ac8760')
 }
 tr()
}
