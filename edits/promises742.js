function pairAllowed742(a){
 if(!a||!knownActor(a)||p.f.age<18||a.f.age<18||!compatible(p,a)||!nearby(a,8)||p.ride||p.down||p.armed||G.heat||inFacility()||a.ride||a.noContact||unavailable(a)||isOnDuty(a))return false;
 const r=relation(a.id);return couple(r)&&!guarded(a)&&!r.muted&&!r.justFriends&&!(r.giveSpace>now())&&r.tension<=18&&r.trust>=45&&a.bio.stress<68&&p.bio.stress<75&&!a.bio.ill&&!p.bio.ill
}
function offered742(d,ask,phase){
 const {a,r}=d;if(d.phone||!pairAllowed742(a)||!mayFlirt(d)||phase===3)return false;
 const k='promise742_'+p.id+'_'+a.id;if(G.cool[k]>now())return false;
 const invite=(title,line,offer)=>{G.cool[k]=now()+60;return ask(title,line,[offer,['Not yet','say78:hold742'],['Change the subject','day']])};
 if(r.status==='Dating'&&G.day>(r.began742||r.since65||0)&&r.love>=70&&r.trust>=70&&r.tension<12&&a.bio.stress<60)return invite('A proposal','I love the ordinary days we spend together. Will you marry me?',['Yes, let’s get engaged','say78:propose']);
 if(r.status==='Engaged'&&G.day>(r.engaged742||0))return invite('Wedding plans','I’d love a small ceremony here. Want to exchange vows today?',['Talk about a wedding','say78:wedding']);
 if(r.status==='Married'&&G.flags.family&&!G.preg&&!G.children.length&&!G.postnatal&&a.f.family!=='no'&&p.f.family!=='no'&&r.love>=55&&r.trust>=60&&phase===1)return invite('Growing together','I’ve been thinking about becoming a parent. Can we talk about what we both want?',['Discuss our options','say78:family']);
 return false
}
function vows742(a){
 const r=relation(a.id),ready=()=>r.status==='Engaged'&&pairAllowed742(a)&&!p.q.length&&r.love>=55;
 if(!ready())return toast('Meet when you’re both free and comfortable.');
 const v={category:'family',speaker:shortName(a),title:'Our wedding',outdoors:!p.lot,seconds:9.5,parts:['Gather together','Exchange vows','Celebrate'],motions:['listen','duet','wave'],detail:'What will we promise each other?',choice:['Make time for us','Share the hard days'],replies:['Even when our calendars fill up.','We’ll look out for each other.']};
 livedStep('duet',v.title,3,250,null,v,()=>{
  if(!ready()||!spend(250,'Wedding celebration'))return;
  r.status='Married';r.wedding742=G.day;changeRel(a,18,20);recallMoment(a,'Our wedding');badge('For better or worse');
  for(const b of [p,a]){moodlet('affectionate','Just married!',24,95,b,true);logMemory('Married '+(b===p?a:p).f.name+' · '+v.choice[v.answer===1?1:0]+'.','affectionate',b)}
  saveTimer=39;banner('Just married',a.f.name+' & '+p.f.name)
 });
 if(p.q[0]?.live===v)p.q[0].partner=a.id
}
function together742(a){
 const r=relation(a.id);if(!pairAllowed742(a)||p.q.length)return toast('Meet when you’re both free.');
 if(r.together742===G.day)return toast('You already had some time together today.');
 const title=p.lot?'An hour together':'A walk together';
 perform(p.lot?'duet':'stroll',title,1,0,()=>{
  if(!couple(r)||r.together742===G.day)return;
  r.together742=G.day;r.tension=Math.max(0,r.tension-6);r.dates=(r.dates||0)+1;changeRel(a,4,5);
  for(const b of [p,a]){changeNeed({social:23,fun:16},b);stress(-7,b);logMemory(title+' · '+shortName(b===p?a:p),'affectionate',b)}
  advance(1);saveTimer=39;toast('Time together · '+shortName(a),'var(--green)')
 },null,a)
}
const partners742=()=>people().filter(a=>a!==p&&couple(crossedPaths65(a,p)||{})&&!related698(p,a)&&a.f.age>=18&&p.f.age>=18);
function daily742(){
 if(!G.flags.family)return;
 for(const a of partners742()){
  const r=relation(a.id);if(r.muted||r.justFriends||r.giveSpace>now()||a.noContact)continue;
  const years=G.diary227?.annual?365:28;
  if(r.status==='Married'&&r.wedding742>0&&G.day>r.wedding742&&(G.day-r.wedding742)%years===0){msg(a.f.name,'Happy anniversary. Could we set aside an hour just for us?');moodlet('affectionate','Our anniversary',16,62,p,true)}
  if(!G.flags.autonomy||!G.house.includes(a.id)||a.ward||a.down||detained(a)||!G.children.length||a.need.energy<41||a.bio.stress>75||r.tension>25)continue;
  const c=G.children.slice().sort((x,y)=>x.care-y.care)[0];if(c.care>=78)continue;
  c.care=Math.min(100,c.care+13);c.bond=Math.min(100,c.bond+3);changeNeed({energy:-5,social:8},a);skill('parenting',.11,a);logMemory('Shared the morning routine with '+c.name+'.','calm',a)
 }
}
function timeline742(){
 return partners742().map(a=>{
  const r=relation(a.id),line=[['Together',r.began742],['Engaged',r.engaged742],['Married',r.wedding742]].filter(v=>v[1]>0).map(([k,d])=>k+' · '+short227(d,true));
  const here=pairAllowed742(a);
  return `<section class="box"><div class="between"><b>${esc(a.f.name)}</b>${tag(r.status,'good')}</div><p>${line.join(' &nbsp; / &nbsp; ')||'Together'}<br>${r.dates||0} dates · ${r.together742===G.day?'Spent time together today':here?'Together here':'Meet in person to spend time together'}</p>${here?btn('Make time together',()=>together742(a),'small',r.together742===G.day||!!p.q.length,'heart'):''}${here&&r.status==='Engaged'?btn('Exchange vows · $250',()=>vows742(a),'small',purse607()<250||r.love<55,'heart'):''}</section>`
 }).join('')
}
function inspect742(quick){
 const list=partners742();return group371('Relationship milestones',list.length?list.map(a=>esc(shortName(a))+' · '+relation(a.id).status).join(' / '):'No current partner.',timeFact('Family care',G.preg?'Arrival · '+short227(G.preg.due):G.children.length+' children')+action371(btn('Household journal',()=>show('house',{tab:'family'}),'small',false,'heart'),...list.map(a=>quick('Reset daily plans · '+esc(shortName(a)),()=>{relation(a.id).together742=0;delete G.cool['promise742_'+p.id+'_'+a.id]},'clock'))))
}
