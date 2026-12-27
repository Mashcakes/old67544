function readLives551(v){
 return {mortal:v?.mortal===true,ended:v?.ended===true,history:arr(v?.history).slice(-36).filter(r=>r&&typeof r.name==='string').map(r=>({name:text(r.name,'Resident',38),day:int(r.day,1,1,100000),age:int(r.age,30,18,110),ended:!!r.ended,score:int(r.score,0,0,1e10)}))}
}
const lives551=()=>G.lives551??=readLives551();
const mortal551=o=>o.mortal551??(draftMode==='hard');
const lifeRule551='At zero health, your life ends instead of starting an emergency visit. The city remains available for a new character.';
const mortality551=o=>toggle('Mortality',mortal551(o),v=>o.mortal551=v)+`<p class="note551">${lifeRule551}</p>`;
function history551(b,short=false){
 return `<section class="chapter551"><small>${esc(b.home)} · Day ${b.day}</small><h3>${b.ended?'After '+esc(b.name):'A new chapter'}</h3><p>${short?'Your character joins the existing household.':'Keep the calendar, residents, cars, home, shared accounts and belongings. Replace the active character with a new adult. Their health, personal records, relationships, skills and career start fresh.'}</p></section>`
}
function source551(raw){
 if(!raw||typeof raw!=='object')return null;
 const a=raw.people?.[raw.active]||raw.people?.me,f=a?.f||raw.profile;
 return f?{name:text(f.name,'Resident',38),day:int(raw.day,1,1,100000),home:L[raw.property?.home]?.n||'Palmera City',ended:!!raw.lives551?.ended,raw}:null
}
function create551(branch=null){
 draft=profile({look:4,likes:['Cars','Music','Travel']});draftFlags={...opt.flags};draftMode='parole';creatorGender='man';ccAngle=PI+.18;
 show('create',branch?{tab:'identity',branch551:branch,mortal551:!!branch.raw.lives551?.mortal}:{tab:'identity'})
}
function newGame551(slot){
 const slots=slotList260();if(!slots.length)return create551();
 show('chapters551',{slots,slot:slots.find(s=>s.id===slot)?.id||slots[0].id})
}
V.chapters551=o=>{
 const raw=store.json(o.slot),b=source551(raw),where=o.slots.map(t=>[t.id,t.n+' · '+t.sub]);
 const list=select('Continue a city from',o.slot,Object.fromEntries(where),v=>{o.slot=v;redraw(true)});
 return panel('New game','Palmera City',`<div class="stack">${tile('sun','New city','Create a character and choose a new starting story.',()=>create551())}</div><hr>${list}${b?history551(b):'<p>This city could not be read.</p>'}<div class="stack">${tile('people','New life in this city','Create a new character in the household of '+esc(b?.name||'this save')+'.',()=>create551(b),'',!b)}</div>`,btn('Back',back,'fill'),'narrow','play')
};
function finish551(){
 if(!playing||!G||G.over||watching||!p||cheats.safe)return;
 const life=lives551();life.ended=true;G.over='Life ended';cancel147();resetKeys();walkTarget=null;p.hp=0;p.armed=false;
 if(car())car().s=0;
 // An ended autosave is a branch point, not an injured person to revive on
 // load. Manual slots and imported sources are never overwritten here.
 try{commit147(AUTO,encode147())}catch{toast('Autosave unavailable. You can still continue this city now.')}
 endDialogue();ui=[];show('over');Sound.play('bad');store.set('oop_best',String(Math.max(G.score,int(store.get('oop_best')))))
}
function memorial551(){
 const move=same=>{
  let b;if(same)try{b=source551(JSON.parse(encode147()))}catch{return toast('The city could not be read.')}
  goTitle(true);create551(b)
 };
 return panel('In memory','Palmera City · '+long227(G.day),`<div class="mem551">${portrait(p)}<div><h2>${esc(p.f.name)}</h2><p>Age ${p.f.age} · ${esc(aspirations[p.f.asp])}</p></div></div><div class="stats">${stat('City day',G.day)}${stat('Score',G.score.toLocaleString(),'gold')}${stat('Earnings',money(G.stat.earned))}</div><p>This life has ended. Continue with someone new in the same household, or begin in a fresh city.</p><div class="stack">${btn('New life in this city',()=>move(true),'primary big',false,'people')}${btn('Start a new city',()=>move(false),'',false,'sun')}${btn('Main menu',()=>goTitle(true),'',false,'exit')}</div>`,'','narrow','heart',true)
}
function next551(o){
 const b=o.branch551,raw=clone(b.raw),before=raw.people?.[raw.active]||raw.people?.me;
 if(!before){back();return toast('Load this older save and save it once before continuing.')}
 const id=before.id||'me',person='r'+id;
 if(!own(raw.people,id)||!['me',...arr(raw.house)].includes(id)){back();return toast('The source household has changed.')}
 const day=b.day,lives=readLives551(raw.lives551),f=profile(draft);
 const past={name:b.name,day,age:before.f.age,score:raw.score||0,ended:lives.ended};
 lives.history.push(past);lives.ended=false;lives.mortal=mortal551(o);raw.lives551=lives;
 // Rebuild the personal slot *before* the normal save reader resolves trips,
 // cases and clinic records. An old case must not attach to the successor.
 const home=L[raw.property?.home]?.id||'home';
 const a=actor(id,f,day,true),origin=historySkills[a.f.background];if(origin?.[1])a.skills[origin[1]]=1;
 Object.assign(a,door,{lot:home,where:home});raw.people[id]=a;if(id==='me')raw.profile=a.f;
 for(const k of Object.keys(raw.rels||{}))if(k.split(':').includes(id))delete raw.rels[k];
 if(raw.students)delete raw.students[id];if(raw.civic?.people)delete raw.civic.people[person];
 if(raw.civic)raw.civic.cases=arr(raw.civic.cases).filter(t=>t?.key!==person);
 if(raw.municipal?.people)delete raw.municipal.people[id];
 if(raw.municipal){raw.municipal.lesson=null;raw.municipal.filing=null}
 if(raw.local){
  const old=new Set();for(const event of arr(raw.local.log))if(event?.player===id||event?.actorKey===person){
   old.add(event.id);event.resolved=true;event.pending=event.review=false;event.status='Archived · previous resident';delete event.player;delete event.follow521;delete event.return537
  }
  raw.local.bolos=arr(raw.local.bolos).filter(t=>t&&t.person!==id&&!old.has(t.id));
  Object.assign(raw.local,{trail:null,lastPoint:0,custody:null,review112:null})
 }
 for(const c of arr(raw.cars))if(c?.id===before.ride){c.s=0;if(c.own)c.ai=false}
 if(raw.preg?.parent===id||raw.preg?.other===id)raw.preg=null;
 for(const field of ['duty159','access','tripBook','rideJob','seat244','road385','kerb483','swim325','dress349','accident','heat','party','fire289','watch296','wait384','yield384','field536','radio384','roster384','surrender','pin','task','warrant','uni','officerOrdered','emotion242'])delete raw[field];
 Object.assign(raw,{active:id,mode:'free',over:'',ending:'',points:0,score:0,rep:0,story:0,dayCrime:false,heat:0,search:0,officers:[],socialNext:0,plans:[],intros:[],roadside:[],fines:[],parole:{free:true,value:100,last:0,checks:0,strikes:0,clean:0,history:[]}});
 // Keep the old pack's contents together at the home entry. Devices, keys,
 // funds and furniture still belong to the shared household.
 const pack=clean550(raw.inv,999999);raw.inv={water:1,snack:1};
 const g=readState(raw);if(!g){back();return toast('This save could not be continued. No changes made.')}
 if(itemCount(pack)&&g.places550.spots.length<510){const pool=g.places550;pool.spots.push({id:++pool.seq,lot:home,x:door.x,z:door.z,name:b.name+' · Belongings',fixed:'',private:false,bag:pack})}
 else for(const k of Object.keys(pack))g.carry.shelf[k]=(g.carry.shelf[k]||0)+pack[k];
 startWorld(g,true);logMemory('I joined the household at '+homeLot().n+'.','confident');
 recordCase('Household',b.name,past.ended?'In memory · Day '+past.day:'Previous resident · Day '+past.day);
 msg('Palmera City','Welcome, '+p.f.name+'. You can find the previous resident’s belongings by the front door.');
 saveGame(AUTO,true);banner('A new chapter',p.f.name+' · '+homeLot().n,2600)
}
function lifeLink551(){
 const life=lives551();
 return `<details class="life551"><summary>Life & death · ${life.mortal?'Mortality on':'Emergency care'}</summary>${toggle('Mortality',life.mortal,v=>{life.mortal=v;saveTimer=39;redraw(true)})}<p class="note551">${lifeRule551}</p>${life.history.length?'<h3>Previous residents</h3>'+life.history.slice().reverse().map(r=>timeFact(esc(r.name),`${r.ended?'In memory':'Moved on'} · Day ${r.day}`)).join(''):''}</details>`
}
function lifeDebug551(){
 const l=lives551();return group371('Mortality',lifeRule551,toggle('Mortality',l.mortal,v=>{l.mortal=v;saveTimer=39;redraw(true)})+btn('End this life',()=>confirmBox('End this life?', 'This replaces your autosave with the end of this life. You can create a new character here or start over. Manual saves will not change.',finish551,'End life'),'small bad',!!cheats.safe||inFacility()||G.over||!l.mortal,'heart')+(cheats.safe?'<p>Turn off Invincibility to test mortality.</p>':''))+group371('Chapters','The active resident and earlier lives in this city.',timeFact(esc(p.f.name),'Active · Day '+G.day)+l.history.map(r=>timeFact(esc(r.name),'Day '+r.day+' · age '+r.age)).join(''))
}
