// All weights are gameplay tuning, not diagnoses. Only the city clock advances
// the emotional baseline. Drawing a panel, a face, or a paused frame never does.
const needReasons={food:['uncomfortable','I could use a meal.'],energy:['tired','I need a proper rest.'],water:['uncomfortable','I need a drink of water.'],hygiene:['embarrassed','A shower would help.'],bladder:['uncomfortable','I need a bathroom.'],social:['lonely','I miss having someone to talk to.'],fun:['bored','I need a little excitement.'],comfort:['uncomfortable','I need to get comfortable.'],room:['uncomfortable','This place needs some attention.']};
function readFeel(v){
 let pool={};for(const k in EM)if(num(v?.pool?.[k])>0)pool[k]=num(v.pool[k],0,0,112);
 return {pool,span:num(v?.span,0,0,.14)}
}
function feelingSignals(a){
 const signals=[],n=a.need,b=a.bio,f=a.f,t=now();
 const add=(e,line,w,source='Present',left=0,urgent=false)=>{
  if(w<1||!Number.isFinite(w)||!own(EM,e))return;
  signals.push({e,t:line,v:cl(w,1,115),source,left,urgent})
 };
 for(const q of a.moods){
  if(q.until<=t)continue;
  const rel=cl((q.until-t)/Math.max(.012,q.until-q.at),0,1),adapt=1+(sensitivityOf(f)-5)*.038;
  const raw=q.v*Math.pow(rel,.68)*adapt;
  add(q.e,q.t,raw,'Experience',q.until-t)
 }
 if(G.flags.motives){
  for(const [k,[e,line]] of Object.entries(needReasons)){
   const threshold=k==='social'?34+f.personality[1]*1.2:k==='room'?29+f.personality[0]*1.9:41;
   const urgent=['bladder','food','energy','water'].includes(k)&&n[k]<12;
   if(n[k]<threshold)add(e,line,(threshold-n[k])*(k==='room'?1.39:2.05)+(urgent?27:0),'Needs',0,urgent)
  }
  if(n.energy>79&&n.fun>77&&n.comfort>72&&b.stress<31)add('content','I’m comfortable and rested.',12,'Needs');
  if(n.social>86&&n.fun>82&&f.personality[1]>6)add('happy','Spending time with people lifts my spirits.',13,'Needs')
 }
 if(G.flags.biology){
  if(b.battery<29)add('tired','I need some time to myself.',(30-b.battery)*1.97,'Social energy');
  if(b.debt>3)add('tired','I’m short on sleep.',(b.debt-3)*4.6,'Sleep');
  if(b.ill>0)add('unwell','Feeling under the weather.',38+Math.min(35,b.ill*3),'Health');
  if(b.injury>1||a.hp<65)add('uncomfortable','I’m in pain. I need time to recover.',Math.max(15+b.injury*1.8,79-a.hp),'Health',0,a.hp<20);
  if(b.sore>2||b.load>70)add('uncomfortable','My muscles need a break.',Math.min(39,b.sore*4+Math.max(0,b.load-65)*.66),'Exertion');
  if(b.wet>45)add('uncomfortable','I’d like to change out of these wet clothes.',b.wet*.33,'Weather')
 }
 if(b.stress>34)add('tense','Everything is piling up.',(b.stress-34)*1.29,'Stress',0,b.stress>91);
 if(a.gauge>81)add('confident','Things are starting to go my way.',12+(a.gauge-81)*1.2,'Aspirations');
 if(G.heat&&p===a)add('worried','The city is on my case.',36+G.heat*8,'Situation');
 if(a.job?.miss>=2)add('worried','I can’t afford to miss another shift.',22,'Work');
 if(p===a&&G.bills>0&&G.bills>G.cash+G.bank)add('worried','How will I cover these bills?',22,'Finances');
 return signals
}
function feelingGroups(signals){
 let weights={};
 for(const {e,v} of signals)weights[e]=(weights[e]||0)+v*v;
 for(const k in weights)weights[k]=Math.min(112,Math.sqrt(weights[k]));
 return weights
}
function updateFeeling(a,h,sleep){
 const state=a.feel??=readFeel();if(!G.flags.emotions){if(Object.keys(state.pool).length)a.feel=readFeel();return}
 state.span+=h;if(state.span<.14)return;
 const span=state.span;state.span=0;
 const target=feelingGroups(feelingSignals(a));
 for(const k of new Set([...Object.keys(state.pool),...Object.keys(target)])){
  const old=state.pool[k]||0,goal=target[k]||0,down=goal<old;
  const tau=down?(sleep?.8:2.05+(sensitivityOf(a.f)-5)*.14)*(trait('resilient',a)&&EM[k][3]<0?.76:1):.88;
  const next=mix(old,goal,1-Math.exp(-span/tau));
  if(next<.45)delete state.pool[k];else state.pool[k]=next
 }
}
function mood(a=p){
 const flat={e:'content',t:'Taking things one day at a time.',v:0,second:null,balance:0,signals:[],parts:[],disabled:!G?.flags.emotions};
 if(flat.disabled||!a?.bio)return flat;
 const signals=feelingSignals(a),live=feelingGroups(signals),pool=a.feel?.pool||{};
 let parts=[],up=0,down=0;
 for(const e of new Set([...Object.keys(live),...Object.keys(pool)])){
  const old=pool[e]||0,active=live[e]||0,half=active>=old?.26:.43;
  const v=active*(1-half)+old*half;
  if(v<2)continue;
  const strongest=signals.filter(s=>s.e===e).sort((l,r)=>Number(r.urgent)-Number(l.urgent)||r.v-l.v||l.t.localeCompare(r.t))[0],urgent=!!strongest?.urgent;
  const lingering=old*half>active*(1-half);
  const line=lingering?'I still feel '+EM[e][0].toLowerCase()+'.':strongest?.t;
  if(lingering)signals.push({e,t:'An earlier feeling is fading.',v:old*half,source:'Lingering',left:0});
  const strength=urgent?Math.max(102,v):v;
  if(EM[e][3]>0)up+=strength*strength;else down+=strength*strength;
  parts.push({e,v:strength,t:line||flat.t,urgent,lingering})
 }
 up=Math.sqrt(up);down=Math.sqrt(down);
 const balance=cl((up-down)/(37+.59*(up+down)),-1,1);
 for(const v of parts){
  const side=EM[v.e][3];v.v*=v.urgent?1.38:1+.34*balance*side;
  if(v.e==='content')v.v*=.78
 }
 parts.sort((x,y)=>Number(y.urgent)-Number(x.urgent)||y.v-x.v||x.e.localeCompare(y.e));signals.sort((x,y)=>Number(y.urgent)-Number(x.urgent)||y.v-x.v);
 const key=parts[0],second=parts[1];let primary=key&&key.v>=10?key:{e:'content',t:'A little breathing room feels good.',v:9};
 const also=second&&second.v>Math.max(8,primary.v*.41)&&second.e!=='content'?second.e:null;
 return {...primary,second:also,balance,parts,signals}
}
function feelingDial(m){
 const visible=m.parts.slice(0,5),total=visible.reduce((a,b)=>a+b.v,0)||1;let start=0;
 const rings=visible.map(x=>{let pct=x.v/total*100,arc=`<circle cx="40" cy="40" r="35" fill="none" stroke="${EM[x.e][1]}" stroke-width="5" pathLength="100" stroke-dasharray="${Math.max(.1,pct-1.4)} 100" stroke-dashoffset="${-start}" transform="rotate(-90 40 40)"/>`;start+=pct;return arc}).join('');
 return `<div class="emotion-ring" style="color:${EM[m.e][1]}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="35" fill="none" stroke="#ffffff19" stroke-width="5"/>${rings}</svg>${ic(EM[m.e][2],31)}</div>`
}
function mindPanel(m,f){
 const em=EM[m.e],title=m.disabled?'Emotions off':em[0],right=m.second?` <em>and</em> <strong style="color:${EM[m.second][1]}">${EM[m.second][0]}</strong>`:'';
 const sources=m.signals.filter(v=>v.v>=2);
 const lines=sources.map(v=>`<div class="emotion-line" style="--feel:${EM[v.e][1]}"><div class="between"><b>${EM[v.e][0]}</b><small>${v.source}${v.left?' · '+(v.left>=1?v.left.toFixed(1)+'h':Math.ceil(v.left*60)+'m'):''}</small></div><p>${esc(v.t)}</p><div><i style="width:${cl(v.v,3,100)}%"></i></div></div>`);
 const actionBlock=!!G.heat||!!p.ride||inFacility()||!!G.task?.time||swimming();
 return `<div class="mindhero mood-detail" style="--feel:${em[1]}">${feelingDial(m)}<div><small>${m.disabled?'SIMULATION SETTINGS':m.parts.some(q=>q.urgent)?'NEEDS ATTENTION':Math.abs(m.balance)<.2?'EVEN BALANCE':m.balance>0?'MOSTLY POSITIVE':'UNDER STRAIN'}</small><div><strong style="color:${em[1]}">${title}</strong>${right}</div><p>${esc(m.t)}</p></div></div><div class="cols mood-details"><div><h3>What’s affecting me</h3><div class="signal-list">${lines.slice(0,5).join('')||`<p>${m.disabled?'Enable emotions in simulation settings.':'Nothing is weighing on me right now.'}</p>`}</div>${lines.length>5?`<details class="fit-saved"><summary>More influences · ${lines.length-5}</summary>${lines.slice(5).join('')}</details>`:''}<p class="style-copy">Longer bars are stronger influences. Experiences fade, but feelings can linger. Meeting a need helps immediately.</p><div class="actions">${btn('Mindful break · 30m',()=>mindAction(false),'small',actionBlock,'calm')}${btn('Journal · 20m',()=>mindAction(true),'small',actionBlock,'book')}</div></div><div class="box"><h3>Personality</h3><div class="between"><strong>${traits[f.trait][0]}</strong>${tag(walkProfile(f)[0]+' walk')}</div><p>${traits[f.trait][1]}</p>${bar('Local reputation',((G.rep||0)+100)/2,(G.rep||0)>=0?'var(--green)':'var(--red)',Math.round(G.rep||0))}${personalityNames.map((n,i)=>bar(n,f.personality[i]*10,'var(--purple)',f.personality[i]+'/10')).join('')}<details class="fit-saved"><summary>Temperament & attraction</summary>${[['Patience','patience'],['Curiosity','curiosity'],['Assertiveness','assertive'],['Sensitivity','sensitivity']].map(([n,k])=>bar(n,f[k]*10,'var(--purple)',f[k]+'/10')).join('')}<p>${priorityNames[priorityOf(f)]} · ${tasteNames[tasteOf(f)]}</p>${preferenceNote()}</details><div class="flex">${f.likes.map(v=>tag(v,'gold')).join('')}</div></div></div>`
}
function mindAction(journal){
 const span=journal?1/3:.5;
 perform(journal?'reflect':'breathe',journal?'Write in journal':'Mindful break',span,0,()=>{
  const current=mood();advance(span);stress(journal?-11:-27);changeNeed(journal?{fun:6}:{comfort:20,fun:8});
  if(journal){logMemory('Journaled: feeling '+EM[current.e][0].toLowerCase()+'. '+current.t,'calm');skill('art',.15)}
  moodlet('calm',journal?'Writing it down helped.':'A moment to breathe.',4,journal?36:48);wish('calm');toast(journal?'Journal entry saved in Memories':'Took a moment to breathe.','var(--green)')
 })
}
