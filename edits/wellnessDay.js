const careLink=()=>tile('heart','Self-care','Daily routine, body care & supplies',()=>show('health',{tab:'daily'}));
const hobbyLink=()=>tile('star','Interests','Local activities & favorite pastimes',()=>show('interests'));
function returnMemberItems(id){
 const kit=bagLocations(),other=kit.away[id];if(!other)return;
 for(const [k,n] of Object.entries(other.items))kit.shelf[k]=(kit.shelf[k]||0)+n;delete kit.away[id]
}
const careFixture=k=>closestFixture(careGoods[k][5]);
const canUseCare=k=>!!(G.inv[k]&&(!careGoods[k][5].length||careFixture(k))&&!p.ride&&!inSurf()&&!G.heat&&!p.q.length&&!G.access?.forced);
function useCareGood(k){
 const [name,,,anim,mins,,effects]=careGoods[k];if(!canUseCare(k))return current()?.id==='bag'?show('health',{tab:'daily'}):toast('Check your supplies and visit a suitable space.');
 const station=careFixture(k),kind=k==='lotion'?'moisturize':k==='conditioner'?station?.prop==='stylist'?'vanity':station.k:anim;
 perform(kind,name,mins/60,0,()=>{
  if(!take(k))return;
  changeNeed(effects);if(k==='compress'||k==='soak')p.bio.sore=Math.max(0,p.bio.sore-2.8);
  if(k==='conditioner')p.bio.wet=0;
  const enjoys=p.f.likes.includes('Wellness')||p.f.personality[0]>=7;
  stress(enjoys?-8:-4);advance(mins/60);moodlet('calm',name+' · A moment for myself.',enjoys?5:2,28);
  G.cool['care_'+k+'_'+p.id]=G.day;toast(name+' · finished','var(--green)');saveTimer=39
 },station)
}
function careSuggestion(){
 const f=p.f;
 if(periodToday(p))return ['compress','Period comfort','Warmth, a restful seat and your personal kit.'];
 if(cyclePaused(p))return ['soak','A little quiet time','Take the weight off your feet.'];
 if(p.bio.sore>1||heelGain(f)>3)return ['soak','Tired feet','Take a seated break after exercise or a long walk.'];
 if(p.need.hygiene<51)return ['deodorant','Refresh on the go','A quick freshen-up helps until your next shower.'];
 if(f.faceRate!=='off'&&f.shadow<21)return ['balm','After shaving','Take a moment at a mirror or sink.'];
 if([2,6,7,12,13,16,18,19,20,23,24,25,28,29].includes(f.hair))return ['conditioner','Hair care','Your hairstyle can take a little extra time in the shower.'];
 if(f.likes.includes('Fashion')||f.trait==='artist')return ['nails','Creative detail','Take some time to care for your nails.'];
 return f.personality[0]>=6?['cleanser','Daily face care','Start your day at a sink or vanity.']:['lotion','Slow down','An easy reset after a shower.']
}
function careRoutinePage(){
 const [k,reason,note]=careSuggestion(),atSpa=L[p.lot]?.desk==='spa'&&counterOpen(L[p.lot]),sink=closestFixture(['sink','vanity']),shower=closestFixture(['shower','shower2']);
 const choices=Object.keys(careGoods).sort((a,b)=>Number(b===k)-Number(a===k)||Number(!!G.inv[b])-Number(!!G.inv[a]));
 const rows=choices.map(id=>{
  const [n,,desc]=careGoods[id],count=G.inv[id]||0,stored=G.carry.shelf[id],here=canUseCare(id),ready=careFixture(id)||!careGoods[id][5].length,used=G.cool['care_'+id+'_'+p.id]===G.day;
  const buy=atPharmacy()?btn('Buy',()=>show('shop',{id:'clinic',branch:p.lot}),'small'):btn('Order',()=>show('orders',{store:'chemist',pick:id}),'small');
  const act=count?ready?btn('Use',()=>useCareGood(id),'small',!here):btn(atShelf()?'Furnish':'Home',()=>atShelf()?openBuild():openMap(homeId()),'small',false,atShelf()?'build':'pin'):stored?btn('Shelf',()=>show('shelves'),'small'):buy;
  return `<div class="listrow"><div><b>${n} ${count?'× '+count:''}</b>${used?' <small class="good">Done today</small>':''}<br><small>${desc}${!count&&stored?' · '+stored+' on shelf':''}</small></div>${act}</div>`
 }).join('');
 return `<div class="circle-card routine-suggestion"><div class="between">${ic('spark',24)}${tag('Suggested','gold')}</div><strong>${reason}</strong><p>${note}</p></div><div class="actions">${sink?btn('Brush teeth',()=>getReady(sink,true),'small'):''}${shower?btn('Shower',()=>queueFurn(roomFurniture().indexOf(shower)),'small'):''}${btn('Grooming',()=>show('groom'),'small',false,'shirt')}${btn('Personal kit',()=>replace('health',{tab:'kit'}),'small',false,'bag')}</div>`+
 (atSpa?tile('calm','Relaxation session','45 min · $30 · includes products',()=>perform('footRest','Spa session',.75,30,()=>{if(!spend(30,'Spa session'))return;advance(.75);stress(-21);changeNeed({comfort:42,hygiene:18});moodlet('calm','Time at Salt & Willow.',5,42)},closestFixture(['stylist','sofa'])),'',G.cash<30):'')+`<h3>Body care</h3><small>One product per use. Suggestions reflect your routine and preferences. All options are open to everyone.</small>${rows}<div class="actions">${btn('Find spa',()=>openMap('wellness'),'small',false,'pin')}${btn('View orders',()=>show('orders',{tab:'track'}),'small',false,'box')}</div>`
}
// Reuse existing actual venues and the shared cancellable activity queue.
const pastime={
 Cars:['service','Garage workshop','mechanic','garageWork',16],Music:['airwave','Listening session','art','listenMusic',0],Art:['museo','Life drawing','art','sketch',9],Cooking:['bistro','Kitchen workshop','cooking','stove',18],Sports:['gym','Circuit class','body','exercise',12],Nature:['park','Outdoor breathing','body','breathe',0],Books:['fieldCafe','Readers’ circle','logic','study',5],Fashion:['atelier','Design studio','art','sketch',11],Travel:['pier','Harbor photo walk','art','photo',0],Games:['arcade','Puzzle club','logic','notes',7],Dance:['lyric','Dance class','body','dance',10],Gardening:['growers','Garden workshop','cleaning','garden',4],Photography:['lens','Portrait workshop','art','photo',12],Volunteering:['clinic','Organize donations','social','parcel',0],Theater:['theater','Scene rehearsal','social','speaking',8],Wellness:['wellness','Mindful breathing','body','breathe',6]
};
const pastimeHere=l=>l?.entry?counterOpen(l):!!l&&!p.lot&&!p.ride&&distanceToLot(p,l)<12&&serviceOpen(l);
const practiceKey=k=>'hobby_'+p.id+'_'+k;
function enjoyPastime(key){
 const [id,label,k,animation,price]=pastime[key],l=L[id];if(!pastimeHere(l)||G.cool[practiceKey(key)]===G.day||!canTravel()||p.ride)return;
 const favorite=p.f.likes.includes(key),tried=G.cool[practiceKey(key)],fresh=!tried||G.day-tried>3;
 guardTime(.75,()=>perform(animation,label,.75,price,()=>{
  if(!pastimeHere(l)||G.cool[practiceKey(key)]===G.day||price&&!spend(price,label))return;
  const bonus=fresh?(trait('explorer')?16:p.f.novelty):0,active=['exercise','dance'].includes(animation),quiet=['breathe','study','photo','sketch'].includes(animation);
  skill(k,.34+(favorite?.16:0)+bonus*.01);G.cool[practiceKey(key)]=G.day;
  changeNeed({fun:17+(favorite?17:0)+bonus,energy:active?-10:-3,water:active?-8:0,food:key==='Cooking'?20:0,social:quiet?0:14});
  if(active){p.bio.load=cl(p.bio.load+9,0,100);p.bio.fitness=cl(p.bio.fitness+2,0,100)}
  const peer=people().find(a=>a!==p&&a.f.likes.includes(key)&&nearby(a,12)&&!unavailable(a)&&!silenced(a)&&!relation(a.id).muted&&!(relation(a.id).giveSpace>now()));
  if(peer){changeRel(peer,6);if(!relation(peer.id).known.includes(key))relation(peer.id).known.push(key)}
  if(quiet)p.bio.battery=cl(p.bio.battery+12,0,100);stress(favorite?-14:-6);advance(.75);
  moodlet(quiet?'calm':active?'energized':'inspired',label+' at '+l.n+'.',favorite?7:4,favorite?51:34,p,true);toast(label+' · '+SKILLS[k]+(peer?' · Met '+shortName(peer):''),'var(--green)')
 }))
}
V.interests=o=>{
 const list=interests.filter(k=>pastime[k]),likes=p.f.likes,selected=o.mode==='favorites',local=o.local;
 const rank=k=>Number(local===pastime[k][0])*10+Number(pastimeHere(L[pastime[k][0]]))*4+Number(likes.includes(k))*2;
 const cards=list.sort((a,b)=>rank(b)-rank(a)).map(k=>{
  const [id,name,sk,,cost]=pastime[k],l=L[id],h=likes.includes(k),here=pastimeHere(l),done=G.cool[practiceKey(k)]===G.day;
  return `<div class="hobby-row" data-find="${esc(foldText(k+' '+name+' '+l.n+' '+SKILLS[sk]))}"><button aria-label="${h?'Remove':'Add'} ${k}" aria-pressed="${h}" ${action(()=>{if(h)p.f.likes=likes.filter(v=>v!==k);else if(likes.length<3)likes.push(k);else return toast('Pick up to three. Remove a favorite first.');saveTimer=38;redraw(true)})}>${ic('heart',17)}</button><div><b>${k}</b><small>${name} · ${SKILLS[sk]}<br>${esc(l.n)} · ${cost?money(cost):'Free'}</small></div>${selected?'':done?tag('Done','good'):here?btn('Start',()=>enjoyPastime(k),'small',p.ride||G.cash<cost||!canTravel()):btn('Map',()=>openMap(id),'small',false,'pin')}</div>`
 }).join('');
 return panel('Interests','Favorites · '+likes.length+'/3',tabs({browse:'Things to do',favorites:'Edit favorites'},o.mode||'browse',v=>{o.mode=v;redraw()})+`<p>${selected?'Choose up to three interests. They shape what you enjoy and who you connect with.':'Visit a venue during opening hours. Activities take 45 minutes and can be done daily. Tap a heart to mark a favorite.'}</p>`+directoryBar(o,'Search interests or venues')+cards,btn('Back',back)+btn('Skills',()=>show('life',{tab:'skills'}),'primary',false,'star'),'narrow','heart')
};
const dateKey=a=>'lastOut_'+p.id+'_'+a.id;
const repeatLocation=(id,a)=>G.cool[dateKey(a)]===1+Object.keys(outings).indexOf(id);
function outingTaste(id,a){return repeatLocation(id,a)?4-(a.f.novelty??5):['lyric','arcade','sol'].includes(id)?(a.f.personality[1]-5)*.66:['glasshouse','pier','beach','fieldCafe'].includes(id)?(5-a.f.personality[1])*.52:0}
function dateClue(id,a){
 const r=relation(a.id);if(!r.met||r.trust<12)return '';
 const like=outingInterests[id],hint=repeatLocation(id,a)?a.f.novelty>6?'I’d love to try somewhere different.':'It’s nice to have a familiar spot.':r.known.includes(like)?'I’m always up for '+like.toLowerCase()+'.':a.f.personality[1]<4?'Somewhere quiet would be nice.':a.f.novelty>=7?'Let’s try something new!':a.purse<15?'Let’s keep it low-cost.':'';
 return hint?`<p class="date-request">${esc(shortName(a))}: “${esc(hint)}”</p>`:''
}
function outingMemory(m,a,r,date,late,shared){
 const fit=outingTaste(m.place,a),like=outingInterests[m.place];
 if(!late){
  const bonus=(trait('host')&&['bistro','cafe','diner','airwave','lyric'].includes(m.place)?3:0)+fit;
  if(bonus)changeRel(a,bonus,date?bonus*.7:0);
  if(like&&a.f.likes.includes(like)&&!r.known.includes(like))r.known.push(like);
  if(shared&&pastime[like]){skill(pastime[like][2],.14);skill(pastime[like][2],.14,a)}
 }
 G.cool[dateKey(a)]=1+Object.keys(outings).indexOf(m.place)
}
function relationshipMoment(a,r,phone){
 if(phone||!r.met||r.muted||r.justFriends||r.giveSpace>now()||r.trust<18||!interested(a,r)||a.f.age<18||p.f.age<18)return '';
 const key='moments_'+p.id+'_'+a.id;
 return choice('Check in about dating',G.cool[key]>now()?'Give it a little time':'Preferences, pace & next steps',()=>show('paceTalk',{id:a.id}),G.cool[key]>now())
}
V.paceTalk=o=>{
 const a=G.people[o.id],r=relation(a.id),name=shortName(a),k='moments_'+p.id+'_'+a.id;
 const slow=a.f.pace==='slow'||a.f.personality[1]<4||a.bio.battery<45,fun=priorityOf(a.f)==='spark'||a.f.novelty>=7;
 const intro=slow?'I like spending time with you. I don’t want to rush things.':fun?'I’d like us to do something new together.':'I’d like to know where we both stand.';
 const reply=kind=>{
  if(!interested(a,r)||r.muted||r.justFriends||!nearby(a,10)||G.cool[k]>now())return back();
  perform('duet','Talk things through',.33,0,()=>{
   if(!interested(a,r)||!nearby(a,10))return;
   G.cool[k]=now()+36;let line;
   if(kind==='space'){r.giveSpace=r.nextHello=now()+24;cancelDates(a);line='Thanks for saying so. Let’s take a day to ourselves.';stress(-8)}
   else{
    const fits=kind==='listen'?slow:kind==='adventure'?fun:!slow&&!fun;
    r.respect=cl(r.respect+(fits?7:4),0,100);r.tension=cl(r.tension-6,0,100);changeRel(a,fits?6:3,fits?3:0);skill('social',.16);
    line=kind==='listen'?valueLine(a):kind==='adventure'?slow?'Let’s choose somewhere quiet, just the two of us.':'Sounds fun. Let’s pick a time that works for both of us.':valueLine(a);logMemory('Talked about what we want with '+name+'.','calm');stress(-6,a)
   }
   advance(.33);msg(a.f.name,line);toast(name+' · '+line,'var(--green)')
  },null,a)
 };
 return panel('Where we stand',esc(a.f.name)+' · 20 min',`<div class="speech">“${intro}”</div><div class="stack">${choice('Let’s go at your pace','Listen without making plans.',()=>reply('listen'))}${choice('We could try somewhere new','Leave the invitation open.',()=>reply('adventure'))}${choice('What matters to us?','Talk about priorities.',()=>reply('future'))}${choice('I need a day to myself','Pause contact and cancel upcoming dates.',()=>reply('space'))}</div>`,btn('Back',back,'fill'),'dialog','heart')
};
