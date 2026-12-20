const colorSlots96={look:['shirt','pants','accent'],shoes:['shoes']},itemSlot96={look:'copy96',shoes:'pair96'};
function copyKeys96(f){return f.copy96==null&&f.pair96==null?{}:{copy96:int(f.copy96,f.look,0,999999),pair96:int(f.pair96,f.shoes,0,999999)}}
function colors96(f,k){return colorSlots96[k].map(t=>f.pal[t])}
function sameColor96(t,f,k){return t.model===f[k]&&t.colors.every((v,i)=>v===f.pal[colorSlots96[k][i]])}
function tagPiece96(f,k,id,source){
 return {model:f[k],id,colors:colors96(f,k),condition:100,material:0,trim:0,quality:72,label:'',source}
}
function readRack96(a,v){
 const bag={look:[],shoes:[],next:int(v?.next,100,100,999999),course:int(v?.course,0,0,1e6),jawAt:num(v?.jawAt),skin:{},skill:num(v?.skill,0,0,10),kit:int(v?.kit,0,0,2),work:int(v?.work),trade:int(v?.trade),income:int(v?.income),samples:int(v?.samples)};
 for(const key of ['face','body']){const w=v?.skin?.[key];bag.skin[key]={until:num(w?.until),sessions:int(w?.sessions,0,0,4),next:num(w?.next)}}
 const owned=a.closet||readCloset(a);
 for(const k of ['look','shoes']){
  const list=bag[k],field=itemSlot96[k],seen=new Set();
  for(const x of arr(v?.[k]).slice(0,320)){
   if(!x||!owned[k].includes(x.model)||!Number.isInteger(x.id)||x.id<0||x.id>999998||x.id<100&&x.id!==x.model||seen.has(x.id)||!Array.isArray(x.colors)||x.colors.length!==colorSlots96[k].length||!x.colors.every(c=>typeof c==='string'&&isColor(c)))continue;
   seen.add(x.id);bag.next=Math.max(bag.next,x.id+1);
   list.push({model:x.model,id:x.id,colors:x.colors.slice(),condition:int(x.condition,100,0,100),material:int(x.material,0,0,4),trim:int(x.trim,0,0,4),quality:int(x.quality,72,0,100),label:text(x.label,'',22),source:valid(x.source,['owned','sewn','store','dye'],'owned')})
  }
  for(const model of owned[k])if(!list.some(t=>t.model===model)){
   const f=a.f[k]===model?a.f:arr(a.outfits).find(u=>u[k]===model)||{...a.f,[k]:model};
   list.push(tagPiece96(f,k,model,'owned'))
  }
  // Migrate legacy saved colorways once, not every time a dyed piece loads.
  for(const f of [a.f,...arr(a.outfits)]){
   if(!owned[k].includes(f[k]))continue;
   let t=list.find(t=>t.id===f[field]&&f[k]===t.model)||list.find(t=>sameColor96(t,f,k));
   if(!t&&!v){t=tagPiece96(f,k,bag.next++,'owned');list.push(t)}
   if(!t)t=list.find(t=>t.model===f[k]);paintItem96(f,k,t)
  }
 }
 return bag
}
function rack96(a=p){return a.rack96??=readRack96(a)}
const worn96=a=>a.f.copy96??a.f.look;
function match96(f,k){
 const set=rack96()[k];return set.find(t=>t.id===f[itemSlot96[k]]&&sameColor96(t,f,k))||set.find(t=>sameColor96(t,f,k))
}
function paintItem96(f,k,t){
 if(!t)return;f[k]=t.model;f[itemSlot96[k]]=t.id;
 colorSlots96[k].forEach((key,i)=>{f.pal[key]=t.colors[i]})
}
function selectItem96(f,k,restore=false){
 const list=rack96()[k].filter(t=>t.model===f[k]),id=(restore?f:p.f)[itemSlot96[k]];
 const t=list.find(t=>t.id===id)||list[0];
 if(t)paintItem96(f,k,t);else f[itemSlot96[k]]=f[k]
}
function syncRack96(f,restore=false){for(const k of ['look','shoes'])selectItem96(f,k,restore)}
function wearable96(f){
 const v=profile(clone(p.f));for(const key of styleKeys)if(f[key]!=null)v[key]=clone(f[key]);
 v.pal.skin=p.f.pal.skin;v.pal.eyes=p.f.pal.eyes;
 if(!salonOpen96()){for(const k of ['hair','streak','beard'])v[k]=p.f[k];v.pal.hair=p.f.pal.hair}
 if(!p.f.beard&&p.f.shadow<65&&v.beard)v.beard=0;
 return profile(v)
}
function checkIn96(f){
 const b=rack96();for(const k of ['look','shoes']){
  let t=match96(f,k);if(!t){const id=b[k].some(t=>t.model===f[k])?b.next++:f[k];t=tagPiece96(f,k,id,'store');b[k].push(t)}
  paintItem96(f,k,t)
 }
}
function linenName96(id){const t=rack96().look.find(v=>v.id===id);if(!t)return 'Outfit';const variants=rack96().look.filter(v=>v.model===t.model);return (t.label||wardrobe[t.model][0])+(variants.length>1?' · '+(variants.indexOf(t)+1):'')}
const chips96=colors=>'<i class="chips96">'+colors.map(c=>`<b style="background:${c}"></b>`).join('')+'</i>';
function closetChips96(o,f,refresh){
 return ['look','shoes'].map(k=>{
  const have=rack96()[k].filter(t=>t.model===f[k]),current=match96(f,k);if(!have.length)return '';
  return `<div class="versions96"><span>${k==='look'?'Outfit':'Shoe'} colors</span>${have.map((x,i)=>`<button aria-pressed="${current===x}" title="${esc(x.label||'Copy '+(i+1))}" ${action(()=>{paintItem96(f,k,x);refresh()})}>${chips96(x.colors)}${esc(x.label||(k==='look'?pieceLabel79(washPiece79(p,x.id)):'Pair '+(i+1)))}</button>`).join('')}</div>`
 }).join('')
}
function palette96(f,o,refresh){
 const item=match96(f,'look'),sale=clothShop96()||o.swimShop;
 let b=closetChips96(o,f,refresh)+`<p class="style-copy">${item?esc(item.label||wardrobe[item.model][0])+' · '+item.condition+'% condition':'New outfit'} · ${match96(f,'shoes')?'owned footwear':'new footwear'}</p>`;
 if(!o.swimShop)b+=tile('shirt','Tailoring & dye','Sew a design, mend a piece or dye a copy',()=>openAtelier97(item?.id));
 b+=`<div class="between swatch-title96"><h3>${sale?'Buy another color':'Preview another color'}</h3>${tag('Separate copy')}</div><p class="style-copy">Colors below are for a new purchase. Your existing pieces stay as they are.</p>`;
 return b+colorRows(f,o.swimShop?colorSlots96.look:['shirt','pants','accent','shoes'],refresh)
}
function bagColor96(o,w,editable){
 const base=packColor(w,G.carry.colors[w]);if(!editable||!clothShop96())return '<small>Ask a clothing store to refinish your bag.</small>';
 const shade=o.tone96??base;
 return colorChoices(shade,v=>{o.tone96=v;redraw(true)})+btn('Refinish bag · $16',()=>{if(shade===base||!clothShop96()||G.carry.wear!==w||!spend(16,'Bag refinishing'))return;G.carry.colors[w]=shade;delete o.tone96;advance(.2);saveTimer=39;redraw(true)},'fill small',G.cash<16||base===shade||!floorReady(L[p.lot],.2))
}
const clothShop96=()=>L[p.lot]?.template==='outfit'&&counterOpen(L[p.lot]);