# Three ways an ambulance could wait for good beside Mercy or a parked car.
def swap591(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1,(hit,old[:60])
    src[hit[0]]=src[hit[0]].replace(old,new)
# 1. A person asked to step aside was only held there in spectator mode. In
#    play their own walk pulled them back into the lane on the same tick.
swap591("a.yield431=c.id;a.stay416=worldTime+2.5;","a.yield431=c.id;a.stay416=a.clear591=worldTime+2.5;")
swap591("if(watching&&a.stay416>worldTime||callerBusy(a)||speakingWith(a)||incoming?.a===a||isSceneActor(a)||a.gone){continue}let k=a.horizontal","if(watching&&a.stay416>worldTime||a.clear591>worldTime&&!(a.flee>worldTime)||callerBusy(a)||speakingWith(a)||incoming?.a===a||isSceneActor(a)||a.gone){continue}let k=a.horizontal")
# The place they step to has to be clear of the van's turn, not just its lane.
swap591(''' const step=[side,-side].map(k=>localPoint(pos,k*2.48,0)).find(p=>canStand(p,.38)&&footSegment(a,p));''',''' const path=[];for(let d=.2;d<=15;d+=.85){const s=roadSample(g,Math.min(g.length,g.at+d));s.type=c.type;path.push(s)}
 const open=p=>canStand(p,.38)&&footSegment(a,p),away=p=>!path.some(s=>inCarBounds(s,p.x,p.z,.86));
 const near=[side,-side].map(k=>localPoint(pos,k*2.48,0)).filter(open);
 const kept=a.goal591&&a.clear591>worldTime&&open(a.goal591)&&away(a.goal591)?a.goal591:null;
 const step=a.goal591=kept||near.find(away)||[1.4,2.4,3.6,5].flatMap(r=>Array.from({length:10},(_,i)=>({x:a.x+sin(i*PI/5)*r,z:a.z-cos(i*PI/5)*r}))).find(p=>open(p)&&away(p))||near[0];''')
# 2. A curb space was judged by its own outline only. Include the way in and
#    out of it, so a car parked just behind or ahead rules it out.
swap591("+(blockedAt(c,q.x,q.z,q.a)?137:0)+(inCarBounds({...q,type:11}","+(blockedAt(c,q.x,q.z,q.a)?137:reach591(c,end)?88:0)+(inCarBounds({...q,type:11}")
before(2423,'''function reach591(c,end){
 const q=end.here,out=guideCurve(q,lanePoint(end.edge,end.t+21),5.5),path=[...end.path,...out];
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],len=dist(a,b);if(len<.05)continue;
  const yaw=angle(a,b),n=Math.max(1,Math.ceil(len/1.6));
  for(let k=1;k<=n;k++)if(blockedAt(c,mix(a.x,b.x,k/n),mix(a.z,b.z,k/n),yaw))return true
 }
 return false
}''')
# 3. If the lane stays shut anyway, the crew walks the last stretch to the
#    player too, as it already did for everyone else.
swap591('''       if(!watching&&v.wait>14&&a!==p){
        if(!q.phase&&q.speed<.15&&walkIn431(v)){step201(v);continue}
        if(dist(c,L.clinic)<44)continue;''','''       if(!watching&&v.wait>14){
        if(!q.phase&&q.speed<.15&&walkIn431(v)){step201(v);continue}
        if(a===p||dist(c,L.clinic)<44)continue;''')
