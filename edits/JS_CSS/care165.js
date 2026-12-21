function readCare165(g,t){
 if(!t||t.day!==g.day)return null;
 const helper=!t.done&&g.house.includes(t.helper)&&g.people[t.helper]?t.helper:'';
 return {day:g.day,helper,minutes:helper?num(t.minutes,0,0,30):0,done:text(t.done,'',105)}
}
function planHome165(a,b,r){
 if(!G.flags.lifeSimSchedules||r.age65>=16)return;
 const first=mod(G.day+DEF[a.id].i,2)?b:a,second=first===a?b:a;
 const lead=DEF[first.id].end<20||DEF[second.id].end>=DEF[first.id].end?first:second;
 for(const x of [a,b]){
  const d=DEF[x.id],early=x===lead,v=x.afters;
  v.homeBy165=Math.max(d.end+.08,early?17.5:20);
  if(v.homeBy165>=22.25){v.homeBy165=0;continue}
  v.homeTask165=(early?(r.age65>=8&&schoolDay()?'Homework with ':'Dinner with '):(r.age65<4?'Bedtime stories for ':'Reading with '))+r.child65
 }
}
function routine165(){
 if(!G.flags.family)return null;
 const v=G.preg,b=G.postnatal,tri=v&&!v.adopt?trimester(v):0;
 const child=b?G.children.at(-1):G.children.reduce((low,c)=>c.age<28&&(!low||c.care<low.care)?c:low,null);
 if(!v&&!child)return null;
 const topic=v?(v.adopt?0:tri):b||child.age<3?4:child.age<8?5:child.age<16?6:7;
 const [title,detail,left,right,one,two]=scenes165[topic];
 return {title,detail,left,right,one,two,child:v?null:child,parent:v&&!v.adopt?G.people[v.parent]:null,name:(v||child).name,topic}
}
const scenes165=[
 ['Welcome plans','What would make that first evening feel a little less unfamiliar?','Set out a favorite story','Keep the evening clear','A book is waiting by the bed.','Dinner first. Introductions can wait.'],
 ['Morning check-in','I had a whole list for today. Could we make it a shorter one?','Split the errands','Set aside some quiet time','Two smaller lists. That feels possible.','The errands can wait. So can the dishes.'],
 ['Getting ready','How are we going to remember all our questions at the next visit?','Make a shared list','Rehearse the questions','Good. Now we can both add to it.','That sounded less awkward the second time.'],
 ['First week at home','Everyone wants to visit. What do we actually need?','Plan the meals','Reserve a quiet morning','A meal we don’t have to cook sounds wonderful.','Let’s put that in the group chat before anyone books a flight.'],
 ['Evening handoff','The baby is awake and the laundry is still in the machine.','Take the next turn','Settle in with a song','The laundry can wait another half hour.','One verse and a very long yawn.'],
 ['Bedtime stories','One more story? With the funny bird?','Read a favorite','Make up a new ending','That’s the voice! Do it again!','And the bird missed the bus because it forgot it could fly.'],
 ['After school','I got stuck in class. I didn’t want to ask in front of everyone.','Try one together','Hear them out','Wait, I can do the next one.','Can we talk on the walk to school tomorrow?'],
 ['Time to talk','I’m not sure I want the same plans everyone has for me.','Compare options','Just listen','Actually, that’s something I’d try.','Thanks for not turning this into a lecture.']
];
function available165(a){
 if(!a||a===p||!G.house.includes(a.id)||a.f.age<18||unavailable(a)||a.q.length||a.lot!==homeId()||speakingWith(a)||a===routineGuest()||meetingPlace(a))return false;
 const job=a.job,slip=job&&a.workbook.slips.at(-1);
 if(slip?.day===G.day&&slip.style==='team'&&G.h<slip.start159+slip.hours)return false;
 return !job||job.last===G.day||familyLeave(a,G.day)||!workDue50(a,G.day)||careers[job.id][2]>=21||careers[job.id][3]<=G.h
}
function routineCard165(){
 const r=routine165();if(!r)return '';
 const t=G.care165?.day===G.day?G.care165:null,a=t?.helper&&G.people[t.helper];
 const staff=!a&&G.flags.autonomy&&G.h<=20.5&&G.house.map(id=>G.people[id]).find(available165);
 const assign=()=>{if(G.care165?.day===G.day&&G.care165.done)return;G.care165=a?null:{helper:staff.id,minutes:0,day:G.day,done:''};saveTimer=38;redraw(true)};
 const note=a?`${esc(shortName(a))} · ${Math.floor(t.minutes)} / 30 min. Between 6 and 9 PM, while free at home.`:'30 min at home · once per day for the household.';
 return `<div class="box"><div class="between"><h3>Family routine</h3>${tag(t?.done?'Done today':a?'Scheduled':'Day '+G.day,t?.done?'good':'')}</div>${t?.done?`<p>${esc(t.done)}</p>`:`<strong>${r.title} · ${esc(r.name)}</strong><p>${note}</p><div class="flex">${a?'':btn(atShelf()?'Start check-in':'Go home',()=>atShelf()?start165(r):openMap(homeId()),'small primary',!!p.q.length||atShelf()&&G.h>=23.5)}${a||staff?btn(a?'Cancel handoff':'Ask '+esc(shortName(staff))+' to cover',assign,'small'):''}</div>`}</div>`
}
function start165(r){
 if(!atShelf()||p.q.length||G.h>=23.5||G.care165?.day===G.day&&(G.care165.done||G.care165.helper))return;
 const live={category:'family',child:r.child,title:r.title,speaker:r.topic<=4?'Family time':r.name,seconds:7.8,parts:['Make time',r.title,'Wrap up'],motions:['notes','listen','speaking'],detail:r.detail,choice:[r.left,r.right],replies:[r.one,r.two]};
 guardTime(.5,()=>livedStep('notes',r.title,.5,0,closestFixture(['table','sofa','rug']),live,()=>{
  if(atShelf()&&G.flags.family)finish165(r,p,live.answer===1)
 }))
}
function finish165(r,a,right){
 if(G.care165?.day===G.day&&G.care165.done)return;
 const line=shortName(a)+' · '+r.title+' with '+r.name+' · '+(right?r.right:r.left);
 G.care165={day:G.day,helper:'',minutes:0,done:line};saveTimer=38;
 if(r.child){const c=r.child;c.care=cl(c.care+(right?9:16),0,100);c.bond=cl(c.bond+(right?12:6),0,100);if(r.topic===6&&!right)c.grade=cl(c.grade+5,0,100)}
 if(r.parent){stress(right?-7:-4,r.parent);changeNeed({comfort:right?13:7,energy:right?5:2},r.parent)}
 if(G.postnatal?.carrier){const b=G.people[G.postnatal.carrier];if(b&&b!==a)changeNeed({energy:8},b)}
 skill('parenting',.24,a);changeNeed({social:10,energy:a===p?0:-3},a);logMemory((right?r.two:r.one),'affectionate',a);
 if(a!==p)msg(a.f.name,r.title+' · '+r.name+'. '+(right?r.two:r.one));else toast('Family routine complete.','var(--green)')
}
function cover165(dt){
 const t=G.care165,r=G.h>=18&&routine165(),a=G.people[t.helper];
 if(t.day!==G.day||!G.flags.autonomy||!G.flags.family||!G.house.includes(t.helper)){G.care165=null;return}
 if(!r)return;
 if(available165(a)){
  t.minutes+=60*Math.max(0,Math.min(G.h,21)-Math.max(18,G.h-dt));
  if(t.minutes>=29.999){finish165(r,a,r.child?r.child.care>=60:a.f.personality[4]>5);return}
 }
 if(G.h>=21){G.care165=null;msg('Family care','Couldn’t complete the handoff. There’s still time to check in at home.');saveTimer=38}
}