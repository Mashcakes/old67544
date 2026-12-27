// Prefer the actual front step over a nearby shop's map coordinate. At the
// curb O still works. On the mat E also enters, instead of opening a listing.
function front560(){
 if(!G||!p||p.ride||p.lot||G.heat||G.rideJob)return null;
 const l=homeLot();if(!l?.entry||l.parent67)return null;
 const d=dist(p,l.entry);return d<8.85&&(d<2.35||clearLine(p,l.entry,.12))?l:null
}
function enter560(){const l=homeLot();if(l)enterLot(l.id)}
function entryKeys560(rows,l){
 const use=rows.find(v=>v[0]==='e');
 const mat=dist(p,l.entry)<2.35&&!G.rideJob&&!p.q.length;
 if(mat&&use&&['Home garage','Trash & recycling'].includes(use[1])){
  const k=use[1]==='Home garage'?'g':'r';if(!rows.some(v=>v[0]===k))use[0]=k
 }
 const direct=mat&&(!use||use[0]!=='e'||use[1]===l.n);
 if(direct){
  if(use?.[0]==='e')rows.splice(rows.indexOf(use),1);
  rows.unshift(['e','Enter home',enter560],['o','Enter home',enter560,{alias560:true}]);
 }else rows.splice(rows[0]?.[0]==='e'?1:0,0,['o','Enter home',enter560])
}
function floorKeys560(rows){
 // Don't show two different actions for V (a greeting and a staircase).
 // A social interaction can still be selected from its own nameplate.
 if(p.q.length||G.heat||inFacility()||dialogue||deciding()||G.access?.forced||inBay212())return;
 const up=rows.find(a=>a[2]===up246);
 if(up){
  for(let i=rows.length-1;i>=0;i--)if(rows[i]!==up&&rows[i][0]==='v'&&rows[i][1].startsWith('Talk to '))rows.splice(i,1);
  if(rows.find(a=>a[0]==='v')!==up)up[0]='@stairs560';
  if(rows.indexOf(up)>2)rows.splice(1,0,rows.splice(rows.indexOf(up),1)[0])
 }
 // E still uses the fixture beside you. Offer a route back to the
 // landing even when it is out of view, without taking over that key.
 if(L[p.lot]?.down246&&!rows.some(r=>r[2]===stairs67))rows.splice(up?3:2,0,['@down560','Downstairs',stairs67])
}
function pad560(rows,k,alt){
 const a=rows.find(r=>r[0]===k);
 return a?.[2]===enter560?'Enter':a?.[2]===up246?'Up':a?.[2]===stairs67?'Down':a?.[2]===exitLot?'Exit':alt
}
function markFlight560(){
 const l=L[p.lot];if(!l?.up67||p.q.length||!hasAccess(l)||G.heat||G.access?.forced||!opt.bubbles)return;
 screenLabel({x:-(l.wing246||1)*2.25,z:door.z+hall484},1.08,'↑ '+(l.level246+2)+'F','#ffd188','',up246,36)
}
function hit560(x,y){
 if(G.heat||G.rideJob||G.surrender||exchange||dialogue||deciding()||p.q.length&&!seat244())return false;
 if(!p.lot){
  const l=front560();if(!l||!clearLine(p,l.entry,.12))return false;
  const t=l.entry,b=project(t.x,lift126(t.x,t.z)+1.06,t.z);
  if(!b)return false;
  const s=CAM.scale/b.d;
  if(abs(x-b.x)>.72*s||abs(y-b.y)>1.08*s)return false;
  enter560();return true
 }
 const l=L[p.lot];if(!l?.floors246||inBay212()||G.access?.forced)return false;
 // Intersect the pick ray with each tread. Same tread run and rise as
 // flight527, including the return on the opposite side at the next floor.
 const {F,U,R,eye,scale}=CAM,dx=(x-W*.5)/scale,dy=(H*.5-y)/scale;
 const ray=F.map((v,i)=>v+U[i]*dy+R[i]*dx);
 if(abs(ray[1])<.001)return false;
 for(const dir of [1,-1]){
  const dest=stairDest484(l,dir);if(!dest||dir>0&&!hasAccess(l))continue;
  for(let i=1;i<=9;i++){
   const d=(dir*level527(i)-eye[1])/ray[1];if(d<=0)continue;
   if(abs(eye[2]+ray[2]*d-door.z-hall484)>.63)continue;
   if(abs(eye[0]+ray[0]*d+dir*(l.wing246||1)*(.525+.31*i))>.24)continue;
   climb246(dest.id);return true
  }
 }
 return false
}
