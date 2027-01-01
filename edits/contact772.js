// Favor a readable profile, but never pass a wall or override first-person,
// a player pan, movement or the fixed overhead view.
function contactLens772(d){
 if(p.ride||camMode===1||camMode===2||freeLook||d.manual||runAnim>.14||!opt.cuts145||d.lot!==p.lot)return false;
 const a=d.a,gap=dist(a,p);if(gap>4.9||abs(ad(camYaw,d.mark772))>.27){d.manual=true;return false}
 const ratio=W/H,narrow=ratio<.83,theta=angle(p,a),mid={x:mix(p.x,a.x,.52),z:mix(p.z,a.z,.52),y:narrow?.85:.93};
 const near=cl((1.3+gap*.42)*(.89/ratio),1.47,4.8),goal=Math.max(near,2.73+gap*.39);
 const choices=d.view772?[d.view772]:[.89*d.side,-.89*d.side,.56*d.side,-.56*d.side];
 for(const offset of choices){
  const yaw=theta+offset,pitch=.152;
  let len=goal;
  for(let t=.26;t<=goal;t+=.18){
   const x=mid.x-sin(yaw)*t,z=mid.z+cos(yaw)*t;
   if(p.lot?indoorBlocked(x,z,.109):cameraBlock87(x,z,mid.y+t*pitch)){len=t-.24;break}
  }
  if(len<Math.max(1.85,near*.76,gap*.71))continue;
  d.view772=offset;camera(mid,yaw,pitch,len,cl(1.72*len/goal,1.08,narrow?1.53:1.86));return true
 }
 return false
}
function leave772(d){
 const a=d.a,s=d.risk771;if(!s.out||!s.committed||!availableForScene(a)||a.lot!==p.lot)return;
 // Turning away after threatening somebody does not undo their response.
 const r=citizen(a);if(r){r.stress=cl(r.stress+(s.fraud?6:19),0,100);r.grace=now()+5}
 if(knownActor(a)){stress(s.fraud?5:13,a);moodlet('worried',s.kind+' · '+district(outside().x,outside().z),5,52,a,true)}
 const how=s.reaction||'flee';
 act662(a,how==='draw'&&!p.armed?'flee':how,s.gun);
 if(how==='flee'&&p.lot&&!a.down){a.target=coords(door);a.rest=0;a.path=null}
 a.reactUntil=worldTime+2.5
}
function follow772(s,dt){
 const a=s.actor,gap=dist(a,p),t=s.trailing772=(s.trailing772||0)+dt;
 if(!aware(a,p,p.lot,13)||!G.flags.biasStories){finishScene();return true}
 if(gap<2.45||t>4.6){s.followed772=true;return false}
 a.a+=ad(a.a,angle(a,p))*Math.min(1,dt*5);
 if(gap>3.2){walkToward(a,p,dt,cl(1.45+runAnim*1.5,1.45,2.91),2.62);a.moving=a.motion}else a.motion=0;
 if(t>1.1&&!s.hey772){a.shout='Hey, wait up!';a.reactUntil=worldTime+1.52;a.react='talk';s.hey772=true}
 return true
}
function status772(){
 const a=scene?.actor,e=scene?.event;
 if(!a)return '';
 return group371('Street response',esc(scene.kind),timeFact('Contact',esc(a.f.name)+' · '+esc(scene.stage))+timeFact('Patrol',responseWalker?'On foot':localUnit?'Driving to location':'No unit assigned')+timeFact('Report',esc(e?.status||'Not yet reported')))
}
