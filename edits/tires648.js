// 648 · Tire marks on every paved road, and from the three things that leave
// them: a slide, a hard stop and a strong launch. Cars built before antilock
// brakes were common lock up and leave black lines; newer ones leave faint
// ones. No marks in the rain or on a soaked road.
const pave648=(c,x,z)=>{
 if(c.deck88){
  const e=belt88[c.deck88];if(!e)return null;
  const t=at88(e,x,z),m=nearEnd88(e,t);return m>0&&abs(acrossLeg(e,{x,z})-bend88(e,t))<width88(m)-.62?{y:rise88(m)-.045,col:'#414351'}:null
 }
 const q={x,z};
 if(valley553(q)){const s=spine553[closest553(q)];return dist(q,s)<6.3?{y:-.022,col:'#464652'}:null}
 if(flats617(q)){const s=spine617[near617(q)];return dist(q,s)<4.6?{y:-.022,col:'#464652'}:null}
 if(lift126(x,z)>.01)return null;
 if(abs(x-road(street(x)))<=7.18||abs(z-road(street(z)))<=7.18)return {y:-.033,col:'#414351'};
 return lotAround(q)?{y:.066,col:'#49505e'}:null
};
const antilock648=c=>!(CAR[c.type].used&&CAR[c.type].year<1991);
function work648(c,d,dt){
 const m=d.work648??={s:c.s,dec:0},raw=(m.s-c.s)/dt;m.s=c.s;m.dec=mix(m.dec,cl(raw,-15,15),1-Math.exp(-dt*14));
 const stop=c.braking&&c.s>2.5?cl((m.dec-6.4)/2.6,0,1)*(antilock648(c)?.62:1):0;
 const open=pedals439.get(c),push=open&&worldTime-open.t<.2&&!c.braking?open.open:0,axle=axle44(c);
 const pull=CAR[c.type].acc*power563(c)*(axle==='AWD'||axle==='4×4'?.62:1);
 const launch=push>.86&&c.s>.5&&c.s<11&&d.gear!=='reverse'?cl((pull-20)/8,0,1)*cl((11-c.s)/5,0,1):0;
 d.tire648=Math.max(stop*(antilock648(c)?.5:1),launch*.9);
 return {stop,launch,front:axle==='FWD'}
}
