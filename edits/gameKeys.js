// Translate only game controls delivered by the browser. Text entry and
// shortcuts belonging to the browser never enter the held-action map.
const codeLabels={Minus:'-',Equal:'=',Semicolon:';',Comma:',',Period:'.',BracketLeft:'[',BracketRight:']',Slash:'/',Quote:"'",Backslash:'\\',Backquote:'`',Space:' ',ShiftLeft:'shift',ShiftRight:'shift',NumpadEnter:'enter'};
const motionKeys=new Set(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright']);
function gameKey(e){
 const code=['Unidentified','Process','Unknown'].includes(e.code)?'':e.code||'',typed=(e.key||'').toLowerCase();
 const position=/^Key[A-Z]$/.test(code)?code[3].toLowerCase():/^(?:Digit|Numpad)[0-9]$/.test(code)?code.at(-1):own(codeLabels,code)?codeLabels[code]:code.toLowerCase();
 if(!typed||['unidentified','unknown','dead','process'].includes(typed))return position;
 if(!position||typed==='escape')return typed;
 if(opt.inputLayout==='character'&&!e.shiftKey&&keyChoices.includes(typed))return typed;
 if(opt.inputLayout==='position'||e.shiftKey&&(/^Digit/.test(code)||own(codeLabels,code)))return position;
 return keyChoices.includes(typed)?typed:position
}
function captureBinding(e){
 if(current()?.id!=='bindKey'||gameKey(e)==='escape'||['SELECT','TEXTAREA','INPUT'].includes(e.target.tagName))return false;
 if(e.metaKey||e.ctrlKey||e.altKey)return false;
 if(gameKey(e)==='enter'&&e.target.closest?.('button'))return false;
 e.preventDefault();if(e.repeat)return true;
 const o=current().arg,k=gameKey(e);o.pending=keyChoices.includes(k)?k:'';o.error=o.pending?'':'That key is reserved. Choose another.';redraw();return true
}
function controlSlot(e,k){return e.code&&!['Unidentified','Unknown','Process'].includes(e.code)?e.code:k}
function pressBinding(e,k){
 const id=physicalInputs.get(k);if(!id)return;
 if(['arrowup','arrowdown','arrowleft','arrowright',' ','tab','enter','home','end','pageup','pagedown','backspace'].includes(k)||/^f\d+$/.test(k))e.preventDefault();
 const slot=controlSlot(e,k);if(e.repeat&&(!motionKeys.has(id)||heldBindings.has(slot)))return;
 // A missing key-up must not lock out subsequent presses. Continuous movement
 // can also resume when an overlay closes part-way through a held key.
 const old=heldBindings.get(slot);if(old&&old!==id)key[old]=false;
 heldBindings.set(slot,id);key[id]=true;if(id!=='shift')handleKey(id)
}
function releaseBinding(e){
 if(!heldBindings.size)return;
 const k=gameKey(e);let slot=controlSlot(e,k),id=heldBindings.get(slot);
 if(!id){id=physicalInputs.get(k);if(!id||!key[id])return;slot=[...heldBindings].find(([,v])=>v===id)?.[0]}
 heldBindings.delete(slot);if([...heldBindings.values()].includes(id))return;
 if(id==='shift'&&key.shift&&!royalGate.open&&playing&&atWheel()&&!ui.length)handleKey(id);key[id]=false
}