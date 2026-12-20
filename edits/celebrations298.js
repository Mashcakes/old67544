function hold297(h){
 if(!live297(h)||!here297(h))return 'Visit '+L[h.id].n+' during the event.';
 if(visited297(h))return 'Already attended.';
 if(h.end-G.h<.09)return 'The event is wrapping up.';
 return !canTravel()||p.q.length||G.surrender||p.armed||dialogue||G.accident||under126(p)?'Finish your current activity first.':''
}
// Advance to a new conversation only after the previous reply has played.
// A late arrival starts at the current act, not at the morning welcome.
function progress297(v,u){
 const s=v.fair297,h=occasion297(s.day,s.site),i=s.prompts[s.index];
 if(i==null||s.asked||u+.001<i.when)return;
 const quiet=h.style==='tribute',canShoot=ready292()&&handUnit().data.charge>=2&&net36().album.length<room121();
 const lines=[
  ['Welcome to '+h.title+'. Can you help us get started?', ['Greet the arrivals','Help set up'],['Great. Everyone starts here.','Thank you. That’s the last table ready.']],
  ['It’s time for the next part of the program. How would you like to join in?',h.choice,['There’s a place for you up front.','Come on over. We’re just getting started.']],
  ['How would you like to finish the day?', [canShoot?'Save a photo':'Thank the volunteers',quiet?'Stay for a quiet moment':'Join the finale'],['Thank you for coming today.',quiet?'We’ll leave a little time for reflection.':'Come closer. Here we go!']]
 ];
 if(i.act===2)s.canShoot=canShoot;
 [v.detail,v.choice,v.replies]=lines[i.act];v.speaker=h.parts[i.act];v.answer=null;v.reacted=null;v.next163=i.when;v.idle=0;s.asked=true
}
function reply297(v,n){
 const s=v.fair297,h=occasion297(s.day,s.site),i=s.prompts[s.index]?.act;if(i==null)return;
 s.selected[i]=n;s.index++;s.asked=false;v.next163=2;
 if(i===2&&n===0&&s.canShoot)v.replies[0]=photo298(h,s)?'Saved to your camera roll.':'Could not save a photo. Check your phone and storage.';
 const move=[['wave','clean'],['speaking',h.style==='tribute'?'listen':'dance'],[s.canShoot?'photo':'wave',h.style==='tribute'?'listen':'wave']][i][n];
 for(let j=0;j<3;j++)if(s.acts[j]===i)v.motions[j]=move
}
function attend297(h){
 const why=hold297(h);if(why)return toast(why);
 const duration=h.end-G.h,full=G.h<=h.at+.25,begin=cl((G.h-h.at)/(h.end-h.at),0,.999);
 const range=1-begin,acts=[0,1,2].map(i=>Math.min(2,Math.floor((begin+range*(i+.36)/3)*3)));
 const prompts=[];
 for(let act=0;act<3;act++){
  const when=((act+.47)/3-begin)/range;
  if(when>=0||act===2)prompts.push({act,when:cl(when,.08,.86)})
 }
 const s={day:h.day,site:h.id,acts,selected:[],prompts,index:0,asked:false,begin};
 const data={fair297:s,category:'community',outdoors:true,parts:acts.map(i=>h.parts[i]),motions:acts.map(i=>i===0?'wave':'listen'),speaker:h.title,seconds:Math.max(9,26*range),next163:2};
 const run=()=>{
  if(hold297(h))return;
  const stage=stage298(h);data.pos=stage;p.a=angle(p,stage);
  livedStep('listen',h.title,duration,0,null,data,()=>{
   if(!here297(h)||visited297(h))return;
   const b=book297();b.visits.push({day:h.day,site:h.id,who:p.id,full});b.visits=b.visits.slice(-48);
   const key=s.selected[1]===0?/grill|recipe|plate/i.test(h.choice[0])?'cooking':'art':'social';
   const amount=full?1:cl(range,.1,1);
   const meal=/supper|brunch|picnic|cookout|breakfast/i.test(h.parts.join(' '))&&begin<.67;
   skill(key,.32*amount);changeNeed({social:Math.round(23*amount),fun:Math.round(27*amount),energy:-Math.ceil(6*amount),food:meal?27:0});
   const memory=h.title+' at '+L[h.id].n+(s.selected[1]!=null?' · '+h.choice[s.selected[1]]:'');
   logMemory(memory,'happy');moodlet('happy',h.style==='tribute'?'A moment with the community.':'Celebrated '+h.name+' with the neighborhood.',5,30);
   for(const a of people())if(a!==p&&!a.lot&&!a.ride&&!a.gone&&!a.dead&&dist(a,L[h.id])<13&&relation(a.id).met){changeRel(a,full?4:2);recallMoment(a,h.title)}
   saveTimer=39;hudTimer=0;banner(h.name,full?'Full program · '+L[h.id].n:'Celebrated at '+L[h.id].n)
  })
 };
 guardTime(duration,run,key297(h))
}
const kits298=[['String lights','Warm bulbs with colored glass',10],['Festival flags','Cut paper pennants and lights',14],['Winter garland','Evergreen, ribbon and lanterns',18]];
function decorated298(){
 const b=G?.diary227?.festivals297;
 if(!b||!b.day||b.day<G.day||b.day>G.day+21||b.home!==homeId()||!(b.kits&1<<b.style))return;
 return occasion297(b.day,b.site)
}
function install298(h,i,remove=false){
 const inside=p.lot===homeId(),b=book297(),title=remove?'Pack decorations':'Hang '+kits298[i][0].toLowerCase(),cost=remove||b.kits&1<<i?0:kits298[i][2],duration=remove?10/60:.25;
 if(!inside||p.q.length||!canWaitHere()||G.access?.forced||!remove&&(h.day<G.day||h.day>G.day+21||G.cash<cost||h.day===G.day&&G.h+duration>=24))return toast('Check the date, cash and your current activity.');
 const id=homeId();
 guardTime(duration,()=>livedStep('clean',title,duration,cost,null,{category:'solo',parts:remove?['Unhook','Wind up','Stow the kit']:['Unpack the kit','Trim the walls','Finish the doorway'],motions:['notes','clean','wave'],seconds:remove?4.9:7.2},()=>{
  if(homeId()!==id||p.lot!==id||!remove&&G.day>h.day)return;
  if(cost&&!spend(cost,kits298[i][0]))return;
  if(remove){b.day=0;b.home='';toast('Decorations packed away')}
  else{b.kits|=1<<i;b.day=h.day;b.home=id;b.site=h.id;b.style=i;toast(h.name+' · '+kits298[i][0]+' up');moodlet('content','Home is ready for '+h.name+'.',3,21)}
  saveTimer=39;hudTimer=0
 }))
}
function sample298(i,h){
 const [a,b,c]=palettes297[h.palette],bits=Array.from({length:9},(_,j)=>{
  const x=8+j*12,y=6+11*sin(j*PI/8),color=[b,c,'#ffe290'][j%3];
  return i===1?`<path d="M${x-5} ${y+1}h10l-5 13z" fill="${color}"/>`:`<g transform="translate(${x} ${y})"><path d="M0 0v5" stroke="#1c2738" stroke-width="2"/><ellipse cy="8" rx="${i===2?4:3}" ry="4" fill="${color}"/><circle cy="7" cx="-1" r="1.2" fill="#fff"/></g>`
 }).join('');
 return `<svg viewBox="0 0 112 38" aria-hidden="true"><rect width="112" height="38" rx="8" fill="${a}"/><path d="M-2 2q58 32 116 0" stroke="${i===2?'#27815b':'#1b253a'}" stroke-width="${i===2?9:2}" fill="none"/>${bits}</svg>`
}
V.decor297=o=>{
 const h=occasion297(o.day,o.site);if(!h)return V.holidays297(o);
 const b=book297(),up=decorated298(),inside=p.lot===homeId(),open=h.day-G.day<=21&&h.day>=G.day,ready=inside&&canWaitHere()&&!G.access?.forced;
 const chosen=o.kit??=up?b.style:h.style==='pine'?2:0,fee=b.kits&1<<chosen?0:kits298[chosen][2],same=up?.day===h.day&&up.id===h.id&&b.style===chosen;
 const cards=kits298.map(([name,note,cost],i)=>`<button ${action(()=>{o.kit=i;redraw(true)})} aria-pressed="${chosen===i}">${sample298(i,h)}<span><b>${name}</b><small>${note}</small></span><strong>${b.kits&1<<i?'Owned':money(cost)}</strong></button>`).join('');
 const when=!open?'Decorate from '+short227(h.day-21,true)+'.':!inside?'Go inside your home to decorate.':!ready?'Finish your current activity first.':same?'This kit is already up.':fee>G.cash?'You need '+money(fee)+' for this kit.':G.day===h.day&&G.h>=23.75?'There isn’t time before midnight.':'';
 const body=`<section class="trim298"><h3>${esc(homeLot().n)}</h3><p>Choose a kit to reuse each year. Colors follow the occasion. Everything packs away after ${short227(h.day)}.</p>${cards}${up?`<div class="box"><b>Up now · ${up.name}</b><p>${kits298[b.style][0]} · Your next design replaces this one.</p>${btn('Pack away · 10 min',()=>install298(up,b.style,true),'small',!ready)}</div>`:''}<p>${when||'15 minutes · '+(fee?'One-time purchase':'Use your kit')}</p></section>`;
 const next=inside?btn(fee?'Buy & hang · '+money(fee):'Hang decorations',()=>install298(h,chosen),'primary grow',!!when,'home'):btn('Map home',()=>openMap(homeId()),'primary grow',false,'pin');
 return panel('Decorate home',h.name+' · '+money(G.cash),body,btn('Back',back)+next,'narrow book227','home')
};
