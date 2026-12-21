// Draw each ticket from the cut and the three dyes on the physical copy.
function ticket248(model,colors){
 const [cloth,lower,edge]=colors;
 if(model===robe245)return garment184({model,colors});
 const skirt=[5,7,9,12,13,19,27,29,36,37,42,44,48,50,55,58,64,75].includes(model),long=[9,27,48].includes(model),mini=[29,37,44,58,64].includes(model),one=[5,9,12,13,22,27,36,42,44,48,55,58].includes(model),suit=[2,4,6,8,14,20,21,25,28,34,38,43,46,47,49,52,76].includes(model),shorts=[15,24,30,31,37,53,61,67,71,73,77].includes(model);
 const hem=long?53:mini?38:46,leg=shorts?40:53;
 const pattern=[11,26,34,50,60,64,68,74,75].includes(model)?`<path d="M16 13h20M16 17h20M16 21h20" stroke="${edge}" opacity=".85" stroke-width="1.7"/>`:[27,36,12].includes(model)?`<g fill="${edge}"><circle cx="20" cy="35" r="2"/><circle cx="28" cy="40" r="2"/><circle cx="32" cy="31" r="1.7"/><circle cx="27" cy="17" r="1.7"/></g>`:[3,8,14,17,23,39,54,56,63,74].includes(model)?`<path d="M26 7v22M17 14h6v5h-6zm12 0h6v5h-6z" stroke="${edge}" stroke-width="1.6"/>`:'';
 const collar=model===5?`<path stroke="${edge}" stroke-width="2.3" d="M19 4l7 10 7-10M14 25h24"/><path stroke="#ffe5bc" stroke-width="1.2" d="M23 22h6v6h-6z"/>`:model===7?`<path stroke="#fff5" stroke-width="1.3" d="M18 28l-5 17m9-17-3 17m7-17v18m4-18 3 17m1-17 5 17"/><path stroke="${edge}" stroke-width="1.6" d="M20 4l6 7-4 4-5-9m15-2-6 7 4 4 5-9M26 12v14M14 26h24"/>`:model===9?`<path fill="${edge}" opacity=".75" d="M16 26l13 2 8-2-6 4 5 20-11-20Z"/><path stroke="#fffb" d="M18 7q7 14 16 1M31 31l6 21"/>`:suit?`<path fill="${lower}" d="M19 4L26 23 33 4Z"/><path stroke="${edge}" stroke-width="1.8" d="M16 5l-2 6 12 12 12-12-2-6M26 23v6"/><path fill="${edge}" d="M23 6h6l-2 3 1 8-2 4-2-4 1-8Z"/>`:`<path stroke="${edge}" stroke-width="2.2" d="M19 4q7 10 14 0M14 25h24"/>`;
 const bodice=model===9?'M16 13L19 3 21 5 21 10Q26 15 31 10L31 5 33 3 36 13 34 21 37 26H15L18 21Z':`M19 3l-12 5L${suit?'2 30l7 1 5-16v16h24V15l5 16 7-1-5-22':'2 17l8 4 4-6v13h24V15l4 6 8-4-5-9'}-12-5Q26 13 19 3Z`;
 return `<svg aria-hidden="true" viewBox="0 0 52 56" stroke-linejoin="round" fill="none"><g stroke="#ffffff65" stroke-width=".8"><path fill="${one?cloth:lower}" d="${skirt?`M16 20h20L46 ${hem}Q26 ${hem+3} 6 ${hem}Z`:`M15 23h22L40 ${leg}H29L26 33 23 ${leg}H12Z`}"/><path fill="${cloth}" d="${bodice}"/></g>${collar}${pattern}<path stroke="#ffffff47" d="M18 13v9m16-5v7M17 32l-1 ${Math.min(leg,hem)-35}"/></svg>`
}
function rackStrip248(o,f,sec,create,refresh){
 const ids=Object.keys(attireOptions('look',f,o,sec)).map(Number),shop=!create&&!o.owned;
 if(!ids.length)return '';
 if(o.sort248&&shop)ids.sort((i,j)=>wardrobe[i][2]-wardrobe[j][2]);
 const pos=Math.max(0,ids.indexOf(f.look)),page=Math.floor(pos/3),start=page*3;
 const choose=i=>{f.look=i;if(!create)selectItem96(f,'look');refresh()};
 const jump=d=>choose(ids[mod(page+d,Math.ceil(ids.length/3))*3]);
 const cards=ids.slice(start,start+3).map(id=>{
  const [name,cut,price]=wardrobe[id],active=id===f.look;
  const t=create?null:active?match96(f,'look'):rack96().look.find(t=>t.model===id);
  const note=shop?(t?'Owned':money(price)):create?cut:pieceLabel79(washPiece79(p,t?.id));
  const colors=active?colors96(f,'look'):t?.colors||colors96(f,'look');
  return `<button aria-label="Try ${esc(name)}" data-cut248="${cut}" aria-pressed="${active}" ${action(()=>choose(id))}>${ticket248(id,colors)}<span>${esc(name)}</span><b>${esc(note)}</b></button>`
 }).join('');
 const t=create?null:match96(f,'look'),material=fabric248(t,f.look);
 const next=(d,label)=>`<button aria-label="${label} rack" ${action(()=>jump(d))}>${ic(d<0?'back':'right',14)}</button>`;
 return `<section class="rail248"><div class="racktop248">${shop?`<button class="sort248" aria-label="Sort by price" aria-pressed="${!!o.sort248}" ${action(()=>{o.sort248=!o.sort248;refresh()})}>${o.sort248?'Price ↑':'Collection ⇅'}</button>`:`<b>${create?'Collection':'On the rail'}</b>`}<span>${start+1}–${Math.min(start+3,ids.length)} of ${ids.length}</span>${ids.length>3?next(-1,'Previous')+next(1,'Next'):''}</div><div class="railitems248">${cards}</div><div class="care248"><b>${material.name}</b><span>${material.care}</span></div></section>`
}
function bagOption248(quote){
 return `<div class="bag248">${btn('Buy without changing',()=>bagCheckout248(quote),'fill',G.cash<quote.total||!!p.q.length,'bag')}<small>Keep wearing your current outfit. New pieces go to your wardrobe.</small></div>`
}
function spareOption248(o){
 const f=editModel,t=match96(f,'look'),[name,,price]=wardrobe[f.look];
 if(!t||!price||(!clothShop96()&&!(o.swimShop&&wetClothes(f)))||o.styleTab&&o.styleTab!=='clothes')return '';
 const count=rack96().look.filter(x=>sameColor96(x,f,'look')).length;
 return `<div class="bag248">${btn('Buy a spare · '+money(price),()=>bagCheckout248({total:price,newItems:[{k:'look',i:f.look}]},true),'fill',G.cash<price||!!p.q.length,'bag')}<small>${esc(name)} · ${sizes110[t.size110]} · ${count} owned. Same colors, factory finish. Wash and mend each copy separately.</small></div>`
}
function bagCheckout248(quote,spare=false){
 const who=p,f=wearable96(editModel),shop=L[p.lot],total=quote.total,h=3/60;
 const ok=()=>{const q=styleQuote(f);return p===who&&total>0&&(spare?!q.total&&match96(f,'look')&&wardrobe[f.look][2]===total:total===q.total&&!q.hair&&q.newItems.length&&!styleVenue(q))&&G.cash>=total&&rack96().look.length<310&&rack96().shoes.length<310&&floorReady(shop,h)&&!p.armed&&!G.rideJob};
 if(!ok())return toast('Check your cash, wardrobe space and closing time.');
 perform('packUp','Wrap purchase',h,total,()=>{
  if(!ok()||!spend(total,'Clothing · '+shop.n))return;
  for(const {k,i} of quote.newItems)if(!wearingOwned(k,i))ownPieces()[k].push(i);
  if(spare){const b=rack96();b.look.push(tagPiece96(f,'look',b.next++,'store'))}else checkIn96(f);
  advance(h);saveTimer=42;
  banner(shop.n,quote.newItems.length+' added to wardrobe · '+money(total))
 },closestFixture(['till','counter','fit']))
}