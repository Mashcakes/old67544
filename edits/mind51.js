// Short-lived feelings and daily habits are different time scales. The
// adaptive offsets never overwrite the player's original character sheet.
const voices51={auto:'Depends on the moment',hear:'Someone to listen',plan:'Practical help',space:'Room to think'};
const bends51=['Patience','Curiosity','Sociability','Assertiveness','Kindness','Structure'];
const practices51=['Slow down','Learn something','Connect','Speak up','Offer support','Follow a routine'];
const practiceHow51=['Rest, breathe or journal after a stressful moment.','Practice a skill, create a track or take a lesson.','Have a conversation with someone who has time.','Meet a work priority or handle a difficult conversation.','Listen to a friend or help a teammate.','Complete a shift, attend class or keep an appointment.'];
function readMind51(v){
 const curve=(k,a,b)=>Array.from({length:6},(_,i)=>num(v?.[k]?.[i],0,a,b));
 return {delta:curve('delta',-2,2),habits:curve('habits',-3,3),aim:int(v?.aim,-1,-1,5),reflection:int(v?.reflection),overload:num(v?.overload,14,0,100),poise:num(v?.poise,53,0,100),next:num(v?.next),notes:arr(v?.notes).filter(t=>t&&typeof t.line==='string'&&own(EM,t.e)).slice(-7).map(t=>({at:num(t.at),e:t.e,line:text(t.line,'',146),reason:text(t.reason,'',38)})),heard:int(v?.heard),heardBy:text(v?.heardBy,'',32),lastFriend:text(v?.lastFriend,'',32),metAt:num(v?.metAt,-20),warm:!!v?.warm,planDay:int(v?.planDay),stop:own(L,v?.stop)?v.stop:'',reason:text(v?.reason,'',62),progress:num(v?.progress,0,0,2),completed:!!v?.completed,lastDay:int(v?.lastDay),wrap:text(v?.wrap,'',126)}
}
function initial51(a,i){const f=a?.f||{};return [f.patience,f.curiosity,f.personality?.[1],f.assertive,f.personality?.[4],f.structure][i]??5}
const tendency51=(a,i)=>cl(initial51(a,i)+(a.headspace?.delta[i]||0),0,10);
const needsSpace51=a=>!!a?.headspace&&G.flags.emotions&&(a.headspace.overload>78||a.headspace.poise<21);
function practice51(a,i,n){const b=a?.headspace;if(b&&G?.flags.emotions&&Number.isFinite(n))b.habits[i]=cl(b.habits[i]+n,-3,3)}
function closeMindDay51(a,day){
 const b=a.headspace;if(!b||b.lastDay===day)return;b.lastDay=day;
 if(!G.flags.emotions){b.habits.fill(0);return}
 if(b.overload>72){practice51(a,0,-1.1);practice51(a,2,-.5)}
 if(a.bio.sleep>=7&&a.bio.stress<42)practice51(a,0,.46);
 if(!G.house.includes(a.id)&&G.flags.autonomy&&!a.ward&&!detained(a)){
  if(a.routine===day)practice51(a,5,.58);if(a.f.curiosity>6&&b.completed)practice51(a,1,.68);
  if(a.where===DEF[a.id]?.hang&&a.need.social>57)practice51(a,2,.53)
 }
 const aim=b.aim,goal=aim>=0&&b.habits[aim]>=.45;
 let strongest=-1,largest=.028;
 for(let i=0;i<6;i++){
  const base=initial51(a,i),before=b.delta[i],habit=cl(b.habits[i],-2,2);
  const step=habit*(.072+(a.f.flexibility??5)*.006)*(goal&&i===aim?1.36:1);
  b.delta[i]=cl(before*.925+cl(step,-.23,.23),Math.max(-base,-2),Math.min(10-base,2));
  if(abs(b.delta[i]-before)>largest){strongest=i;largest=abs(b.delta[i]-before)}
 }
 b.wrap=goal?'I followed through on “'+practices51[aim].toLowerCase()+'”.':strongest>=0?bends51[strongest]+' shifted a little with yesterday’s routine.':'Yesterday felt familiar.';
 if(goal&&G.house.includes(a.id))moodlet('confident',b.wrap,8,32,a,true);
 b.habits.fill(0);b.next=0
}
function thought51(a){
 const b=a.headspace,x=a.bio,n=a.need,me=a===p,h=G.h,work=a.job,r=G.parole;
 const low=Object.keys(needReasons).reduce((k,v)=>n[v]<n[k]?v:k,'food');
 if(G.flags.motives&&n[low]<27)return [...needReasons[low],'Needs'];
 if(G.flags.biology&&(x.ill>3||x.injury>4))return ['unwell','I’d rather get some care than push through the day.','Health'];
 if(me&&(G.heat||G.accident))return ['worried','I need to stop and take responsibility for what happened.','Consequences'];
 if(me&&!r.free&&r.last!==G.day&&h>=16)return ['worried','My check-in is still on my mind. I should get to the office.','Parole'];
 if(me&&G.bills>G.cash+G.bank)return ['worried','I need a plan for the rent before I spend anything else.','Money'];
 if(me&&G.children?.some(c=>c.care<38))return ['worried','It’s been too long since we had some family time.','Family'];
 if(a.workbook?.load>63)return ['tired','I keep thinking about work, even when I’m supposed to be resting.','Work'];
 if(b.overload>65)return ['tense',a.f.independence>=6?'I need a few minutes with no one asking me for anything.':'Talking this over with someone I trust might help.','Overload'];
 if(x.battery<24&&G.flags.biology)return ['tired','Even a good conversation takes energy. I need a break.','Social energy'];
 const friend=G.people[b.lastFriend],rel=friend&&G.rels[[a.id,friend.id].sort().join(':')];
 if(friend&&!friend.dead&&!rel?.muted&&now()-b.metAt<3.5)return b.warm?['happy','I’m glad I made time for '+shortName(friend)+'.','Connection']:['tense','That conversation with '+shortName(friend)+' is still bothering me.','Conflict'];
 const plan=G.plans?.find(v=>v.state==='going'&&(v.owner===a.id||v.id===a.id)&&abs(v.start-now())<2.5);
 if(plan&&G.people[plan.id])return ['focused','I don’t want to leave '+shortName(G.people[plan.id===a.id?plan.owner:plan.id])+' waiting at '+L[plan.place].n+'.','Plans'];
 if(me&&artist49().booking?.day===G.day)return ['inspired','I’m running through my set at '+L[artist49().booking.venue].n+' in my head.','Soundcheck'];
 if(work&&workDue50(a,G.day)&&work.last!==G.day&&!familyLeave(a,G.day)&&h>=careers[work.id][2]-2&&h<=lastClockIn(work.id))return ['focused','At '+L[work.id].n+' today I want to focus on '+careerBrief50(work.id).focus+'.','Work'];
 if(me&&enrolled()&&schoolDay()&&h<15)return ['focused','I could fit some reading in before my next class.','Westgate'];
 if(b.reason&&b.planDay===G.day&&a.where===b.stop)return ['calm','I made some time for myself at '+L[a.where].n+'.','Off duty'];
 if(n.social<50&&tendency51(a,2)>5)return ['lonely','I could really use some company today.','Connection'];
 if(b.aim>=0&&b.habits[b.aim]<.45)return ['focused','I want to '+practices51[b.aim].toLowerCase()+' today.','Intention'];
 if(G.weather==='Rain'&&h>8)return ['calm','The sound of rain makes me want to slow down.','Weather'];
 if(h>=21||h<5)return ['calm','I’d like to wind down somewhere quiet.','Evening'];
 const liked=a.f.likes[mod(G.day+Math.floor(h/4),Math.max(1,a.f.likes.length))];
 if(liked&&tendency51(a,1)>4)return ['inspired','I keep coming back to '+liked.toLowerCase()+'. Maybe I should make more time for it.','Interests'];
 return tendency51(a,5)>6?['focused','A little planning now would make the evening easier.','Routine']:['content','It feels good to have a little time of my own.','Free time']
}
function rememberThought51(a){
 const b=a.headspace,[e,line,reason]=thought51(a),t=now();
 if(line!==b.notes.at(-1)?.line){b.notes.push({at:t,e,line,reason});if(b.notes.length>7)b.notes.shift()}
 b.next=t+2.4+.18*(a.f.independence??5)
}
function think51(a,h,sleep){
 const b=a.headspace;if(!b)return;
 const worn=G.flags.biology?Math.max(0,47-a.bio.battery)*.6+Math.max(0,a.bio.debt-3)*2:0;
 const low=G.flags.motives?Math.max(0,40-a.need.energy)*.5:0;
 const recent=now()-b.metAt<5?(b.warm?-8:15):0;
 const weight=cl(a.bio.stress*.84+worn+low+recent+(a.workbook?.load||0)*.38,0,100);
 b.overload=mix(b.overload,sleep?0:weight,1-Math.exp(-h/(sleep?1.7:3.25)));
 const feedback=a.moods.reduce((v,t)=>t.until>now()?v+cl(EM[t.e]?.[3]||0,-1,1)*t.v*.11:v,0);
 const ease=53+(a.gauge-46)*.22+(tendency51(a,3)-5)*2+cl(feedback,-19,19)-(b.overload-21)*.43;
 b.poise=cl(mix(b.poise,ease,1-Math.exp(-h/5.6)),0,100);
 if(!sleep&&now()>=b.next)rememberThought51(a)
}
function signals51(a,add){
 const b=a.headspace;if(!b||!G.flags.emotions)return;
 if(b.overload>45)add('tense','I’ve been carrying a lot lately.',(b.overload-42)*.93,'Overload');
 if(b.poise>62)add('confident','Things are beginning to click.',(b.poise-60)*1.17,'Confidence');
 if(b.poise<36)add('worried','I keep second-guessing myself.',(38-b.poise)*1.15,'Confidence');
 const t=b.notes.at(-1);if(t&&now()-t.at<3.1)add(t.e,t.line,Math.max(1,16-4.6*(now()-t.at)),'Thought',3.1-(now()-t.at))
}
function innerSummary51(m){
 if(m.disabled)return '';const b=p.headspace,[e,line,why]=thought51(p);
 return `<div class="inner51" style="--tone:${EM[e][1]}"><div><small>On my mind · ${esc(why)}</small><p>${esc(line)}</p></div>${btn('Patterns',()=>show('patterns51'),'small',false,'heart')}</div>`
}
V.patterns51=()=>{
 const a=p,b=a.headspace;
 let html=`<div class="box"><div class="between"><strong>Right now</strong>${tag(EM[mood(a).e][0])}</div>${bar('Confidence',b.poise,'var(--green)')}${bar('Mental load',b.overload,b.overload>64?'var(--red)':'var(--gold)')}<p>${esc(b.wrap||'Pressure fades gradually. Sleep, time alone and supportive conversations can help.')}</p></div>`;
 html+=`<h3>Daily intention</h3>${select('Practice',b.aim,{'-1':'No intention',...practices51},v=>{b.aim=+v;saveTimer=38;redraw(true)})}`;
 if(b.aim>=0)html+='<p>'+practiceHow51[b.aim]+(b.habits[b.aim]>=.45?' · Practiced today':'')+'</p>';
 html+=`<h3>Patterns</h3><p>Starting traits are stable. Repeated experiences shift how they show up, by at most two points. Changes settle overnight.</p>`;
 html+=bends51.map((n,i)=>{const score=tendency51(a,i),change=score-initial51(a,i);return bar(n,score*10,'var(--purple)',score.toFixed(1)+' / 10'+(abs(change)>=.049?' · '+(change>0?'+':'')+change.toFixed(1):''))}).join('');
 html+=`<h3>Support style</h3><p>${voices51[ear51(a)]} · Independence ${a.f.independence}/10 · Flexibility ${a.f.flexibility}/10</p><h3>Thoughts</h3>`;
 const rows=b.notes.length?[...b.notes].reverse():[{line:thought51(a)[1],at:now(),e:mood(a).e}];
 html+=rows.map(v=>`<div class="inner51" style="--tone:${EM[v.e][1]}"><div><small>${dayStamp(v.at)} · ${EM[v.e][0]}</small><p>${esc(v.line)}</p></div></div>`).join('');
 return panel('Patterns',esc(a.f.name)+' · Life & emotions',html,btn('Back',back)+btn(b.reflection===G.day?'Reflected today':'Reflect · 15 min',reflect51,'primary grow',b.reflection===G.day||!!p.ride||!!G.heat||!!p.q.length||swimming()||inFacility()||!!G.task?.time,'notes'),'narrow','heart')
};
function reflect51(){
 const b=p.headspace;if(b.reflection===G.day)return;
 const topic=thought51(p),v={title:'Time to reflect',speaker:'On my mind',detail:topic[1],category:'solo',outdoors:!p.lot,seconds:8.3,parts:['Find a quiet spot','Reflect','Take a breath'],motions:['breathe','reflect','breathe'],choice:['Make a small plan','Let it rest'],replies:['One thing at a time.','Not everything needs an answer right now.']};
 livedStep('reflect','Reflect',.25,0,p.lot?closestFixture(['sofa','desk','bench']):null,v,()=>{
  b.reflection=G.day;const plan=v.answer===0;practice51(p,plan?5:0,1);b.overload=Math.max(0,b.overload-(plan?7:15));if(plan)b.poise=Math.min(100,b.poise+5);
  stress(plan?-6:-12);moodlet(plan?'focused':'calm',v.replies[plan?0:1],4,33,p,true);rememberThought51(p);saveTimer=38
 })
}
