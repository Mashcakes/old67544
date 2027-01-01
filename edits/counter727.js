// The fitting room is a preview of one selection. The purchase itself goes
// through checkout712 so a canceled walk, closing shop or full bag can't bill.
const shopping727=o=>o?.styleTab==='layers727'&&!o.swimShop&&!o.salon712&&!o.motion709&&!!o.store712;
function sample727(o){return o.fit727??=make727('barn','')}
function order727(o){
 const q={...sample727(o)},v=cuts727[q.k];
 return {lines:[{k:'layer727',i:q.k,q,name:v.name+(sized727(v)?' · '+sizes110[q.size]:''),price:v.price}],total:v.price}
}
function pack727(q,wear){
 const v=cuts727[q.k];
 if(things652().objs.length>=1550)return {why:'Make room before buying more clothes.'};
 if(!wear){
  const dest=live651('bag:0')&&freeBag706()>=v.space?'bag':['hand:r','hand:l'].find(d=>live651(d)&&!kit651().at.some(e=>e.s===d));
  return dest?{where:{at:me652(dest)},info:slotName651(dest)}:{why:'Free a hand or make room in a bag.'}
 }
 const why=fit727(q);if(why)return {why};
 const plan=exchange727(v.slot,null,null,false,true);if(plan.why)return plan;
 return {where:plan,info:plan.swaps.map(r=>r.where).join(' · ')||'Worn'}
}
function pay727(q,where,wear){
 if(wear){stow727(where,true);foldBack349()}
 add652({...q,at:wear?at727(q.k):where.at});refresh727();kit651();hudTimer=0;saveTimer=39
}
function rail727(o){
 const q=sample727(o),v=cuts727[q.k];
 const choose=k=>{const a=cuts727[k],same=a.slot===v.slot;o.fit727=make727(k,'',same&&o.tinted727?q.c:a.c,same?q.size:targetSize110(p.f));if(!same){o.tinted727=false;o.solo727=['baseTop','underwear','tights','socks','top','mid','belt','scarf'].includes(a.slot)}o.closeUp=a.slot==='head';redraw(true)};
 const dye=c=>{if(isColor(c)){q.c=c;o.tinted727=true;redraw(true)}};
 const list=Object.values(cuts727).filter(d=>d.slot===v.slot);
 return `<section class="rail727"><div class="sizes727">${select('Layer',v.slot,slots727,s=>choose(Object.values(cuts727).find(d=>d.slot===s).k))}${sized727(v)?select('Size',q.size,choiceMap(sizes110),s=>{q.size=+s;redraw(true)}):''}</div><div class="cuts727">${list.map(d=>`<button type="button" ${action(()=>choose(d.k))} aria-pressed="${q.k===d.k}">${icon727({k:d.k,c:q.k===d.k||o.tinted727?q.c:d.c})}<span>${esc(d.name)}<small>${money(d.price)}</small></span></button>`).join('')}</div><div class="color-label"><div class="label">Fabric color</div><input aria-label="Custom fabric color" type="color" value="${q.c}" ${change(dye)}></div>${swatch(colors727,q.c,dye)}</section>`
}
function label727(o){
 const q=sample727(o),v=cuts727[q.k],old=displaced727(v.slot)[0];
 const text=old?.set?'Replaces the full outfit. Pocket items transfer at checkout.':old?'Replaces '+cuts727[old.k].name+'.':v.slot==='gloves'?'Worn over the cuffs.':v.slot==='tights'?'Worn under bottoms.':v.slot==='scarf'?'Worn over your shirt.':v.slot==='baseTop'||v.slot==='underwear'?'Worn beneath other clothes.':'';
 const fabric=fibers182[v.fiber];
 return `<div class="care727"><div>${esc(fabric[0])} · ${v.warmth>=1?'Warm':v.warmth>.36?'Midweight':'Light'} · ${v.space} L${v.cells?' · '+v.cells+' pockets':''}</div><small>${esc(fabric[5])}${text?'<br>'+esc(text):''}</small>${btn(o.solo727?'Show with layers':'View on its own',()=>{o.solo727=!o.solo727;redraw(true)},'small',false,'eye')}</div>`
}
// Silhouettes are also used by the grid, including the floating drag copy.
function icon727(q){
 const v=cuts727[q.k],k=q.k,c=q.c;
 const shape={
  head:k==='beanie'?'<path d="M5 22Q4 6 16 5Q28 6 27 22Z"/><rect x="4" width="24" height="6" y="19" rx="2"/><path d="M11 18V9M16 18V6M21 18V9"/>':'<path d="M4 19Q3 7 15 7Q25 7 25 19L30 22L26 24L14 21H4Z"/><path d="M17 8Q22 12 20 20L26 20M7 13L11 12V16H7Z"/>',
  scarf:k==='tie'?'<path d="M12 4H20L18 10L21 24L16 29L11 24L14 10ZM13 10H19"/>':'<path d="M5 8Q15 11 26 6L28 14L19 17L22 27L15 29L11 17L6 16ZM7 9L17 16L25 11M13 21L20 19"/>',
  gloves:'<path d="M6 26L4 17V9Q6 7 7 10V5Q9 3 10 7Q13 4 13 9V15L16 13V21L13 24V27ZM19 27L17 17V8Q19 6 20 9V5Q22 3 23 8Q26 4 26 11L29 9V18L26 26ZM6 23H13M20 23H27"/>',
  coat:'<path d="M11 4H21L28 9L30 24L24 25L22 15L24 29H8L10 15L7 25L2 24L4 10ZM11 5L16 11L21 5M16 11V28M9 19H14V23H9ZM18 19H23V23H18Z"/>',
  mid:'<path d="M10 4Q16 10 22 4L28 8L30 24L25 25L22 16L23 28H9L10 16L7 25L2 24L4 8ZM9 24H23M16 7V14M12 17H20L22 21H10Z"/>',
  top:'<path d="M11 5Q16 11 21 5L30 10L27 17L23 15V28H9V15L5 17L2 10ZM18 13H22V17H18ZM9 25H23"/>',
  belt:'<path d="M2 12H30V20H2Z"/><rect x="12" width="9" height="12" y="10" fill="#ddb777"/><path d="M17 16H24M6 16H8"/>',
  bottom:['midi','pleats'].includes(k)?'<path d="M9 5H23L29 26Q16 30 3 26ZM9 9H23M13 10L10 27M19 10L22 27"/>':'<path d="M7 4H25L27 29H18L16 13L14 29H5ZM7 8H25M7 13L12 8M25 13L20 8M16 8V12"/>',
  socks:'<path d="M7 3H15V20L9 27Q3 31 2 24L7 18ZM19 3H27V20L21 27Q15 31 14 24L19 18ZM7 8H15M19 8H27"/>',
  baseTop:'<path d="M9 4H13Q16 14 19 4H23Q20 11 25 15L25 28H7L7 15Q12 10 9 4ZM7 24H25"/>',
  underwear:'<path d="M5 8H27L29 24H18L16 20L14 24H3ZM5 12H27M12 12L16 20L20 12"/>'
 };
 return `<svg viewBox="0 0 32 32" class="item707" aria-hidden="true"><g fill="${c}" stroke="#bbccd7" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">${shape[v.slot]||shape.bottom}</g></svg>`
}