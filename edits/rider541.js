// Match the directed street, not the instantaneous heading of a rider
// looking past a parked car. Offsets are metres to the right of its centre.
const runs541=new WeakMap();
const riding541=c=>lightRide(c)&&c.ai&&!c.removed&&!c.laid512;
const pace541=c=>[5.82,5.13,3.49,5.34,7.13][c.type-22]*(.91+mod(c.id*7,13)*.015);
function approach541(c){
 const v=roadAxes[c.d];return v&&roadLeg(c.ix-v[0],c.iz-v[1],c.d)
}
function edge541(l,t){
 if(frontage88.has(l.key))return Math.max(5.84,acrossLeg(l,local161(l,t))+.78);
 if(painted152.has(key94(Math.min(l.i,l.I),Math.min(l.j,l.J),!l.dx)))return 5.84;
 return avenue388(l)?6.21:roadRun94(l)?5.58:5.99
}
const edgePoint541=(c,l,t)=>lanePoint(l,t,edge541(l,t)+(mod(c.id*17,11)-5)*.022);
function side541(l,q,s){
 const r=acrossLeg(l,q);return roadRun94(l)?r-acrossLeg(l,lanePoint(l,s,0)):r
}
function choose541(c,avoidLeft=false){
 const road=v=>roadLeg(c.ix,c.iz,mod(c.d+v,4));
 const through=road(0),right=road(1),left=road(-1);
 if(avoidLeft)return through||right;
 // No new expressway or diagonal median entry. Prefer a continuous
 // cycle route without choosing a new direction each frame.
 const options=[through,through,through,right,left].filter(Boolean);
 for(const l of [through,right,left])if(l&&cycleZone152(lanePoint(l,46,5.84)))options.push(l,l);
 return options.length?pick(options):road(2)
}
// Check the lane being entered, including traffic approaching from behind.
// A merge is never authorised by a stationary gap in front alone.
function room541(c,l,at,from,to,span,except){
 const width=.5*CAR[c.type].w;
 for(const v of cars139.around(c.x,c.z,44)){
  if(v===c||v===except||v.removed||v.deck88&&carLevel88(v)>2.74)continue;
  const u=alongLeg(l,v),d=u-at,half=CAR[v.type].l*.5;
  if(d< -cl(5+(v.s-c.s)*1.84,4,36)-half||d>span+half+2)continue;
  const side=side541(l,v,u),r=width+CAR[v.type].w*.5+(lightRide(v)?.69:.98);
  if(side<Math.min(from,to)-r||side>Math.max(from,to)+r)continue;
  if(d>3&&abs(to-side)>r&&!v.ai&&abs(v.s)<.1)continue;
  if(d>6&&v.ai&&v.d===l.d&&v.s>=c.s+.41&&!v.braking&&!v.turnTo)continue;
  return false
 }
 for(let u=at+1;u<=at+span;u+=1.5){
  const q=lanePoint(l,u,mix(from,to,easeBody(portion(u,at,at+span))));
  if(solid(q.x,q.z,width+.28)||hitsCoach136(c,q.x,q.z,q.a))return false;
  for(const a of crowd139.around(q.x,q.z,3))if(!a.ride&&!a.lot&&!a.gone&&!a.dead&&dist(q,a)<width+1.05)return false
 }
 return true
}
function line541(c){
 const l=approach541(c);if(!l)return null;
 const at=alongLeg(l,c),from=side541(l,c,at),remain=SPAN-at;
 const step=cl(c.s*.62,3.23,4.67),ahead=cl(at+step,0,SPAN),outer=edge541(l,ahead)+(mod(c.id*17,11)-5)*.022;
 let m=runs541.get(c);
 if(!m||m.key!==l.key||m.at>at+3){m={key:l.key,pass:0,cap:Infinity,ready:true};runs541.set(c,m)}
 m.at=at;m.cap=Infinity;m.ready=true;
 let target=outer;
 const circle=circle89(l.I,l.J),front=frontage88.has(l.key);
 if(remain<43&&!m.out)m.out=front&&choose541(c,true)||choose541(c);
 // Never thread through a line of parked cars. Keep the same door margin
 // from the first bumper to the last, including a short gap between cars.
 let block=null,distTo=Infinity,moveTo=outer,tail=0;
 for(const v of cars139.around(c.x,c.z,37)){
  if(v===c||v.removed||v.deck88&&carLevel88(v)>2.74)continue;
  const rider=riding541(v);
  if(rider?(v.d!==l.d||v.turnTo||v.braking||v.s<1||pace541(c)<pace541(v)+.92||remain<44&&!m.pass):(v.ai||abs(v.s)>.48))continue;
  const u=alongLeg(l,v),du=u-at,half=CAR[v.type].l*.5;
  if(du< -half-3.3||du>cl(c.s*3.8+8,19,34)||u>SPAN-10||u<9)continue;
  const r=side541(l,v,u),space=(CAR[c.type].w+CAR[v.type].w)*.5+(rider?.95:1.16);
  if(abs(r-edge541(l,u))>space||r<3.88)continue;
  if(du-half<distTo){block=v;distTo=du-half}
  moveTo=Math.min(moveTo,r-space-.14);tail=Math.max(tail,u+half+3.4)
 }
 if(block&&moveTo>1.22&&(!front||moveTo>=acrossLeg(l,local161(l,ahead))-.19)){
  const reach=cl(c.s*1.73,7,12.5);
  if(!m.pass&&distTo<reach+10.5){
   if(blinking(c)!==-1)setTurn(c,-1);
   if(distTo<reach+6&&room541(c,l,at,from,moveTo,Math.min(reach,Math.max(4,distTo-2)),block)){
    m.pass=tail;m.line=moveTo;m.start=at;m.from=from;m.end=at+cl(distTo-3,4,reach)
   }else if(distTo<reach+4)m.cap=Math.max(0,(distTo-3.67)*.62)
  }
  if(m.pass){m.pass=Math.max(m.pass,tail);m.line=Math.min(m.line,moveTo)}
 }
 if(m.pass){
  if(at>m.pass&&room541(c,l,at,from,outer,7.9,null)){
   m.pass=0;setTurn(c,1)
  }else target=mix(m.from,m.line,easeBody(portion(ahead,m.start,m.end)))
 }
 const turn=m.out?routeTurn(l,m.out):0;
 if(turn<0&&!circle&&remain<=38){
  if(blinking(c)!==-1)setTurn(c,-1);
  if(!m.left&&remain<34&&room541(c,l,at,from,1.96,16,null)){
   m.left=at;m.origin=from;m.pass=0
  }
  if(m.left){target=mix(m.origin,1.96,easeBody(portion(ahead,m.left,Math.min(m.left+15,SPAN-11))))}
  else if(remain<26){
   const safer=choose541(c,true);
   if(safer){m.out=safer;setTurn(c,0)}else{m.cap=Math.max(0,(remain-18)*.71);m.ready=false}
  }
 }
 if(circle){target=mix(target,4.79,easeBody(portion(ahead,SPAN-25,SPAN-10)))}
 if(m.out&&remain<29){
  const side=Math.sign(routeTurn(l,m.out));
  if(side&&blinking(c)!==side)setTurn(c,side);
  if(side)m.cap=Math.min(m.cap,3.92+Math.max(0,remain-13)*.27)
 }
 // The same two axles steer through the offset; never move the rider
 // sideways in a single frame. The spatial sweep still has the last word.
 target=cl(target,from-1.32,from+1.32);
 m.kind=m.left?'Left turn':m.pass?'Passing':!m.ready||m.cap===0?'Yielding':front?'Frontage':cycleZone152(c)?'Bike lane':'Right edge';
 m.point=lanePoint(l,ahead,target);m.exit=target;return m
}
function clearance541(c,b,ride,ft,sd){
 const both=lightRide(c)&&lightRide(b),margin=both?.63:1.01;
 const clearance=.5*(CAR[c.type].w+CAR[b.type].w)+margin;
 // When both paths curve, the tangent at the front bumper is misleading.
 // Measure clearance across the same section of street instead.
 if(!c.turnTo&&ft>3.8&&!b.turnTo&&(!b.ai||b.d===c.d)&&abs(ad(c.a,b.a))<.58){
  const l=approach541(c);
  if(l&&alongLeg(l,c)>9&&alongLeg(l,b)<SPAN-9){
   const q=side541(l,b,alongLeg(l,b));sd=q-side541(l,c,alongLeg(l,c));
   if(ride&&ride.pass&&!b.ai&&abs(q-ride.line)>=clearance&&ft>CAR[b.type].l*.5+4.2)return Infinity
  }
 }
 if(abs(sd)>=clearance)return Infinity;
 const free=ft-(CAR[c.type].l+CAR[b.type].l)*.5;
 const parallel=cos(c.a-b.a)>.75,lead=parallel?Math.max(0,b.s):0;
 return Math.max(0,Math.min((free-1.24)*1.3,lead+(free-2.1-Math.max(0,c.s-lead)*.65)*.74))
}
