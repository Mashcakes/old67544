function assignRoommate(u){
 if(!u||u.room!=='juniper')return null;
 let a=G.people[u.roomie];
 if(!a||a.dead||G.house.includes(a.id)){
  const choices=residentDefs.filter(d=>d.home==='juniper'&&G.people[d.id]&&!G.people[d.id].dead&&!G.house.includes(d.id));
  if(!choices.length)return null;
  let d=choices[(G.seed+p.id.length)%choices.length];u.roomie=d.id;a=G.people[u.roomie]
 }
 return a
}
function sameRoom(d,w){
 if(!L[w]?.dorm)return true;
 if(!holdsKey(w))return d.home===w;
 return w==='juniper'&&assignRoommate(G.uni)?.id===d.id
}
function residenceLife(l){
 let u=G.uni;if(!u||!holdsKey(l.id))return '';
 const a=assignRoommate(u);
 if(!a)return '<p>Private room · quiet study space</p>';
 const home=a.lot==='juniper'&&!unavailable(a),trust=relation(a.id).trust;
 let state=home?'In the room':locationOf(a);
 const share=()=>{
  if(!spend(6,'Roommate supper'))return;
  u.dinner=G.day;changeRel(a,7);let r=relation(a.id);r.tension=cl(r.tension-7,0,100);r.memories++;skill('cooking',.27);socialCost(.5,a);
  for(let who of [a,p]){changeNeed({food:44,social:33,fun:8},who);who.bio.nutrition=cl(who.bio.nutrition+15,0,100);stress(-6,who)}
  moodlet('happy','Cooked with my roommate '+shortName(a)+'.',5,42,p,true);closeAll();advance(.5);toast('Shared supper with '+shortName(a)+'.','var(--green)')
 };
 return `<div class="listrow">${portrait(a)}<div class="grow"><b>${esc(a.f.name)}</b><br><small>Roommate · ${esc(state)}</small></div>${btn(home?'Chat':'Contact',()=>show(home?'talk':'contact',{id:a.id}),'small',false,'chat')}</div>${home?tile('food',u.dinner===G.day?'Shared a meal today':'Cook together',trust<0?'Talk things through first':'$6 · 30 min · share groceries',share,'',trust<0||G.cash<6||u.dinner===G.day||G.h<6.5||G.h>22.5):''}`
}
function moveIn(u,l){
 if(l.id==='mariner')u.roomie='';
 let a=assignRoommate(u);
 if(a){let r=relation(a.id);if(!r.roomIntro){r.roomIntro=true;r.met=true;r.nextHello=0;msg(a.f.name,'Hi, I’m your roommate at Juniper. The bed on the left is yours. We can cook together when we’re both back.')}}
 if(p.lot===l.id)syncNPCs(true)
}
function campusFloorPlan(ctx){
 const x=center(2),z=center(1);
 ctx.save();ctx.lineWidth=.55;
 for(let j of [1,2]){let y=center(j);ctx.fillStyle='#cebf9c88';ctx.fillRect(x-2,y-50,4,100);ctx.fillRect(x-48,y-2,96,4)}
 for(let l of campusLots){let b=l.bounds;if(b){ctx.fillStyle=l.dorm?'#714a40':'#2d475c';ctx.strokeStyle=l.col;ctx.fillRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d);ctx.strokeRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d);continue}
  const court=l.id==='court',w=court?28:36,d=court?16:22;
  ctx.fillStyle=court?'#46698a':'#478b61';ctx.fillRect(l.x-w/2,z-d/2,w,d);ctx.strokeStyle='#f8e7bc';ctx.lineWidth=.45;ctx.strokeRect(l.x-w/2,z-d/2,w,d);ctx.beginPath();ctx.moveTo(l.x,z-d/2);ctx.lineTo(l.x,z+d/2);ctx.stroke();ctx.beginPath();ctx.arc(l.x,z,3,0,TAU);ctx.stroke();
  for(let side of [-1,1])ctx.strokeRect(l.x+side*w/2,z-d*.22,-side*4,d*.44)
 }
 ctx.restore();
}
function campusCaptions(ctx,X,s){
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
 for(let l of campusLots){let q=l.bounds||l,[x,y]=X(q.x,q.z),text=l.dorm?l.n:l.id==='pitch'?'Soccer':l.id==='court'?'Basketball':l.short;
  if(!l.bounds)y+=42;
  ctx.font='800 '+cl(6.4*s,19,25)+'px Inter,Arial';let w=ctx.measureText(text).width+21;
  ctx.fillStyle='#121924ed';ctx.beginPath();ctx.roundRect(x-w/2,y-17,w,34,6);ctx.fill();ctx.fillStyle=mapPick===l?'#ffba83':'#fff6e6';ctx.fillText(text,x,y+.5)
 }
 ctx.restore()
}