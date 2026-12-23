// Consumer rides have two back-seat positions. A friend's private car is
// the only ride with a choice of the front seat. The driver never moves.
function pickSeat454(type,v){return type==='lift'?v===1?1:0:v===-1?-1:1}
function rear454(c){
 if(c.hire71)return 1;
 const ride=G?.rideJob;
 if(ride&&ride.carId===c.id)return pickSeat454(ride.type,ride.seat454);
 if(G?.task?.partner351?.kind==='ride'&&G.task.ride===c.id&&final351(G.task)&&riderTypes351.has(c.type))return 1;
 return 0
}
function seatRow454(owner,locked=false){
 const lift=owner.type==='lift',s=pickSeat454(owner.type,owner.seat454),name=s===0?'Front passenger':s<0?'Rear left':'Rear right';
 const map=`<svg viewBox="0 0 34 40" aria-hidden="true"><rect x="3" y="1" width="28" height="38" rx="9" stroke="currentColor" opacity=".48" fill="none" stroke-width="1.5"/><path d="M7 10 Q17 6 27 10L26 6Q17 2 8 6Z" fill="currentColor" opacity=".36"/>${[-2,0,-1,1].map((k,i)=>`<rect x="${i%2?18:7}" y="${i<2?13:25}" width="9" height="9" rx="2.4" fill="currentColor" opacity="${s===k?1:k===-2?.39:.14}"/>`).join('')}</svg>`;
 const change=k=>{if(locked||exchange||owner.carId&&(G.rideJob!==owner||p.ride))return;owner.seat454=k;if(owner.carId)saveTimer=38;redraw(true)};
 const button=(k,n)=>`<button aria-pressed="${k===s}" aria-label="${k===0?'Front passenger':k>0?'Rear right':'Rear left'}" ${action(()=>change(k))}>${n}</button>`;
 return `<div class="seats454">${map}<span><b>${locked?name:lift?'Passenger seat':'Back seat'}</b><small>${s===0?'Beside driver':s===1?'Curb side':'Behind driver'}</small></span>${locked?'':`<div role="group" aria-label="Seat preference">${lift?button(0,'Front')+button(1,'Back'):button(-1,'Left')+button(1,'Right')}</div>`}</div>`
}
const rearZ454=cd=>cl(cd*.347,.785,1.026);
function anchor454(c,f,role,cz,back=role===1?rear454(c):0){
 const q=sitting62(c,f,role,cz);if(!back)return q;
 const {cd}=glass62(c);
 q.x=back*CAR[c.type].w*.218;q.z=cz+rearZ454(cd)-.238;
 return q
}
function bench454(c,w,cz,cd,trim){
 const r=cz+rearZ454(cd),side=rear454(c),f=c.hire71?G.people[c.hire71]?.f:G.rideJob?.carId===c.id?p.f:passenger351(c);
 const q=anchor454(c,f||{height:1},1,cz,side),hem=tint(trim,.68),high=Math.min(.532,CAR[c.type].h-q.hip-.292);
 box(0,q.hip-.12,r-.302,w*.789,.115,.569,trim);
 tapered(0,q.hip-.05,r,w*.799,high+.051,.123,w*.759,.143,trim,0,0,.036);
 for(const s of [-1,1]){
  const x=s*.218*w;
  for(const k of [-1,1])box(x+k*.075,q.hip+high,r+.037,.016,.093,.02,'#92989f');
  tapered(x,q.hip+high+.065,r+.062,.261,.147,.117,.248,.104,hem);
  box(x,q.hip+.067,r-.066,.353,high-.09,.021,hem);
  box(x*.472,q.hip-.027,r-.212,.048,.056,.071,'#972e39')
 }
}
function curbSpot454(c,side){
 const {cabZ,cd}=glass62(c),r=rearZ454(cd),x=CAR[c.type].w*.5;
 for(const [dx,dz] of [[.778,.086],[.72,.236],[.942,.193],[.69,-.033],[.884,.386]]){
  const q=localPoint(c,side*(x+dx),-cabZ-r-dz);
  if(canStand(q,.321))return q
 }
}
// Open the door next to the curb, even when the rider wants the far
// window. Close it before sliding over. Leaving reverses that sequence.
function latch454(e,t){
 if(!e.rear454||e.side===e.rear454)return t;
 return cl(e.kind==='drop'?(t-.35)/.65:t/.65,0,1)
}
function sill454(f,e,back){
 const {c,side,target}=e,{cabZ:cz,cd}=glass62(c),q=anchor454(c,f,1,cz,back);
 const u=cl(e.time/e.duration,0,1),progress=e.kind==='drop'?1-u:u,t=e.kind==='drop'?1-latch454(e,u):latch454(e,u);
 const turn=easeBody(portion(t,.32,.744)),sink=easeBody(portion(t,.214,.622)),travel=easeBody(portion(t,.292,.792));
 const across=back!==side,k=across?easeBody(portion(progress,.655,.956)):1,fold=sin(PI*turn),scale=mix(f.height,q.scale,sink);
 const reach=localPoint(c,mix(side*abs(q.x),q.x,k),-q.z-.037*fold+.068*sin(PI*k));
 const eye=mix(1.59*f.height+heelGain(f)*.01,q.eye,sink)-.115*sin(PI*sink)-.071*fold-.029*sin(PI*k);
 return {x:mix(target.x,reach.x,travel),z:mix(target.z,reach.z,travel),eye,yaw:c.a-side*(1-turn)*1.374+back*.145*sin(PI*k),scale,fold,seat:1,side,t,cz,sink,turn,travel,progress}
}