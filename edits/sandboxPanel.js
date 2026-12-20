async function downloadGame(e){
 e.preventDefault();const control=e.currentTarget;
 if(control.getAttribute('aria-busy')==='true')return;
 control.setAttribute('aria-busy','true');
 try{
  // A file: page can't fetch its own source. Use the clean copy captured
  // before the menus, character or any save data were rendered.
  let game=offlineCopy;
  if(!game){
   const file=await fetch('/out-on-parole.html',{cache:'no-cache'});
   if(!file.ok)throw Error();game=await file.text();
  }
  if(!game.includes('data:image/webp;base64,')||!game.includes('id="cover"'))throw Error();
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([game],{type:'text/html;charset=utf-8'}));
  link.download='out-on-parole.html';link.href=url;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000)
 }catch{toast('Could not download the game. Check your connection and try again.')}
 finally{control.removeAttribute('aria-busy')}
}
let cheats={};
const royalGate=document.createElement('dialog');royalGate.id='royal-gate';royalGate.setAttribute('aria-labelledby','royal-question');
royalGate.innerHTML=`<form autocomplete="off"><div><span>${ic('key',21)}</span><label id="royal-question" for="royal-answer"></label></div><input type="text" id="royal-answer" spellcheck="false" autocapitalize="off" autocomplete="off" autofocus><footer><button class="btn" type="button">Cancel</button><button class="btn primary" type="submit">Enter ${ic('right',16)}</button></footer></form>`;
document.body.append(royalGate);
function royalName(){
 let f=p?.f;if(!f&&current()?.id==='create')f=draft;
 if(!f){const k=lastAuto(),s=k&&store.json(k);f=s?.people?.[s?.active||'me']?.f||s?.profile||draft}
 const v=String(f?.pronoun==='custom'?f.customPron||'they':f?.pronoun||'he').toLowerCase().trim().split(/[^a-z]+/)[0];
 return ['she','her','hers'].includes(v)?'Queen':['he','him','his'].includes(v)?'King':'Monarch'
}
function askRoyal(){
 if(royalGate.open||G?.over)return;resetKeys();$('royal-question').textContent='what does the '+royalName()+' say?';
 $('royal-answer').value='';royalGate.showModal();$('royal-answer').focus()
}
royalGate.querySelector('[type=button]').onclick=()=>royalGate.close();
royalGate.onclose=()=>{$('royal-answer').value='';resetKeys()};
royalGate.querySelector('form').onsubmit=e=>{e.preventDefault();const correct=$('royal-answer').value==='I am here';royalGate.close();if(correct&&current()?.id!=='debug')show('debug',{tab:'player',fromCreate:current()?.id==='create'})};
document.addEventListener('keydown',e=>{
 if(e.shiftKey&&(e.key==='F12'||e.code==='F12')){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)askRoyal();return}
 if(royalGate.open)e.stopImmediatePropagation()
},true);
function applySessionCheats(){
 if(!p)return;
 if(cheats.safe&&!p.ward)p.hp=100;
 if(cheats.rich)G.cash=Math.max(G.cash,1000000);
 if(cheats.stamina)p.bio.stamina=100;
 if(cheats.needs){for(const k in p.need)p.need[k]=100;p.bio.battery=100;p.bio.stress=0;p.bio.debt=0}
 if(cheats.condition&&car()?.own){car().hp=100;car().service=100}
}
function debugStart(o){
 const slots=lastAuto();
 function open(load){
  if(load)loadGame(slots);else{const model=profile(o.fromCreate?draft:undefined);startWorld(newState(model,'free',o.fromCreate?draftFlags:opt.flags))}
  if(playing)show('debug',{tab:'player'})
 }
 return panel('Debug menu','Palmera City',`<p>Choose a life to edit. Your temporary cheats end when you leave that game.</p><div class="stack">${slots?tile('folder','Continue & edit','Open the last autosave',()=>open(true)):''}${tile('play','Start free life',o.fromCreate?esc(draft.name)+' · use this character':'Start a new sandbox',()=>slots?confirmBox('Start free life?','Replace the autosave? Manual saves are kept.',()=>open(false),'Start'):open(false))}</div>`,btn('Close',back,'fill'),'narrow','tool')
}
let editBindings=[];
function editValue(obj,key,label,max=100,min=0,precision=0){
 const i=editBindings.push({obj,key,max,min,precision})-1;
 return `<label><span>${esc(label)}</span><input type="number" min="${min}" max="${max}" step="${10**-precision}" data-edit="${i}" value="${+num(obj[key],min,min,max).toFixed(precision)}"></label>`
}
function bindEditors(){
 for(const el of $('panel').querySelectorAll('[data-edit]')){
  const {obj,key,max,min,precision}=editBindings[+el.dataset.edit];
  function commit(){if(el.value!=='')obj[key]=+num(el.value,obj[key]||0,min,max).toFixed(precision);hudTimer=0}
  el.oninput=commit;el.onchange=()=>{commit();el.value=+num(obj[key],min,min,max).toFixed(precision)};el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();el.blur()}}
 }
}
function debugRestore(a){
 const b=a.bio,r=recordOf(a),m=careOf(a);a.hp=100;Object.assign(b,{stamina:100,immunity:100,injury:0,ill:0,stress:0,sore:0,debt:0,load:0,wet:0,exposure:0,battery:100,nutrition:95});
 if(r){r.well=100;r.careDue=0;if(m){m.progress=m.total;m.stay=0;m.end=now();r.bill=m;delete r.care;activeMedical.delete(personKey(a));if(a.ward&&!detained(a))resumeCitizen(personKey(a),'clinic')}}
 a.moods=a.moods.filter(m=>EM[m.e]?.[3]>=0);a.down=false
}
function debugTeleport(l){
 if(!l||!publicStop(l)||exchange||G.rideJob||inFacility()||G.task?.ride)return;
 if(scene)finishScene();forgetHello();closeAll();visitAt(l);banner(l.n,'Relocated · '+clock(G.h),1300)
}
function debugAuto(o){
 const owned=G.cars.filter(c=>c.own&&(!c.removed||c.stored));let c=owned.find(v=>v.id===o.vehicle)||owned.find(v=>car()===v)||owned[0];
 let html=select('Vehicle to add',o.model||0,Object.fromEntries(CAR.flatMap((m,i)=>m.pay?[[i,m.n]]:[])),v=>o.model=+v);
 html+=btn('Add to home garage',()=>{let m=o.model||0,ride=makeCar(nextCarId(),m,L.home.x,L.home.z,0,pick(paints),true);Object.assign(ride,{stored:true,removed:true});G.cars.push(ride);o.vehicle=ride.id;redraw(true)},'small good',G.cars.length>=388,'plus');
 if(!c)return html;
 html+='<hr>'+select('Owned vehicle',c.id,Object.fromEntries(owned.map(x=>[x.id,vehicleTag(x)])),v=>{o.vehicle=+v;redraw(true)});
 html+=`<div class="editor-grid">${editValue(c,'hp','Condition')}${editValue(c,'fuel',electric(c)?'Charge':'Fuel')}${editValue(c,'service','Service')}${editValue(c,'km','Odometer',1e7)}${editValue(c,'tune','Tuning',3)}${editValue(storageFor(c),'clean','Cleanliness')}</div><div class="actions">${btn('Restore car',()=>{if(!inSalt(c)){c.hp=c.service=c.fuel=c.cargo.clean=100;redraw(true)}},'small',inSalt(c),'tool')}${btn('Open garage',()=>{closeAll();show('vehicles')},'small',inFacility(),'car')}</div>`;
 html+='<hr><h3>Paint color</h3>'+swatch(paints,c.col,v=>{c.col=v;redraw(true)});return html
}
V.debug=o=>{
 if(!playing||!G)return debugStart(o);
 editBindings=[];
 const t=o.tab||'player';let html='';
 const grid=s=>`<div class="editor-grid">${s}</div>`;
 const quick=(name,fn,icon='plus',disabled=false)=>btn(name,()=>{fn();applySessionCheats();if(current()?.id==='debug')redraw(true)},'small',disabled,icon);
 const session=(name,key)=>toggle(name,!!cheats[key],v=>{cheats[key]=v;applySessionCheats();hudTimer=0;redraw(true)});
 if(t==='player'){
  html=`<div class="debug-split"><div><h3>Quick actions</h3><div class="cheat-quick">${quick('+$10,000',()=>G.cash=Math.min(1e9,G.cash+10000),'money')}${quick('Full recovery',()=>debugRestore(p),'care')}${quick('Max needs',()=>{for(let key in p.need)p.need[key]=100;p.bio.battery=100;p.bio.stamina=100},'heart')}${quick('Max skills',()=>{for(let key in SKILLS)p.skills[key]=10},'trophy')}${quick('All perks',()=>p.perks=Object.keys(PERKS),'star')}${quick('Clear bills',()=>{G.bills=0;recordOf(p).debt=0},'file')}</div><h3>Current life</h3>`+
   grid(editValue(G,'cash','Cash',1e9)+editValue(G,'bank','Bank',1e9)+editValue(G,'bills','Bills',1e9)+editValue(G,'score','Score',1e9)+editValue(p,'hp','Health',100,1)+editValue(p,'xp','Aspiration XP',1e8)+editValue(p.f,'age','Age',99,18)+editValue(G,'rep','Reputation',100,-100)+editValue(p,'gauge','Aspiration'))+
   `</div><div class="box"><h3>Session cheats</h3>${session('Unlimited money','rich')}${session('Invincibility','safe')}${session('Unlimited stamina','stamina')}${session('Keep needs full','needs')}${session('Freeze city clock','clock')}${session('Unlimited fuel / charge','fuel')}${session('No vehicle wear','condition')}${btn('Disable all cheats',()=>{cheats={};redraw(true)},'small fill')}</div></div>`
 }else if(t==='values'){
  const a=G.people[o.who]||p;
  html=select('Character',a.id,Object.fromEntries(people().map(a=>[a.id,a.f.name+(a===p?' · You':'')])),v=>{o.who=v;redraw()});
  html+=`<div class="actions">${quick('Restore health',()=>debugRestore(a),'heart')}${quick('Max skills',()=>{for(let k in SKILLS)a.skills[k]=10},'trophy')}</div>`;
  if(a!==p){let r=relation(a.id);html+='<hr><h3>Social values</h3>'+grid(editValue(a,'purse','Personal cash',1e6)+editValue(r,'trust','Trust',100,-100)+editValue(r,'daily','Friendship',100,-100)+editValue(r,'respect','Respect')+editValue(r,'tension','Tension')+editValue(a,'hp','Health',100,1))+toggle('In contacts',r.met,v=>r.met=v)}
  html+='<hr><h3>Needs</h3>'+grid(Object.entries(NEEDS).map(([k,d])=>editValue(a.need,k,d[0])).join(''))+'<hr><h3>Skills</h3>'+grid(Object.entries(SKILLS).map(([k,d])=>editValue(a.skills,k,d,10,0,1)).join(''));
  html+='<hr><h3>Body</h3>'+grid(Object.entries({fitness:'Fitness',swim:'Swimming',nutrition:'Nutrition',stamina:'Stamina',stress:'Stress',immunity:'Immunity',battery:'Social energy',debt:'Sleep debt',wet:'Wetness',injury:'Injury',ill:'Illness',exposure:'Exposure'}).map(([k,n])=>editValue(a.bio,k,n)).join('')+editValue(a.f,'lean','Lean mass',80,20));
 }else if(t==='world'){
  const list=destinations().filter(publicStop).sort((a,b)=>a.n.localeCompare(b.n)),unavailable=!!(exchange||G.rideJob||inFacility()||G.task?.ride);
  const total=Math.min(1439,Math.round(G.h*60));
  html=`<div class="debug-split"><div><h3>Location</h3>${select('Teleport destination',o.where||'home',Object.fromEntries(list.map(l=>[l.id,l.n])),v=>o.where=v)}<div class="actions">${btn('Teleport',()=>debugTeleport(L[o.where||'home']),'small primary',unavailable,'pin')}${btn('Go to GPS',()=>debugTeleport(G.pin),'small',unavailable||!G.pin,'map')}</div>${unavailable?'<small>Finish the active ride, assignment or stay first.</small>':''}<hr><h3>City time · Day ${G.day}</h3>${select('Weather',G.weather,{Clear:'Clear',Clouds:'Clouds',Rain:'Rain',Haze:'Haze'},v=>{G.weather=v;cityReport();redraw(true)})}<div class="time-edit"><input type="time" id="sim-time" aria-label="City time" value="${String(Math.floor(total/60)).padStart(2,'0')}:${String(total%60).padStart(2,'0')}">${quick('Set time',()=>{let v=$('sim-time').value;if(v){let [h,m]=v.split(':').map(Number);G.h=h+m/60;syncNPCs(true)}},'clock',inFacility())}</div><div class="actions">${[1,6,24].map(n=>quick('Skip '+n+'h',()=>advance(n),'clock',inFacility()||!!G.rideJob)).join('')}</div></div><div class="box"><h3>Simulation</h3>`;
  html+=Object.entries({traffic:'Traffic',weather:'Daily weather',rent:'Household bills',motives:'Need decay',autonomy:'Autonomy',biology:'Biology',aging:'Aging',accidents:'Accidents',streetLife:'Street events',emotions:'Emotions',socialEvents:'Social events',approaches:'Approaches',biasStories:'Bias stories'}).map(([k,n])=>toggle(n,G.flags[k],v=>G.flags[k]=v)).join('')+'</div></div>'
 }else if(t==='inventory'){
  html=`<div class="between"><h3>Bag quantities</h3>${quick('Add 10 of each',()=>{for(let k in ITEMS)G.inv[k]=Math.min(9999,(G.inv[k]||0)+10)},'bag')}</div>`+grid(Object.entries(ITEMS).map(([k,d])=>editValue(G.inv,k,d[0],9999)).join(''))+'<hr><h3>Kitchen ingredients</h3>'+grid(Object.entries(foodDefs).map(([k,n])=>editValue(G.pantry,k,n,9999)).join(''))+'<hr><h3>Apartment</h3>'+grid(editValue(G.room,'clean','Cleanliness')+editValue(G,'market','Price index',1.65,.68,2))+`<div class="actions">${quick('Restore furniture',()=>G.room.fs.forEach(f=>f.condition=100),'tool')}${quick('Upgrade all',()=>G.room.fs.forEach(f=>f.upgrade=2),'build')}</div>`
 }else if(t==='auto')html=debugAuto(o);
 else{
  const r=G.parole;html='<h3>City record</h3>'+grid(editValue(r,'value','Compliance')+editValue(r,'checks','Check-ins',1000)+editValue(r,'strikes','Strikes',2)+editValue(G,'points','Driving points',120)+editValue(G.stat,'arrests','Arrests',1e6)+editValue(G.stat,'work','Shifts',1e6));
  html+=`<div class="actions">${quick('Clear wanted',()=>{clearHeat();G.local.bolos=[];refreshBulletins();for(const e of G.local.log)if(e.player===p.id)e.pending=false},'shield',inFacility())}${quick('Clear fines',()=>{G.fines=[];G.points=0},'file')}${quick(r.free?'Released':'End parole',()=>{r.free=true;r.value=100;G.released=true},'check',r.free)}${quick('Cancel assignment',()=>{G.task=null;G.pin=null},'close',!G.task||!!G.task?.ride)}</div>`;
  if(p.job)html+='<hr><h3>Career</h3>'+grid(editValue(p.job,'level','Level',4)+editValue(p.job,'perf','Performance')+editValue(p.job,'vac','Vacation days',9));
  if(G.uni)html+='<hr><h3>Westgate University</h3>'+grid(editValue(G.uni,'credits','Credits',999)+editValue(G.uni,'prep','Preparation')+editValue(G.uni,'standing','Standing')+editValue(G.uni,'balance','Tuition due',600));
  html+='<hr><h3>Progress</h3>'+grid(editValue(G.stat,'earned','Earned',1e9)+editValue(G.stat,'fares','Rides',1e6)+editValue(G.stat,'wishes','Wishes',1e6))
 }
 return panel('Debug menu',esc(p.f.name)+' · Day '+G.day+' · '+clock(G.h)+' · '+money(G.cash),tabs({player:'Player',values:'Characters',world:'World',inventory:'Items',auto:'Vehicles',progress:'Progress'},t,k=>{o.tab=k;redraw()})+html,`<small>Edits apply live. Cheats reset on load.</small><div class="flex">${btn('Save game',()=>saveGame(),'small',false,'save')}${btn('Done',back,'primary')}</div>`,'debug-tools','tool')
};
