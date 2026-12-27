function focus579(k='',item=null){
 openBuild();if(current()?.id!=='build')return;
 const slot=item?room528().stock.indexOf(item):-1;
 Object.assign(build,{tab:k?'buy':'stock',k,stock:slot,rot:slot<0?0:item.r});redraw()
}
function layouts528(){
 const id=build.upper528;
 if(!id)return show('plans186');
 const l=L[id],i=choices391.findIndex(([name])=>name===name391(l));
 show('plans186',{upper579:id,index:Math.max(0,i),flip:!!l.flip246})
}
function collection579(o){
 return !o.upper579?plans186:choices391.map(([name,spec],i)=>({name,spec,room:notes391[i],index:i,tone:[[1,1],[4,0],[3,2],[0,3],[2,1],[5,0],[0,4]][i]}))
}
function preview579(plan,o){
 if(!o.upper579)return layout186(plan,o.flip,o.finish);
 const id=o.upper579,site=L[id],rm=room528(),q=layout186(plan,o.flip,o.finish,rm);
 // Require the same window, plumbing, approach and landing clearance as
 // a work order, but keep ALL existing parts in this floor's own storage.
 const base={id,fs:rm.fs,stock:rm.stock,tiles:rm.tiles,floor:rm.floor??site.room199?.[1]??0};
 q.base579=base.floor;
 const test=plan262(base,[['layout391',plan.index,Number(!!o.flip),0]]);
 q.hidden579=base.fs.some(t=>t.k==='toilet')&&!plan.spec.includes('toilet@');
 q.issue=test.error||access262(test).why||'';
 if(!q.issue){
  if(p.lot!==id||!hasAccess(site)||G.access?.forced||p.q.length||G.party||guests.some(a=>a.lot===id&&!a.gone))q.issue='Finish activities and wait until guests have left.';
  if(q.stock.length>90)q.issue='Clear space in storage on this floor first.';
  if(rm.fs.some(pinned217))q.issue='Unload the washer before rearranging this floor.';
  face380(q.fs);
  q.tiles579=test.tiles;
  if(o.finish)q.surface.tiles=q.surface.tiles.map((x,n)=>test.tiles[n]===5?5:x<0?q.surface.floor:x);
  else q.surface={tiles:test.tiles}
 }
 return q
}
