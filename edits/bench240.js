const projects240=[
 {name:'Sort the scrap tray',step:'Salvage',min:26,src:'',qty:0,cost:0,out:'parts',pic:35,desc:'Clean and sort the workshop offcuts. One tray per household each day.',choice:['The fasteners look alike. How do you check the threads?','Use the gauge','Sort by color','A matching set, ready to reuse.','A mismatched thread catches. Try the gauge.']},
 {name:'Vehicle repair kit',step:'Assemble',min:48,src:'parts',qty:2,cost:6,out:'kit',pic:34,desc:'Pack matching tools and fittings for roadside repairs. Includes a $6 case.',choice:['The lid won’t sit flat. What needs checking?','Reseat the insert','Force the latch','The tools sit flush in the case.','A socket is sticking out. Repack the insert.']},
 {name:'Strip a repair kit',step:'Dismantle',min:22,src:'kit',qty:1,cost:0,out:'parts',pic:35,desc:'Recover two spare parts from one kit. The case cannot be reused.',choice:['The two socket sets have different markings.','Separate the sets','Mix both sets','Both sets are complete.','The sizes don’t match. Sort them by marking.']},
 {name:'Build a bookcase',step:'Joinery',min:86,src:'parts',qty:2,cost:19,out:'shelf',desc:'Fit shelves to a one-tile frame. Includes $19 for the precut boards.',choice:['The frame rocks on a flat surface. Check the fit before fastening the back.','Square the corners','Tighten one side','The diagonals match. The frame is square.','The frame is skewed. Square it before tightening.']}
];
const woods240=[['Honey oak','#b37d47'],['Walnut','#71483c'],['Sage','#637d6a'],['Marine','#416780']];
const material240=k=>(G.inv[k]||0)+(G.carry.shelf[k]||0);
function issue240(f,t){
 if(!atShelf()||!G.room.fs.includes(f)||f.k!=='bench'||f.condition<=0)return 'Use a working bench at home.';
 if(t===projects240[0]&&G.cool.tray240===G.day)return 'Scrap tray empty until '+short227(G.day+1)+'.';
 if(t.qty>material240(t.src))return 'Need '+(t.qty-material240(t.src))+' more '+(t.src==='kit'?'repair kit':'spare part'+(t.qty-material240(t.src)===1?'':'s'))+'.';
 if(t.out==='shelf'&&G.room.stock.length>=90)return 'Make room in furniture storage.';
 if(G.cash<t.cost)return 'Need '+money(t.cost-G.cash)+' more for materials.';
 return ''
}
const time240=(f,t)=>Math.round(t.min*(1-Math.min(.39,.023*p.skills.mechanic+.065*f.upgrade))*(1+handEffort120(p)*.32+(100-f.condition)*.002));
const benchLabel240=i=>['1 spare part','1 repair kit','2 spare parts','1 bookcase'][i];
V.bench240=o=>{
 const f=o.f,k=o.project||0,t=projects240[k],duration=time240(f,t),issue=issue240(f,t),wood=woods240[o.finish||0];
 const title=`<div class="benchStock240">${['parts','kit'].map(key=>`<div><b>${material240(key)}</b>${key==='kit'?'Repair kits':'Spare parts'}</div>`).join('')}<div><b>${Math.floor(f.condition)}%</b>Condition</div></div>`;
 const pick=projects240.map((v,i)=>`<button aria-pressed="${i===k}" ${action(()=>{o.project=i;redraw(true)})}>${ic(['tool','car','box','book'][i],18)}${v.step}</button>`).join('');
 const tones=k!==3?'':`<div class="finish240"><span>${wood[0]}</span>${woods240.map(([name,color],i)=>`<button aria-pressed="${color===wood[1]}" aria-label="${name}" style="--tone:${color}" ${action(()=>{o.finish=i;redraw(true)})}>${color===wood[1]?ic('check',15):''}</button>`).join('')}</div>`;
 const image=k!==3?image214(t.pic):`<div class="boards240" style="--tone:${wood[1]}"><i></i><i></i><i></i></div>`;
 const output=t.out==='shelf'?'Build & Buy · Storage':'Bag or home shelf';
 const input=t.qty?`${t.qty} ${t.src==='kit'?'repair kit':'spare parts'}${t.cost?' + '+money(t.cost):''}`:'Today’s scrap';
 const body=`${title}<small>Bag and home shelves · ${money(G.cash)} cash</small><div class="pick240">${pick}</div><div class="foodHero239">${image}<div><small>${t.step} · ${spanLabel(duration/60)}</small><strong>${t.name}</strong></div></div>${tones}<p>${t.desc}</p><div class="benchBill240"><div>Materials<b>${input}</b></div><div>Result<b>${benchLabel240(k)}</b></div><div>Store in<b>${output}</b></div></div>${issue?`<p class="gold">${issue}</p>`:''}<div class="actions">${btn('Supplies',()=>openMap('service'),'small',false,'pin')}${G.room.stock.length?btn('Stored furniture',()=>{openBuild();build.tab='stock';redraw()},'small',!!p.q.length,'build'):''}</div>`;
 return panel('Workbench',short227(G.day,true)+' · Mechanical '+p.skills.mechanic.toFixed(1),body,btn('Back',back)+btn('Start · '+duration+' min',()=>start240(f,k,wood[1]),'primary grow',!!issue||!!p.q.length,'tool'),'narrow bench240','tool')
};
function question240(list,right){
 const [detail,a,b,c,d]=list;
 return {detail,choice:right?[b,a]:[a,b],replies:right?[d,c]:[c,d],right}
}
function start240(f,k,color){
 const t=projects240[k],problem=issue240(f,t);if(problem||p.q.length)return toast(problem||'Finish your current activity first.');
 const h=time240(f,t)/60,subject=p;
 const v={...question240(t.choice,mix69(G.seed,G.day,k,240)%2),category:'solo',title:t.name,speaker:'Workbench · '+t.step,parts:['Set out tools',t.step,'Check the fit'],motions:['packUp','packUp','packUp'],bench240:{k,color},seconds:cl(5+h*4.4,6,12)};
 guardTime(h,()=>livedStep('packUp',t.name,h,t.cost,f,v,()=>{
  if(p!==subject)return;
  const reason=issue240(f,t);if(reason)return toast(reason);
  const good=v.answer===v.right;
  skill('mechanic',good?.28+h*.29:.09);changeNeed({fun:good?14:3,hygiene:-Math.round(5+5*h)});
  if(G.flags.accidents)f.condition=Math.max(0,f.condition-(1+h)/(1+f.upgrade));
  saveTimer=38;hudTimer=0;
  if(!good)return banner('Needs rework','Materials kept · '+v.replies[v.answer],3200);
  if(t.cost)spend(t.cost,t.name);
  if(!t.src)G.cool.tray240=G.day;
  else{
   const count=Math.min(t.qty,G.inv[t.src]||0);
   if(count)take(t.src,count);
   if(count<t.qty)G.carry.shelf[t.src]-=t.qty-count
  }
  if(t.out==='shelf')G.room.stock.push({k:'shelf',r:0,col:color,condition:100,upgrade:0});
  else addItem(t.out,k===2?2:1);
  Sound.play('action');banner('Project complete',benchLabel240(k)+(k===3?' · Place from Build & Buy storage':''))
 }))
}
function worktop240(f,pos,location){
 const a=f.r*PI/2,q=p?.q?.[0],w=!location&&q?.elapsed&&q.station===f&&q.live?.bench240;
 box(0,.838,0,1.77,.018,.815,'#324c50');box(-.04,.841,-.399,1.79,.128,.067,'#37414d');
 for(let i=0;i<14;i++)box(-.8+i*.119,.86,-.295,.009,.004,i%4?.073:.124,'#b5c9be');
 const at=(x,z,scale)=>tr(pos.x+x*cos(a)-z*sin(a),pos.z+x*sin(a)+z*cos(a),a,.863,scale);
 at(-.536,-.041,.348);boxKit239(!!w);
 if(w?.k===3){
  at(.27,.083,.77);
  for(let i=0;i<3;i++)box(.06*i,.056*i,0,1,.051,.41,w.color);
  for(let i=0;i<5;i++)cylinder(.06*i,.18,.086,.016,.041,'#ebb35f',6)
 }else{
  at(.355,.132,.456);if(w?.k===1&&q.elapsed/q.total>.71)boxKit239();else stock239(35)
 }
 tr(pos.x,pos.z,a)
}
