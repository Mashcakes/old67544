function active422(a){
 return !(a.pause>worldTime||a.flee>worldTime||a.seated||a.inCare||a.atRest||a.inCustody||a===incoming?.a||residentSteps.has(a)||callerBusy(a)||isSceneActor(a)||speakingWith(a)||peerTalking65(a))
}
// A seated spectator's saved position is in the aisle. Don't stop to greet
// that point in the middle of retrieving the ball or taking a throw-in.
function involved422(a,b=parkBalls368.get(G)?.[a.where]){
 return !!b&&worldTime-b.at<.14&&(b.fetch===a||b.owner===a||b.flight?.to===a||bench413()?.f.id===a.where)
}
function turn422(a,aim,dt){a.a+=cl(ad(a.a,aim),-8*dt,8*dt)}
// A ball left unobserved during a TV cut, a fixture or a long trip finishes
// the old arc and rolls to rest. Never simulate an off-screen catch against
// the *current* location of a different receiver. No scoring clock is touched.
function settle422(b,kind,floor,stamp){
 b.at=Math.max(b.at,stamp-6);
 while(stamp-b.at>.08&&(b.owner||b.flight||b.vx||b.vz||b.vy||b.y>floor+.001))playBall414(b,[],kind,floor,b.at+.05);
 b.at=stamp-Math.min(.05,stamp-b.at);b.fetch=null
}
// Slide along fencing and lose momentum at the physical risers. The chalk
// isn't a wall: a loose ball can cross it, then has to be brought back.
function bounce422(b,h,kind){
 const height=Math.max(.06,b.y-.12),r=kind==='diamonds'?.12:.15;
 const x=b.x+h*b.vx,z=b.z+h*b.vz;
 if(solid(x,b.z,r,height))b.vx*=-.41;else b.x=x;
 if(solid(b.x,z,r,height))b.vz*=-.41;else b.z=z;
 if(b.mark422||kind!=='court'&&kind!=='pitch')return;
 const [w,d]=size409(kind),o=L[kind],dx=b.x-o.x,dz=b.z-o.z;
 if(abs(dx)<w+r&&abs(dz)<d+r)return;
 const touch=abs(dz)-d>abs(dx)-w;
 const mark={x:o.x+(touch?cl(dx,1-w,w-1):Math.sign(dx)*(w+.23)),z:o.z+(touch?Math.sign(dz)*(d+.23):cl(dz,1-d,d-1))};
 if(!canStand(mark,.34))Object.assign(mark,freeFoot(mark,.34));
 mark.throwIn=kind==='pitch'&&touch;b.mark422=mark;b.set422=0
}