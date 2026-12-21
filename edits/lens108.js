let boom108=null,bodyEye108=false;
function eyes108(target,yaw,pitch,focal,m=null){
 const h=p.f.height,angle=cl(pitch,-.906,1.55),down=easeBody((angle-.51)/.92),walking=!m&&!calm95.matches&&opt.shake?runAnim:0;
 const fore=(.112+.249*down+(m?.tilt||0)*.45+lower52*.103)*h,side=walking*.012*sin(walkPhase);
 let x=target.x+fore*sin(yaw)+side*cos(yaw),z=target.z-fore*cos(yaw)+side*sin(yaw);
 if(!p.lot&&solid(x,z,.066,target.y)){x=target.x;z=target.z}
 const y=target.y+(p.lot?0:onPier(p)?.163:0)+walking*.012*cos(2*walkPhase)+(!calm95.matches&&opt.shake&&!m?.0027*sin(worldTime*2.52):0)-down*.023;
 camera({x,y,z},yaw,angle,.008,focal*(1-.244*down))
}
// Probe above low props first. For a full wall, keep the previous shoulder
// until the boom can unwind. Move out slowly but retract before crossing it.
function follow108(target,yaw,pitch,len){
 const old=boom108&&boom108.id===p.id&&shot95?.mode===0&&!shot95?.ride&&!shot95?.lot&&dist(boom108,p)<4?boom108:null;
 const dt=old?cl(realTime-old.t,0,.11):.08,relax=calm95.matches?1:1-Math.exp(-dt*8.4);
 const ray=(a,b,d)=>{
  const dx=-sin(a)*cos(b),dz=cos(a)*cos(b),dy=sin(b);
  for(let t=.24;t<d+.105;t+=.139){
   const x=target.x+t*dx,y=target.y+t*dy,z=target.z+t*dz;
   if(solid(x,z,.119,y-.098)||t>.69&&cameraBlock87(x,z,y))return Math.max(.14,t-.166)
  }return d
 };
 const reach=Math.max(1.71,len),free=ray(yaw,pitch,reach);
 let a=0,b=pitch,space=free;
 if(free<Math.min(2.93,reach-.023)){
  let choice=-1e5;
  const test=(u,v)=>{
   const n=ray(yaw+u,v,reach),s=Math.min(n,2.84)+.105*n-(n<1.52?3:0)-.713*abs(u)-1.246*(v-pitch)-.45*abs(u-(old?.u||0))-.67*abs(v-(old?.v||pitch));
   if(s>choice){choice=s;space=n;a=u;b=v}
  };
  const sign=old?.u<0?-1:1;
  for(const r of [0,.32,.65,.94,1.22,1.49,1.74,2.02,2.39]){
   for(const s of r?[sign,-sign]:[1])for(const v of [pitch,Math.max(.61,pitch),Math.max(.99,pitch)])test(s*r,v);
   if(space>2.61&&choice>1.59)break
  }
 }
 if(old){
  const u=mix(old.u,a,relax),v=mix(old.v,b,relax),clear=ray(yaw+u,v,reach);
  if(clear>1.323||clear>=space){a=u;b=v;space=clear}
  else{
   for(let i=1;i<9;i++){
    const turn=mix(u,a,i/9),rise=mix(v,b,i/9),n=ray(yaw+turn,rise,reach);
    if(n>1.319){a=turn;b=rise;space=n;break}
   }
  }
 }
 const n=Math.max(1.317,old?Math.min(space,mix(old.n,space,relax)):space);
 boom108={x:p.x,z:p.z,id:p.id,t:realTime,u:a,v:b,n};
 const tight=easeBody((2.78-n)/1.48);
 camera(target,yaw+a,b,n,1.77-tight*.596)
}