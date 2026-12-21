// Personal priorities are deliberately not inferred from a population mean.
function priorityOf(f){
 if(f.priority&&f.priority!=='auto')return f.priority;
 if(f.personality[4]>7||f.sensitivity>6||f.pace==='slow'||f.asp==='family')return 'peace';
 if(f.personality[3]>=7||f.asp==='thrill')return 'spark';
 if(f.curiosity>6||f.asp==='knowledge'||f.asp==='fortune')return 'grow';return 'common'
}
function tasteOf(f){
 if(f.styleTaste&&f.styleTaste!=='auto')return f.styleTaste;
 return f.likes.includes('Fashion')||f.personality[0]>=8?'formal':f.likes.includes('Sports')||f.personality[2]>=8?'active':f.likes.includes('Art')||f.personality[3]>7?'bold':f.patience>=6?'casual':'none'
}
const statureTaste=f=>f.stature&&f.stature!=='auto'?f.stature:['neutral','similar','neutral','taller','shorter','neutral'][(f.name.length+f.personality[1]*3+f.personality[0])%6];
const attireGroup=f=>[4,5,6,9,13,19,20,21,22,27,34,38,42,43,46,48,52].includes(f.look)?'formal':[3,11,15,17,23,24,25,30,31,32,37,39,40,41,47,51,53].includes(f.look)?'active':[7,10,14,26,29,33,36,44,45,49,50].includes(f.look)?'bold':'casual';
function preferenceNote(){return `<details class="science-note"><summary>How attraction works</summary><p>Both people have preferences. A look may spark interest, but trust and compatible plans carry more weight as you get closer. No appearance guarantees interest or consent.</p><p>Jonason & March (Frontiers in Psychology, 2026, doi:10.3389/fpsyg.2026.1725609) distinguished physicality, compassion, competence and compatibility. Compatibility mattered more in longer-term contexts.</p><p>Match’s 2026 Singles in America survey found peace and emotional safety were chosen more often than passion and excitement. Those are reported preferences, not predictions. Palmera’s individual tastes, ages, clothing effects and weights are fictional.</p></details>`}
function lookReaction(who,to){
 const f=who.f,g=to.f,t=tasteOf(f),style=attireGroup(g),heel=heelGain(g),diff=standingCm(g)-standingCm(f),build=frameWidth(g),height=statureTaste(f);
 const fashion=f.likes.includes('Fashion'),loves=t===style,heelMatch=heel>0&&(t==='formal'||t==='bold');
 const heightMatch=height==='similar'?abs(diff)<9:height==='taller'?diff>3&&diff<25:height==='shorter'&&diff< -3&&diff> -25;
 const buildMatch=f.buildTaste==='trained'?(g.body===3||g.lean>60):f.buildTaste==='sleek'?build<.97:f.buildTaste==='solid'?build>1.09:f.buildTaste==='round'&&[4,5,6].includes(g.body);
 const care=(g.jewel||g.wrist||g.makeup||g.streak||g.lip)?1:0;
 const presentation=(loves?6:0)+(heelMatch?2.6:t==='active'&&heel>5?-1.7:0)+(heightMatch?2.4:0)+(buildMatch?2.5:0)+(fashion?care*1.7:0)+(t==='bold'&&[6,8,13,16,18,19,23].includes(g.hair)?2:0);
 return {presentation:cl(presentation,-2,13),loves,heelMatch,heightMatch,buildMatch}
}
function personalFeeling(who,to,r){
 const f=who.f,g=to.f,priority=priorityOf(f),look=lookReaction(who,to),shared=f.likes.filter(v=>g.likes.includes(v)).length;
 const life=abs(f.age-g.age),expect=4+Math.min(9,Math.max(0,f.age-20)*.21)+f.curiosity*.43;
 const distance=Math.max(0,life-expect)*(f.age<24?1.27:.78),slow=f.pace==='slow';
 const committed=!!couple(r),close=cl((r.trust||0)/90+(r.dates||0)*.08+(committed?.23:0),0,1);
 const values=(f.asp===g.asp?6:0)+(f.family===g.family?3:['yes','no'].every(v=>[f.family,g.family].includes(v))?-10:0)+(f.chrono===g.chrono?3:0);
 const personality=f.personality.reduce((sum,n,i)=>sum+abs(n-g.personality[i]),0)+abs(f.patience-g.patience)*.6+abs(f.curiosity-g.curiosity)*.6;
 const coordination=cl(9+shared*5.7+values-personality*.41, -9,30);
 const warmth=(g.personality[4]-5)*1.11+((r.respect??20)-20)*.16+Math.min(5,(r.memories||0)*.9);
 const skill=to.skills?Math.max(0,...Object.values(to.skills)):0;
 const ability=cl(skill*.82+g.curiosity*.28,0,10);
 const vis=priority==='spark'?1.32:slow?.51:.9;
 const spark=look.presentation*vis*(1-close*.66)+(f.personality[3]>6&&g.personality[3]>6?3:0);
 const connection=coordination*((priority==='common'?.97:.63)+.41*close)+warmth*(priority==='peace'?1.21:.7)+ability*(priority==='grow'?1.1:.42);
 const confidence=(r.trust||0)*.24+(r.attraction||0)*.13+(r.love||0)*.125-(r.tension||0)*(priority==='peace'?.95:.72);
 const variable=to.need?.hygiene<24?-6:0;
 return 39+spark+connection+confidence+variable-distance
}
function mutualFeeling(a,b,r={}){
 if(!a?.f||!b?.f||a.f.age<18||b.f.age<18||!compatible(a,b)||r.justFriends||r.muted||r.giveSpace>now()||a.f.pace==='platonic'||b.f.pace==='platonic')return 0;
 const one=personalFeeling(a,b,r),two=personalFeeling(b,a,r);
 return cl(Math.round(.6*Math.min(one,two)+.4*Math.max(one,two)),0,100)
}
function valueLine(a){
 const r=relation(a.id),f=a.f,pr=priorityOf(f),t=tasteOf(f),look=lookReaction(a,p);
 let line={peace:'I want someone who hears me out and respects a no.',spark:'I like to make each other laugh and try new things.',common:'I care about shared interests and where we see ourselves going.',grow:'I like people who put real time into things they care about.'}[pr];
 if(f.family==='no')line+=' Having children isn’t part of my plans.';else if(f.family==='yes')line+=' I hope to have a family someday.';
 if(r.trust>=22){
  if(look.heelMatch)line+=' Those heels are a great touch, by the way.';
  else if(look.loves)line+=' Your style caught my eye.';
  else if(t!=='none')line+=' I tend to notice '+tasteNames[t].toLowerCase().replace(' & ',' and ')+' outfits.'
 }
 return line
}
function valuesChoice(a,r,phone){
 if(!compatible(p,a)||r.muted||r.justFriends||guarded(a)||p.f.pace==='platonic'||a.f.pace==='platonic'||Math.min(p.f.age,a.f.age)<18)return '';
 return choice('Ask what matters to them',r.trust<12?'Build 12 trust first':r.valuesTalk>now()-12?'Already discussed':'Relationship priorities · 10 min',()=>{
  if(unavailable(a)||r.giveSpace>now())return;
  r.valuesTalk=now();const line=valueLine(a);current().arg.line=line;current().arg.feedback='Getting to know each other';changeRel(a,2);r.respect=cl(r.respect+2,0,100);advance(1/6);if(phone)useHands('dial',2.5);else conversationGesture(a,'chat',2);logMemory(a.f.name+': '+line,'affectionate');redraw(true)
 },r.trust<12||r.valuesTalk>now()-12||r.giveSpace>now()||unavailable(a)||isOnDuty(a))
}
function valuesSummary(a,r){
 if(!(r.valuesTalk>0)||!r.met||r.justFriends||r.muted||guarded(a))return '';
 const common=a.f.likes.filter(k=>p.f.likes.includes(k)&&r.known?.includes(k));
 return `<details class="value-card"><summary>${ic('heart',14)} ${priorityNames[priorityOf(a.f)]}</summary><p>${esc(shortName(a))} notices ${tasteOf(a.f)==='none'?'no particular style':tasteNames[tasteOf(a.f)].toLowerCase()+' looks'}. ${common.length?'You both enjoy '+common.map(esc).join(', ')+'.':''} ${r.tension>20?'There’s some tension between you. Give it time.':''}</p>${preferenceNote()}</details>`
}
// Separate the optional bias stories from the character's preferences, clothes
// and earned pay. No negative event is required to access peer support.
const matureTopics={credit:'Workplace bias',leverage:'Abuse of authority',money:'Financial pressure',intimate:'Pressure for private photos',planning:'Reproductive pressure',access:'Exclusion',identity:'Threat of outing',unwanted:'Unwanted attention'};
const circleGroups={work:['Career mentors','job','+6 performance per shift'],night:['Night companions','moon','Less targeted pressure on late outings'],listen:['Listening group','chat','Stress relief and time to recover']};
function readCircle(v){return {group:own(circleGroups,v?.group)?v.group:'',until:num(v?.until),day:int(v?.day),visits:int(v?.visits,0,0,99999)}}
const circleActive=(a,kind)=>!!(a?.circle?.group===kind&&a.circle.until>now()&&(kind!=='night'||nightLife()));
function circleHost(f=p.f){return f.gender==='woman'?'Women of Palmera':f.gender==='man'?'Palmera Men’s Forum':'Palmera Pride Network'}
function circlePanel(){
 const s=p.circle??=readCircle(),host=circleHost(),live=s.until>now()&&circleGroups[s.group];
 const theme=p.f.gender==='woman'?'speaking up at work and walking home together':p.f.gender==='man'?'asking for help and sharing care responsibilities':'being out on your own terms and finding affirming workplaces';
 return `<div class="circle-card"><div class="between">${ic('people',24)}${tag(s.visits+' meetings')}</div><strong>${host}</strong><p>This week’s conversations cover ${theme}. Allies welcome.</p>${live?tag(live[0]+' · '+Math.ceil(s.until-now())+'h left','good'):''}</div><p class="style-copy">Join a free 30-minute group call once a day. Choose one benefit for the next 24 hours.</p><div class="stack">${Object.entries(circleGroups).map(([id,[n,icon,desc]])=>tile(icon,n,desc,()=>joinCircle(id),s.day===G.day&&s.group===id?tag('Joined','good'):'',s.day===G.day||!!G.heat||!!p.ride||inFacility()||!!p.q.length||!canTravel())).join('')}</div>`
}
function joinCircle(id){
 if(!circleGroups[id]||p.circle?.day===G.day||p.q.length)return;
 perform('peerCall',circleGroups[id][0],.5,0,()=>{
  if(p.circle?.day===G.day)return;advance(.5);const moodLabel=id==='work'?'confident':'calm';
  p.circle={group:id,day:G.day,until:now()+24,visits:(p.circle?.visits||0)+1};
  const line=id==='listen'?'Sharing the load helped.':id==='work'?'A mentor helped me prepare for work.':'My group checked in before I headed out.';
  stress(id==='listen'?-29:-8);changeNeed({social:18,comfort:id==='listen'?24:7});if(id==='listen')p.bio.battery=cl(p.bio.battery+24,0,100);
  if(id==='work')skill(p.job?careers[p.job.id][1]:G.uni?.deptSkill||'social',.33);
  moodlet(moodLabel,line,6,42,p,true);msg(circleHost(),circleGroups[id][2]+' · next 24 hours.');toast(line,'var(--green)');saveTimer=40
 })
}
function workplaceEncounter(a,id){
 const g=p.f.gender,who=shortName(a),manager=citizen(a)?.temper>.74;
 const line=g==='woman'?manager?'implies your next shift depends on going out for drinks alone.':'hands your project to a male colleague and gives him the credit.':g==='man'?manager?'insists you cover the dangerous tasks because you’re a man.':'jokes that a man requesting family leave is not serious about work.':manager?'threatens to tell everyone your private history if you ask to change shifts.':'refuses to use your name on a project and leaves you off the team list.';
 return socialConcern(a,manager?'leverage':'credit',L[id].n,who+' '+line)
}
function relationshipTopics(a,r){
 const topics=[['money','wants control over your pay and questions every purchase.'],['intimate','keeps pressing you for intimate photos after you declined.']];
 if(couple(r))topics.push(['planning',p.f.family==='no'?'says being together means you must agree to have children.':'insists that family planning should be their decision alone.']);
 if(!['man','woman'].includes(p.f.gender))topics.push(['identity','threatens to tell your family personal details you haven’t shared.']);return topics
}
function publicConcern(a){
 const where=L[p.lot]?.n||district(p.x,p.z),who=shortName(a);
 if(circleActive(p,'night')&&Math.random()<.32)return false;
 if(!p.lot&&!nightLife()||Math.random()<.35)return socialConcern(a,'bias',where,biasText(a));
 const g=p.f.gender,night=nightLife()||L[p.lot]?.template==='club';
 const line=g==='woman'?night?'keeps insisting on taking you home after you declined.':'makes a sexual remark and keeps asking whether you’re single.':g==='man'?night?'keeps trying to touch you after you pull away, saying men always want it.':'mocks you for declining a physical challenge.':'questions whether you belong here and demands proof of your gender.';
 return socialConcern(a,night?'unwanted':'access',where,who+' '+line)
}
function responseActions(t){const a=actorFor(t.by);return ['Set boundary','Get support','Report concern','Take space',...(knownActor(a)&&a!==p&&G.people[a.id]===a?['Block contact']:[])]}
function noteResponse(t,a,r,k){
 if(k==='Report concern'){t.review=now()+5;useHands('dial',3.4)}
 if(k==='Get support')useHands('dial',2.8);
 if(k==='Set boundary')useHands('boundary',2.5);
 if(k==='Block contact'&&a&&r){consentStop(a);r.muted=true;r.nextHello=now()+96;t.outcome='Contact blocked. You can review this under Boundaries.';useHands('texting',2);msg('Safety',t.outcome)}
 if(k==='Take space'&&a&&r){r.nextHello=now()+72;cancelDates(a)}
 if(k==='Get support'||k==='Report concern'){moodlet('calm','I took a step to get support.',4,34);if(circleActive(p,'listen'))stress(-7)}
}
function responseSummary(t){return tag(esc(t.answer),'good')+(t.outcome?`<p>${esc(t.outcome)}</p>`:t.review?`<p>Private follow-up in ${Math.max(1,Math.ceil(t.review-now()))}h</p>`:'')}
function reviewConcerns(){
 for(const t of G.civic.alerts){
  if(!t.closed||!t.review||t.review>now()||t.outcome)continue;
  const owner=actorFor(t.owner);t.review=0;
  t.outcome=['credit','leverage'].includes(t.kind)?'The workplace arranged separate shifts. Your wages and performance record are unchanged.':'A support worker followed up privately. You can review contact limits whenever you like.';
  if(owner?.bio&&!owner.dead){stress(-7,owner);moodlet('calm','Someone followed up on my report.',4,31,owner,true)}
  const actor=actorFor(t.by);if(actor&&owner&&knownActor(actor)&&knownActor(owner)){const r=relation(actor.id,owner.id);r.giveSpace=Math.max(r.giveSpace||0,now()+72);r.nextHello=r.giveSpace}
  if(t.owner===personalId())msg('Community support',t.outcome)
 }
}
