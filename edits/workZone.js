// Local +Z is the open end of a construction site. Static barriers span
// the full road and join the cut rock at either end without navigable gaps.
const workPoints=[];
function buildFrontier(){
 const wr=rng(788302),crag=['#815f50','#8f6c58','#a57b62','#896862','#655161'];
 const front=WORLD_MIN+1.49;
 for(let west of [true,false]){
  const point=(side,n=0)=>west?{x:front+n,z:side}:{x:side,z:front+n};
  for(let i=EDGE;i<=9;i++){
   const off=road(i),q=point(off),a=west?-PI/2:0,dir=west?-1:1;
   tr(q.x,q.z,a);workPoints.push({...q,a});
   // Short pieces keep the asphalt out of the distant mountain fog.
   const u=i===9?WATER_EDGE+64-off:SPAN-7.83;
   flat(dir*(u-8)/2,-.086,5.21,u+8.15,14.9,'#414351');
   flat(dir*(u+8)/2,-.045,2.16,u-7.94,4.75,'#9e998f');
   flat(dir*(u+8)/2,-.032,4.61,u-7.94,.13,'#f6ecd7');
   for(let s of [-1,1]){
    let x=s*5.3,z=7.67;
    flat(x,-.025,z,3.12,.17,'#ffba60',.26);
    for(let b of [-1,1])quad(pt(x+s*.6,-.021,z),pt(x+s*1.62,-.021,z),pt(x+s*.25,-.021,z+b*.84),pt(x+s*.03,-.021,z+b*.84),'#ffba60',1,.32)
   }
   flat(0,-.079,-20,17,42,'#735f55');flat(0,-.075,-3.63,15.17,8.4,'#494856');
   flat(0,-.039,3.56,13.7,.28,'#f9d181');
   for(let s of [-1,1]){
    for(let j=0;j<3;j++){
     const x=s*(6.37-j*1.02),z=1.28+j*.82;box(x,-.03,z,.53,.12,.53,'#292836');cylinder(x,.088,z,.244,.77,'#ff6b22',7,.051,.23);cylinder(x,.38,z,.183,.167,'#fff1cf',7,.144,.74)
    }
    box(s*7.36,-.045,-3.5,.25,3.4,8.33,'#7a7068');box(s*7.36,3.36,-3.52,.35,.12,8.4,'#ed8e39')
   }
   for(let j=-3;j<=3;j++){
    let x=2.23*j;box(x,-.08,.36,2.16,.33,1.07,'#918887');tapered(x,.25,.36,2.16,.59,1.07,2.08,.37,'#b5aea6');box(x,.84,.36,2.08,.3,.37,'#c7bda7');
    for(let k=-1;k<=1;k++){
     let m=x+k*.67;polygon([pt(m-.3,.35,.841),pt(m+.053,.35,.841),pt(m+.28,.81,.573),pt(m-.073,.81,.573)],coastOrange,1,.46)
    }
    box(x,.94,.56,1.84,.082,.023,'#fff9d5',.86);
    if(j%2===0){box(x,1.07,.34,.21,.34,.14,'#504441');cylinder(x,1.34,.34,.127,.089,'#dd5324',7,.125,.4)}
   }
   for(let x of [-3.16,3.16]){
    box(x,.26,-.28,.124,2.04,.123,'#413d45');box(x,1.68,-.24,4.46,.65,.13,'#f9e9c9');
    for(let k=-3;k<=3;k++){
     let mid=x+k*.56;quad(pt(mid-.35,1.7,-.166),pt(mid-.035,1.7,-.166),pt(mid+.35,2.315,-.166),pt(mid+.026,2.315,-.166),'#ef5b26',1,.44)
    }
   }
   box(0,.52,-.25,.112,2.77,.12,'#4e4343');
   for(let [width,col,z] of [[1.32,'#282630',-.166],[1.23,'#ffb332',-.142]])quad(pt(-width,3.19,z),pt(0,3.19-width,z),pt(width,3.19,z),pt(0,3.19+width,z),col,1,.53);
   // Pictogram: hard hat, worker, shovel and earth mound.
   let black='#2b2935';polygon([pt(.18,2.72,-.085),pt(.79,2.72,-.085),pt(.49,3.1,-.085)],black);
   oval(-.014,3.76,-.074,.123,.129,.042,black,9);
   link([-.33,3.26,-.054],[-.118,3.575,-.054],.108,black,.092,5);
   for(let s of [-1,1]){link([-.32,3.3,-.06],[-.36+s*.2,2.72,-.06],.062,black,.054,5);link([-.134,3.543,-.058],[.1+s*.26,3.33-s*.144,-.058],.048,black,.035,5)}
   link([-.396,3.618,-.01],[.6,2.91,-.01],.033,black,.031,4);
   if(i%2===0)workLoader(wr);
   for(let k=0;k<6;k++)tapered(wr(-8,8),-.13,wr(-24,-13),wr(4,9),wr(1,4),wr(3,6),1.8,1.3,pickSeed(wr,crag));
   let wall=point(off,.36);addSolid(wall.x,wall.z,west?1.06:15.84,west?15.84:1.06,1.66,'work');
   for(let j=7.81;j<u;j+=4.75){
    let length=Math.min(4.75,u-j),x=dir*(j+length/2);
    box(x,-.16,-.37,length+.025,2.44,.45,'#706a6b');
    box(x,.05,-.09,length-.055,2.33,.17,'#535c5e');
    for(let s=0;s<3;s++)box(x,.16+s*.88,.014,length,.083,.17,'#7d8983');
    box(x-length*.5,.02,-.085,.14,2.52,.26,'#a58462');
    tapered(x,-.4,-6.24,wr(6,10),wr(4,13),11,wr(4,7),wr(2,4),pickSeed(wr,crag),0,wr(-2,2),wr(-2,.4));
    if(wr()<.76)tapered(x,1.45,-3.85,wr(3,7),wr(2,6),4.08,2.4,1.14,pickSeed(wr,['#525d40','#335b42','#5b6945']))
   }
   let o=point(off+(7.81+u)/2,-.2),len=u-7.81+.059;addSolid(o.x,o.z,west?.66:len,west?len:.66,2.47,'work');
   for(let j=0;j<8;j++){
    let x=dir*wr(10,u-3);cylinder(x,-.12,-5.21,.21,8.34,'#685343',5);for(let k=0;k<3;k++)cylinder(x,6+1.35*k,-5.21,2.61-k*.57,4.22,'#35614a',7,.25)
   }
   if(i===EDGE){
    flat(-dir*10,-.075,5,6,16,'#706a6b');
    box(-dir*10.35,-.1,-.24,5.14,2.58,.46,'#535c5e');
    let tip=point(front+2.64,-.24);addSolid(tip.x,tip.z,west?.54:5.44,west?5.44:.54,2.48,'work');
   }
   tr();chunks.push({...point(off+44),m:finishMesh()})
  }
 }
}
function workLoader(){
 box(-2.28,.04,-10.27,2.88,.67,4.63,'#282639');tapered(-2.28,.7,-10.27,3.2,1.21,3.43,3.08,3.15,'#f79728');
 for(let s of [-1,1]){
  box(-2.28+1.42*s,.68,-10.12,.38,.23,4.41,'#997259');
  for(let k=0;k<5;k++)box(-2.28+s*1.37,1.14,-11.28+k*.33,.22,.34,.16,'#573d31')
 }
 box(-2.72,1.85,-10.23,1.5,1.7,2.08,'#273a4a');box(-2.72,3.55,-10.23,1.62,.19,2.27,'#ffbd32');
 for(let s of [-1,1])box(-2.72+s*.72,1.82,-9.21,.127,1.77,.12,'#f19534');
 link([-1.32,1.55,-10.47],[1.8,5.68,-9.16],.34,'#e38d29',.34,6);link([1.8,5.62,-9.16],[3.62,2.3,-6.26],.31,'#ffad2a',.22,5);link([-1.12,2.66,-10.52],[2.1,5.91,-9.17],.115,'#5c514b');tapered(3.61,1.4,-6.2,1.49,.94,1.66,.64,.81,'#524037')
}
function warningLights(){
 if(alongCoast(p)>WORLD_MIN+100)return;
 for(let q of workPoints){if(dist(p,q)>77||!visible(q,8))continue;
  tr(q.x,q.z,q.a);for(let i of [-2,0,2]){let on=sin(worldTime*6.22+i*2)>.1;oval(i*2.23,1.51,.34,.127,.171,.127,on?'#ffd13f':'#db6927',7,on?1:.22)}
 }
 tr()
}
function workLabels(){
 if(p.lot||alongCoast(p)>WORLD_MIN+45)return;
 for(let q of workPoints)if(dist(q,p)<39&&dist(q,p)>6)screenLabel(q,4.8,'Road closed','#ffaf64','Bridge works · detour',null,40)
}