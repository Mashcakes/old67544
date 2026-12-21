// Loop vehicles are ordinary persistent cars, not a scrolling texture.
// After the ramp they turn through three local blocks to return. They use
// the existing intersection manager and never wrap from one end to another.
function seedTraffic74(){
 if(G.cars.some(c=>c.loop74))return;
 const m=[1,40,6,11,17,37,5,46,49,32,43,4];
 for(let i=0;i<m.length&&G.cars.length<382;i++){
  const flow=i%2?1:-1,k=nextCarId(),v=linePos74(length74*(.091+.815*i/(m.length-1)),flow,k%3===0);
  if(dist(p,v)<170)continue;
  const c=makeCar(k,m[i],v.x,v.z,v.a,paints[(7*i+4)%paints.length]);
  if(blockedAt(c,c.x,c.z,c.a))continue;
  Object.assign(c,{loop74:true,ai:true,cruise:10+(i%3),s:13,d:flow>0?2:0,ix:EDGE,iz:flow>0?7:-7});G.cars.push(c)
 }
}
function nextExit74(c){
 let i=c.ix,j=c.iz,d=c.d,k=null;
 if(i===EDGE&&abs(j)===7){
  if(d===3){c.enter74=true;c.turnTo=null;c.plan=null;return true}
  if(d===1)k=1
 }else if(i===EDGE+1&&abs(j)===7)k=d===1?2:3;
 else if(i===EDGE+1&&abs(j-1)===7)k=1;
 else if(i===EDGE+2&&abs(j-1)===7)k=0;
 else if(i===EDGE+2&&abs(j)===7)k=3;
 if(k==null){delete c.loop74;return false}
 const a=k*PI/2;c.d=k;if(k!==d)setTurn(c,mod(k-d,4)===1?1:-1);
 c.turnTo={x:road(i)+cos(a)*3.25+sin(a)*11,z:road(j)+sin(a)*3.25-cos(a)*11};
 c.ix+=roadAxes[k][0];c.iz+=roadAxes[k][1];return true
}
function bypassTraffic74(c,dt){
 const q=on74(c);
 if(!q&&!c.enter74){if(c.d!==3||c.ix!==EDGE||abs(c.iz)!==7||c.x>road(EDGE)+.025)return false;c.enter74=true}
 const flow=q?(cos(c.a-q.a)>0?1:-1):c.iz<0?1:-1,outer=c.id%3===0;
 if(q){c.enter74=false;c.d=flow>0?2:0}
 const exits=q&&(flow===1?q.s>length74-1:q.s<1);
 if(exits){
  c.ix=EDGE;c.iz=flow>0?7:-7;c.d=1;c.a=PI/2;c.turnTo=null;
  c.merge74=true;return false
 }
 const s=q?.s??(flow<0?length74:0),forward=q?q.a+(flow>0?0:PI):-PI/2;
 const vis=cl(c.s*2.7+8,21,69),rain=G.weather==='Rain';
 let target=q?Math.min(CAR[c.type].max*.79,q.limit/3.6*(outer?.771:.835+c.id%4*.039)):8.4;
 if(rain)target*=.77;
 if(q&&edge74(s)<258&&(flow>0)===(s>length74/2))target=Math.min(target,Math.sqrt(8*8+Math.max(0,edge74(s)-24)*5.6));
 const sx=sin(forward),sz=-cos(forward);
 for(const b of G.cars){
  if(b===c||b.removed||abs(b.x-c.x)>vis+7||abs(b.z-c.z)>vis+7)continue;
  const along=(b.x-c.x)*sx+(b.z-c.z)*sz;if(along<=0||along>vis)continue;
  const t=q?linePos74(cl(s+flow*along,0,length74),flow,outer):localPoint(c,0,along);
  if(abs((t.x-b.x)*cos(t.a??forward)+(t.z-b.z)*sin(t.a??forward))<2.32)target=Math.min(target,Math.max(0,(along-6)*.78))
 }
 if(!p.lot&&!p.ride&&dist(c,p)<vis){const x=(p.x-c.x)*sx+(p.z-c.z)*sz;if(x>0&&abs((p.x-c.x)*sz-(p.z-c.z)*sx)<2.07)target=Math.min(target,Math.max(0,x-4))}
 if(c.hp<=0||c.stopFor>worldTime)target=0;
 c.braking=c.s>target+.71;c.s+=cl(target-c.s,-12.7*dt,3.75*dt);
 const step=c.s*dt;if(step<.0005)return true;
 const next=q?linePos74(cl(s+flow*step,0,length74),flow,outer):{x:c.x-step,z:mix(c.z,road(c.iz)-3.25,Math.min(1,dt*4.7)),a:forward};
 const trn=cl(ad(c.a,next.a),-dt*1.38,dt*1.38),scale=Math.min(1,step*1.114/(dist(c,next)||1));
 moveVehicle(c,(next.x-c.x)*scale,(next.z-c.z)*scale,trn);c.km+=Math.abs(step)*.001;
 return true
}