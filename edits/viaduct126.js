// Each deck is a separate static mesh so the overhead view can cut away
// the upper level without hiding the channel, path or abutments beneath it.
function crossing126(x,foot,coast=false){
 const z=riverZ87(x),lo=x-(foot?2.33:10.85),hi=x+(foot?2.33:coast?13.91:10.85);
 let bore=0;
 for(let X=lo;X<hi+.5;X+=.5)bore=Math.max(bore,abs(riverZ87(X)-z)+width126(X));
 bore+=3.68;
 const run=foot?bore+10.68:coast?42.1:38.32,h=foot?2.38:coast?2.94:2.55,b={x,z,lo,hi,h,bore,run,foot,coast};
 spans126.set(Math.round((x-ORIGIN)*2/SPAN),b);tr();
 if(!foot){
  // The two riverwalks share the abutments. Continue the water mesh
  // under the entire roadway, including the wider beachfront sidewalk.
  for(let u=lo-.09;u<hi+.09;u+=1.31){
   const v=Math.min(hi+.09,u+1.31);
   for(const s of [-1,1]){
    const at=(X,r,t,y)=>[X,y,riverZ87(X)+s*(r*width126(X)+t)];
    const lane=(r,k,t,m,y,c)=>quad(at(u,r,t,y),at(v,r,t,y),at(v,k,m,y),at(u,k,m,y),c,1,.13);
    lane(0,.77,0,0,.064,'#215b67');lane(.77,1,0,0,.064,'#357a77');lane(1,1,0,.78,.075,'#736a59');lane(1,1,.78,3.28,.082,'#998466');
    quad(at(u,1,3.28,.074),at(v,1,3.28,.074),[v,.074,z+s*bore],[u,.074,z+s*bore],'#796e5e')
   }
  }
 }
 for(const s of [-1,1]){
  const w=hi-lo,mid=(lo+hi)/2,a=z+s*bore;
  box(mid,-.049,a+s*.216,w,h-.19,.438,foot?'#825c43':'#978671');
  if(!foot)for(let j=0;j<4;j++){
   const X=lo+(.5+j)*w/4;box(X,1.64,a-s*.05,1.18,.182,.101,'#5a5548');box(X,1.681,a-s*.11,.89,.088,.032,'#ffe6a0',1)
  }
 }
 chunks.push({x,z,m:finishMesh()});
 const steps=foot?32:40,top=foot?.095:.04,ink=coast?'#26545a':foot?'#583d37':'#414658';
 const Y=u=>level126(b,z+u)+top;
 for(let j=0;j<steps;j++){
  const u=(j*2/steps-1)*run,v=((j+1)*2/steps-1)*run,bevel=foot?.226:.344;
  const plane=(p,q,y,c,e=0)=>quad([p,Y(u)+y,z+u],[q,Y(u)+y,z+u],[q,Y(v)+y,z+v],[p,Y(v)+y,z+v],c,1,e);
  plane(lo,hi,-bevel,foot?'#573e35':'#5d5b60');
  if(foot){plane(lo,hi,0,j%3?'#b98258':'#ac7552');quad([lo,Y(u)+.004,z+u],[hi,Y(u)+.004,z+u],[hi,Y(u)+.004,z+u+.028],[lo,Y(u)+.004,z+u+.028],ink)}
  else{
   plane(lo,hi,0,'#4a4e5b');
   if(coast){plane(x+7.65,x+10.5,.021,'#397870');plane(x+7.52,x+7.65,.024,'#eae3cd')}
   for(const s of [-1,1]){
    const edge=s<0?lo:hi,curb=x+(coast&&s>0?10.5:s*7.49);
    plane(x+.112*s,x+.223*s,.019,'#e4b557',.1);plane(x+s*6.59,x+s*6.71,.019,'#f7ebd9');
    plane(curb,edge,.104,'#c5b39e');plane(curb,curb+.16*s,.123,'#eee2cb');
    quad([curb,Y(u),z+u],[curb,Y(u)+.123,z+u],[curb,Y(v)+.123,z+v],[curb,Y(v),z+v],'#998d86');
    if(j%2===0)quad([edge,Y(u)+.106,z+u],[curb,Y(u)+.106,z+u],[curb,Y(u)+.106,z+u+.045],[edge,Y(u)+.106,z+u+.045],'#a69482')
   }
  }
  for(const s of [-1,1]){
   const X=s<0?lo:hi,P=X-s*.119;
   const wall=(a,c,f=0)=>quad([X,Y(u)+a,z+u],[X,Y(v)+a,z+v],[X,Y(v)+f,z+v],[X,Y(u)+f,z+u],c);
   wall(-bevel,foot?'#724933':'#c7b9a5',foot?0:.105);
   if(Math.max(abs(u),abs(v))>bore){
    const a=v<0?u:Math.max(bore,u),b=v<0?Math.min(-bore,v):v;
    quad([X,-.04,z+a],[X,-.04,z+b],[X,Y(b)-.06,z+b],[X,Y(a)-.06,z+a],foot?'#8a6044':'#998d81')
   }
   if(coast&&(j===3||j===steps-4)){
    // These are street-to-beach walk-throughs, not another pair of
    // posts across the curb. Feather both shoulders down to ground.
    for(let strip=0;strip<3;strip++){
     const a=[u-.421,u,v][strip],b=[u,v,v+.421][strip];
     const end=(d,t)=>[X+s*d,strip===0&&t===a||strip===2&&t===b?.035:mix(Y(t)+.104,.035,d/5.66),z+t];
     for(let n=0;n<13;n++){
      const left=n*5.66/13,right=left+5.66/13;
      quad(end(left,a),end(right,a),end(right,b),end(left,b),strip===1?(n%2?'#d5ac79':'#c49c6f'):'#9e8c73')
     }
    }
    box(P,Y(u)+.035,z+u,.166,1.04,.143,ink);continue
   }
   if(j===0||j===steps-1)continue;
   for(const off of [.41,1.067])link([P,Y(u)+off,z+u],[P,Y(v)+off,z+v],.051,ink,.051,5);
   for(let k=0;k<(coast?3:1);k++){const t=mix(u,v,k/3),w=k?.042:.094;box(P,Y(t)+.07,z+t,w,1.036,w,ink)}
   if(j%5===1||j===steps-2){box(P,Y(u)+.043,z+u,.222,1.16,.22,foot?'#684735':'#cec1aa');box(P,Y(u)+1.21,z+u,.205,.131,.21,'#ffda91',.97)}
  }
 }
 for(const X of [lo+.115,hi-.115]){
  if(!coast)addSolid(X,z,.18,2*run*(1-2/steps),h+1.05,'scenery');
  else{
   addSolid(X,z,.18,1.6*run,h+1.05,'scenery');
   for(const side of [-1,1])addSolid(X,z+.9*run*side,.18,.1*run,h+1.05,'scenery')
  }
 }
 if(coast){
  // Keep the old parking shoulder out of the through lane. Separate the
  // cycle track with reflectors, leaving its approaches open at both ends.
  for(let j=-9;j<=9;j++){
   const t=j*4;box(x+7.18,Y(t)+.028,z+t,.115,.581,.118,'#f2e2ba');box(x+7.18,Y(t)+.47,z+t,.12,.09,.121,'#e89037',.48)
  }
  for(const s of [-1,1]){
   const X=s===1?hi-.13:lo+.13,t=-s*(bore+.4);
   tr(X,z+t,s===1?PI:0,Y(t));box(0,.03,0,.118,3.41,.141,ink);box(-.76,2.603,.042,2.582,.787,.108,ink);facadeType(-.76,3.168,.118,'RIO PALMA',2.29,.35,'#fff9cf',.42);
   tr(X,z+t,s===1?0:PI,Y(t));facadeType(.76,3.168,.034,'RIO PALMA',2.29,.35,'#fff9cf',.42);tr();
   for(const n of [-1,1]){box(X+s*.046,.27,z+n*(bore+.153),.59,h-.37,.63,'#c7b49a');box(X+s*.055,h-.51,z+n*(bore+.153),.74,.181,.826,'#ddc9a4')}
  }
 }
 tr();chunks.push({x,z,span126:b,m:finishMesh()})
}
function spring126(x){
 const z=riverZ87(x),r=rng(3674);tr();
 for(let i=0;i<16;i++){
  const a=x-(i+1)*.4,b=x-i*.4,pt=(u,s)=>[u,.066,riverZ87(u)+s*width126(u)];
  quad(pt(a,-1),pt(b,-1),pt(b,1),pt(a,1),'#419489',1,.19)
 }
 for(let k=0;k<11;k++){const a=(k/10-.5)*PI;oval(x-6.3*cos(a),.08,z+6.72*sin(a),r(.41,1),r(.12,.54),r(.32,.94),'#898374',6)}
}
function inlet126(){
 const bank=road(9)+13.88,r=rng(82759);tr();
 for(let i=0;i<25;i++){
  const X=bank+i*.833,V=X+.833;
  for(const s of [-1,1]){
   const shore=(x,k,y)=>{
    const u=x-easeBody(portion(x,449,459))*(k*k*(s>0?3.5:4.3));
    return [u,y,riverZ87(u)+s*width126(u)*k]
   };
   const tone=easeBody(portion(X,bank,459));
   const band=(a,b,c,d,y)=>quad(shore(X,a,y),shore(V,a,y),shore(V,b,y),shore(X,b,y),blend(c,d,tone),1,.24);
   band(0,.57,'#236574','#40c1be',.062);band(.57,.82,'#29818a','#43c3be',.061);band(.82,1,'#45978f','#55cabf',.058);
   if(X>449.5)continue;
   band(1,1.035,'#b3a274','#d0ad79',.039);band(1.04,1.084,'#a4a569','#edc794',.022);
   if(i<9&&i%3!==2){
    const [x,,z]=shore(X+.61,1.05,.17);oval(x,.04,z,r(.233,.58),r(.087,.285),r(.31,.62),i%2?'#897e72':'#989689',7);
    for(let n=0;n<6;n++)tapered(x+.36*sin(n),.033,z+.31*s+.24*cos(n),.119,r(.23,.72),.1,.012,.01,n%2?'#7d974f':'#96ad66')
   }
  }
 }
}
