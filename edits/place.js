function knockAt(l){
 let k='knock'+l.id;if(G.cool[k]>now()){toast('You already asked. Give them a little time.');return}
 G.cool[k]=now()+4;advance(.045);let ok=(G.h>=8&&G.h<20&&Math.random()<cl(.17+(G.rep||0)*.004+p.skills.social*.02,.04,.61));
 if(ok){enterLot(l.id,false,true);toast('The resident welcomes you in.','var(--green)');return}
 toast(pick(['No answer.','“Sorry, now is not a good time.”','“I’m not expecting visitors.”']));redraw(true)
}
function requestForce(l){
 confirmBox('Force entry?',l.n+' is '+(l.private?'private property':'closed')+'. You will be trespassing, owe '+money(l.private?260:170)+' for damage and face a police response.',()=>enterLot(l.id,true),'Force entry')
}
function branchActions(l){
 let t=l.template;
 if(t==='agency')return tile('job','Temporary office shift','2 hours · $85 · available once today',()=>{G.cool.tmp=G.day;simpleActivity('Filed client reports',0,2,{energy:-12,fun:-4},'focused','logic',()=>pay(85,'Office shift'))},'',G.cool.tmp===G.day)+tile('job','Employment desk','Review job openings',()=>show('work',{tab:'jobs'}));
 if(t==='north')return tile('sun','Lookout lounge','Enjoy the bay view · 30 min',()=>simpleActivity('Sunset over Palmera',0,.5,{fun:18,comfort:20},'calm'));
 if(t==='clinic')return tile('body','Walk-in appointment','Health check & recovery · $45',()=>{if(spend(45,'Urgent care')){p.hp=cl(p.hp+40,0,100);p.bio.injury=0;p.bio.ill=0;closeAll();advance(.5);toast('Feeling better.','var(--green)')}});
 if(['annex','warehouse','loft','residence'].includes(t))return '';
 return placeActions(t)
}
V.place=o=>{
 let l=L[o.id],inside=p.lot===l.id,open=serviceOpen(l),visitor=hasAccess(l),outdoor=!l.entry;
 let staff=people().filter(a=>a!==p&&!a.dead&&!a.down&&!a.ride&&(a.lot===l.id||!inside&&!a.lot&&distanceToLot(a,l)<6));
 let body=`<div class="between location-top">${tag(clock(G.h)+' · '+days[(G.day-1)%7])}<strong class="good">${money(G.cash)}</strong></div>`;
 if(!outdoor){
  body+=`<div class="venue ${!visitor?'closed':''}"><div class="between"><strong>${esc(hoursLabel(l))}</strong>${ic(l.private?'key':'clock',17)}</div>`;
  if(!inside){
   if(open)body+=`<div class="actions">${btn(l.id==='home'?'Enter apartment':'Walk inside',()=>enterLot(l.id),'primary fill',!!car()||!!G.heat||!!G.rideJob,'home')}</div>`;
   else{
    let wait=l.private?0:mod(l.hours[0]-G.h,24),canKnock=['residence','loft'].includes(l.template),locked=!!car()||!!G.heat||!!G.rideJob;
    body+=`<p>${l.private?'Access is restricted.':'The staff have gone home. Services resume at '+clock(l.hours[0])+'.'}</p><div class="flex">${canKnock?btn('Knock',()=>knockAt(l),'primary grow',locked||G.cool['knock'+l.id]>now(),'home'):''}${wait?btn('Wait until '+clock(l.hours[0]),()=>{advance(wait+.001);redraw()},'grow',locked||!!G.task?.time,'clock'):''}${btn('Force entry',()=>requestForce(l),'bad grow',locked,'tool')}</div>`
   }
  }else body+=`<div class="actions">${btn('All objects',()=>show('objects',{}),'grow',false,'home')}${btn('Leave building',exitLot,'grow',false,'exit')}</div>`;
  body+='</div>';
 }
 if(!inside&&car()&&!outdoor)body+='<p>Park and step out to go inside.</p>';
 if(open){body+=`<div class="stack">${l.extra?branchActions(l):placeActions(l.id)}</div>`}
 else if(inside){
  if(!visitor){let used=G.cool['illegal'+l.id]===G.day;body+=`<div class="note">Unauthorized entry. Staff services are unavailable.</div><div class="actions">${btn('Take valuables',()=>{G.cool['illegal'+l.id]=G.day;let v=int(rnd(35,140));pay(v,'Stolen valuables',false);changeHeat(1,'Burglary');closeAll();advance(.18)},'bad fill',used,'bag')}</div>`}
  else body+='<div class="note">You’re an invited guest. Use the room or talk to your host.</div>'
 }
 if(staff.length)body+=`<hr><h3>People here</h3><div class="flex">${staff.map(a=>btn(esc(a.f.name),()=>show('talk',{id:a.id,tab:'chat'}),'small',false,'chat')).join('')}</div>`;
 if(!car()&&(inside||outdoor)&&visitor)body+=`<div class="actions">${btn('Restroom',()=>simpleActivity('Freshened up',0,.15,{bladder:100,hygiene:15},'calm'),'small',false,'water')}${btn('Drink water',()=>simpleActivity('A drink of water',0,.05,{water:58,bladder:-8},'calm'),'small')}</div>`;
 return panel(esc(l.n),`${district(l.x,l.z)} · ${esc(l.desc)}`,body,btn('Back',back)+btn('Map',()=>openMap(o.id),'',false,'map'),'narrow',({home:'home',garage:'car',shop:'bag',life:'heart',work:'job',story:'flag',civic:'file'})[l.kind])
};