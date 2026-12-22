function level399(u){
 const a=u.data,b=a.cell397,r=b.last,k=source397(u),recent=r&&r.t<=now()+.0001;
 const tint=a.charge<13?'#de493c':a.save?'#db9025':'#24b96c';
 const power=k&&a.charge<limit225(u);
 const line=recent&&(!power||k!==r.k||now()-r.t>.001)?`<small>Last charge · ${names397[r.k]}<br>${pct398(r.from)} → ${pct398(r.to)} · ${forDay(r.t)===G.day?'Today':short227(forDay(r.t))}, ${deviceTime237(mod(r.t,24),u)}</small>`:'';
 return `<section class="power170 cell399" style="--tint399:${tint}"><div><strong>${pct398(a.charge)}</strong>${power?ic('bolt',24):''}<span>${esc(batteryLine225(u))}</span></div><div class="bar399" role="meter" aria-label="Battery level" aria-valuenow="${Math.floor(a.charge)}" aria-valuemin="0" aria-valuemax="100"><b style="width:${a.charge}%"></b>${a.limit225?'<i></i>':''}</div>${line}</section>`
}
function graph399(u,o){
 const h=Math.floor(now()+1e-8),first=h-23;
 const rows=u.data.cell397.hrs.filter(r=>r[0]>=first&&r[0]<=h);
 const label=t=>deviceTime237(mod(t,24),u),min=t=>u.data.clock170?clock(t).slice(0,2):String(mod(t,12)||12)+(mod(t,24)<12?'a':'p');
 const range=o.range399,selection=Number.isInteger(range)?rows.filter(r=>r[0]>=range&&r[0]<range+4):rows;
 const draw=i=>selection.reduce((n,r)=>n+r[i],0),loss=[3,4,5,6].map(draw),total=loss.reduce((a,b)=>a+b,0);
 const amount=v=>v<=0?'0%':v<1?'<1%':Math.round(v)+'%';
 const labelRange=t=>label(t)+' – '+(t+4>h?'Now':label(t+4));
 const pick=t=>{o.range399=range===t?undefined:t;redraw(true)};
 const groups=Array.from({length:6},(_,i)=>{
  const start=first+i*4,bars=[];let has=false;
  for(let j=0;j<4;j++){
   const r=rows.find(v=>v[0]===start+j);has||=!!r;
   bars.push(r?`<i class="${r[2]>.001?'fed399':r[1]<13?'low399':''}"><b style="height:${Math.max(2,r[1])}%"></b></i>`:'<i></i>')
  }
  return `<button aria-label="${labelRange(start)}" aria-pressed="${start===range}" ${has?'':'disabled'} ${action(()=>pick(start))}><span>${bars.join('')}</span><small>${min(start)}</small></button>`
 });
 const breakdown=['Standby','Apps & transfers','Calls & media','Navigation'].map((n,i)=>loss[i]>.0001?`<div class="use399"><span>${n}</span><b>${Math.round(100*loss[i]/total)}%</b></div>`:'').join('');
 const context=range!=null?`<button ${action(()=>pick(range))}>All hours</button>`:'<span>24 hours</span>';
 return `<section class="history399"><header><strong>${range==null?'Battery level':labelRange(range)}</strong>${context}</header><div class="chart399">${groups.join('')}<div><small>100%</small><small>50%</small><small>0%</small></div></div><div class="key399"><i></i>On battery<i></i>Charging</div><div class="sum399"><span>Used <b>${esc(amount(total))}</b></span><span>Added <b>${esc(amount(draw(2)))}</b></span></div>${breakdown?`<small>Share of battery use</small>${breakdown}`:'<small>Usage appears as this phone runs.</small>'}</section>`
}
