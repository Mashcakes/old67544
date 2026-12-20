// IDs below are the original logical keys. Dispatch, including held movement,
// collisions with contextual actions and touch controls, is not remapped.
const bindingSets={
 Play:[['w','Forward / throttle'],['s','Back / brake'],['a','Left'],['d','Right'],['shift','Sprint / speed limiter'],[' ','Jump / brake / finish'],['e','Interact'],['f','Enter / exit a vehicle'],['v','Talk / drive controls'],['r','Services / radio'],['o','Door / objects'],['c','Camera'],['q','Look left / campus'],['z','Look right / storage'],['x','Horn / bell'],['h','Toggle stance'],['5','Gear & licenses'],['tab','Switch household'],['arrowup','Forward · alternate'],['arrowdown','Back · alternate'],['arrowleft','Left · alternate'],['arrowright','Right · alternate']],
 Drive:[[',','Left indicator'],['.','Right indicator'],[';','Hazards'],['b','Restraint / build / skip ride'],['k','Cruise / parole file'],['[','Lower cruise speed'],[']','Raise cruise speed'],['y','Parking / hail cab'],['g','Fleet / request a lift'],['n','Objective / hurry ride'],['@driveLamps','Cycle headlights'],['@driveMode','Drive mode / riding effort'],['@drivePark','Shift to park'],['@driveReverse','Shift to reverse'],['@driveNeutral','Shift to neutral'],['@driveDrive','Shift to drive'],['@driveAuto','Automatic transmission'],['@driveAC','Cabin A/C'],['@driveCancel','Cancel signals'],['@driveUnits','Switch mph / km/h']],
 City:[['p','Phone'],['m','Map'],['i','Inventory'],['j','Jobs'],['l','Life'],['u','Household'],['t','Cycle clock speed'],['1','Normal speed'],['2','Double speed'],['3','Four times speed'],['4','Eight times speed'],['6','Medical care'],['7','Member interaction'],['8','Leave an encounter'],['9','Report / call for help'],['0','Meet a friend'],['@calendar','Calendar'],['@wait','Pass time'],['@documents','Documents'],['@shift','My shift'],['@bag','Bags & pockets']]
};
const bindingNames=Object.fromEntries(Object.values(bindingSets).flat()),heldBindings=new Map(),physicalInputs=new Map();
const defaultBinding=id=>id.startsWith('@')?'':id;
const boundTo=id=>opt.bindings?.[id]??defaultBinding(id);
const inputNames={' ':'Space',shift:'Shift',tab:'Tab',arrowleft:'←',arrowright:'→',arrowup:'↑',arrowdown:'↓',enter:'Enter','':'Unassigned'};
const printedKey=k=>inputNames[k]||k.toUpperCase();
const keyHint=id=>esc(printedKey(boundTo(id)));
const keyChoices=[...Object.keys(bindingNames).filter(k=>!k.startsWith('@')),...Array.from("-=/`'\\"),'enter','home','end','pageup','pagedown','insert','delete','backspace','f2','f3','f4','f6','f7','f8','f9'];
function rebuildBindings(){
 const b=opt.bindings||{};physicalInputs.clear();
 for(const id of Object.keys(bindingNames)){
  const k=own(b,id)?b[id]:defaultBinding(id);
  if(k===''&&id.startsWith('@'))continue;
  if(!keyChoices.includes(k)||physicalInputs.has(k)){opt.bindings={};return rebuildBindings()}
  physicalInputs.set(k,id)
 }
}
rebuildBindings();
function controlHints(html){
 if(!html||!opt.bindings)return html;
 return html.replace(/<kbd>([^<>]+)<\/kbd>/g,(m,s)=>'<kbd>'+s.split(' ').map(w=>{const token=w==='Space'?' ':w.toLowerCase();return own(bindingNames,token)?keyHint(token):w}).join(' ')+'</kbd>')
}
function bindingPanel(o){
 const g=o.group||'Play';
 const header=`<div class="keys-top"><span>Gameplay keys</span>${btn('Reset all',()=>confirmBox('Restore default keys?','Custom keys and optional shortcuts will be cleared.',()=>{opt.bindings={};rebuildBindings();putSettings();refreshShortcutKeys();back();redraw()},'Reset all'),'small')}</div>`;
 const tabsHtml=tabs({Play:'Movement',Drive:'Vehicle',City:'Shortcuts'},g,v=>{o.group=v;redraw()});
 return header+tabsHtml+`<p class="small-text">Select a key to change it. Shared keys keep their context. Esc always goes back.</p><div class="binding-list">${bindingSets[g].map(([id,n])=>`<button class="binding-row ${boundTo(id)?'':'unused'}" ${action(()=>show('bindKey',{id}))} aria-label="Change ${esc(n)} key"><span>${esc(n)}</span><kbd>${keyHint(id)}</kbd></button>`).join('')}</div><p>Changes are saved on this device. Menu navigation, touch and mouse controls stay the same.</p>`
}
V.bindKey=o=>{
 const id=o.id,k=o.pending,other=physicalInputs.get(k),conflict=!!other&&other!==id;
 const ok=!!k&&(!conflict||boundTo(id)||other.startsWith('@'));
 const msg=conflict?(ok?'Swap with '+bindingNames[other]+' ('+keyHint(id)+')?':'Already used for '+bindingNames[other]+'. Move that binding first.'):o.error||'Press a key now, or choose from the list.';
 return panel('Assign key',bindingNames[id],`<div class="key-capture"><kbd>${k?esc(printedKey(k)):keyHint(id)}</kbd><p role="status">${msg}</p></div>`+select('Keyboard',k||'',Object.fromEntries([['','Choose a key'],...keyChoices.map(k=>[k,printedKey(k)])]),v=>{o.pending=v;o.error='';redraw()})+`<div class="actions">${id.startsWith('@')?btn('Remove shortcut',()=>bindAction(id,''),'grow',!boundTo(id)):btn('Use default · '+esc(printedKey(id)),()=>{o.pending=id;o.error='';redraw()},'grow',id===boundTo(id))}</div>`,btn('Cancel',back)+btn(conflict?'Swap keys':'Save key',()=>bindAction(id,k),'primary grow',!ok),'narrow','gear')
};
function bindAction(id,k){
 const other=physicalInputs.get(k);if(!own(bindingNames,id)||!keyChoices.includes(k)&&!(k===''&&id.startsWith('@')))return;
 if(other&&other!==id&&!boundTo(id)&&!other.startsWith('@'))return;
 opt.bindings??={};if(other&&other!==id)opt.bindings[other]=boundTo(id);opt.bindings[id]=k;
 rebuildBindings();resetKeys();putSettings();refreshShortcutKeys();hudTimer=0;back()
}
function physicalKey(e){
 const punct={Minus:'-',Equal:'=',Semicolon:';',Comma:',',Period:'.',BracketLeft:'[',BracketRight:']',Slash:'/',Quote:"'",Backslash:'\\',Backquote:'`'};
 return e.shiftKey&&e.code.startsWith('Digit')?e.code.slice(5):e.shiftKey&&punct[e.code]||e.key.toLowerCase()
}
function captureBinding(e){
 if(current()?.id!=='bindKey'||e.key==='Escape'||e.target.tagName==='SELECT')return false;
 if(e.metaKey||e.ctrlKey||e.altKey)return false;
 if(e.key==='Enter'&&e.target.closest?.('button'))return false;
 e.preventDefault();if(e.repeat)return true;
 const o=current().arg,k=physicalKey(e);o.pending=keyChoices.includes(k)?k:'';o.error=o.pending?'':'That key is reserved. Choose another.';redraw();return true
}
function pressBinding(e,k){
 const id=physicalInputs.get(physicalKey(e));if(!id)return;
 if(['arrowup','arrowdown','arrowleft','arrowright',' ','tab','enter','home','end','pageup','pagedown','backspace'].includes(k)||k.startsWith('f')&&k.length>1)e.preventDefault();
 if(e.repeat)return;heldBindings.set(e.code||k,id);key[id]=true;if(id!=='shift')handleKey(id)
}
function releaseBinding(e){const code=e.code||e.key.toLowerCase(),id=heldBindings.get(code);if(!id)return;heldBindings.delete(code);if(id==='shift'&&key.shift&&!royalGate.open&&playing&&atWheel())handleKey(id);key[id]=false}
function mappedShortcut(k){
 if(liveQuestion()||deciding()||G.rideJob||exchange)return;
 if(!k.startsWith('@drive'))return k==='@shift'?p.job?show('shift'):show('work',{tab:'jobs'}):show(({'@calendar':'calendar','@wait':'wait','@documents':'credentials','@bag':'packs'})[k]);
 if(!atWheel()||washJob||playerStop()||parkAssist)return;const c=car(),m=rig(c),s=k.slice(6).toLowerCase();
 const rotate=(v,a)=>a[(a.indexOf(v)+1)%a.length];
 if(s==='lamps')toast('Lights · '+(m.lamps=rotate(m.lamps,['auto','on','off'])));
 else if(s==='mode')toast('Mode · '+(m.mode=rotate(m.mode,['normal','sport','eco'])));
 else if(s==='cancel'){c.hazards=false;setTurn(c,0)}
 else if(s==='units')G.modern.miles=!G.modern.miles;
 else if(s==='ac'){if(!c.own||isOpenRide(c)||!c.fuel)return toast('A/C unavailable');const b=storageFor(c);b.air=!b.air;toast(b.air?'A/C on':'A/C off')}
 else if(!lightRide(c)){shiftDrive(c,s);if(abs(c.s)<.4)toast('Transmission · '+cap(s))}
 hudTimer=0
}
