// Rightward rack input is positive. The steering in the cabin, grips and
// first-person overlay share one value; only their display axes differ.
const spin750=new WeakMap(),spokes750=[5,5,8,5,11,6,14,6,8,5,10,8,10,4,9];
const rack750=c=>cl(roll434.get(c)?.auto750??(c.steer||0),-.652,.652);
const column750=c=>rack750(c)*1.87;
function grip750(c){
 const el=$('dashwheel'),v=column750(c).toFixed(4);
 if(el.rot750!==v){el.rot750=v;el.style.transform='rotate('+v+'rad)'}
}
function track750(c,g,n,initial){
 let b=roll434.get(c);
 if(!b||b.g!==g){
  b={g,x:c.x,z:c.z,a:c.a,ds:0,side:0,da:0,extra:0,phase:Array(n).fill(initial),image:Array(n).fill(initial),wash:Array(n).fill(0),tread:Array(n).fill(0),yaw:[],at:worldTime,spin:spin750.get(c)||0};
  roll434.set(c,b)
 }
 const dx=c.x-b.x,dz=c.z-b.z,da=ad(b.a,c.a),mid=b.a+.5*da,dt=worldTime-b.at;
 const spin=spin750.get(c)||0;
 // A mirror, camera or pause can redraw a frame. Sample each step once.
 b.update=dx!==0||dz!==0||da!==0||dt!==0||spin!==b.spin;
 if(!b.update)return b;
 const fresh=dt>=0&&dt<.6&&!c.showroom&&!c.laid512&&abs(da)<1.2&&dx*dx+dz*dz<Math.max(12,abs(c.s||0)*dt+3)**2;
 if(!fresh)b.wash.fill(0);
 // Resolve the actual chord at its midpoint and restore the arc length.
 // A slide across the tread is not a second source of forward travel.
 const arc=abs(da)<.00001?1:.5*da/sin(.5*da);
 b.ds=fresh?(dx*sin(mid)-dz*cos(mid))*arc:0;
 b.side=fresh?(dx*cos(mid)+dz*sin(mid))*arc:0;b.da=fresh?da:0;
 b.extra=fresh?spin-b.spin:0;b.spin=spin;
 if(c.ai||c.patrol||c.pilot||c.response){
  // Maneuvers may back up along a scripted curve with no steering input.
  if(fresh&&abs(b.ds)>.002)b.auto750=cl(Math.atan(b.da*g.base/b.ds),-.61,.61);
  else if(!fresh||abs(c.s||0)<.02)b.auto750=null
 }else b.auto750=null;
 b.at=worldTime;b.x=c.x;b.z=c.z;b.a=c.a;return b
}
// Integrate the true signed angle and the exposure separately. Once a
// repeated detail starts to outrun the display, compress only its image
// and blend the leading edges into their swept annulus. Never wrap it to
// the nearest spoke: that is what makes a wheel appear to run backwards.
function expose750(b,i,h,count,rolling=1,extra=0){
 const yaw=((b.yaw[i]??h.yaw)+h.yaw)*.5;b.yaw[i]=h.yaw;
 if(b.update){
  const path=((b.ds-h.x*b.da)*cos(yaw)+(b.side-h.z*b.da)*sin(yaw))*rolling+extra;
  const delta=path/h.r,period=TAU/count,travel=abs(delta)/period;
  const shown=travel<=.255?travel:.255+.141*Math.tanh((travel-.255)/.141);
  b.phase[i]=mod(b.phase[i]+delta,TAU);
  b.image[i]=mod(b.image[i]+Math.sign(delta)*shown*period,TAU);
  const blur=easeBody(portion(travel,.22,.84));
  b.wash[i]=blur>b.wash[i]?blur:Math.max(blur,b.wash[i]-.24);
  b.tread[i]=easeBody(portion(abs(delta),.135,.249))
 }
 h.theta=b.phase[i];h.image750=b.image[i];h.blur750=b.wash[i];h.tread750=b.tread[i];return h
}
function poses434(f){
 const {c,g}=f,b=track750(c,g,4,mod((c.km||0)*1000/g.r,TAU)),out=[];
 const design=c.build?.look717?.wheel,count=design?spokes750[design]*([3,5,10].includes(design)?2:1):CAR[c.type].used?6:5;
 const axle=b.extra?axle44(c):'';
 for(let i=0;i<4;i++){
  const h=pose434(c,g,i,b.phase),driven=i<2?axle!=='RWD':axle!=='FWD';
  out.push(expose750(b,i,h,count,rolling538(c,i),driven?b.extra:0))
 }
 return out
}
function readRoll750(c){
 const b=roll434.get(c),angle=v=>Math.round((v||0)*180/PI)+'°';
 if(!b?.yaw.length)return '';
 const front=b.yaw.length===2?timeFact('Front wheel',angle(b.yaw[0])):timeFact('Front wheels · L / R',angle(b.yaw[0])+' / '+angle(b.yaw[1]));
 return front+timeFact('Wheel motion',abs(b.ds)<.0001?b.extra?'Wheelspin':'Stopped':b.ds>0?'Forward':'Reverse')+timeFact('Rim blur',Math.round(100*Math.max(...b.wash))+'%')
}
