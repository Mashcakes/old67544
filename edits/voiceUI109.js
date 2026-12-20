function voicePicker109(f,refresh){
 const t=instrument109(f),names=ranges109.map(([label],i)=>label+' · '+bounds109({...t,register109:i}).map(note109).join('–'));
 return `<div class="between"><h3>Singing voice</h3>${btn('Hear voice',()=>Sound.sample109(f),'small',false,'music')}</div><div class="cols keep">${select('Natural range',f.register109,names,v=>{f.register109=+v;refresh()})}${select('Tone',f.tone109,colors109,v=>{f.tone109=+v;refresh()})}</div>${range('Vibrato',f.vibrato109,0,100,1,v=>f.vibrato109=+v)}<p class="style-copy">Your range and tone follow you into Roomtone. Practice improves control and extends your comfortable range.</p>`
}
function rangeCard109(o,d){
 const s=d.studio98.sing103,t=s.take109;if(!t)return '';
 const [lo,hi]=bounds109(t),plan=linePlan109(d),keys=plan.notes;
 let best=plan;for(let j=1;j<12;j++){const v=linePlan109(d,mod(d.key+j,12));if(v.cost<best.cost-.001)best=v}
 const count=n=>keys.filter(v=>v===n).length,max=Math.max(...keys.map(count),1);
 const strip=ticks98(hi-lo+1,i=>{const n=lo+i;return `<i title="${note109(n)} · ${count(n)} notes"><b style="height:${Math.round(count(n)/max*100)}%"></b></i>`}).join('');
 const message=!keys.length?'No vocal phrases in mix':t.strength<36?'Voice tired · rest or drink water':t.warm?'Warmed up':plan.edge?plan.edge+' notes near limit':'Comfortable range';
 const btn=button98(best===plan?'Key fits':'Fit key · '+keys49[best.key],()=>change98(o,()=>{d.key=best.key}),'lit98',best===plan);
 return `<div class="range109"><div><b>${esc(artistName49(p))}</b><small>${message} · ${t.control}% control</small></div><div class="scale109"><span>${note109(lo)}</span>${strip}<span>${note109(hi)}</span></div>${btn}</div>`
}