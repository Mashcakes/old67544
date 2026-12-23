// Subtract a convex wheel house from each low skin. The stamped pieces
// are shared by make, never by paint colour, world pose or steering angle.
function subtract434(poly,ax,s,frame){
 const {inner,R,slopes,z}=ax,mid=frame.g.hub;
 let pts=poly,kept=[];
 function plane(a,b,c,d){
  if(!pts.length)return;
  let inside=[],outside=[],p=pts.at(-1),k=a*p[0]+b*p[1]+c*p[2]+d;
  for(const q of pts){
   const l=a*q[0]+b*q[1]+c*q[2]+d;
   if((l<0)!==(k<0)){
    const u=k/(k-l),cut=[mix(p[0],q[0],u),mix(p[1],q[1],u),mix(p[2],q[2],u)];
    inside.push(cut);outside.push(cut)
   }
   (l<0?outside:inside).push(q);p=q;k=l
  }
  if(outside.length>2)kept.push(outside);
  pts=inside.length>2?inside:[]
 }
 plane(s,0,0,-inner);plane(0,0,1,R-z);plane(0,0,-1,R+z);
 for(const [a,b,c] of slopes)if(pts.length)plane(0,b,a,c-b*mid-a*z);
 return kept
}
function stamp434(f,x,y,z,w,h,d,tw,td,ox,oz){
 const a=w/2,b=d/2,u=tw/2,v=td/2,X=x+ox,Z=z+oz;
 const l=[x-a,y,z-b],r=[x+a,y,z-b],s=[x+a,y,z+b],t=[x-a,y,z+b],L=[X-u,y+h,Z-v],R=[X+u,y+h,Z-v],S=[X+u,y+h,Z+v],T=[X-u,y+h,Z+v];
 const faces=[[[l,r,R,L],.88],[[r,s,S,R],.73],[[s,t,T,S],.94],[[t,l,L,T],.8],[[L,R,S,T],1.08]];
 if(y>.02)faces.push([[t,s,r,l],.58]);
 const mesh=[];
 for(const [face,k] of faces){
  let bits=[face];
  for(const ax of f.g.axles){
   if(!face.some(q=>q[2]>ax.z-ax.R&&q[1]<f.g.top)||!face.some(q=>q[2]<ax.z+ax.R))continue;
   for(const sign of [-1,1]){
    if(!face.some(q=>q[0]*sign>ax.inner))continue;
    const out=[];for(const p of bits)out.push(...subtract434(p,ax,sign,f));bits=out
   }
  }
  for(const ps of bits)mesh.push([ps,k])
 }
 return mesh
}
function cutBox434(f,x,y,z,w,h,d,tw,td,c,e,offX,offZ){
 const {g,dx,dz}=f,X=x+dx,Z=z+dz;
 if(abs(X)+Math.max(w,tw)*.5+abs(offX)<g.axles[0].inner)return false;
 if(Math.min(abs(Z-g.front),abs(Z-g.rear))>Math.max(d,td)*.5+abs(offZ)+g.axles[0].R)return false;
 const key=[X,y,Z,w,h,d,tw,td,offX,offZ].join('|');let mesh=g.cache.get(key);
 if(!mesh){
  mesh=stamp434(f,X,y,Z,w,h,d,tw,td,offX,offZ);
  if(g.cache.size<172)g.cache.set(key,mesh)
 }
 for(const [ps,k] of mesh){
  const world=[];for(const p of ps)world.push(pt(p[0]-dx,p[1],p[2]-dz));
  polygon(world,c,k,e)
 }
 return true
}
function liner434(f,s,ax){
 const {g,c,simple}=f,inside='#171b26',body=g.engine?'#bd3038':g.van?'#f2efe2':c.hp<30?blend(c.col,'#332e32',.38):c.col;
 const {arc,R,inner,z}=ax,wall=g.w*.5+(g.van||g.engine?.04:.014),rim=g.truck?'#2e343e':tint(body,.84);
 const path=[[z-R,.239],...arc,[z+R,.239]];
 const at=(q,x,offset=0)=>pt(s*x,q[1]+Math.max(0,q[1]-g.hub)*offset/R,q[0]+(q[0]-z)*offset/R);
 const back=path.map(q=>at(q,inner));polygon(back,inside,.87);
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],p=at(a,wall),q=at(b,wall);
  quad(back[i-1],back[i],q,p,inside,.77);
  if(!simple){
   const A=at(a,wall+.006,.024),B=at(b,wall+.006,.024);
   quad(p,q,B,A,rim,.87+.16*sin(PI*i/path.length));
   quad(A,B,at(b,wall-.099,.047),at(a,wall-.099,.047),body,.95)
  }
 }
}