window.addEventListener('storage',e=>{if(e.key===null)slotBrief242.clear();else slotBrief242.delete(e.key)});
function brief242(k){
 if(slotBrief242.has(k))return slotBrief242.get(k);
 const v=store.json(k);if(!v)return null;
 const a=v.people?.[v.active]||v.people?.me,f=a?.f||v.profile||v.player?.profile;
 const b={name:text(f?.name,'Palmera resident',32),day:int(v.day,1,1,100000),h:num(v.h??v.dayHours??v.hour,-1,-1,24),cash:num(v.cash),bank:num(v.bank),e:own(EM,v.emotion242)?v.emotion242:null,at:num(v.savedAt,0,0,8e15)};
 slotBrief242.set(k,b);return b
}
function slotLine242(v,k){
 const when=days[mod(v.day-1,7)].slice(0,3)+', '+short227(v.day,true)+(v.h>=0?' · '+usClock44(v.h):'');
 const mood=v.e?' · <span style="color:'+EM[v.e][1]+'">'+EM[v.e][0]+'</span>':'';
 const label=v.at?'Saved '+new Date(v.at).toLocaleString():'';
 return `<b>${esc(v.name)}${mood}</b><time title="${esc(label)}">${esc(when)}</time><span class="balance242">${money(v.cash)} cash · ${money(v.bank)} bank</span>${memory.has(k)?'<span class="alert242">Session only · download to keep</span>':''}`
}