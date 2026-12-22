function display370(f,u){
 if(!(f?.condition>0)||!p||!G)return false;
 const q=p.q[0],live=q?.live;
 if(!u)return !fault114('desk')&&!!(q?.elapsed&&q.station===f);
 const work=q?.elapsed&&(q.project300||live?.pc269||((live?.beacon?.device==='pc'||live?.fixturePlay?.source369==='Computer')&&G.modern.pc));
 if(work!==u.id&&workspace83()?.arg.device83!==u.id)return false;
 if(work===u.id&&q.station&&q.station!==f)return false;
 return usable300(u)&&(!u.data.off370||work===u.id)
}
function shutButton370(u){
 const shut=()=>{
  const desk=workspace83();
  if(!desk||desk.arg.device83!==u.id||u.id!==G.modern.pc||G.modern.desks[u.id]!==u.data)return;
  u.data.off370=true;saveTimer=39;hudTimer=0;closeAll();toast(u.model.n+' shut down.')
 };
 return `<button class="shut370" aria-label="Shut down" title="Shut down ${esc(u.model.n)}" ${action(shut)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3v9M7.1 6.2a8.55 8.55 0 1 0 9.8 0"/></svg>Shut down</button>`
}