const lists318=()=>listNames291.concat(G.diary227.lists318||[]);
const lines318=()=>$('steps318').value.split(/\r?\n/).map(v=>v.trim()).filter(Boolean);
function read318(t){
 const steps318=arr(t.steps318).slice(0,12).map(v=>text(v,'',72)).filter(Boolean),max=(1<<steps318.length)-1;
 const ticks318={};
 if(max&&t.ticks318&&typeof t.ticks318==='object')for(const [k,v] of Object.entries(t.ticks318).slice(-96)){
  if(+k>0&&+k<=100000&&Number.isInteger(+k)&&Number.isInteger(v)&&v>0)ticks318[+k]=v&max
 }
 return steps318.length?{steps318,ticks318}:{}
}
function write318(t,one,date,day){
 const steps318=lines318(),ticks318={};
 if(!steps318.length)return {steps318:[],ticks318};
 const old=t?.steps318||[],seen=new Set();
 // Reordering an edited checklist should not mark the wrong item done.
 const from=steps318.map(name=>{const i=old.findIndex((s,j)=>!seen.has(j)&&name===s);seen.add(i);return i});
 for(const [k,bits] of Object.entries(t?.ticks318||{})){
  if(one&&+k!==date)continue;
  const mask=from.reduce((m,i,j)=>i!==-1&&bits&(1<<i)?m|(1<<j):m,0);
  if(mask)ticks318[one||!t.repeat&&+k===t.day?day:k]=mask
 }
 return {steps318,ticks318}
}
function stepsEditor318(e,o){
 return `<details class="steps318" ${o.inputs227?.steps318||e.steps318?.length?'open':''}><summary>${glyph305('steps318',18)}Subtasks</summary><label>One per line · up to 12<textarea rows="4" id="steps318" maxlength="875" placeholder="Add a step">${esc((e.steps318||[]).join('\n'))}</textarea></label></details>`
}
function tick318(t,d,i){
 if(!G.diary227.events.includes(t)||!occurs227(t,d)||!t.steps318?.[i])return;
 const ticks=t.ticks318??={};ticks[d]=(ticks[d]||0)^(1<<i);
 if(!ticks[d])delete ticks[d];
 if(Object.keys(ticks).length>96)delete ticks[Object.keys(ticks)[0]];
 saveTimer=39;redraw(true)
}
