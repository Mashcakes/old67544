// Trust, compatibility and recurring encounters can change a relationship
// between two residents without the player having to mediate it.
function independentBond(a,b,r){
 if(G.house.includes(a.id)||G.house.includes(b.id)||guarded(a,b)||r.bondDay===G.day||unavailable(a)||unavailable(b))return;
 r.bondDay=G.day;
 if(couple(r)){
  if(r.tension>46||r.trust<15){r.status='Ex';r.love=0;r.giveSpace=now()+120;for(let who of [a,b])moodlet('sad','We went our separate ways.',20,60,who,true)}
  else if(r.trust>=45){r.love=cl(r.love+4,0,100);r.memories=(r.memories||0)+1}
  return
 }
 if(r.trust<34||r.tension>=18||!compatible(a,b)||a.f.age<18||b.f.age<18||!a.f.likes.some(t=>b.f.likes.includes(t))||r.giveSpace>now()||exclusiveElsewhere(a,b)||exclusiveElsewhere(b,a))return;
 if(G.plans.some(m=>planActive(m)&&m.romantic&&(m.id===a.id||m.id===b.id)))return;
 if([a,b].some(x=>{let pair=G.rels[[p.id,x.id].sort().join(':')];return pair&&(pair.love>10||pair.attraction>8)&&now()-pair.last<48}))return;
 let spark=cl(.28+(a.f.personality[1]+b.f.personality[1])*.02-Math.max(0,abs(a.f.age-b.f.age)-9)*.019,.04,.64);
 if(Math.random()>spark)return;
 r.attraction=cl((r.attraction||0)+8,0,100);r.love=cl((r.love||0)+6,0,100);r.last=now();
 if(r.attraction<24)return;
 r.status='Dating';r.dates++;r.memories=(r.memories||0)+1;
 for(let [who,partner] of [[a,b],[b,a]]){
  moodlet('affectionate','Started dating '+partner.f.name+'.',16,59,who,true);
  if(relation(who.id).met&&relation(who.id).trust>30){msg(who.f.name,'I wanted you to hear it from me. '+partner.f.name+' and I are seeing each other.');break}
 }
}
function residentPartner(a){return people().find(b=>b!==a&&b!==p&&couple(G.rels[[a.id,b.id].sort().join(':')]||{}))}
function socialStatus(a,r){
 let match=residentPartner(a);if(r.met&&match)return 'Seeing '+match.f.name;
 if(r.justFriends)return 'Friends only';if(guarded(a))return 'Professional relationship';if(r.giveSpace>now())return 'Needs some space';
 if(isOnDuty(a))return 'Busy right now';if(a.bio.battery<23)return 'Taking a break';if(a.ward)return 'Recovering';
 return r.started||r.met?'Available to talk':'Not introduced'
}
function personalGreeting(a,r){
 if(!r?.met||a.id==='vance')return '';
 if(a.incident&&a.bio.stress>20)return 'Someone took my bag earlier. Can we sit down for a minute?';
 if(r.topic==='missed')return 'Hey. I waited for you last time. Is everything all right?';
 if(r.trust>36&&G.uni?.roomie===a.id&&holdsKey('juniper')&&p.lot==='juniper')return 'There’s food in the fridge. Hungry? We can cook something together.';
 if(r.trust>28&&p.bio.battery<30)return 'Need some quiet? We don’t have to talk.';
 if(r.trust>30&&a.bio.battery<30)return 'I’m all talked out today, but it’s good to see you.';
 if(DEF[a.id]?.student&&G.uni?.team&&a.where===G.uni.team)return G.uni.lastGame?'That match was close. How are you feeling about the next one?':'Want to warm up together?';
 return ''
}
function makeAmends(a,r,o){
 r.tension=cl(r.tension-7,0,100);r.topic='';r.asked=now()+4;changeRel(a,3);r.nextHello=now()+2;
 o.line='I appreciate the apology. Please let me know ahead of time next time.';o.feedback='Talked it through';advance(.12);redraw(true)
}
function residentBudget(a,d,studying){
 if(!d)return;
 // Students supplement their maintenance allowance with weekend hours.
 const cost=localPrice(d.home),wages=d.student?schoolDay()?47:95:Math.round(rnd(88,169)+a.skills.social*2);
 const spend=Math.round((d.student?29:52)*cost);
 if(!d.student||!schoolDay())a.purse+=wages;else{a.purse+=wages;skill(programs[d.major][0],.24,a)}
 a.purse=cl(a.purse-spend,0,50000);
 if(a.purse<18){stress(7,a);moodlet('worried','Money is tight. I’ll suggest something free.',10,42,a)}
 if(a.bio.load>70&&studying)stress(3,a)
}
function refreshResident(a,h,sleep){
 const b=a.bio;if(!G.flags.biology)return;
 b.load=cl(b.load+(sleep?-10:['court','pitch'].includes(a.where)?8:-1.4)*h,0,100);
 b.injury=cl(b.injury-h*(sleep?1.8:.52),0,100);b.nutrition=cl(b.nutrition-h*(sleep?.48:.93),0,100);
 if(b.ill>0)b.ill=Math.max(0,b.ill-h*(sleep?1.5:1));
 if(sleep){a.hp=Math.min(100,a.hp+1.5*h);b.sore=Math.max(0,b.sore-h)}
 if(a.incident&&now()>(a.incidentAt||0)+24)a.incident=0
}
function chooseAdmirer(a,r){
 const x=a.f.personality[1],shared=a.f.likes.some(k=>p.f.likes.includes(k)),close=r.trust>=23;
 if(!interested(a,r))return false;
 if(!r.met&&(!sociableHere()||x<6||Math.abs(a.f.age-p.f.age)>19))return false;
 const spark=chemistry(a,r);
 return spark>=(close?40:r.met?46:52)&&Math.random()<cl(.09+(x*.026)+(r.met?.15:0)+(shared?.11:0)+(r.love>5?.23:0),.08,.86)
}