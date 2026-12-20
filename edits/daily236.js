// Consecutive *board* dates count, even if yesterday is finished after
// today's game. Stitch the two runs together instead of resetting either.
function previous236(g){
 const days=[];
 for(const row of arr(g?.past236).slice(-4)){
  const start=int(row?.[0]),end=int(row?.[1]);
  if(start>0&&end>=start&&end<g.last-g.streak&&(!days.length||days.at(-1)[1]+1<start))days.push([start,end])
 }
 return days
}
function runs236(g){
 return g.last?[...(g.past236||[]),[Math.max(1,g.last-g.streak+1),g.last]]:[]
}
function credit236(g,n){
 const runs=runs236(g);if(runs.some(([a,b])=>a<=n&&n<=b))return false;
 runs.push([n,n]);runs.sort((a,b)=>a[0]-b[0]);
 const merged=[];
 for(const [a,b] of runs){
  const prev=merged.at(-1);
  if(prev&&prev[1]+1===a)prev[1]=b;else merged.push([a,b])
 }
 const [a,b]=merged.pop();g.last=b;g.streak=b-a+1;g.past236=merged.slice(-4);return true
}
const count236=(b,m=b.moves)=>m+(b.game?m===1?' try':' tries':m===1?' turn':' turns');
function continue236(u,o,g,i,problem){
 return ['daily','carry236'].map(mode=>{
  const b=g[mode];if(!b||b.won||b.day>=G.day)return '';
  const date=short227(b.day,G.day-b.day>=365),resume=()=>start231(u,o,i,mode,true);
  return `<button class="continue236" ${action(resume)} aria-label="${games231[i]} · Resume ${date}" ${problem?'disabled':''}>${ic('clock',14)}<strong>Resume ${date}</strong><span>${progress231(b)}</span>${ic('right',13)}</button>`
 }).join('')
}
function record236(g,i){
 const runs=runs236(g),week=Array.from({length:7},(_,j)=>{
  const n=G.day+j-6;if(n<1)return '<i></i>';
  const done=runs.some(([a,b])=>n>=a&&n<=b),open=[g.daily,g.carry236].some(b=>b?.day===n&&!b.won);
  const label=long227(n)+(done?', solved':open?', in progress':', not played');
  return `<span class="${done?'won236':open?'open236':''}" title="${label}" aria-label="${label}">${days[mod(n-1,7)].slice(0,2)}<b>${done?ic('check',15):date227(n).getUTCDate()}</b></span>`
 }).join('');
 const family=G.house.map(k=>G.people[k]).filter(a=>a&&!a.dead).map(a=>({a,b:a.play231?.games[i]?.daily})).filter(t=>t.b?.day===G.day&&t.b.won).sort((x,y)=>x.b.moves-y.b.moves);
 const scores=family.length&&G.house.length>1?`<div class="ranks236"><small>Household · ${short227(G.day)}</small>${family.map(({a,b})=>`<div><strong>${esc(shortName(a))}${a===p?' · You':''}</strong><span>${count236(b)}</span></div>`).join('')}</div>`:'';
 return `<article class="record236"><div class="result231"><strong>${games231[i]}</strong><span>${g.wins} won</span><span>${g.best?'Best: '+count236({game:i},g.best):'No daily best'}</span></div><div class="week236">${week}</div><div class="result231"><small>Daily streak · ${g.last>=G.day-1?g.streak:0}</small><small>${g.last?'Last solved '+short227(g.last,true):'Play a daily to get started'}</small></div>${scores}</article>`
}
