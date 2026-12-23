// Two moving tire/engine pairs and one emergency beacon are the entire
// traffic budget, even in dense traffic. Preserve emitter identity where
// possible so a pass moves through the stereo field instead of retriggering.
let city441=null;
function clear441(){dispose439(city441);city441=null}
function create441(){
 const g=group439();
 g.slots=[.154,1.42].map(offset=>({motor:tone439(g,'triangle'),wheels:tone439(g,.76,0,offset)}));
 g.alarm=tone439(g,'triangle');g.upper=tone439(g,'sine');
 g.hum=tone439(g,.97,.062,.47);g.scan=-1;return g
}
function listener441(active,c){
 if(opt.muted||!opt.volume||!opt.city221||document.hidden)return;
 const tour=!playing&&!opt.classic&&!ui.length&&!reel.hold&&reel.town;
 if(tour&&sport196(reel.shot))return;
 if(!tour&&!(playing&&active&&rate&&p&&G&&!live134()&&!liveMatch()&&!isBroadcast43()&&(p.lot||!(surf?.depth>.62))))return;
 const g=tour||G,a=tour?g.people.me:p;if(!a)return;
 const loc=a.lot&&L[a.lot],home=!!loc&&(loc.id===homeId()||loc.parent67===homeId());
 const draft=home&&g.air182?.mode==='open',cabin=c&&!isOpenRide(c)&&camMode===1;
 const pos=loc?.entry||loc||c||a,roof=loc?draft?.43:.125:cabin?.33+c.door*.32:c&&!isOpenRide(c)?.69:1;
 const live=tour?.63:utter133||dialogue?.5:1;
 return {g,pos,c,loc,home,draft,cabin,roof,live,tour,at:tour?reel.shot:loc?.id||'',yaw:camYaw,wet:g.weather==='Rain'?1:g.air182?.street||0}
}
function siren441(c,signal){
 if(c.booking||c.stolen||c.vacant||c.hp<=0||c.fuel<=0||c.flooded)return '';
 if(c.type===8){
  if(c===signal)return 'stop';
  return (c.response||c.pursuit)&&abs(c.s)>1.1?'patrol':''
 }
 if(c.type!==11||abs(c.s)<.62)return '';
 if(c.engine289)return c.response?'fire':'';
 const q=vans316.get(c)?.q;
 return c.ems201&&q&&(q.phase===0||q.phase===3)?'ambulance':''
}
function locate441(c,ear){
 const {pos,c:own,yaw}=ear,dx=c.x-pos.x,dz=c.z-pos.z;
 const d=Math.max(.6,Math.hypot(dx,dz)),v=c.s||0,w=own?.s||0;
 const pan=cl((dx*cos(yaw)+dz*sin(yaw))/d,-.934,.934);
 // Only relative velocity along the ray shifts pitch. Equal-speed cars
 // on the same heading keep their pitch even on a divided highway.
 const closing=((dz*cos(c.a)-dx*sin(c.a))*v+(w?(dx*sin(own.a)-dz*cos(own.a))*w:0))/d;
 const doppler=cl(343/(343-cl(closing,-76,76)),.825,1.236);
 return {d,pan,doppler}
}
function wall441(e,c){
 const a=e.pos,span=dist(a,c);if(span<4)return 1;
 const n=Math.min(22,Math.ceil(span/2.7));
 for(let i=1;i<n;i++)if(solid(mix(a.x,c.x,i/n),mix(a.z,c.z,i/n),.058,1.8))return .216;
 return (a.deck88||c.deck88)&&a.deck88!==c.deck88?.54:1
}
function sources441(g,e,t){
 const {pos,c:own,tour}=e,signal=!tour&&playerStop()?.phase==='signal'?playerStop().unit:null;
 let one=null,two=null,emergency=null,count=0;
 const consider=c=>{
  if(!c||c===own||c.removed||c.stored||c.showroom||abs(c.x-pos.x)>128||abs(c.z-pos.z)>128)return;
  const speed=abs(c.s||0),type=siren441(c,signal);
  if(speed<.59&&!type||footPowered(c))return;
  const d=dist(pos,c);if(d>127)return;
  if(type&&(!emergency||d<emergency.d))emergency={c,type,d};
  if(d>82||speed<.59)return;
  count+=cl(1-d/82,0,1)*cl(speed/12,.09,1);
  if(d>51)return;
  const held=g.slots[0].c===c||g.slots[1].c===c;
  const score=(held?1.31:1)*cl(speed/13,.26,1.29)*(52-d)/(6+d);
  if(!one||score>one.score){two=one;one={c,score}}
  else if(c!==one.c&&(!two||score>two.score))two={c,score}
 };
 for(const v of e.g.cars)consider(v);
 if(!tour)for(const v of police)consider(v);
 const [a,b]=g.slots;
 if(one&&(one.c===b.c||two&&two.c===a.c))[one,two]=[two,one];
 for(const [slot,v] of [[a,one],[b,two]]){
  const c=v?.c;slot.c=c;
  if(c)slot.wall=wall441(e,c)
 }
 if(emergency)emergency.wall=wall441(e,emergency.c);
 g.alarm441=emergency;g.density=cl((count-.4)*.257,0,1);g.scan=t+.134
}
function field441(active,c,t){
 const e=listener441(active,c);let g=city441;
 if(!e){
  if(g&&!g.hush){g.hush=t+.97;fade439(g.out.gain,0,t,.027)}
  if(g&&t>=g.hush)clear441();return
 }
 if(!g)city441=g=create441();
 const next=g.hush||g.place!==e.at||g.world!==e.g||g.seat!==c;
 if(!next&&t<g.next)return;
 g.next=t+.037;g.world=e.g;g.place=e.at;g.seat=c;g.hush=0;
 const level=opt.city221*e.live;
 fade439(g.out.gain,level,t,.061);
 if(next||t>=g.scan)sources441(g,e,t);
 const base=e.roof,wet=e.wet;
 for(const slot of g.slots){
  const {c:v,wheels,motor}=slot;
  if(!v||v.removed){fade439(wheels.gain,0,t,.092);fade439(motor.gain,0,t,.076);continue}
  const {pan,d,doppler}=locate441(v,e),speed=abs(v.s||0);
  const fast=cl(speed/22,.13,1.32),fade=base*slot.wall*cl(1-d/51,0,1)/(1+(d/14)**2);
  const gear=1+Math.floor(speed/6.55),ev=electric(v),heavy=trail44(v)||CAR[v.type].h>1.85;
  const freq=ev?226+speed*17:(heavy?54:motorCycle(v)?93:66)+speed*(heavy?5.43:8.4)/Math.pow(gear,.713);
  const power=v.hp>0&&v.fuel>0&&!v.flooded?(ev?.008:heavy?.071:.047)*(.56+.48*fast):0;
  const pitch=(814+27*speed+1058*wet)*Math.sqrt(Math.max(.05,slot.wall*base));
  aim439(motor,t,freq*doppler,fade*power,pan,.073);
  aim439(wheels,t,pitch*doppler,fade*(.079+.141*fast+.074*wet)*(v.braking?1.21:1),pan,.079)
 }
 aim439(g.hum,t,219+69*wet,base*g.density*.092);
 const a=g.alarm441;
 if(a&&!a.c.removed){
  const {d,pan,doppler}=locate441(a.c,e);
  const quick=a.type==='stop'||a.type==='patrol'&&d<27;
  const f=a.type==='ambulance'?766:a.type==='fire'?541:684;
  const wave=quick?sin(worldTime*13.85):sin(worldTime*(a.type==='ambulance'?3.35:2.76));
  const hz=f*(1.039+.318*wave)*doppler;
  const loud=base*a.wall*cl(1-d/127,0,1)/(1+(d/47)**2)*(quick?.059:.073);
  aim439(g.alarm,t,hz,loud,pan,.034);aim439(g.upper,t,hz*2.006,loud*.24*a.wall,pan,.046)
 }else{fade439(g.alarm.gain,0,t,.097);fade439(g.upper.gain,0,t,.079)}
}