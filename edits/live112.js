// The conversation and its deadline belong to the scene, not the overlay.
function choices112(s){
 const who=s.actor,r=streetRisk(s.area),words=incidentWords(s),other=bystander112(s,r);
 const rows=[['9','Call for help',()=>respondTarget('report')],['8',s.driverCar?'End encounter':'Move away',()=>respondTarget('leave')]];
 if(!s.speaking112)rows.unshift(['v',words[2],()=>{
  if(s!==scene||!deciding()||s.speaking112)return;
  s.speaking112=worldTime+1.51;s.age=Math.min(s.age,11.12);who.react='listen';who.reactUntil=worldTime+1.54;
  if(!car()){p.a=angle(p,who);useHands('boundary',1.52)}hudTimer=0
 }]);
 if(other&&other[2])rows.push(other);
 if(s.style!=='shove'&&!biasIncident(s))rows.push(['g',s.style==='surrenderRide'?'Give up car':s.style==='grab'?'Let go':s.style==='cargo'?'Give up goods':'Hand over '+money(Math.min(s.loss||0,G.cash)),()=>respondTarget('give')]);
 return rows
}
function talkTime112(s){
 if(!s.speaking112)return false;
 if(worldTime>=s.speaking112)respondTarget('talk');
 return true
}
function renderDecision(){
 const s=scene,box=$('incoming');if(!deciding())return;
 const words=incidentWords(s),car=!!s.driverCar,talk=!!s.speaking112;
 const quote=talk?(s.style==='grab'?'Please let go. I’m leaving.':s.style==='shove'||biasIncident(s)?'Stop. I need you to back up.':car?'I hear you. Let’s stay calm.':'Let’s take a moment. We can talk about this.'):words[1]+(s.style==='surrenderRide'?' They may take the car if you stay.':'');
 const rows=choices112(s),stamp=rows.map(t=>t[0]+t[1]).join('/');
 if(box.hidden||lastHello!==s||box.reply112!==stamp){
  lastHello=s;box.reply112=stamp;box.hidden=false;box.className='glass in-danger exchange112';
  box.innerHTML=`${portrait(s.actor)}<div class="grow"><header><b>${talk?'You':esc(s.kind)}</b><small>${esc(s.area)}</small></header><p>${esc(quote)}</p><div class="answers112">${rows.map(([key,label])=>`<button class="reply" data-key="${key}">${touchMode()?'':'<kbd>'+keyHint(key)+'</kbd>'}${esc(label)}</button>`).join('')}</div></div><i></i>`
 }
 box.lastElementChild.style.width=cl((13-s.age)/13*100,0,100)+'%'
}
function counterScene112(l,key,amount){
 if(!l||p.lot!==l.id||G.cool[key]===G.day||G.heat||scene||G.task||p.q.length||exchange||G.rideJob||inFacility())return;
 const station=closestFixture(['till','counter','desk']);if(!station)return toast('There is no staffed register here.');
 const staff=guests.find(a=>!a.gone&&!a.down&&a.role==='Staff'),agrees=staff&&Math.random()<.41;
 if(!staff)return toast('No one is working the register right now.');
 const v={counter112:true,category:'service',speaker:staff?shortName(staff):'Front desk',title:'At the register',seconds:9,parts:['Approach the counter','At the register','Leave the counter'],motions:['notes','listen','boundary'],detail:'“You’re making me nervous. What do you want?”',choice:['Walk away','Demand cash'],replies:['“Okay. Take care.”',agrees?'“Here. Just leave, please.”':'“No. I’m calling for help.”']};
 if(rate>1)rate=1;
 livedStep('speaking',v.title,.04,0,station,v,()=>{
  if(v.answer!==1||p.lot!==l.id||G.cool[key]===G.day)return;
  G.cool[key]=G.day;
  const take=staff&&!staff.down&&!staff.gone&&agrees?Math.max(1,Math.round(amount*rnd(.27,.89))):0;
  if(take){const paid=pay(take,l.n,false);G.stat.stores++;banner('The clerk steps back','Cash taken · '+money(paid))}else banner('Register stays closed','You leave empty-handed.');
  stress(take?15:9);changeHeat(take?3:2,take?'Store robbery':'Attempted robbery',{victim:staff||undefined,place:l.id});saveTimer=39
 })
}
function counterAnswer112(q,n){
 const v=q.live;if(v.answered112)return;v.answered112=true;
 if(n!==1){v.motions[2]='wave';return}
 for(const a of guests){if(a.down||a.gone||dist(a,p)>8)continue;
  a.react=a===v.staff?'boundary':'listen';a.reactUntil=worldTime+4.2;a.a=angle(a,p);a.pause=worldTime+3.6;
  if(a===v.staff)a.shout=v.replies[1]
 }
 v.motions[1]='speaking';v.motions[2]='notes'
}