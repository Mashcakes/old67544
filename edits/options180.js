// The live save owns its simulation switches. A named profile remembers
// those switches but never takes ownership of the character or the save.
const profilesKey180='oop_profiles_180';
const sections180={general:['Play & HUD','play'],display:['Display','desktop'],camera:['Camera','camera'],voices:['Audio & voices','sound'],controls:['Controls','key'],sim:['Simulation','people'],profiles:['Profiles','user']};
const options180={
 general:[['Gameplay',['timeScale','Simulation clock speed','How fast city time passes at 1× play speed.',.5,4,.5,'×'],['liveChat','Live conversations','Talk without pausing the world.']],['On-screen information',['tips','Show guidance','Contextual tips for travel, activities and jobs.'],['bubbles','World labels & thought bubbles','Show names, locations and nearby thoughts.'],['mapNorthUp','Keep the minimap north-up','Otherwise the map turns with your view.']]],
 display:[['Graphics',['quality','Render resolution','Lower for smoother performance, raise for sharper detail.',.55,1.5,.05,'%'],['autoRange139','Adaptive view distance','Shorten distant scenery when frames slow down.']],['Main menu',['classic','Static title illustration','Use the poster instead of live scenes from Palmera.'],['legacySaveCompat','Show earlier saves','Include compatible older files in Load Game.']]],
 camera:[['Mouse look',['mouseSens','Camera sensitivity','Middle-click toggles free orbit.',.3,3,.1,'×'],['captureLook','Capture cursor','Keep turning without hitting the edge of the window.'],['invertX','Invert horizontal look'],['invertY','Invert vertical look']],['Motion',['autocam','Follow vehicle automatically','Recenter behind the vehicle outside free orbit.'],['cuts145','Cinematic activity camera','Allow automatic cuts during trips and activities.'],['shake','Camera shake']]],
 voices:[['Sound',['volume','Master volume','Game audio, music and speech.',0,1,.01,'%'],['muted','Mute all sound']]],
 sim:[['Daily life',...['motives','biology','emotions','aging','family','autonomy'].map(k=>[k,flagNames[k]])],['Around town',...['lifeSimSchedules','traffic','weather','rent','accidents','socialEvents'].map(k=>[k,flagNames[k]])],['Encounters & consequences',...['approaches','trustDialogue','streetLife','biasStories','legalJobParoleLink'].map(k=>[k,flagNames[k]])]]
};
const keys180={controls:['bindings','inputLayout','touch'],voices:['volume','muted','voices132','voiceLevel132']};
const bool180={...defaults,liveChat:true,classic:false,autoRange139:true,cuts145:false,captureLook:window.top===window.self};
function normalize180(raw={}){
 const out={};
 for(const [k,d] of Object.entries(bool180))if(typeof d==='boolean')out[k]=typeof raw?.[k]==='boolean'?raw[k]:d;
 for(const [k,min,max] of [['volume',0,1],['mouseSens',.3,3],['quality',.55,1.5],['timeScale',.5,4],['voiceLevel132',0,1]])out[k]=num(raw?.[k],defaults[k]??.86,min,max);
 out.flags=Object.fromEntries(Object.keys(defaultFlags).map(k=>[k,typeof raw?.flags?.[k]==='boolean'?raw.flags[k]:defaultFlags[k]]));
 out.voices132=Object.fromEntries(Object.keys(channels132).map(k=>[k,raw?.voices132?.[k]===true]));
 out.inputLayout=valid(raw?.inputLayout,['auto','position','character'],'auto');out.bindings={};
 const used=new Set();
 for(const id of Object.keys(bindingNames)){
  const code=raw?.bindings?.[id]??defaultBinding(id);
  if(code===''&&id.startsWith('@'))continue;
  if(!keyChoices.includes(code)||used.has(code)){out.bindings={};break}
  used.add(code);if(code!==defaultBinding(id))out.bindings[id]=code
 }
 return out
}
function current180(){return normalize180({...opt,flags:{...(playing?G.flags:opt.flags),legacySaveCompat:opt.flags.legacySaveCompat}})}
function readProfiles180(list){
 const items=[];
 for(const t of arr(list).slice(0,20)){
  const name=text(t?.name,'',28);if(!name||!t?.options||items.some(v=>v.name.toLowerCase()===name.toLowerCase()))continue;
  items.push({name,options:normalize180(t.options)})
 }return items
}
const profiles180=()=>readProfiles180(store.json(profilesKey180));
const same180=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
function status180(ok=true){
 const e=$('settingStatus180');if(!e||current()?.id!=='settings')return;
 const snapshot=current180(),match=profiles180().find(v=>same180(v.options,snapshot));
 e.textContent=ok?(match?.name||(same180(snapshot,normalize180())?'Default settings':'Custom settings')):'Session only';
 e.title=ok?'Settings are saved automatically. Named profiles only change when updated.':'Browser storage unavailable. Export a backup before leaving.'
}
function apply180(data){
 const next=normalize180(data);
 if(playing){
  const currentFlags=next.flags;next.flags={...opt.flags,legacySaveCompat:currentFlags.legacySaveCompat};
  if(!same180(G.flags,currentFlags)){Object.assign(G.flags,currentFlags);syncNPCs();saveTimer=38}
 }
 opt=next;resetKeys();rebuildBindings();refreshShortcutKeys();putSettings();
 Sound.volume();Sound.refresh132();applyTouch();$('cover').classList.toggle('classic',opt.classic);
 if(playing){hudTimer=0;resizeWorld()}else titleMenu()
}
function reset180(tab){
 const all=tab==='profiles',label=all?'all settings':sections180[tab][0];
 confirmBox('Reset '+label+'?',all?'Restore the game defaults. Saved profiles and game slots will not be deleted.':'Only this section returns to its defaults. Your saved profiles stay unchanged.',()=>{
  const base=normalize180(),v=current180();
  if(!all)for(const k of keys180[tab]||options180[tab].flatMap(([, ...rows])=>rows.map(r=>r[0]))){if(own(defaultFlags,k))v.flags[k]=base.flags[k];else v[k]=base[k]}
  apply180(all?base:v);back();toast(all?'Default settings restored.':label+' reset.')
 },all?'Reset all':'Reset section')
}
function setting180(item){
 const [k,label,help,min,max,step,unit]=item,flag=own(defaultFlags,k),state=flag?(playing&&k!=='legacySaveCompat'?G.flags:opt.flags):opt;
 const value=state[k]??bool180[k],caption=`<span>${esc(label)}${help?`<small>${esc(help)}</small>`:''}</span>`;
 function set(v){
  state[k]=v;
  if(flag&&playing&&k!=='legacySaveCompat'){syncNPCs();hudTimer=0;saveTimer=38;status180();return}
  putSettings();
  if(k==='volume'||k==='muted'){Sound.volume();titleTools();const e=$('quiet180');if(e)e.hidden=!!opt.volume&&!opt.muted}
  if(k==='voiceLevel132')Sound.refresh132();
  if(k==='classic')$('cover').classList.toggle('classic',v);
  if(k==='legacySaveCompat'&&!playing)titleMenu();
  if(k==='quality'&&playing)resizeWorld()
 }
 const key=`data-focus180="${k}"`;
 if(step){
  const fmt=v=>unit==='%'?Math.round(100*v)+'%':Number(v.toFixed(2))+'×';
  const progress=v=>100*(v-min)/(max-min)+'%';
  return `<label class="row180 slider180" ${key}>${caption}<b>${fmt(value)}</b><input type="range" aria-label="${esc(label)}" aria-valuetext="${fmt(value)}" min="${min}" max="${max}" step="${step}" value="${value}" style="--progress:${progress(value)}" ${change((v,el)=>{set(v);el.setAttribute('aria-valuetext',fmt(v));el.style.setProperty('--progress',progress(v));el.closest('label').querySelector('b').textContent=fmt(v)})}></label>`
 }
 return `<label class="row180" ${key}>${caption}<input type="checkbox" aria-label="${esc(label)}" ${value?'checked':''} ${change(set)}></label>`
}
function saveProfile180(original=''){
 show('name180',{original,name:original})
}
V.name180=o=>{
 const list=profiles180(),entry=list.find(x=>x.name===o.original);
 const save=()=>{
  const name=text(o.name,'',28);
  if(!name)return toast('Enter a profile name.');
  if(list.some(t=>t!==entry&&t.name.toLowerCase()===name.toLowerCase()))return toast('That name is in use. Pick another name or update that profile.');
  if(entry)entry.name=name;
  else if(list.length<20)list.unshift({name,options:current180()});else return toast('Remove a profile to make space.');
  const ok=store.set(profilesKey180,JSON.stringify(list));back();toast(ok?'Profile saved.':'Session only · export before leaving.');
 };
 return panel(entry?'Rename profile':'Save profile',entry?'Your saved preferences stay the same.':'Save these settings, including controls and simulation switches.',input('Profile name',o.name,x=>{o.name=x},28),btn('Cancel',back)+btn(entry?'Rename':'Save profile',save,'primary',false,'save'),'narrow','user')
};
function library180(){
 const v=current180(),items=profiles180();
 const rows=items.map(t=>{
  const match=same180(v,t.options),s=t.options;
  const act=(label,info,run)=>confirmBox(label+' “'+t.name+'”?',info,()=>{run();back()},label);
  const storeProfiles=all=>{if(!store.set(profilesKey180,JSON.stringify(all)))toast('Session only · export before leaving.')};
  const apply=()=>act('Apply','This changes your controls, audio, display and '+(playing?'this game’s simulation.':'the defaults for new games.'),()=>apply180(s));
  const update=()=>act('Update','Replace the stored settings with your current choices.',()=>{t.options=current180();storeProfiles(items)});
  const remove=()=>act('Delete','This removes the settings profile only, not your game saves.',()=>storeProfiles(items.filter(x=>x!==t)));
  return `<section class="preset180"><div class="between"><strong>${esc(t.name)}</strong>${match?tag('In use','good'):btn('Apply',apply,'small selected')}</div><small>${s.timeScale}× clock · ${Math.round(s.quality*100)}% resolution · ${Object.values(s.voices132).filter(Boolean).length} voices on</small><div class="flex">${btn('Update',update,'small',match)}${btn('Rename',()=>saveProfile180(t.name),'small')}${btn('Export JSON',()=>export181('settings',null,t),'small',false,'download')}${btn('Delete',remove,'small bad')}</div></section>`
 }).join('');
 return `<div class="presets180">${btn('Save new profile',()=>saveProfile180(),'fill',items.length>=20,'plus')}${rows||'<p class="empty180">No profiles yet. Save your settings to switch between play styles or devices.</p>'}<h3>Transfer</h3>${tile('folder','Save backups','Export all settings and game saves, or import a JSON file.',()=>show('transfer'))}</div>`
}
function openTab180(o,key,focus='',group=''){
 o.tab=key;o.focus180=focus;o.pos180=0;if(group)o.group=group;redraw()
}
function find180(o,term){
 const list=$('hits180'),main=$('main180'),q=term.trim().toLowerCase();
 list.hidden=!q;main.hidden=!!q;if(!q)return;
 const entries=[];
 for(const [id,[title]] of Object.entries(sections180)){
  entries.push([id,title,'']);
  for(const [, ...items] of options180[id]||[])for(const [k,name,help] of items)entries.push([id,name,k,'',help]);
 }
 for(const [g,keys] of Object.entries(bindingSets))for(const [id,name] of keys)entries.push(['controls',name,id,g,'keys keyboard shortcuts']);
 for(const [id,name] of Object.entries(channels132))entries.push(['voices',name,id,'','speech']);
 entries.push(['voices','Voice volume','voiceLevel132','','speech']);
 entries.push(['profiles','Export or import JSON','','','save backup download settings profiles'],['controls','Keyboard input & touch controls','','','layout remap bindings'],['display','Fullscreen','']);
 const matches=entries.filter(([id,name,,,help])=>q.split(/\s+/).every(word=>(name+' '+sections180[id][0]+' '+(help||'')).toLowerCase().includes(word)));
 list.replaceChildren();
 for(const [id,name,key,group] of matches){
  const b=document.createElement('button');b.innerHTML=`${ic(sections180[id][1],17)}<span>${esc(name)}<small>${esc(sections180[id][0])}</small></span>${ic('right',15)}`;
  b.onclick=()=>openTab180(o,id,key,group);list.appendChild(b)
 }
 if(!matches.length)list.textContent='No settings found. Try “camera”, “traffic” or “keyboard”.'
}
function bind180(o){
 const pane=$('main180');if(!pane)return;
 $('find180').oninput=e=>find180(o,e.target.value);status180();
 pane.scrollTop=o.pos180||0;pane.onscroll=()=>{if(!pane.hidden)o.pos180=pane.scrollTop};
 const k=o.focus180;delete o.focus180;if(!k)return;
 let item=[...pane.querySelectorAll('[data-focus180]')].find(x=>x.dataset.focus180===k);
 if(o.tab==='controls')item=pane.querySelectorAll('.binding-row')[(bindingSets[o.group||'Play']).findIndex(r=>r[0]===k)];
 if(!item&&o.tab==='voices')item=[...pane.querySelectorAll('.listrow')].find(r=>r.innerText===channels132[k]);
 if(item){item.classList.add('found180');item.scrollIntoView({block:'center'})}
}
V.settings=o=>{
 const tab=own(sections180,o.tab)?o.tab:'general',titles=Object.entries(sections180),selected=sections180[tab][0];
 const notes={general:'Set the pace and choose what appears while you play.',display:'Adjust performance and the main menu.',camera:'Adjust how the view follows you on foot and on the road.',voices:'Set the mix and choose who you hear.',controls:'Change key assignments and touch controls.',sim:playing?'Changes apply to the current game only.':'These are the defaults for new games. Existing saves keep their own settings.',profiles:'Save a named copy of your preferences. Changes won’t overwrite your profiles.'};
 const nav=titles.map(([id,[title,icon]])=>`<button type="button" aria-pressed="${tab===id}" ${action(()=>openTab180(o,id))}>${ic(icon,19)}<span>${esc(title)}</span></button>`).join('');
 const choose=`<select aria-label="Settings section" ${change(k=>openTab180(o,k))}>${titles.map(([id,[name]])=>`<option value="${id}" ${id===tab?'selected':''}>${esc(name)}</option>`).join('')}</select>`;
 let rows=(options180[tab]||[]).map(([title,...items])=>`<h3>${title}</h3><section class="group180">${items.map(setting180).join('')}</section>`).join('');
 if(tab==='display')rows+=`<div class="actions">${btn('Fullscreen',fullscreen,'grow',false,'full')}${$('root')?'<a class="btn grow" download="out-on-parole.html" href="/out-on-parole.html">'+ic('download',17)+' Offline HTML</a>':''}</div>`;
 if(tab==='voices')rows+=`<p class="gold" id="quiet180" ${opt.volume&&!opt.muted?'hidden':''}>Master sound is muted.</p>`+voicePanel132();
 if(tab==='controls')rows=bindingPanel(o);if(tab==='profiles')rows=library180();
 const content=`<div class="studio180"><nav aria-label="Settings">${choose}<label class="filter180">${ic('search',17)}<input type="search" placeholder="Find a setting" aria-label="Search settings" autocomplete="off" id="find180"></label><div class="switch180">${nav}</div></nav><div id="hits180" hidden></div><div id="main180"><div class="heading180"><h2>${esc(selected)}</h2>${btn(tab==='profiles'?'Reset all settings':'Reset section',()=>reset180(tab),'small',false,'reset180')}</div><p>${notes[tab]}</p>${rows}</div></div>`;
 const footer=`<span class="active180">${ic('check',16)}<span id="settingStatus180"></span></span>${tab==='profiles'?'':btn('Save profile',()=>saveProfile180(),'save180',false,'save')}${btn('Done',back,'primary')}`;
 return panel('Settings','',content,footer,'options180','gear')
};
