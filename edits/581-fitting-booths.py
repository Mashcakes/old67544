# Fitting is an occupation of the store booth, not an animation performed
# in the aisle. Keep one visit, one payment and the regular clothes clock.
edit(1845,"case 'rack':case 'model':case 'fit':case 'stylist':return openLook(40);", "case 'fit':openLook(40);if(current()?.id==='look')current().arg.booth581=f;return;\n case 'rack':case 'model':case 'stylist':return openLook(40);")
edit(1496,"l?.template==='salon'?'Salon · styling and hair services':atShelf()", "l?.template==='salon'?'Salon · styling and hair services':l?.template==='outfit'?'Preview only. Confirm to change in a private booth.':atShelf()")
edit(1535," const place=closestFixture(hair?['stylist','mirror','vanity']:['fit','mirror','vanity']);", """ const shop=!hair&&L[p.lot]?.template==='outfit';
 const place=shop?available581(current()?.arg?.booth581):closestFixture(hair?['stylist','mirror','vanity']:['fit','mirror','vanity']);
 if(shop&&!place)return toast('No free fitting room with a clear entrance.');""")
edit(1741," const at=closestFixture(['mirror','fit','vanity','bed','bed2','washer','sink']),subject=p,from=worn96(p);", """ const shop=L[p.lot]?.template==='outfit';
 const at=shop?available581():closestFixture(['mirror','fit','vanity','bed','bed2','washer','sink']),subject=p,from=worn96(p);
 if(shop&&!at)return toast('Wait for a free fitting room.');""")
before(1889,part('booth581.js'))
edit(1889,' q.changing=next;\n if(!changed334(p,next))return;', ''' q.changing=next;
 if(q.kind==='styleUp'&&q.station?.prop==='fit'){
  const seconds=changed334(p,next)?4.25:q.total;
  q.booth581={span:seconds,edge:needsCrutches(p)?2.69:1.69};q.total=seconds+2*q.booth581.edge;return
 }
 if(!changed334(p,next))return;''')
edit(1889,'function routeStep(a,q,other=false){', '''function routeStep(a,q,other=false){
 if(q.booth581&&!other)return toFloor314(a,fixturePoint(q.station,0,TILE));''')
edit(1889,' if(dt>0&&(a===p||a.lot&&a.lot===p.lot&&q.station))routineCue123', ''' if(q.booth581){walk581(a,q,prev);return 1}
 if(dt>0&&(a===p||a.lot&&a.lot===p.lot&&q.station))routineCue123''')
edit(1889,' const abort=reason=>{p.q.shift();hudTimer=0;', ''' const abort=reason=>{if(q.booth581&&q.elapsed&&p.lot===q.where)Object.assign(p,fixturePoint(q.station,0,TILE));p.q.shift();hudTimer=0;''')
edit(1648,'function cancel159(i){', '''function cancel159(i){
 const q=p.q[0];if(!i&&q?.booth581&&q.elapsed){
  if(!q.booth581.cancel){q.booth581.cancel=true;q.done=()=>{};q.fee=0;
   q.elapsed=Math.max(q.elapsed,q.total-Math.min(q.elapsed,q.booth581.edge));hudTimer=0}
  return true
 }''')
edit(1889,'function routinePoseAt(a,q,other=false){', '''function routinePoseAt(a,q,other=false){
 if(q.booth581&&!other)return pose581(a,q);''')
edit(1889,'function stepLabel(q){', '''function stepLabel(q){
 if(q.booth581&&q.elapsed){
  const v=state581(q);if(!v.inside)return v.out?'Leaving fitting room':'Entering fitting room';
  q={...q,elapsed:v.u*q.booth581.span,total:q.booth581.span}
 }''')
edit(1889,'function drawStep(a,q,other=false){', '''function drawStep(a,q,other=false){
 if(q.booth581&&state581(q).inside&&camMode!==1)return true;''')
edit(1889,'function fittingView(q,m,zoom){', '''function fittingView(q,m,zoom){
 if(q.booth581){
  const f=m.f,center=fixturePoint(f,0,.41),side=f.i<5?-1:1,frame=framing449();
  camera({x:mix(center.x*.2,center.x,zoom),y:mix(frame.y,1.27,zoom),z:mix(center.z*.18,center.z,zoom)},camYaw+ad(camYaw,f.r*PI/2+side*.37)*zoom,mix(frame.pitch,.48,zoom),mix(frame.range,W<H?5.29:4.13,zoom)*camZoom,1.73);return true
 }''')
edit(2743,'const focus=m&&!calm95.matches&&!q.manualCam','const focus=m&&!q.booth581&&!calm95.matches&&!q.manualCam')
edit(2689,"  box(0,.08,0,w,2.29,.82,'#382d48');for(let i=0;i<6;i++)box(-w*.439+i*w*.173,.21,.446,w*.171,2.03,i%2?.15:.1,i%2?'#915770':'#b57178');box(0,2.26,0,w,.09,1,sand)","  changingRoom581(f,w,location200);")
