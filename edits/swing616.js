// 616 · Something is parked right in front of the van. The crew back up a
// little, swing round it and carry on. Before this, a call with the player
// aboard waited for them to find "alternate access" in a menu, for good.
function swing616(v,g,hit){
 const {c,q}=v,b=hit.other;if(watching||!b||v.swing616>worldTime||c.deck88||g.length-q.at<16)return false;
 v.swing616=worldTime+1.4;
 const cars=G.cars.concat(police).filter(x=>x!==c&&!x.removed&&dist(x,c)<46),length=b.type!=null?CAR[b.type].l:.8,wide=b.type!=null?CAR[b.type].w:.8;
 const ahead=Math.max(3,(b.x-c.x)*sin(c.a)-(b.z-c.z)*cos(c.a)),need=(CAR[c.type].w+wide)*.5+.7;
 for(const back of [0,4,7.5])for(const off of [need,-need,need+.9,-need-.9])for(const run of [7,11]){
  const rear=back?{...localPoint(c,0,-back),a:c.a}:drivingPoint(c),join=ahead+length*.5+CAR[c.type].l*.5+run;
  if(q.at+join>g.length-4)continue;
  const beside=roadSample(g,q.at+Math.max(1,ahead-length*.5-.6)),past=roadSample(g,q.at+ahead+length*.5+2.4),end=roadSample(g,q.at+join);
  const side={...localPoint(beside,off,0),a:beside.a},clear={...localPoint(past,off,0),a:past.a};
  const path=[drivingPoint(c)];if(back)path.push(...guideCurve(c,rear,4,true,.5));
  path.push(...guideCurve(rear,side,3.6),...guideCurve(side,clear,4.2),...guideCurve(clear,end,4.2));
  if(path.some(t=>!Number.isFinite(t.x+t.z))||!clearDrivePath(c,path,cars))continue;
  if([...walkers,...people()].some(a=>a!==v.a&&!a.gone&&!a.lot&&!a.ride&&!a.dead&&path.some(t=>dist(t,a)<1.75)))continue;
  for(const pt of g.points)if(pt.s>q.at+join+.4)path.push(pt);
  const next=assembleGuide(c,{end:{...v.dock,path}});if(!next)continue;
  if(q.phase)v.trip=next;else v.inbound=next;
  q.at=0;q.speed=0;v.wait=0;return true
 }
 return false
}
