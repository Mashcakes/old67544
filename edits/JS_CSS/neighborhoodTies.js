function introduced(c,conversation=false){
 if(!c||!insideOpen(meetPlace(c)))return false;
 const a=orgContact(c);if(!a||a.lot!==c.base||a.ride||unavailable(a))return false;
 const r=relation(a.id);return !!(r.met||conversation)&&r.tension<65
}
function entryStanding(c){
 if(G.cool['joined_'+p.id]||G.cool['break_'+p.id])return 16;
 const f=p.f,bg=f.background;
 if(!['hard','parole'].includes(G.mode)||p!==main())return 16;
 let prior=({returning:39,oldhand:66,repair:24,courier:23,rider:23,service:19,advocacy:22})[bg]??15;
 if(f.age<22)prior=Math.min(prior,34);
 if(G.mode==='hard')prior+=6;
 if(c.key==='redline'&&['repair','courier','rider'].includes(bg)||c.key==='bloom'&&['service','stage'].includes(bg))prior+=10;
 const trust=relation(c.lead).trust||0;return cl(Math.round(prior+Math.min(7,Math.max(0,trust-20)*.12)+Math.min(5,G.story)),10,79)
}
function standingNote(c){const rep=entryStanding(c);return `Entry standing: ${rankName({rep})} · ${rep}/100.`}
function stashOpen(q){
 const m=memberFile();if(!m||watching||G.stashes.includes(q.id))return false;
 // Reverse the progression every cycle instead of drawing a fresh chance
 // per frame. Visiting the map or loading a game cannot reveal extra leads.
 const rank=orgRank(m),n=stashDefs.length,stamp=G.seed+G.day*7+crewIndex(m.key)*101;
 const slots=rank===2?4:rank===1?1+(mod(stamp,3)===0):Number(mod(stamp,5)===0);
 return mod(q.id*13+stamp+Math.floor(G.day/5),n)<slots
}
V.contractLog=()=>{
 const t=G.task?.type==='story'?G.task:null;
 const active=t?`<div class="note"><b>${esc(t.n)}</b> · ${t.i+1}/${t.steps.length}<p>${esc(stepGoal()?.label)}</p><div class="actions">${btn('Track contract',()=>{G.pin=null;closeAll()},'small')}${btn('Cancel contract',()=>confirmBox('Cancel contract?','Progress on this contract will be lost.',cancelTask,'Cancel contract'),'small bad')}</div></div>`:'';
 return panel('Contract history','Walt’s Lot',active+`<div class="stack">${story.map((d,i)=>`<div class="box"><div class="between"><strong>${i+1}. ${d.name}</strong>${tag(i<G.story?'Complete':i===G.story?t?'Active':money(d.fee):'Locked',i<G.story?'good':'gold')}</div>${i<=G.story?'<p>'+d.desc+'</p>':''}${i===G.story&&!t?navigateButton(L.walt):''}</div>`).join('')}</div>`,btn('Back',back,'fill'),'narrow','book')
};
