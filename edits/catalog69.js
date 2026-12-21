// Small vector prints ship inside the portable file, with no remote art.
const prints69=[
 '<circle cx="125" cy="43" r="27" fill="#bdcfe9"/><path d="M99 50q30 4 51-18M108 63q27-1 44-19" stroke="#9ab0d3" stroke-width="3" fill="none"/><ellipse cx="124" cy="43" rx="52" ry="7.8" transform="rotate(-22 124 43)" stroke="#ffdb9b" fill="none" stroke-width="2.7"/><path d="M0 0h79L48 12 17 42l-7 45 170-18v31H0z"/><path d="M73 71h34v-7l10-4v10h48v9H73zM70 57l-16-4-20 5 12 6z"/><path d="M95 73h39m-89-15h9" stroke="#ffe59b" stroke-width="2" stroke-dasharray="4 2"/>',
 '<circle cx="130" cy="49" r="27" fill="#ffd5a0"/><path d="M0 81v-19h18V44h18v20h21v-9h13v15h23V45h11V33h3v16h10v17h10V55h10v18h12V54h12v-9h6v-9h2v10h11v54H0" opacity=".65"/><path d="M0 76h180v24H0zM48 76v-9q0-14 10-14t11 14v9m7 1V65q0-13 8-13t11 13v13"/><circle cx="59" cy="48" r="6"/><circle cx="84" cy="46" r="7"/><path d="M1 8q88 44 179-5" fill="none" stroke="#fff0bf" stroke-width="3.7" stroke-dasharray="2 9" stroke-linecap="round"/>',
 '<circle cx="125" cy="48" r="35" fill="#ffc875"/><g transform="rotate(16 112 52)"><path d="M87 81l15-53q2-10 12-5t2 13L95 85zM136 76l3-54 5-4v15h4V17h4v16h4V18l5 3v22l-7 8-2 32z"/></g><path d="M0 75h180v25H0zM68 46h81q0 35-42 36T68 46"/><path d="M94 32c-8-8 7-11 0-18m14 18c-7-9 8-13 2-20M74 54h67" stroke="#ffeaa5" stroke-width="3" fill="none"/>',
 '<circle cx="133" cy="40" r="29" fill="#edf0cb"/><path d="M51 92V49l12-21 12 21V37h18V28l17-19 19 19v9h20v12l10-25 10 25v43M0 90Q72 72 180 80v20H0z"/><path d="M2 69l24-55 20 53-8-3 12 22H0zM134 26l-10-4 7 1 3-4 5 4 7-2-11 6z"/><path d="M80 46v10m21-25v7m39 21v9m19-18v8M67 69v8" stroke="#fab374" stroke-width="5"/><path d="M110 79V62a5 5 0 0110 0v17z" fill="#fff1bc"/>',
 '<path d="M0 41h166l14 47H0z"/><path d="M24 72V38l127-13 14 8 6 28z" fill="#9ba3bf"/><path d="M30 43l89-9v13L30 54zm101-10 23-2 6 12-28 2z"/><path d="M137 54l6-1m14-1 6-1M33 48l64-7" stroke="#ffd7a6" stroke-width="4" stroke-dasharray="7 3"/><path d="M0 6l132 19 48-15M0 81l180-20v39H0z"/><path d="M4 99l147-35M95 99l69-35" fill="none" stroke="#99cce8" opacity=".7" stroke-width="1.8"/>',
 '<circle cx="134" cy="44" r="26" fill="#ffda9f"/><path d="M0 62h180v38H0z" fill="#246788"/><path d="M34 77h92m-12-10h55m-42 5h30" stroke="#ffbe77" stroke-width="2"/><path d="M0 80q74-13 180 9v11H0zM74 86Q94 42 69 23l6 2q29 18 11 64M69 23Q39 0 22 24q27-7 47 2Q37 11 31 54q15-22 40-27Q47 37 57 62q6-25 16-34 13-1 39 14Q108 19 76 21q21-8 31-6Q93 5 74 21Q74 6 58 3z"/>'
];
function print69(f){
 const r=rng(mix69(f.root,112)),n=f.id,haze=['#94bdfa','#fc9c90','#ffc28c','#928aca','#67c3e5','#ffa976'][n];
 let bits='';for(let i=0;i<(n===0?68:26);i++){
  const x=r(0,185).toFixed(1),y=r(0,83).toFixed(1);
  bits+=n===4?`<path d="M${x} ${y}l-5 10" stroke="#b8e1f9" opacity=".45"/>`:`<circle cx="${x}" cy="${y}" r="${r(.26,1.05).toFixed(2)}" fill="#fff0c8"/>`
 }
 return `<svg class="set55 original69" viewBox="0 0 180 100" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" fill="currentColor"><path d="M0 58L180 15v85H0z" fill="${haze}" opacity=".24"/>${bits}${prints69[n]}</svg>`
}
function byline69(f){
 const [x,y]=cast69(f);
 return `<div class="credit69"><strong>${f.series?f.card:f.place}</strong><span>With ${esc(x.name)} and ${esc(y.name)}</span></div>`
}
function guide69(f,o){
 if(!f.series)return '';
 const view=k=>{if(released69(G,k)){o.key=k;redraw()}};
 const seasons=Math.min(f.number,week69()-f.start+1);
 let header=seasons>1?'<div class="actions season69">'+Array.from({length:seasons},(_,s)=>btn('Season '+(s+1),()=>view(key69(f.start+s,f.slot)),'small '+(f.season===s?'selected':''),s===f.season)).join('')+'</div>':'<h3>Season 1</h3>';
 return `<div class="show69">${header}<span>${runStatus69(f)}</span></div><div class="stack episodes69">${f.names.map((n,i)=>{
  const day=f.dates[i],k=key69(f.week,f.slot,i),here=i===f.ep,aired=G.day>=day,pct=web43().progress[k];
  const detail=!aired?'Day '+day+' · '+days[mod(day-1,7)]:pct>=.999?'Watched':pct?'Resume · '+Math.floor(pct*100)+'%':i+f.offset===0?'Free premiere':'Beacon+';
  return tile(aired?'play':'clock',(i+1)+'. '+n,detail,()=>view(k),here?tag('Selected','good'):!aired?tag('Soon'):'',here||!aired)
 }).join('')}</div>`
}
function releaseNav69(o,w){
 const last=week69(),go=week=>{o.week69=week;redraw(true)};
 return `<div class="release69"><h3>${w!==last?'Week '+(w+1):'This week'}</h3>${last?`<div>${btn('Previous',()=>go(w-1),'small',w<=0)}${w<last?btn('Next',()=>go(w+1),'small'):''}${w+1<last?btn('Latest',()=>go(last),'small'):''}</div>`:'<small>New every Monday</small>'}</div>`
}
V.beacon=o=>{
 const w=web43(),tab=o.tab||'home',plus=planOn('beacon'),week=cl(o.week69??week69(),0,week69()),nowShowing=drops69(week);
 const pending=Object.keys(w.progress).reverse().filter(k=>w.progress[k]&&w.progress[k]<.999);
 const row=all=>'<div class="posters43">'+all.map(f=>poster43(o,f)).join('')+'</div>';
 const showType=f=>tab==='home'||tab==='tv'&&f.series||tab==='film'&&!f.series;
 let body=`<div class="beacon43"><div class="airbrand43"><strong>beacon<span>▶</span></strong><b>${plus?'PLUS':'FREE'}</b>${btn(plus?'Manage':'Get Beacon+',()=>show('beaconPlan'),'small')}</div>`;
 body+=tabs({home:'Home',film:'Films',tv:'Series',library:'My list'},tab,k=>{o.tab=k;delete o.week69;redraw()});
 if(tab==='home'){
  const pool=nowShowing.filter(f=>plus||!f.premium),featured=pool[mod(G.seed+G.day+week,pool.length)];
  body+=`<div class="feature43 hero69" style="--color:${featured.d[4]}">${print69(featured)}<small>${featured.d[1]} · ${featured.series?'S'+(featured.season+1)+' E'+(featured.ep+1):featured.minutes+' min'}</small><h2>${featured.d[0]}</h2><p>${featured.d[5]}</p>${btn('Watch now',()=>show('program43',{key:featured.key,device:o.device}),'small',false,'right')}</div>`;
  body+=`<div class="cast43">${tile('trophy','GameDay · Live sports',leagueIds.map(k=>dayFixture(k)).filter(f=>gamePhase(f)==='live').length+' games live now',()=>show('gameDay'))}</div>`;
  if(pending.length)body+='<h3>Continue watching</h3>'+row(pending.slice(0,4).map(program43))
 }
 if(tab==='library'){
  body+=w.watch.length?'<h3>Saved</h3>'+row(w.watch.map(program43)):'<p>Open a film or episode and choose Save to my list.</p>';
  if(pending.length)body+='<h3>Continue watching</h3>'+row(pending.map(program43))
 }else{
  body+=releaseNav69(o,week)+row(nowShowing.filter(showType));
  body+='<h3>Founders Film Set</h3>'+row(channels43.map((_,i)=>program43(takeKey43(i,0,week))).filter(showType))
 }
 body+='</div>'; 