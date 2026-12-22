// The wardrobe keeps the actual outfit reserved and dry. This is not a new
// item: no extra bag capacity, price, wearable slot or uncensored setting.
function readDress349(g,v){
 const a=g.people[g.active];
 if(!a||!v||a.f.age<18||v.owner!==a.id||!g.house.includes(a.id))return null;
 const time=(g.day-1)*24+g.h;
 return {owner:a.id,notice:num(v.notice,0,0,time),billed:!!v.billed,social:!!v.social,observed:num(v.observed,0,0,.2),last:num(v.last,0,0,time),warning:!!v.warning,seen:!!v.seen}
}
function base349(){return !!(p&&G?.dress349?.owner===p.id&&p.f.age>=18&&!p.ward&&!detained(p))}
function foldBack349(){if(G?.dress349){G.dress349=null;saveTimer=39;hudTimer=0}}
function dressNow349(){
 if(!base349())return;
 if(p.q.length||p.ride)return toast('Finish your activity and step out to change.');
 const t=linenName96(worn96(p));foldBack349();closeAll();useHands('packUp',1.8);
 toast('Dressed · '+t,'var(--green)')
}
function private349(){
 if(!p.lot||G.access?.forced)return false;
 const l=L[p.lot];return (inHome70()&&!inBay212())||!!(l?.dorm&&holdsKey(l.id))||!!(l&&ownerKey(l)&&ownership(house246(l))==='house')
}
function blocked349(){
 if(p.f.age<18||inFacility()||p.down)return 'Not available now.';
 if(p.q.length||p.ride||G.surrender||exchange||deciding())return 'Finish the current activity and step out first.';
 if(base349())return '';
 if(!private349())return 'Change at home, in your dorm or in a private home you own.';
 if(G.heat||p.armed||G.rideJob||G.task?.time||G.task?.ride)return 'End the current call, job or emergency first.';
 return ''
}
function undress349(){
 const why=blocked349();if(why||base349())return why?toast(why):undefined;
 const subject=p,lot=p.lot,copy=worn96(p),next={...p.f,fold349:true};
 perform('styleUp','Set outfit aside',3/60,0,()=>{
  if(subject!==p||lot!==p.lot||!private349()||worn96(p)!==copy||p.f.age<18)return;
  G.dress349={owner:p.id,notice:0,last:0,observed:0,social:false,billed:false,warning:false,seen:false};
  advance(3/60);saveTimer=39;hudTimer=0;
  banner('Mosaic on','Your clothes are folded. Use Get dressed to put them back on.',2800)
 },closestFixture(['mirror','fit','bed','bed2']));
 const q=p.q[0];if(q?.kind==='styleUp')setChange336(q,next)
}
function dressLink349(){
 if(p.f.age<18)return '';
 const active=base349();
 return `<button class="baseRow349" ${action(()=>show('dressing349'))}><span class="cover349" aria-hidden="true"></span><span><b>${active?'Get dressed':'Base model · Mosaic'}</b><small>${active?'Clothes set aside · '+esc(linenName96(worn96(p))):private349()?'Private change · 3 min':'Change in a private home'}</small></span>${ic('right',17)}</button>`
}
V.dressing349=()=>{
 const active=base349(),why=blocked349(),f=p.f,d=G.dress349,h=surroundings182(p);
 const place=private349()?'Private home':p.lot?'Shared space':'Outdoors';
 const line=active?d.billed?'Civil citation on file':d.warning?'Officer warning · dress now':d.social?'Someone asked for privacy':'Mosaic on':'Dressed';
 const body=`<section class="dress349"><header><i class="cover349"></i><span><small>${place} · ${degrees182(h.feel)}</small><b>${line}</b></span></header><p>${active?'Your outfit is folded and ready to put back on.':'Put your outfit aside. The camera keeps a mosaic over the base model, including in mirrors.'}</p><div class="box"><small>${active?'Set aside':'Wearing'}</small><h3>${esc(linenName96(worn96(p)))}</h3>${esc(genderOf(f))} · ${esc(pronOf(f))}</div><h3>Privacy & boundaries</h3><p>Visitors can ask for space. Friends may offer cover. Outside, an officer who sees you will warn you first. Staying in view for 10 more minutes can mean a $75 Palmera civil fine.</p><p>All genders follow the same rules. Clothes protect against cold. Dress before an interview, a shift or a paid route.</p>${why?`<p class="gold">${esc(why)}</p>`:''}</section>`;
 return panel('Base model','Wardrobe · Mosaic always on',body,btn('Back',back)+btn(active?'Get dressed':'Set aside · 3 min',active?dressNow349:undress349,'primary grow',!!why,'shirt'),'narrow','shirt')
};
function scene349(dt){
 const d=G.dress349;if(!d)return;
 if(!base349()){foldBack349();return}
 if(p.ride){foldBack349();return}
 if(p.down||G.surrender||p.ward||swimming()||inSurf()){d.observed=0;d.seen=false;d.last=now();return}
 if(now()-d.last<1/60-1e-7)return;
 const elapsed=Math.min(.5,now()-d.last);d.last=now();
 const home=private349();
 if(!d.social&&G.flags.socialEvents){
  const witness=[...people(),...(p.lot?guests:walkers)].find(a=>a!==p&&a.f?.age>=18&&!a.unit&&!a.ride&&!a.down&&!a.gone&&!a.dead&&aware(a,p,p.lot,home?5:9));
  if(witness){
   d.social=true;
   const r=knownActor(witness)&&relation(witness.id),help=r&&r.trust>=36&&!r.muted;
   const title=help?'I’ll cover for you. Take a moment.':'Please get dressed.';
   if(r){r.nextHello=Math.max(r.nextHello||0,now()+1);if(!help&&r.met)r.tension=cl((r.tension||0)+2,0,100)}
   if(help)stress(-2);else moodlet('tense','Someone asked me to cover up.',1,21);
   // An observer's own bias, not identity, drives optional negative encounters.
   const story=!home&&!help&&G.flags.biasStories&&G.flags.streetLife&&witness.role!=='Staff'&&recordOf(witness);
   if(story&&story.prejudice>.65&&story.restraint<.55){
    const text=story.sense<.5?'A stranger judged how I dress. I asked for space.':'I corrected an assumption about my gender. My pronouns: '+pronOf(p.f)+'.';
    logMemory(text,'tense');moodlet('tense',text,1,26)
   }
   banner(witness.f.name,title,2200)
  }
 }
 if(home||p.lot||d.billed){d.observed=0;d.seen=false;return}
 const officer=patrolObserver(p,'Public conduct')||police.find(c=>!c.removed&&aware(c,p,'',18));
 if(!officer){d.seen=false;d.observed=0;return}
 if(!d.warning||!d.seen){
  d.seen=true;d.observed=0;
  if(!d.warning){d.warning=true;d.notice=now();recordCase('Warning','Public dress','Asked to cover up');msg('Palmera Police','Please get dressed. Continued public exposure can lead to a $75 civil fine.');saveTimer=38}
  banner('Officer warning','Get dressed · 10 minutes to comply',3100);return
 }
 d.observed+=elapsed;
 if(d.observed+1e-7>=1/6){d.billed=true;trafficFine(75,'Public dress · after warning',0,true);saveTimer=38}
}
