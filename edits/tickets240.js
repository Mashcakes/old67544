// The same order is on the clock-in sheet, in the kitchen / service bay
// and on the other side of a reload. An employer provides the materials.
const repairs240=[
 ['Loose cabinet door','The door drags on one side.','Inspect the hinges','Trim the door','You find two loose screws.','The hinge still shifts.'],
 ['Jammed drawer','A drawer catches near the back of the slide.','Check the runners','Plane the front','You find a bent runner.','It still binds at the back.'],
 ['Rattling toolkit','The customer hears a rattle when the case moves.','Check the insert','Change the handle','A divider is loose.','The loose divider still rattles.']
];
function order240(l,day=G.day){
 const kitchen=l.template==='diner';if(!kitchen&&l.id!=='paint')return;
 const seed=mix69(G.seed,day,240,l.id.charCodeAt(0)),ref='#'+(100+seed%900);
 const i=kitchen?[0,1,3,4,5,6,8,9][(seed>>>9)%8]:(seed>>>9)%repairs240.length;
 const name=kitchen?dishName239(i):repairs240[i][0],items=kitchen?recipes[i][1].map(k=>foodDefs[k]).join(' · '):'Intake · Service bench · Final check';
 return {ref,i,kitchen,name,items,pic:kitchen?dishPic239(i):34,seed}
}
function ticketPreview240(l){
 const v=order240(l);if(!v)return '';
 return `<div class="ticket240 dish239"><i>${image214(v.pic)}</i><div><small>${v.kitchen?'Kitchen ticket':'Work order'} ${v.ref} · ${short227(G.day)}</small><strong>${v.name}</strong><small>${v.items}</small></div></div>`
}
function setTicket240(s){
 const o=order240(L[s.site],s.day);if(!o)return;
 s.order240=o;s.calls??=[];
 // Reordering a technical choice must not silently change the grade.
 const keys=o.keys=s.brief?s.brief.targets.slice():[(o.seed>>1)&1,(o.seed>>2)&1,(o.seed>>3)&1];
 const job=(n,station,label,motion,q)=>{s.tasks[n]=[station,label,motion,q.detail,...q.choice,...q.replies]};
 if(o.kitchen){
  const ingredients=recipes[o.i][1],idx=(o.seed>>>5)%3;
  const good=foodDefs[ingredients[idx]],other=Object.keys(foodDefs).filter(k=>!ingredients.includes(k));
  job(0,'fridge','Prep · '+o.name,'packUp',question240([o.name+': '+ingredients.filter((_,n)=>n!==idx).map(k=>foodDefs[k].toLowerCase()).join(' and ')+' are ready. What’s missing?',good,foodDefs[other[(o.seed>>>3)%other.length]],'That matches the ticket.','The cook has to swap a tray.'],keys[0]));
  const t=ticket239(o.i);keys[1]=t.right;
  job(1,'stove',o.name,'stove',t);
  s.tasks.at(-1)[0]='table';
  if(s.career)s.ticket113.task[1]='Pass · '+o.name
 }else{
  job(1,'bench',o.name,'packUp',question240(repairs240[o.i].slice(1),keys[1]));
  s.tasks.at(-1)[0]='counter';s.tasks.at(-1)[2]='notes'
 }
 if(s.brief)s.brief.targets=keys
}
function ticketStep240(s){
 const o=s.order240,k=s.index;
 if(k===s.tasks.length-1){
  const miss=s.calls[1]!==o.keys[1],ahead=!!s.handled113;
  const extra=miss?(o.kitchen?'The plate needs a remake. The table is waiting.':'The first fix did not hold. The customer is waiting.'):(o.kitchen?'A server is ready to take the order.':'The part passes the check.');
  const best=miss?'Explain the delay':o.kitchen?'Check the table number':'Log the repair';
  const a=question240([extra,best,miss?'Promise it now':'Skip the checklist',miss?'They agree to wait.':'Handoff confirmed.',miss?'The rush leads to a complaint.':'A missing detail means more follow-up.'],o.keys[2]);
  s.tasks[k].splice(3,5,(s.career?(ahead?'Team ready. ':'Check the shift notes. '):'')+a.detail,...a.choice,...a.replies)
 }
}
function station240(s,v,f){
 const o=s.order240,k=s.index;
 v.speaker=o.ref+' · '+(k===2&&s.career?s.ticket113.person:k===1?o.name:s.tasks[k][1])+' · '+(k+1)+'/'+s.tasks.length;
 if(k===1&&s.calls[0]!==o.keys[0])v.detail=(o.kitchen?'Restocked late. ':'The estimate needs a review. ')+v.detail;
 if(o.kitchen&&k>0&&['stove','table','counter'].includes(f?.k))v.dish239=o.i;
 if(!o.kitchen&&k===1&&f?.k==='bench')v.bench240={k:1}
}
function closeTicket240(s){
 const o=s.order240;
 if(!o.kitchen||s.calls.length!==3||s.calls.some((v,i)=>v!==o.keys[i])||G.recipes.includes(o.i))return;
 G.recipes.push(o.i);wish('recipe');msg(L[s.site].n,'Ticket '+o.ref+' · '+o.name+' went down well! The recipe is in your kitchen book.')
}
