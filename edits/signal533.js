const override533=new WeakMap();
function manual533(c,side){
 const q=turnState.get(c)?.nav533;
 if(q)override533.set(c,q);
 setTurn(c,side)
}
function routeSignal533(c){
 const t=turnState.get(c);
 if(t&&!t.nav533)return;
 let turn=null;
 if(G.pin&&c===car()&&atWheel()&&!isOpenRide(c)&&!c.hazards&&!c.indicating&&!driving?.off&&c.s>=-.05&&
    !['park','neutral','reverse'].includes(driving?.gear)&&!lessonFor(c)&&!playerStop()&&!laps&&!motorRun&&!G.rideJob&&G.task?.type!=='race'&&dist(c,G.pin)>7){
  const g=goal(),path=g&&!g.quest286&&route286(c,g);
  if(path&&!path.points[path.idx]?.back){
   const at=path.at,q=path.turns.find(u=>u.end>at+1.2);
   if(q?.side&&q.start-at<(t?.nav533===q?62:cl(c.s*3.05+7,24,52))&&q!==override533.get(c)){
    const match=roadSample(path,at);
    if(dist(c,match)<5.2&&abs(ad(c.a,match.a))<.96)turn=q
   }
  }
 }
 if(!turn){if(t?.nav533)setTurn(c,0);return}
 if(t?.nav533!==turn){setTurn(c,Math.sign(turn.side));turnState.get(c).nav533=turn}
 // Keep flashing at a long red; the route, not a timeout, cancels it.
 turnState.get(c).end=worldTime+1
}
