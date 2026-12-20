// Markings are shared by the navigation map, curb checker and 3-D street.
const allStops=new Set(),curbPaint=[],zonePaint={fire:'#eb5148',bus:'#ff5844',short:'#65c69c',load:'#f4bc48',pickup:'#f5ede5'};
const stopAt=(i,j)=>allStops.has(i*64+j);
function roadPaint(i,j,x,z,k,signal){
 if(i>EDGE&&j>EDGE){
  for(let m=-3;m<=3;m++){
   flat(x+m*1.7,-.03,z-9.4,.88,2.8,'#dfd9c8');flat(x-9.4,-.03,z+m*1.7,2.8,.88,'#dfd9c8')
  }
 }
 if(!signal&&(k==='K'||k==='R'&&mod(i*2+j,3)===1)&&i>EDGE&&j>EDGE){
  allStops.add(i*64+j);
  for(let d=0;d<4;d++){
   const a=d*PI/2;tr(x,z,a);flat(3.44,-.016,11.34,6.22,.34,'#fff1de');propBounds(8.02,10.9,.097,.097,2.7);box(8.02,.006,10.9,.094,2.93,.1,'#697479');
   const board=(r,depth,color)=>polygon(Array.from({length:8},(_,n)=>pt(8.02+cos((n+.5)*PI/4)*r,2.37+sin((n+.5)*PI/4)*r,10.9+depth)),color,1,.41);
   board(.691,.074,'#ffefd8');board(.626,.09,'#b42935');facadeType(8.02,2.37,11.01,'STOP',.97,.28,'#fff6df',.78)
  }
 }
 const stripe=(u,v,horizontal,type,len)=>{
  const cx=x+u,cz=z+v;curbPaint.push({x:cx,z:cz,horizontal,type,len});tr(cx,cz,horizontal?0:PI/2);
  flat(0,.011,0,len,.66,zonePaint[type]);box(0,-.07,0,len,.079,.61,zonePaint[type]);
  if(type==='fire'){
   const dir=horizontal?.72:-.72;
   propBounds(0,dir,.27,.27,.87);cylinder(0,.01,dir,.15,.66,'#ce4438',7);cylinder(0,.66,dir,.195,.19,'#ffb444',7,.065);box(0,.38,dir,.482,.145,.131,'#b73734')
  }
 };
 if(k!=='B'){
  const v=mod(i*3+j,4);if(v===0||k==='H')stripe(7.29,46,false,'fire',10);
  if(k==='H'||k==='X'||k==='K')stripe(44,7.29,true,'pickup',10);
  else if(k==='S'||k==='I')stripe(43,7.29,true,'load',12);
  if(k==='S'||k==='D')stripe(75,7.29,true,'short',14)
 }
 for(const l of places)if(l.i===i&&l.j===j&&l.id.startsWith('bus'))stripe(l.x-x,l.z-z<SPAN/2?7.29:SPAN-7.29,true,'bus',13);
 tr()
}
function nearbyStripe(q){return curbPaint.find(c=>{const dx=abs(q.x-c.x),dz=abs(q.z-c.z);return c.horizontal?dx<c.len/2+1.84&&dz<2.67:dz<c.len/2+1.84&&dx<2.67})}
function paintMap(ctx,s,big,x,z,diameter){
 if(s<1.7&&big)return;
 for(const k of allStops){const i=Math.round(k/64),j=k-i*64,u=road(i),v=road(j);if(abs(x-u)>diameter*.76||abs(z-v)>diameter*.76)continue;
  ctx.fillStyle='#f3e1c9';ctx.beginPath();ctx.arc(u,v,4.2,0,TAU);ctx.fill();ctx.fillStyle='#bf3943';ctx.beginPath();ctx.arc(u,v,3.15,0,TAU);ctx.fill()
 }
 for(const v of curbPaint){if(abs(v.x-x)>diameter*.8||abs(v.z-z)>diameter*.8)continue;ctx.fillStyle=zonePaint[v.type];const w=v.horizontal?v.len:1.48,h=v.horizontal?1.48:v.len;ctx.fillRect(v.x-w/2,v.z-h/2,w,h)}
}
const turnState=new WeakMap();
function setTurn(c,side){if(!side){turnState.delete(c);return}turnState.set(c,{side,start:c.a,end:worldTime+(c.ai?3.3:13)});hudTimer=0}
function blinking(c){const t=turnState.get(c);return c.indicating?1:t&&t.end>worldTime?t.side:0}
function signalTick(c){const t=turnState.get(c);if(!t)return;const turn=ad(t.start,c.a)*t.side;if(turn>.46)t.bent=true;if(t.end<=worldTime||t.bent&&abs(c.steer)<.077||turn<-.6)setTurn(c,0)}
function indicators(c){const t=blinking(c);return !t?'':`<span class="direction-mark ${t===1?'to-right':''}">${t===1?'▶':'◀'}</span>`}
const allWayWait=new WeakMap();
function mustYield(c,dt,D){
 if(!stopAt(c.ix,c.iz))return false;
 const n=c.ix*64+c.iz;let v=allWayWait.get(c);if(!v||v.key!==n||D>21){v={key:n,still:0};allWayWait.set(c,v)}
 if(D<13.4+CAR[c.type].l/2&&abs(c.s)<.39)v.still+=dt;
 return v.still<.83
}
// Walkers on full blocks can continue across the street. The short trip is
// transient: restoration uses their last sidewalk, not a point in traffic.
const crossers=new Map();
function crossOnFoot(a,dt){
 let trip=crossers.get(a);
 if(!trip){
  if(!(a.wid<140)||a.hi-a.lo<90||dist(a,p)>150||!G.flags.streetLife)return false;
  const axis=a.horizontal?'x':'z',dir=a.dir,curb=dir===1?a.hi:a.lo;
  if(abs(a[axis]-curb)>.12)return false;
  const i=street(a.x),j=street(a.z),n=a.horizontal?i:j,side=a.horizontal?a.z-road(j):a.x-road(i);
  if(n<=EDGE||n>=9||i<=EDGE||j<=EDGE||abs(abs(side)-9.4)>1.05||abs(abs(curb-road(n))-10)>.7)return false;
  const end=road(n)+dir*10;
  if(!canStand({...a,[axis]:end}))return false;
  trip={i,j,axis,dir,end,curb,wait:0,foot:footState(a)};crossers.set(a,trip)
 }
 const {i,j,axis,dir,end}=trip;
 if(!trip.go){
  trip.wait+=dt;a.motion=0;
  const light=signalColor(i,j,a.horizontal?1:0),turn=a.horizontal?dir*PI/2:dir>0?PI:0;
  a.a+=ad(a.a,turn+.64*sin(trip.wait*3.6))*cl(dt*5,0,1);
  if(trip.wait>11){a.dir=-dir;crossers.delete(a);return true}
  if(trip.wait<.62||light>=0&&(light!==2||mod(worldTime,7)>3.2))return true;
  const busy=G.cars.some(c=>!c.removed&&abs(c.x-road(i))<17&&abs(c.z-road(j))<17&&abs(c.s)>1.1);
  if(busy||!footSegment(a,{...a,[axis]:end},'',.3))return true;
  trip.go=true
 }
 const remaining=abs(end-a[axis]),speed=needsCrutches(a)?.88:cl(a.s*walkRate(a.f)+.55,1.48,2.26);
 const next=a[axis]+Math.sign(end-a[axis])*Math.min(remaining,dt*speed);
 if(!canStand({...a,[axis]:next},.28)){
  a.motion=0;trip.blocked=(trip.blocked||0)+dt;
  if(trip.blocked>2.3){trip.end=trip.curb;trip.back=true}return true
 }
 a[axis]=next;a.a=a.horizontal?dir*PI/2:dir>0?PI:0;if(trip.back)a.a+=PI;
 a.ph+=dt*speed*4.45;a.motion=.74;
 if(abs(end-next)<.01){
  if(!trip.back){a.lo+=dir*SPAN;a.hi+=dir*SPAN;a.dir=dir}else a.dir=-dir;
  crossers.delete(a)
 }
 return true
}
function crossingGap(c){
 let gap=Infinity;if(!crossers.size)return gap;
 const sx=sin(c.a),sz=-cos(c.a);
 for(const [a,t] of crossers){
  if(!t.go||abs(a.x-c.x)>41||abs(a.z-c.z)>41||abs(a.horizontal?sx:sz)>.58)continue;
  const along=(a.x-c.x)*sx+(a.z-c.z)*sz,side=(a.x-c.x)*sz-(a.z-c.z)*sx;
  if(along>0&&abs(side)<12.5)gap=Math.min(gap,along-CAR[c.type].l/2-2.5)
 }
 return gap
}
const opposingClock=new WeakMap();
function opposingTraffic(c,dt){
 const v=roadFrame(c),opposed=v.offset<-1.3&&v.offset>-6.22&&v.along>12&&abs(ad(c.a,v.a))<.41&&c.s>4.3;
 const time=cl((opposingClock.get(c)||0)+dt*(opposed?1:-2.4),0,3.2);opposingClock.set(c,time);return opposed&&time>1.72
}
function roadAdvice(c){
 if(parkAssist)return 'Parking · space '+parkAssist.b.bay+' · brake to cancel';
 if(c.s>=0&&crossingGap(c)<32)return 'Yield · pedestrian in the crosswalk';
 if(abs(c.s)<1.05){const l=lotAround(c,2),v=checkCurb(c);if(l&&!v.bay)return 'Stop in the center aisle · '+(touchMode()?'Park':'<kbd>E</kbd> Park assist');
  if(v.reason)return 'No parking · '+v.reason;if(l)return 'Space '+v.bay.bay+' · '+spaceLabel(v.bay)+' · '+(v.rate?money(v.rate)+'/h':'Free')+' · '+(touchMode()?'Park':'<kbd>Y</kbd> Meter');
  if(v.short)return 'Green curb · 30 minutes maximum';if(v.street)return 'Free curb parking · <kbd>F</kbd> Exit vehicle'
 }
 if(opposingClock.get(c)>.39)return 'Wrong way · return to the right-hand lane when safe';
 if(c.s>0&&abs(c.s)*3.6>localLimit(c)+2)return 'Slow down · posted limit '+localLimit(c)+' km/h';
 if(G.weather==='Rain'&&c.s>10)return 'Wet roads · allow extra stopping distance';
 if(lotAround(c,1))return 'Parking zone · 15 km/h · stop in the aisle';
 return ''
}
