// Behind each rail the coast curves into a low sandstone point. A pedestrian,
// a vehicle's footprint and the visible toe share the same support line.
function capeLine761(s){
 const t=(s-sandLine)/28;
 return t<=0||t>=1?foot761:foot761+2.16*sin(PI*t)**2
}
function back761(x,z,ex,ez){
 if(x-ex<foot761+2.3&&(z+ez<NORTH553-32||z-ez>NORTH553+560)){
  const depth=capeLine761(cl(sandLine+14,z-ez,z+ez))+ex-x;
  if(depth>0)return {nx:1,nz:0,depth,environment:true}
 }
 if(z-ez<foot761+2.3&&(x+ex<FLATS617.x0||x-ex>FLATS617.x1)){
  const depth=capeLine761(cl(sandLine+14,x-ex,x+ex))+ez-z;
  if(depth>0)return {nx:0,nz:1,depth,environment:true}
 }
 return null
}
// A rail stops the player, not an infinitely tall wall behind the camera.
// Permit only the short part of the sightline that clears the outer slope.
function overlooks761(x,z,h){
 const sea=Math.max(x,z),inland=Math.min(x,z);
 if(sea>sandLine-6){
  const d=capeLine761(sea)-inland;
  return d<4.85&&h>(sea>sandLine+32?0:.87+1.43*cl(d,0,1.52))
 }
 const k=cl(z,NORTH553-32,NORTH553+560),end=abs(z-k),bank=westLimit553(k)-x;
 if(x<foot761&&end<4.6&&bank<3.8)return h>1+1.15*Math.max(0,bank)+1.45*Math.max(0,end-1.8);
 const field=Math.max(fieldGap761(x),FLATS617.z0-z);
 if(z<foot761&&field<5.8)return h>1+.73*Math.max(0,field);
 const d=foot761-inland;return d<4.7&&h>.18+1.13*d
}
function pavement761(dir){
 // Turn the promenade into the final county sidewalk, with a continuous
 // beach-side band. The parking bays stop before the radius.
 const far=road(EDGE)-WORLD_MIN-1.49,top=4.53,r=2.61;
 const slab=(x,y,z,w,d,c)=>flat(dir*x,y,z,w,d,c);
 slab(12.3,-.02,(top+far)*.5,3.6,far-top,'#bdb6a7');
 slab(13.92,-.011,far/2,.35,far,'#c59473');
 slab(10.61,-.012,(top+r+far)*.5,.23,far-top-r,'#f2e4ce');
 const arc=(t,d,y)=>pt(dir*(8+d*sin(t)),y,top+r-d*cos(t));
 for(let i=0;i<8;i++){
  const a=i*PI/16,b=(i+1)*PI/16;
  polygon([pt(dir*10.61,-.02,top),arc(a,r,-.02),arc(b,r,-.02)],'#bdb6a7');
  quad(arc(a,r-.09,-.012),arc(b,r-.09,-.012),arc(b,r+.09,-.012),arc(a,r+.09,-.012),'#f2e4ce')
 }
}
function cape761(east){
 const r=rng(east?330761:762108),stone=['#987760','#b59171','#897664','#89766a','#736862','#636362'];
 const pt=(t,y,s)=>east?[s,y,t]:[t,y,s];let prev;
 tr();
 for(let j=0;j<=26;j++){
  const s=sandLine-6+j*1.48,t=capeLine761(s),fade=easeBody(j/4)*easeBody((26-j)/12);
  const h=(1.88+.58*cos(.62*j)+r(-.24,.33))*fade;
  const row=[pt(t,-.23,s),pt(t-.48,h*.47-.14,s),pt(t-r(1.17,1.86),h-.11,s),pt(t-r(2.3,3.12),h*.92-.12,s),pt(t-r(4,5.3),h*.64-.11,s),pt(t-r(7,9),h*.43-.15,s),pt(t-13,-.5,s)];
  if(prev)for(let k=0;k<stone.length;k++){
   polygon([prev[k],row[k],row[k+1]],stone[k],r(.89,1.09));
   polygon([prev[k],row[k+1],prev[k+1]],stone[k],r(.82,1.01))
  }
  prev=row
 }
 for(let i=0;i<34;i++){
  const d=i*2.8+5.7,t=foot761-d,s=sandLine+9+r(-5,6)+4*sin(d*.132);
  const q=toSea(east,t,s),h=r(1.13,3.22)+Math.min(d*.04,2.3),w=r(3.6,6.9);
  tr(q.x,q.z,r(-.35,.37));tapered(0,-.37,0,w,h,w*1.1,w*.67,w*.83,stone[i%4]);
  tapered(0,h-.39,0,w*.668,h*.33,w*.825,w*.36,w*.4,stone[(i+1)%4])
 }
 tr()
}
