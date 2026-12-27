const groups542=[
 ['Player',[[ 'rich','Freeze money'],['safe','Invincibility'],['stamina','Unlimited stamina'],['needs','Keep needs full'],['calm108','No stress'],['rest371','Stay rested'],['fit371','Keep immunity & nutrition full']]],
 ['City & household',[['clock','Freeze city clock'],['pets371','Keep pets cared for'],['crew371','Maintain all equipment']]],
 ['Vehicles & devices',[['fuel','Unlimited fuel / charge'],['condition','No vehicle wear'],['power108','Keep phone charged'],['bag371','Charge all portable devices']]],
 ['Laundry',[['fresh218','No clothing soil or odor'],['dry218','Instant rack & line drying'],['wear218','No laundry wear'],['fast218','Fast cycles · 8×']]]
];
const switches542=groups542.flatMap(g=>g[1]);
const terms542='infinite unlimited freeze cash rich invincible all enable disable god mode '+switches542.map(row=>row[1]).join(' ');
function session542(o,{session}){
 const count=switches542.filter(([k])=>cheats[k]).length;
 const all=on=>{
  cheats=on?Object.fromEntries(switches542.map(([k])=>[k,true])):{};
  applySessionCheats();hudTimer=0;redraw(true)
 };
 const options=groups542.map(([name,rows])=>group371(name,'',rows.map(([k,n])=>session(n,k)).join('')));
 return `<div class="mass542"><div><strong>${count} of ${switches542.length} active</strong><small>Reset when you load a game.</small></div><div>${btn('Enable all cheats',()=>all(true),'small',count===switches542.length,'check')}${btn('Disable all cheats',()=>all(false),'small',!count,'close')}</div></div>
 <p class="hint371">Freeze money keeps your cash when you spend it. You can still earn more. Use Player to add cash.</p>
 <div class="pairs542"><div>${options[0]}${options[1]}</div><div>${options[2]}${options[3]}</div></div>`
}
