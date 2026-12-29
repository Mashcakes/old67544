// 666 · A life that was already going. Whatever you roll has parents, maybe
// brothers and sisters, a past, and money that is already spoken for. All of
// it can be edited before you start. Shares are estimates chosen for play,
// not census figures. Being supervised by the state is one possible past, not
// a separate story: the city, work and home are the same.
const records666={free:['No supervision',1,''],parole:['On parole',.35,'Report every day · seven check-ins, three strikes. Fines and release costs took most of your savings.'],hard:['Hard-time parole',.12,'Two strikes and a higher rent after a long sentence. Almost nothing left.']};
const raised666={both:'Raised by both parents',mother:'Raised by your mother',father:'Raised by your father',grand:'Raised by your grandparents',foster:'Grew up in foster care'};
const from666=['Palmera','a town on the north coast','the farm counties inland','Puerto Rico','Cuba','Georgia','New York','Ohio','Michigan','Haiti','Colombia','Texas','the Gulf shore','Venezuela'];
const debts666={none:['No debt',0,0],card:['Credit card balance',3200,45],student:['Student loans',21500,62],medical:['Hospital bills',6400,55],car:['Car loan',9800,78],family:['Money you owe family',1200,30]};
const turns666=['A quiet year. You have a routine and you are ready to change it.','You moved out after a breakup and are still unpacking.','Your hours were just cut. You have not told your family.','A relative was ill last winter. You helped, and it cost you.','You came back after years away and hardly know the neighbors.','You finally got a place of your own.','You quit drinking eight months ago and count the days.','A storm took the roof of your last home. The insurance is still arguing.'];
function kin666(seed,f,you=true){
 const r=rng(Math.imul(seed^0x666,16777619)>>>0);r();r();const age=int(f.age,27,18,99),last=f.name.trim().split(/\s+/).at(-1)||'Reyes';
 const one=(g,a,l=last)=>({n:pickSeed(r,firstNames[g])+' '+l,g,age:Math.round(a),s:r()<cl((a-62)/42,0,.96)?'dead':r()<.45?'near':'far'});
 const raised=(v=>v<.6?'both':v<.82?'mother':v<.88?'father':v<.95?'grand':'foster')(r());
 const ma=one('woman',age+19+r()*17,r()<.28?pickSeed(r,familyNames):last),pa=one('man',age+20+r()*20);
 const n=Math.floor(r()*r()*5),sibs=Array.from({length:n},()=>one(r()<.5?'woman':'man',cl(age-9+r()*18,Math.max(6,ma.age-44),Math.min(ma.age,pa.age)-18)));for(const b of sibs)if(b.age<18)b.s='far';
 // No two people in one family share a first name.
 const taken=new Set([f.name.split(' ')[0]]);for(const b of [ma,pa,...sibs]){let n=b.n,t=0;while(taken.has(n.split(' ')[0])&&t++<9)n=pickSeed(r,firstNames[b.g])+' '+b.n.split(' ').slice(1).join(' ');b.n=n;taken.add(n.split(' ')[0])}
 const kids=age>25&&r()<cl((age-24)*.028,0,.72)?Array.from({length:1+Math.floor(r()*2.4)},()=>{const k=Math.floor(r()*Math.min(age-20,40));return {n:pickSeed(r,firstNames[r()<.5?'woman':'man'])+' '+last,age:k,s:k<18?'far':r()<.5?'near':'far'}}):[];
 const v=r(),debt=v<.27?'none':v<.5?'card':age<42&&v<.68?'student':v<.8?'medical':v<.93?'car':'family';
 const w=r(),record=you?w<.07?'parole':w<.09?'hard':'free':'free';
 return {seed,from:from666[Math.floor(Math.pow(r(),1.5)*from666.length)],raised,ma,pa,sibs,kids,past:age<24||r()<.55?'single':r()<.7?'divorced':'widowed',debt,owe:Math.round(debts666[debt][1]*(.45+r()*1.2)/50)*50,turn:Math.floor(r()*turns666.length),record}
}
const relatives666=k=>[[k.raised==='grand'?'Mother':'Mother',k.ma],['Father',k.pa],...k.sibs.map(b=>[b.g==='woman'?'Sister':'Brother',b]),...k.kids.map(b=>[b.age<18?'Child · lives with the other parent':'Grown child',b])];
const rolled666=(o,f)=>{if(o.kin666?.seed!==o.roll.seed)o.kin666=kin666(o.roll.seed,f);return o.kin666};
const familyLine666=k=>{const live=relatives666(k).filter(([,b])=>b.s!=='dead'),n=k.sibs.length;return raised666[k.raised]+' · '+(n?n+(n===1?' sibling':' siblings'):'only child')+(k.kids.length?' · '+k.kids.length+(k.kids.length===1?' child':' children'):'')+' · '+live.filter(([,b])=>b.s==='near').length+' relatives nearby'};
function kinFacts666(o,f){
 const k=rolled666(o,f),d=debts666[k.debt];
 return timeFact('Legal status',records666[k.record][0])+timeFact('From',k.from)+timeFact('Family',familyLine666(k))+timeFact('Debt',k.debt==='none'?'None':d[0]+' · '+money(k.owe)+' · '+money(d[2])+' a week')+`<p class="turn666">${turns666[k.turn]}</p>`+(k.record!=='free'?`<div class="note">${records666[k.record][2]}</div>`:'')
}
function kinEdit666(o,f){
 const k=rolled666(o,f),set=(key,fn)=>v=>{k[key]=fn?fn(v):v;redraw(true)};
 return `<h3>Background</h3>${select('Legal status',k.record,Object.fromEntries(Object.entries(records666).map(([id,v])=>[id,v[0]])),set('record'))}${select('From',k.from,Object.fromEntries(from666.map(v=>[v,v[0].toUpperCase()+v.slice(1)])),set('from'))}${select('Growing up',k.raised,raised666,set('raised'))}${select('Before now',k.past,{single:'Never married',divorced:'Divorced',widowed:'Widowed'},set('past'))}${select('Brothers and sisters',k.sibs.length,{0:'None',1:'One',2:'Two',3:'Three',4:'Four'},v=>{const n=+v;while(k.sibs.length>n)k.sibs.pop();while(k.sibs.length<n)k.sibs.push({n:pick(firstNames[k.sibs.length%2?'man':'woman'])+' '+(f.name.trim().split(/\s+/).at(-1)||''),g:k.sibs.length%2?'man':'woman',age:Math.max(18,f.age-6+k.sibs.length*4),s:k.sibs.length%2?'far':'near'});redraw(true)})}${select('Your mother is',k.ma.s,{near:'Living nearby',far:'Living far away',dead:'No longer alive'},v=>{k.ma.s=v;redraw(true)})}${select('Your father is',k.pa.s,{near:'Living nearby',far:'Living far away',dead:'No longer alive'},v=>{k.pa.s=v;redraw(true)})}${select('Debt',k.debt,Object.fromEntries(Object.entries(debts666).map(([id,v])=>[id,v[0]])),v=>{k.debt=v;k.owe=debts666[v][1];redraw(true)})}${select('Lately',k.turn,Object.fromEntries(turns666.map((t,i)=>[i,t.split('. ')[0]])),set('turn',Number))}`
}
const purse666=(o,r)=>{const m=records666[o.kin666?.record]?.[1]??1;return m===1?r:{...r,cash:Math.round(r.cash*m),bank:Math.round(r.bank*m)}};
// Turn a rolled resident into the state the game runs on.
function life666(g,o){
 const k=o.kin666;if(!k)return g;g.kin661={...k};delete g.kin661.seed;const m=records666[k.record][1];g.cash=Math.round(g.cash*m);g.bank=Math.round(g.bank*m);
 if(k.debt!=='none')g.debt666={k:k.debt,left:k.owe,due:g.day+7};
 if(k.record!=='free'){g.mode=k.record;Object.assign(g.parole,{free:false,value:20,last:0,checks:0,strikes:0,clean:0,history:[]})}
 // One resident of the city already knows you.
 const f=g.people.me.f,r=rng(o.roll.seed+91);r();const near=Object.values(g.people).filter(a=>a.id!=='me'&&a.id!=='vance'&&!DEF[a.id]?.student&&abs(a.f.age-f.age)<14);
 if(near.length){const a=pickSeed(r,near),key=['me',a.id].sort().join(':'),old=g.rels[key]||{trust:5,daily:10,love:0,status:'',met:false,last:-100,lastType:'',repeat:0,dates:0,favor:0,known:[],gifts:0,respect:20,attraction:0,tension:0,memories:0,romanceDay:-9999};g.rels[key]={...old,met:true,trust:Math.max(old.trust,38),memories:3};g.kin661.tie={id:a.id,as:r()<.4?'cousin':'old friend'}}
 return g
}
function read666(v,g){
 if(!v||typeof v!=='object'||!own(raised666,v.raised))return undefined;const one=b=>({n:text(b?.n,'Relative',40),g:b?.g==='man'?'man':'woman',age:int(b?.age,40,0,112),s:valid(b?.s,['near','far','dead'],'far'),call:num(b?.call,0,0,1e8),bond:num(b?.bond,50,0,100)});
 return {from:text(v.from,'Palmera',40),raised:v.raised,ma:one(v.ma),pa:one(v.pa),sibs:arr(v.sibs).slice(0,6).map(one),kids:arr(v.kids).slice(0,5).map(one),past:valid(v.past,['single','divorced','widowed'],'single'),debt:own(debts666,v.debt)?v.debt:'none',owe:int(v.owe,0,0,1e6),turn:int(v.turn,0,0,turns666.length-1),record:own(records666,v.record)?v.record:'free',...(v.tie&&own(g.people,v.tie.id)?{tie:{id:v.tie.id,as:text(v.tie.as,'old friend',20)}}:{})}
}
// Weekly payments. Missing one costs a fee and worries you; it is not a crime.
function debt666(){
 const d=G.debt666;if(!d||G.day<d.due)return;const pay=Math.min(d.left,debts666[d.k][2]);d.due=G.day+7;
 if(G.bank>=pay)bankChange(-pay,debts666[d.k][0]);else if(G.cash>=pay)spend(pay,debts666[d.k][0]);else{d.left+=25;msg('Payments','You missed '+money(pay)+' on '+debts666[d.k][0].toLowerCase()+'. A $25 fee was added.');moodlet('worried','I’m behind on my payments.',20,40,main(),true);return}
 d.left-=pay;if(d.left<=0){delete G.debt666;msg('Payments',debts666[d.k][0]+' paid off.');moodlet('happy','One debt less.',24,50,main(),true)}
}
const family666=()=>G.kin661??=(()=>{const k=kin666(G.seed+7,main().f);delete k.seed;k.record=G.parole.free?'free':G.mode==='hard'?'hard':'parole';k.debt='none';k.owe=0;return k})();
function call666(b,as){
 if(b.call>now()-20||p.q.length||G.heat||p.id!=='me')return;const mine=G.kin661;b.call=now();b.bond=cl((b.bond??50)+4,0,100);useHands('dial',3);advance(.2);if(G.over)return;
 changeNeed({social:16,comfort:5});stress(-6);const r=Math.random(),n=b.n.split(' ')[0];let line=pick([n+' wanted to hear everything about your week.',n+' told you the same story as last time. You let them.','You talked about the weather, then about what matters.',n+' asks when you are coming by.']);
 if(r<.16&&b.bond>45&&G.cash+G.bank<260&&b.age>=25){const v=40+Math.round(r*500/20)*20;G.bank+=v;line=n+' noticed you were short and sent you '+money(v)+'.'}
 else if(r>.93)line=n+' has been to the doctor. Nothing serious, they say.';
 logMemory('Called '+n+'. '+line,'happy');toast(line);saveTimer=39;redraw(true)
}
V.family666=()=>{
 const k=family666(),row=([as,b])=>`<div class="box"><div class="between"><div><strong>${esc(b.n)}</strong><br><small>${as}${b.s==='dead'?' · passed away':' · '+b.age+' · '+(b.s==='near'?'lives nearby':'lives far away')}</small></div>${b.s==='dead'?'':btn(b.call>now()-20?'Called today':'Call · 12 min',()=>call666(b,as),'small',b.call>now()-20||p.id!=='me'||!!p.q.length||!!G.heat,'phone')}</div></div>`;
 return panel('Family',esc(main().f.name),`<p>${raised666[k.raised]}, from ${esc(k.from)}. ${turns666[k.turn]}</p><div class="stack">${relatives666(k).map(row).join('')}</div>${k.tie&&G.people[k.tie.id]?`<h3>In Palmera</h3>${tile('people',esc(G.people[k.tie.id].f.name),'Your '+k.tie.as,()=>show('contact',{id:k.tie.id}))}`:''}${G.debt666?`<h3>Owed</h3><div class="box">${timeFact(debts666[G.debt666.k][0],money(G.debt666.left)+' left')}${timeFact('Next payment',money(Math.min(G.debt666.left,debts666[G.debt666.k][2]))+' · '+short227(G.debt666.due))}</div>`:''}<p>Relatives live outside the streets you can visit for now. You can only call them.</p>`,btn('Back',back,'fill'),'narrow','people')
};
// Every resident has a family too, worked out from who they are.
const kinOf666=a=>kin666(hash652('kin'+a.id),a.f,false);
const kinLine666=a=>`<p class="kin666">${esc(a.f.name.split(' ')[0])}: ${familyLine666(kinOf666(a)).replace('your ','their ').replace(/ · \d+ relatives nearby/,'')}.</p>`;
// 667 · More than one life in one city. The person you stop playing stays:
// same job, same home, same friendships, living by themselves. Their money,
// things and cars are kept for them. Residents, streets, police files, shops
// and the calendar are shared. Whoever you play is stored as "me".
const own667=['property','carry','plans','mode','cash','bank','bills','score','estates','ledger','messages','badges','house','uni','parole','stashes','story','ending','pin','stat','best','inv','pantry','recipes','room','visited','pets','children','preg','care165','modern','studio','league','athletes141','town','grid114','paper228','chilled239','slots651','diary227','disk261','farm618','follow628','known637','radio640','parts646','waste373','lives551','rep','fines','points','released','help','cover','premium','saveCents91','tripBook','warrant','task','kin661','debt666'];
const drop667=['duty159','access','rideJob','seat244','road385','kerb483','swim325','dress349','accident','heat','party','fire289','watch296','wait384','yield384','field536','radio384','roster384','surrender','officerOrdered','emotion242','search','officers','roadside','dayCrime','over'];
function swap667(v,x,depth=0){
 const A='me',B=x,one=s=>s===A?B:s===B?A:s==='r'+A?'r'+B:s==='r'+B?'r'+A:s;
 const word=s=>{const t=one(s);if(t!==s)return t;if(s.includes(':')&&s.length<60){const q=s.split(':');if(q.length===2&&(q[0]===A||q[0]===B||q[1]===A||q[1]===B))return q.map(one).sort().join(':')}return s.length<44&&/_(me|local\d+)$/.test(s)?s.replace(/_(me|local\d+)$/,(m,k)=>'_'+one(k)):s};
 if(typeof v==='string')return v.length<60?word(v):v;if(!v||typeof v!=='object'||depth>24)return v;if(Array.isArray(v))return v.map(t=>swap667(t,x,depth+1));
 const out={};for(const k in v)out[word(k)]=swap667(v[k],x,depth+1);return out
}
function stash667(raw,slot){
 const data={},me=raw.people.me;for(const k of own667)if(raw[k]!==undefined){data[k]=raw[k];delete raw[k]}
 data.cars=arr(raw.cars).filter(c=>c.own);raw.cars=arr(raw.cars).filter(c=>!c.own);for(const k of drop667)delete raw[k];
 return {slot,name:me.f.name,age:me.f.age,day:raw.day,h:raw.h??raw.dayHours,home:data.property?.home||'home',job:me.job?.id||'',data}
}
function intro667(raw,l){
 const id=l.slot,k=+id.slice(5),c=careers[l.job],e={id,work:l.job&&own(L,l.job)?l.job:'library',hang:raw.people[id].where&&own(L,raw.people[id].where)&&!L[raw.people[id].where].private?raw.people[id].where:'cafe',home:own(L,l.home)?l.home:'home',start:cl(c?.[2]??10,5,16),end:cl(c?.[3]??16,12,23),source:'',wid:-1,life667:true};
 raw.intros=arr(raw.intros);raw.intros[k]={...raw.intros[k],...e};const a=raw.people[id];Object.assign(a,{id,ride:0,q:[],lot:'',down:false,ward:false,visit:0,where:''})
}
const reason667=()=>G.municipal.lesson||inFacility()||detained(p)||deciding()||G.heat||G.task||G.rideJob||exchange||G.accident||p.down||p.ward||p.ride||p.q.length||live134()?'Finish what you are doing first, on foot and with no police call open.':p.id!=='me'?'Switch back to '+main().f.name+' first.':'';
const lives667=()=>G.lives667??=[];
function fresh667(g){return JSON.parse(JSON.stringify({...g,people:{me:{...g.people.me,q:[],path:null}},cars:g.cars.filter(c=>c.own).map(savedCar147)}))}
// A new person moves to the same city, with a home and car of their own.
function join667(o,g){
 const raw=clone(o.join667.raw),n=arr(raw.intros).length;if(n>=16)return toast('This city’s contact list is full. Remove nobody; start a new city instead.');
 if(!raw.people?.me){back();return toast('Load this older save and save it once before continuing.')}
 const slot='local'+n,f=fresh667(g),a=stash667(raw,slot),keep=arr(raw.lives667);delete raw.lives667;
 let w=swap667(raw,slot);w.people[slot]={...raw.people.me};w.people.me=f.people.me;intro667(w,a);
 let id=Math.max(1000,...w.cars.map(c=>c.id||0),...keep.concat(a).flatMap(l=>arr(l.data.cars).map(c=>c.id||0)))+1;
 for(const k of own667)if(f[k]!==undefined)w[k]=f[k];else delete w[k];
 for(const c of f.cars){const was=c.id;c.id=id++;if(w.grid114?.stalls216)w.grid114.stalls216=w.grid114.stalls216.map(v=>v===was?c.id:v);w.cars.push(c)}
 Object.assign(w,{active:'me',house:['me'],profile:w.people.me.f,h:raw.h,lives667:[...keep,a]});
 const g2=readState(w);if(!g2||!g2.people[slot]){back();return toast('This save could not be continued. No changes made.')}
 startWorld(g2,true);logMemory('I moved to Palmera.','confident');recordCase('New resident',p.f.name,'Moved to '+homeLot().n);msg('Palmera','Welcome, '+p.f.name+'. '+a.name+' still lives here. You can switch in Household → Lives.');saveGame(AUTO,true);banner(p.f.name,'New in town · '+homeLot().n,2600)
}
function switch667(slot){
 const why=reason667(),l=lives667().find(v=>v.slot===slot);if(why||!l)return toast(why||'That life is not in this city.');
 if(G.people[slot]?.dead)return toast(l.name+' has died.');if(detained(G.people[slot])||G.people[slot]?.ward||G.people[slot]?.down||G.people[slot]?.inCare)return toast(l.name+' cannot be reached right now.');
 const raw=JSON.parse(encode147()),days=Math.max(0,raw.day-l.day),b=stash667(raw,slot),keep=arr(raw.lives667).filter(v=>v.slot!==slot);delete raw.lives667;
 const w=swap667(raw,slot);intro667(w,b);const d=clone(l.data),mine=arr(d.cars);delete d.cars;for(const k of own667)if(d[k]!==undefined)w[k]=d[k];else delete w[k];
 let id=Math.max(1000,...w.cars.map(c=>c.id||0),...mine.map(c=>c.id||0))+1;const used=new Set(mine.map(c=>c.id));for(const c of w.cars)if(used.has(c.id))c.id=id++;w.cars.push(...mine);
 // They worked, ate and paid rent while you were somebody else.
 const wage=w.people.me.job?careers[w.people.me.job.id]?.[4]||0:0,earned=Math.round(days*5/7*wage*.42);if(days>0&&earned){w.bank=(w.bank||0)+earned;w.messages=[...arr(w.messages),{from:'Palmera Trust',t:'While you were away: '+money(earned)+' saved from '+days+(days===1?' day':' days')+' of work after living costs.',day:w.day,hour:w.h}]}
 Object.assign(w,{active:'me',profile:w.people.me.f,lives667:[...keep,b]});if(!arr(w.house).includes('me'))w.house=['me'];
 const g=readState(w);if(!g||!g.people[slot])return toast('Could not switch. Nothing was changed.');
 startWorld(g,true);saveGame(AUTO,true);banner(p.f.name,b.name+' goes on living in Palmera',2400)
}
function read667(v,g){return arr(v).slice(0,8).filter(l=>l&&/^local\d{1,2}$/.test(l.slot)&&g.people[l.slot]&&l.data&&typeof l.data==='object').map(l=>({slot:l.slot,name:text(l.name,'Resident',40),age:int(l.age,30,18,110),day:int(l.day,g.day,1,g.day),h:num(l.h,8,0,24),home:text(l.home,'home',30),job:text(l.job,'',30),data:l.data}))}
V.lives667=()=>{
 const why=reason667();return panel('Lives in this city','Palmera · Day '+G.day,`<div class="box"><div class="flex">${portrait(p)}<div class="grow"><strong>${esc(main().f.name)}</strong><br><small>${esc(homeLot().n)} · you are playing this life</small></div>${tag('Now','good')}</div></div><div class="stack">${lives667().map(l=>{const a=G.people[l.slot];return `<div class="box"><div class="flex">${portrait(a)}<div class="grow"><strong>${esc(l.name)}</strong><br><small>${a.dead?'Passed away':esc(locationOf(a))+' · living on their own since day '+l.day}</small></div>${a.dead?'':btn('Switch',()=>switch667(l.slot),'small',!!why)}</div></div>`}).join('')}</div>${why?`<div class="note">${why}</div>`:''}<div class="stack">${tile('user','Bring someone new to town','A new character with their own home, job, family and money. '+esc(main().f.name)+' stays and lives on.',()=>{const raw=JSON.parse(encode147());goTitle();create667(raw,main667(raw))},'',!!why)}</div><p>Money, belongings and cars are kept for each life. Residents, police files and the calendar are shared.</p>`,btn('Back',back,'fill'),'narrow','people')
};
const main667=raw=>text(raw.people?.me?.f?.name||raw.profile?.name,'the first resident',38);
function create667(raw,name){draft=randomProfile({...profile({look:4,likes:['Cars','Music','Travel']}),gender:'man'});draftFlags={...opt.flags,...(raw.flags||{})};draftMode='free';creatorGender=draft.gender;ccAngle=PI+.18;show('create',{tab:'identity',join667:{raw,name}})}
// 668 · Speed. One short line where police notices appear, when it starts to
// matter, and then quiet. It says what you know: the sign, your speed, and
// whether you can see a patrol car. Not whether one has measured you.
let speed668={t:0,said:-99,over:false};
function tick668(dt){
 const c=!watching&&p?.ride?car():null,v=speed668;if(v.said>worldTime)v.said=-99;
 if(!c||!atWheel()||footPowered(c)||playerStop()||G.heat||G.rideJob){v.t=0;v.over=false;return}
 const over=(abs(c.s)*3.6-localLimit(c))/1.609;if(over<3){v.over=false;v.t=0;return}
 if(over<7||v.over)return;v.t+=dt;if(v.t<1.4||worldTime-v.said<45)return;v.over=true;v.said=worldTime;
 const seen=!!senses631.label&&/Patrol in sight/.test(senses631.label)||G.cars.some(b=>onBeat(b)&&dist(b,c)<70&&visible(b,2)&&clearLine(b,c,.3));
 lines637.push({s:speedText(abs(c.s)*3.6)+' in a '+speedNumber(localLimit(c))+' zone'+(seen?' · patrol car in view':''),ms:3400,at:0});lines637=lines637.slice(-3);hudTimer=0
}
