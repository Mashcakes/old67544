// Remember a fitting-room selection only for the duration of the visit.
// Saved outfits already have stable copy IDs and take priority over this.
function remember255(o,t){if(t)(o.copies255??={})[t.model]=t.id}
function choose255(f,o){
 const last=o.copies255?.[f.look],t=last==null?null:piece97(p,last);
 if(t?.model===f.look)paintItem96(f,'look',t);else selectItem96(f,'look')
}
function savedTag255(f){
 const items=rack96().look.filter(t=>t.model===f.look),at=items.findIndex(t=>t.id===f.copy96);
 return wardrobe[f.look][0]+(items.length>1&&at>=0?' · '+(items[at].label||'Copy '+(at+1)):'')
}
function variants255(o,f,have,current,refresh){
 const pick=t=>{remember255(o,t);paintItem96(f,'look',t);refresh()};
 const good=t=>!blocked245(t)&&!worn79(washPiece79(p,t.id))&&t.id!==worn96(p);
 const clean=current&&!good(current)&&have.find(good);
 const buttons=have.map((t,i)=>{
  const m=washPiece79(p,t.id),name=t.label||'Copy '+(i+1),on=t.id===worn96(p);
  const issue=blocked245(t),status=issue||pieceLabel79(m),description=sizes110[t.size110]+' · '+Math.round(t.condition)+'%';
  return `<button aria-pressed="${current===t}" aria-label="${esc(name)}" title="${esc(description+' · '+status)}" ${action(()=>pick(t))}>${chips96(t.colors)}<strong>${esc(name)}</strong><small>${description}</small><em class="${issue?'gold':''}">${on?'On now · ':''}${esc(status)}</em></button>`
 }).join('');
 const prompt=clean?btn('Choose fresh',()=>pick(clean),'small'):'';
 return `<section class="copies255"><header><b>Outfit copies · ${have.length}</b>${prompt}</header><div>${buttons}</div></section>`
}
