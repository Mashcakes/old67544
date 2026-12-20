// Read the same lane graph as Focus without engaging controls or writing a
// second GPS pin. Match progress on a private copy, including reverse gears.
let lane286=null;
const courseName286=g=>g?.quest286?g.n:g?.label||g?.n||'Waypoint';
function street286(q){
 if(!q)return '';
 if(q.deck88)return 'SR 18';
 const cut=onPike143(q);if(cut)return cut.v.name;
 const v=abs(cos(q.a||0))>.707;
 return streetName153(v?street(q.x):idx(q.x),v?idx(q.z):street(q.z),v)
}
function nearest286(path,c){
 const a=path.points;let best=1e9;
 for(let j=1;j<a.length;j++){
  const u=a[j-1],v=a[j],x=v.x-u.x,z=v.z-u.z;
  const t=cl(((c.x-u.x)*x+(c.z-u.z)*z)/(x*x+z*z||1),0,1);
  const at=mix(u.s,v.s,t),err=Math.hypot(c.x-u.x-x*t,c.z-u.z-z*t)+Math.max(0,abs(path.at-at)-26)*.053;
  if(err<best){best=err;path.next286=at;path.near286=j}
 }
 path.at=path.next286;path.idx=path.near286;return best
}
function route286(c,g){
 const key=[c.id,g.x.toFixed(1),g.z.toFixed(1),g.id].join(':'),t=worldTime;
 let m=lane286;
 if(!m||m.c!==c||m.key!==key||t<m.time)m=lane286={key,c,time:t,retry:0};
 if(m.x===c.x&&m.z===c.z&&m.a===c.a)return m.path;
 const missed=m.path&&nearest286(m.path,c)>8.2;
 if(!m.path||missed||m.path.length-m.path.at<7&&dist(c,m.path.end.here)>10){
  if(!m.origin||t>=m.retry||dist(m.origin,c)>18){
   m.origin=coords(c);m.retry=t+1.5;
   const l=L[g.id],arrival=l?.parking||l?.lotId?'lot':l?.id===homeId()&&l.apron?'driveway':'curb';
   m.path=planRoad(c,'gps',g,arrival)||(arrival!=='curb'?planRoad(c,'gps',g,'curb'):null)
  }else if(missed)m.path=null
 }
 m.x=c.x;m.z=c.z;m.a=c.a;return m.path
}
function course286(g=goal()){
 if(!g)return null;
 const base=outside(),c=car(),live=roadTrip(),wheel=c&&atWheel()&&!isOpenRide(c)&&!lessonFor(c)&&!motorRun&&!laps&&G.task?.type!=='race';
 const path=live||(wheel&&dist(c,g)>12&&route286(c,g));
 let route,last,walk=0,total=0,turn,road='',side=0,next=0,reverse=false;
 if(path){
  route=live?guideLine():path.points.slice(path.idx);
  last=path.end.here;walk=path.kind==='gps'?dist(last,g):0;
  if(walk>1.8)route.push(g);
  total=Math.max(0,path.length-path.at);
  const q=path.turns.find(v=>v.end>path.at+1.2);
  reverse=!!path.points[path.idx]?.back;
  if(reverse){turn='Back out';next=Math.max(0,(path.gearStops.find(v=>v.at>path.at)?.at||path.length)-path.at)}
  else if(q){
   next=Math.max(0,q.start-path.at);turn=q.text;side=q.side;
   if(Number.isFinite(q.end))road=street286(roadSample(path,q.end+12))
  }else next=total;
  if(!live&&total>15&&!reverse&&route.length&&abs(ad(c.a,angle(c,route.find(v=>dist(v,c)>8)||last)))>2.47){turn='Turn around';next=0;road='';side=-1}
  if(total<6&&walk>7){turn='Continue on foot';next=walk;side=0;road=''}
 }else{
  route=motorRun||laps?[g]:G.rideJob?.state==='riding'?[...G.rideJob.route,g]:roadRoute(base,g);
  total=routeLen(base,g,route);next=total;
  const ahead=route.find(v=>dist(v,base)>5)||g;
  const a=ad(c?.a??camYaw,angle(base,ahead));
  if(abs(a)>.58){turn=abs(a)>2.47?'Turn around':a>0?'Bear right':'Bear left';side=Math.sign(a);next=dist(base,ahead)}
 }
 if(dist(g,base)<7){turn='Arrived';next=0;side=0;road=''}
 const title=courseName286(g),color=g.quest286?'#ffb36b':live?guideTint(live):arc160()?'#67efc5':'#69d6ff';
 return {g,title,route,path,last,walk,total,turn:turn||'Continue',road,side,next,reverse,color}
}
function arrow286(n){
 const path=n.turn==='Arrived'?'M5 22V3h13l-3 5 3 5H5':n.turn==='Turn around'?'M18 21V9a6 6 0 0 0-12 0v7m-4-4 4 4 4-4':n.reverse?'M12 3v18m-7-7 7 7 7-7':n.side?'M6 21V12a4 4 0 0 1 4-4h10m-6-6 6 6-6 6':'M12 21V3m-7 7 7-7 7 7';
 return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.55" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path ${n.side<0&&n.turn!=='Turn around'?'transform="translate(24) scale(-1 1)"':''} d="${path}"/></svg>`
}
const meters286=v=>usDistance44(Math.max(0,Math.round(v)));
function cue286(){
 const el=$('directions286'),g=(opt.overlay286||audible287())&&!p.lot&&!exchange&&!inFacility()&&!dialogue&&!p.q.length&&!G.surrender&&!G.accident&&goal();
 el.hidden=!g||!opt.overlay286;
 if(!g)return;
 const n=course286(g);signal287(n);if(el.hidden)return;
 el.style.setProperty('--nav286',n.color);
 paint147('directions286',arrow286(n)+`<span><b>${esc(n.turn)}${n.next>3?' · '+meters286(n.next):''}</b><small>${esc(n.title)}${n.road?' · '+esc(n.road):''}</small></span>${n.total>n.next+10?`<em>${meters286(n.total)}</em>`:''}`)
}
function worldGoal286(){
 if(!(opt.roadLine286||opt.quest286)||p.lot||inFacility()||live134()||motorRun||laps||lessonFor(car())||G.task?.type==='race')return null;
 const g=goal();if(!g||!opt.roadLine286&&!g.quest286)return null;
 return {...g,col:g.quest286?'#ffb36b':g.col||'#62ddff'}
}
function radarPin286(ctx,x,y,big,far,angle,g){
 ctx.save();ctx.translate(x,y);ctx.strokeStyle='#101c30';ctx.lineWidth=3.5;ctx.fillStyle=g.quest286?'#ffb36b':arc160()?'#67efc5':'#69d6ff';ctx.beginPath();
 if(!big&&far){ctx.rotate(angle);ctx.moveTo(17,0);ctx.lineTo(-11,-14);ctx.lineTo(-6,0);ctx.lineTo(-11,14);ctx.closePath()}
 else{ctx.moveTo(0,1);ctx.bezierCurveTo(-3,-4,-14,-10,-14,-17);ctx.arc(0,-17,14,PI,TAU);ctx.bezierCurveTo(14,-10,3,-4,0,1)}
 ctx.fill();ctx.stroke();if(big||!far){ctx.beginPath();ctx.fillStyle='#101c30';ctx.arc(0,-17,5,0,TAU);ctx.fill()}ctx.restore()
}
function roadPaint286(target){
 if(exchange||under126(p)||surf.rescue||dist(p,target)<3)return;
 const n=course286(target),w=car()?.196:.122,col=n.color;
 const y=q=>.136+(q.deck88?carLevel88(q):lift126(q.x,q.z))+(onPier(q)?.163:0);
 let a=car()||p,d=0,next=8;tr();
 for(const b of n.route){
  const len=dist(a,b);if(len<.04)continue;
  const dx=(b.x-a.x)/len,dz=(b.z-a.z)/len,foot=!car()||b===target&&!!n.last;
  const pos=(s,u,lift=0)=>{const x=a.x+dx*s-u*dz,z=a.z+dz*s+u*dx;return [x,y({x,z,deck88:(s<len*.5?a:b).deck88})+lift,z]};
  for(let t=0;t<len&&d+t<88;t+=3){
   const u=Math.min(len,t+3),from=Math.max(t,(car()?2.45:.88)-d);
   if(u<=from)continue;
   const tile=(sz,hue,lift)=>quad(pos(from,-sz,lift),pos(from,sz,lift),pos(u,sz,lift),pos(u,-sz,lift),hue,1,.85);
   if(!foot){tile(w+.085,'#163955',0);tile(w,col,.012)}
   else if(u-from>.18){const [x,h,z]=pos(from,0);disc(x,h,z,.149,.149,col,9,.92)}
   if(next>=d+from&&next<=d+u){const v=next-d;
    for(const s of [-1,1])quad(pos(v+1,0,.034),pos(v,s*.535,.034),pos(v-.39,s*.535,.034),pos(v+.586,0,.034),'#edffff',1,1);
    next+=car()?10:6
   }
  }
  d+=len;if(d>88)break;a=b
 }
}
function destination286(){
 const g=worldGoal286();if(!g||dist(p,g)>138||dist(p,g)<2||exchange||under126(p))return;
 const name=courseName286(g),short=name.length>30?name.slice(0,29)+'…':name;
 screenLabel(g,2.85,short,g.col,meters286(dist(p,g))+(g.quest286?' · Quest':' · GPS'),()=>openMap(g.id||''),145,true)
}
