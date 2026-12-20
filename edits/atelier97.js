function openAtelier97(id){
 const b=rack96(),t=piece97(p,id)??b.look[0];
 ccAngle=PI+.3;show('atelier97',{tab:id!=null||p.lot==='laundry'?'dye':'cut',id:id??b.look.find(v=>v.id!==worn96(p))?.id??t.id,model:1,trim:2,fabric:0,dye:0,color:'#31806e',area:0,test:false,mock:true,name:'',pal:{shirt:'#7e5467',pants:'#374363',accent:'#f1d3a4'}})
}
function threadStore97(o){
 const b=rack96(),shop=clothShop96();
 return `<div class="sheen96"><h3>My tools</h3>${timeFact('Owned',toolNames97[b.kit])}${timeFact('Jobs finished',b.work)}${timeFact('Order payments',money(b.income))}</div><div class="stack tools97">${[1,2].map(i=>{
  const cost=i===1?24:178;
  return tile(i===1?'shirt':'build',toolNames97[i],i===1?'Sew and mend at a home desk or table.':'Faster stitching, more consistent seams.',()=>{if(!clothShop96()||b.kit>=i||!spend(cost,toolNames97[i]))return;b.kit=i;saveTimer=38;redraw(true)},tag(i<=b.kit?'Equipped':money(cost)),!shop||b.kit>=i||G.cash<cost)
 }).join('')}${!shop?tile('pin','Willow Atelier','Buy tools, use the workbench or take an order',()=>openMap('atelier')):''}</div><p class="style-copy">Store supplies are included in each job quote. Workbench rental is $3 without tools. Take your kit to a table or desk to work at home.</p>`
}
function threadPreview97(o){
 const f=clone(p.f),v=piece97(p,o.id);o.model97=f;
 if(o.tab==='dye'||o.tab==='mend'){
  paintItem96(f,'look',v);o.finish97=v;
  if(o.tab==='dye')f.pal[colorSlots96.look[o.area]]=dyePlan97(o).result
 }else{
  f.look=o.model;Object.assign(f.pal,o.pal);o.finish97={model:f.look,condition:100,trim:o.trim}
 }
}
function bindDye97(o){
 const name=$('project97');if(name)name.oninput=()=>{o.name=name.value.slice(0,22)};
 for(const input of $('panel').querySelectorAll('input[type=color]'))input.addEventListener('change',()=>redraw(true))
}
function clothForm97(o,v){
 const b=rack96(),job=o.tab==='orders',cut=o.tab==='cut',dye=o.tab==='dye';
 const set=(k,x)=>{o[k]=x;redraw(true)};let html='';
 if(cut||job){
  if(job){const j=order97();html+=`<div class="order97"><small>DAY ${G.day} · ${money(j.price)}</small><strong>${j.client}</strong><p>${wardrobe[j.model][0]} · ${fabric97[j.material][0]} · ${finishNames97[j.trim]}. Minimum quality ${j.quality}%.</p></div>`}
  else html+=`<label class="field"><span>Design name</span><input type="text" id="project97" maxlength="22" value="${esc(o.name)}" placeholder="Untitled design"></label>`;
  if(!job)html+=select('Pattern',o.model,wardrobe.map(row=>row[0]),n=>set('model',+n));
  if(!job)html+=`<div class="cols keep">${select('Material',o.fabric,fabric97.map(t=>t[0]+' · '+money(t[1])),n=>set('fabric',+n))}${select('Finish',o.trim,finishNames97,n=>set('trim',+n))}</div>`;
  html+=`<div class="inks97">${colorSlots96.look.map((k,i)=>`<label><input type="color" aria-label="Fabric ${k}" value="${o.pal[k]}" ${change(v=>{if(isColor(v)){o.pal[k]=v;o.model97.pal[k]=v}})}>${parts97[i]}</label>`).join('')}</div>`;
  if(!job)html+=`<div class="harmony">${harmonies.map(([n,shirt,pants,accent])=>`<button title="${n}" aria-label="${n}" ${action(()=>set('pal',{shirt,pants,accent}))}>${[shirt,pants,accent].map(v=>`<i style="background:${v}"></i>`).join('')}</button>`).join('')}</div>`;
  html+=toggle('Make a test piece · $4',o.mock,y=>set('mock',y))+bar('Estimated quality',v.estimate,'#8ad8bd',Math.round(v.estimate)+'%')+`<p class="style-copy">${toolNames97[b.kit]||''} · ${b.skill<3?'Simple cotton patterns are easier to finish neatly.':'Skill and tools improve your finish.'}</p>`
 }else{
  const t=piece97(p,o.id),mat=fabric97[t.material];
  html+=select('Garment',o.id,Object.fromEntries(b.look.map(x=>[x.id,linenName96(x.id)+(x.id===worn96(p)?' · wearing':'')])),x=>set('id',+x));
  html+=`<div class="between cloth-note97">${chips96(t.colors)}<span>${mat[0]} · ${pieceLabel79(washPiece79(p,t.id))}</span>${tag(t.condition+'% condition',t.condition<35?'':'good')}</div>`;
  if(!dye)return html+bar('Quality',t.quality)+`<p class="style-copy">Mending strengthens weakened seams. For spots and stains, use Outfits & laundry instead.</p>`+btn('Laundry',()=>show('linen79',{pick:[t.id]}),'small');
  html+=`<div class="cols keep">${select('Dye area',o.area,parts97,x=>set('area',+x))}${select('Dye type',o.dye,dyes97.map(t=>t[0]+' · '+money(t[1])),x=>set('dye',+x))}</div>`;
  html+=`<div class="color-label"><div class="label">Dye color</div><input type="color" aria-label="Custom dye" value="${o.color}" ${change(v=>{if(isColor(v)){o.color=v;threadPreview97(o)}})}></div>`+swatch([...swatches.shirt,'#181d2d','#d7a2ac'],o.color,c=>set('color',c));
  if(!v.pro)html+=toggle('Swatch test · $3',o.test,x=>set('test',x));
  html+=`<div class="swatch-check97"><div>${[v.shade,o.color,v.result].map((x,i)=>`<span><i style="background:${x}"></i>${['Now','Dye','Expected'][i]}</span>`).join('')}</div><strong>${Math.round(v.risk*100)}% risk</strong></div><p class="style-copy">${v.pro?'A studio colorist guarantees the result.':v.wrong?'Incompatible dye. Try '+dyes97[mat[3]][0]+' instead.':v.dark?'A darker base resists light colors. Try the studio service.':'Cheap dye or inexperience can shift the color or weaken the fabric.'}</p>`
 }
 return html
}
V.atelier97=o=>{
 const b=rack96(),tool=o.tab==='tools',order=o.tab==='orders';
 if(order){const j=order97();o.model=j.model;o.trim=j.trim;o.fabric=j.material}
 const nav=tabs({cut:'Sew',dye:'Dye',mend:'Mend',orders:'Orders',tools:'Tools'},o.tab,v=>{if(o.tab==='orders'&&o.cut97)Object.assign(o,o.cut97);if(v==='orders')o.cut97={model:o.model,trim:o.trim,fabric:o.fabric};o.tab=v;redraw()});
 const hard=clothShop96(),subtitle='Tailoring '+b.skill.toFixed(1)+' / 10 · '+(hard?'Store workbench':atShelf()?'Home':'Personal projects')+' · '+money(G.cash);
 if(tool)return panel('Willow Atelier',subtitle,nav+threadStore97(o),btn('Back',back,'fill'),'narrow atelier97','shirt');
 threadPreview97(o);const v=tailorPlan97(o),model=o.model97,go=!hard&&(!v.station||!b.kit&&o.tab!=='dye'||order||v.pro||!atShelf()&&p.lot!=='laundry'&&!L[p.lot]?.dorm);
 const body=`${nav}<div class="cols create-cols"><div>${clothForm97(o,v)}</div><div class="creation-look"><div id="preview"><div class="id">${esc(wardrobe[model.look][0])}</div></div><div class="sheet97"><span>${ic('shirt',18)} ${esc(v.label)}</span><strong>${spanLabel(v.h)} · ${money(v.fee)}</strong></div>${v.issue?`<div class="fit-notice">${esc(v.issue)}</div>`:''}</div></div>`;
 return panel('Willow Atelier',subtitle,body,btn('Back',back)+btn(go?'Find atelier':v.label+' · '+money(v.fee),()=>go?openMap('atelier'):work97(o),'primary',!!v.issue&&!go,go?'pin':'shirt'),'atelier97','shirt')
};