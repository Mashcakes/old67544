// Seconds from release, independent of the proportion of a down that
// the huddle used. Resolve the ground intersections rather than stretching
// one animation over all the unused time in the play clock.
const hang567=v=>v.kick?2.39:v.style?1.08+v.variation75*.7:.455;
function stick567(a,yaw,ball){
 const point=hand368(a,ball,yaw,1),d=Math.hypot(point[0],point[2]);
 // The near blade moves to the puck. Do not extend it across the ice.
 const k=cl((1.13-d)*6,0,1)*cl((.47-ball.y)*5,0,1);
 const x=mix(.29,point[0],k),z=mix(-.99,point[2],k);
 link([.18,1.12,-.23],[x+.22,.087,z+.02],.029,'#29374c');
 box(x,.078,z+.024,.5,.101,.064,'#28354c')
}
function miss567(v,t,at,ground,land){
 const air=hang567(v),caught=v.release75+air,stop=Math.max(caught+.77,v.seconds75-v.snap75-1.6);
 const elapsed=(stop-caught)*portion(t,at,.886)+(v.seconds75-v.snap75-stop)*portion(t,.886,1);
 const high=v.kick==='field',drop=high?land.y-ground:0,vy=high?(drop-.08)/air-4.905*air:0;
 const hit=high?(vy+Math.sqrt(vy*vy+19.62*drop))/9.81:0;
 let after=elapsed-hit,velocity=high?cl((9.81*hit-vy)*.245,1.44,3.34):v.kick?3.18:2.04;
 let height=drop+vy*elapsed-4.905*elapsed*elapsed;
 if(after>=0){
  height=0;
  for(let i=0;i<3;i++){
   const span=2*velocity/9.81;
   if(after<span){height=after*(velocity-4.905*after);break}
   after-=span;velocity*=.392
  }
 }
 const roll=1-Math.exp(-elapsed*2.42),away=v.kick?1.96:.91;
 return {...land,x:land.x+v.wide*.326*roll,z:land.z+v.dir*away*roll,y:ground+Math.max(0,height),spin368:roll*4.347}
}
function pass567(q,t,dt,court,ice){
 if(ice)return pass63(q.p,q.q,t,.008);
 if(court&&q.curve<-.32&&dt>.48&&dt<1.16){
  const spot={...pass63(q.p,q.q,.596),y:.26};
  return t<.54?toss566(q.p,spot,t*dt,.54*dt):toss566(spot,q.q,(t-.54)*dt,.46*dt)
 }
 return pass63(q.p,q.q,t,court||q.high?1.22625*dt*dt:.017)
}
function keeper567(s,x,z,def){
 const v=s.play;
 if(!v.guard567||v.gx567!==x||v.gz567!==z){v.guard567=shape75(s,.89,x,z)[def].at(-1);v.gx567=x;v.gz567=z}
 return v.guard567
}
function restart567(s,end,prev){
 const origin={x:-17.08*s.play.dir,z:prev.wide*1.01,y:1.09};
 const dt=Math.min(1.41,s.touch75.release*s.play.drive75/.755*.68);
 return toss566(origin,end,Math.max(0,s.at-.09),dt)
}
function parkPose567(a,id,f,runner=null,phase=a.ph||0){
 const ball=parkBalls368.get(G)?.[id];
 if(!ball||worldTime-ball.at>.14||a.down||a.dead||a.gone||a.seated||a.inCare||a.ride||a.lot)return false;
 const carrying=ball.owner===a;
 if(!carrying&&ball.flight?.to!==a&&ball.fetch!==a||id==='pitch'&&!ball.mark422?.throwIn)return false;
 const pos=runner||a,d=dist(pos,ball);if(d>.88)return false;
 const yaw=carrying?ball.heading567??pos.a:angle(pos,ball),gait=runner?Number(!!runner.jog):a.motion||0;
 const low=ball.y<.914&&id!=='court'||ball.gather422&&worldTime-ball.gather422<.285;
 const k=low?cl((.96-ball.y)*1.86,0,1):0,hand=hand368({...coords(pos),y:0},ball,yaw,f.height||1);
 sportRig68={yaw,kind565:id,gait,bend:.046+.95*k,squat565:k,tilt:0,snap368:k,grip368:cl((.89-d)*3.8,0,1),target368:hand,court:id==='court',reach:1,walk:phase};
 try{humanoid(f,pos.x,pos.z,yaw,phase,gait*(1-k),0,1,'',!runner&&simple58(a,21));return true}
 finally{sportRig68=null;tr()}
}