// The flow windows are shared by the animation, meter and cues. The
// tap is off while brushing or scrubbing rather than left running.
function taps330(k,mode){
 if(k==='toilet')return [[.721,.854]];
 if(k==='shower2')return [[.047,.253]];
 if(k==='shower')return mode==='quick'?[[.192,.391],[.591,.776]]:[[.192,.776]];
 if(k==='sink')return [[.136,.257],[.569,.811]];
 if(k==='teeth')return [[.106,.169],[.717,.808]];
 if(k==='ready')return [[.072,.238],[.565,.636]];
 if(k==='drink')return [[.136,.346]];
 if(k==='refill')return [[.182,.71]];
 if(k==='face')return [[.173,.371],[.52,.712]];
 return []
}
function water330(m){
 const {action:k,t,u,cycle330:mode}=m;
 const on=taps330(k,mode).some(([a,b])=>u>a&&u<b);
 if(k==='shower2'){
  const fill=portion(u,.047,.253)*(1-portion(u,.757,.954)),top=.211+fill*(mode==='soak'?.242:.312);
  if(fill>0){
   flat(0,top,0,2.207,.919,'#7cb9c0');
   for(let i=0;i<3;i++){
    const x=u>.76?-.881:-.858,z=u>.76?0:-.191,r=.04+mod(t*.19+i*.049,.156);
    ring(x,top+.004,z,r,.009,'#b8dcdf',17,.08)
   }
   if(mode==='bubble'||!mode)for(let i=0;i<78*fill;i++){
    const z=-.358+mod(i*1.311,.729),x=-.97+mod(i*.827,1.963),r=.049+.067*cos(i*3.32)**2;
    if(abs(x-.41)<.204&&abs(z)<.191)continue;
    oval(x,top+.009+.011*sin(t*2.1+i),z,r*1.17,r*.506*fill,r,i%5?'#e5f4ef':'#acd7db',6,.07)
   }
  }
  if(on)cylinder(-.858,top,-.191,.027,.856-top,'#abe2ed',7,.02,.3)
 }else if(k==='shower'&&on){
  for(let i=0;i<34;i++){
   const y=2.107-mod(t*3.4+i*.419,1.768),s=.085+.117*(2.1-y),x=s*sin(i*11.41),z=.04+s*cos(i*11.41);
   link([x,y,z],[x*1.038,y-.128,z*1.04],.006,'#b2e7f6',.004,4,.3)
  }
  for(let j=0;j<3;j++)ring(0,.198,.16,.056+mod(t*.58+j*.079,.225),.011,'#afdbdf',10,.13)
 }else if(m.f.k==='sink'&&on){
  cylinder(0,.939,.073,.015,.268,'#9cdce9',7,.014,.42);
  ring(0,.947,.073,.049+mod(t*.427,.088),.009,'#78acb8',10,.2)
 }
}
