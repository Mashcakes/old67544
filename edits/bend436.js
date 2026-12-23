// Divide broad polygons at fixed chassis stations. Neighbouring parts get
// the same breaks on their common seams. Cache topology, not deformations.
function divide436(g,mesh){
 const xs=[-.396,-.27,-.14,0,.14,.27,.396].map(x=>x*g.w);
 const zs=[-.452,-.415,-.35,-.25,-.127,0,.127,.25,.35,.415,.452].map(x=>x*g.l);
 const slices=[xs,[.414,.59,.737],zs];
 let list=mesh;
 for(let j=0;j<3;j++)for(const plane of slices[j]){
  const next=[];
  for(const bit of list){
   const [ps,k]=bit;
   if(!ps.some(p=>p[j]<plane-.0005)||!ps.some(p=>p[j]>plane+.0005)){next.push(bit);continue}
   let a=ps.at(-1),lo=[],hi=[];
   for(const b of ps){
    if((a[j]-plane)*(b[j]-plane)<0){
     const u=(plane-a[j])/(b[j]-a[j]);
     const q=[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)];
     lo.push(q);hi.push(q)
    }
    if(b[j]<=plane)lo.push(b);
    if(b[j]>=plane)hi.push(b);
    a=b
   }
   if(lo.length>=3)next.push([lo,k]);if(hi.length>=3)next.push([hi,k])
  }
  list=next
 }
 return list
}
function bend436(f,x,y,z){
 const {g,strain:fibers,dx,dz}=f,h=g.hub;
 const sign=f.flip?-1:1,lat=sign*x+dx,long=sign*z+dz;
 const side=lat<0?-1:1,end=long<0?-1:1,ax=g.axles[long<0?0:1];
 const u=lat*2/g.w,v=long*2/g.l,b=abs(v),a=abs(u);
 if(a<.52&&b<.46)return;
 // Keep stamped wheel wells rigid down to the sill. The metal can fold over
 // the rail but not through a rotating tire, including at inside lock.
 const tz=abs(long-ax.z),dy=Math.max(0,y-h);
 const radial=Math.sqrt(tz*tz+dy*dy)-ax.R;
 const rail=cl(Math.max(radial,ax.inner-abs(lat))/.214,0,1);
 if(!rail)return;
 const height=cl((1.226-y)/.344,0,1)*rail;
 const front=long<0?0:1,flank=lat<0?2:3;
 const across=b>.46?value435(fibers[front],u)*cl((b-.46)*1.95,0,1)*height:0;
 const along=a>.52?value435(fibers[flank],v)*cl((a-.52)*2.44,0,1)*height:0;
 if(across+along<.000001)return;
 const hood=cl((y-.626)/.205,0,1),lip=cl((.559-y)/.264,0,1);
 const fold=Math.max(0,1-abs(b-.82)*7.9),kink=Math.max(0,1-abs(b-.912)*12);
 const ribs=sin((u+.126)*10.3+end)*.47+sin(15*v+u*5)*.53;
 let shift=across*cl(g.l*.106,.307,.53)*(.885+.112*lip+.065*ribs-.18*fold);
 if(tz>ax.R&&a>.29&&long*end>ax.z*end)shift=Math.min(shift,Math.max(0,tz-ax.R-.012));
 let rise=across*(hood*(.312*fold-.123*kink+.082*ribs+.036)-lip*(.052+.045*a)-.027);
 const dent=along*(.065+.131*cl(1-abs(y-.566)*3.66,0,1)+.026*ribs);
 const shear=along*(.038*sin(v*12)+.027*sin(y*15));
 rise+=along*(.026*ribs-.036*lip-.029*hood);
 let mx=-side*dent+.026*ribs*across,mz=-end*shift+shear;
 // Limit inward travel of a crease at the dome even on a crushed corner.
 if(tz<ax.R+.61&&y<f.g.top+.25&&abs(lat)+abs(mx)>ax.inner){
  const dz2=Math.max(0,abs(long+mz-ax.z)),dy2=Math.max(0,y+rise-h);
  if(dz2*dz2+dy2*dy2<ax.R*ax.R){
   const k=cl(radial/(.0001+Math.hypot(mz,rise)),0,1);
   mz*=k;rise*=k;mx*=k
  }
 }
 return [x+sign*mx,y+rise,z+sign*mz]
}
function light436(ps,world,k){
 // The rest of the city uses baked directional face tones. Add contrast
 // from each newly folded face, independent of where the camera is looking.
 const a=world[0],b=world[1],c=world.at(-1);
 const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
 const l=y*w-z*v,m=z*u-x*w,n=x*v-y*u,len=Math.hypot(l,m,n);
 if(len<1e-7)return k;
 const top=ps[0][1]===ps[1][1]&&ps[0][1]===ps.at(-1)[1];
 return k*cl(1-(top?1-abs(m)/len:m/len)*.36+.09*(l-n)/len,.61,1.31)
}
function covers436(c,w,l,simple){
 const f=shell434;
 for(const end of [-1,1]){
  const row=f?.strain?.[end<0?0:1],z=end*l*.497,y=end<0?.32:.31;
  if(!row||Math.max(...row)<.17||simple){box(0,y,z,w*.92,.13,.11,'#252d39');continue}
  const dark='#232731';
  // Backing beam and segmented fascia. A hard, off-center strike pulls
  // just that end off the clip instead of tearing off the opposite corner.
  box(0,y+.02,z-end*.024,w*.883,.087,.085,dark);
  const vertex=(j,h,r)=>{
   const x=-.46+j*.115,force=value435(row,x*2),torn=cl((force-.36)/.55,0,1);
   const sag=torn*(.035+.155*abs(x)*2);
   return pt(x*w,y+h-sag,z+end*(r+.065*torn*abs(x)))
  };
  for(let i=0;i<8;i++){
   const a=vertex(i,0,.058),b=vertex(i+1,0,.058),d=vertex(i,.131,.058),e=vertex(i+1,.131,.058);
   quad(a,b,e,d,'#323641',i%2?.89:1.04);
   quad(d,e,vertex(i+1,.127,-.041),vertex(i,.127,-.041),'#545b65',1.07);
   quad(a,b,vertex(i+1,.007,-.038),vertex(i,.007,-.038),dark,.65)
  }
  for(const i of [0,8])quad(vertex(i,0,.058),vertex(i,.131,.058),vertex(i,.127,-.041),vertex(i,.007,-.038),dark,.87)
 }
}
function lens436(x,y,z,end,w,h){
 const p=(a,b)=>pt(x*a,y+h*b,z+end*.032);
 for(const [a,b,r] of [[.235,.14,.07],[.329,.67,.06],[.409,.15,.059],[.281,.34,.03]]){
  polygon([p(a,b),p(a+r,b+.13),p(a+.033,b+.39)],end>0?'#bb6a71':'#acb9bc',.85)
 }
}