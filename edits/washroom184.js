function garment184(t){
 const [c,b,r]=t.colors;
 return `<svg class="hanger184" viewBox="0 0 52 56" aria-hidden="true"><path fill="${b}" d="M12 22h28l2 31H29l-3-19-3 19H10z"/><path fill="${c}" stroke="#ffffff65" stroke-width=".9" stroke-linejoin="round" d="M3 10 18 3q8 10 16 0l15 7-5 12-6-3v16H14V19l-6 3z"/><path d="M18 3q8 12 16 0M15 31h22" fill="none" stroke="${r}" stroke-width="2"/><path d="M14 17v12M38 17v12" stroke="#ffffff26" stroke-width="2"/></svg>`
}
function wear184(t){
 if(!t||!piece97(p,t.id)||damp183(washPiece79(p,t.id))||t.id===worn96(p))return;
 const next=clone(p.f);paintItem96(next,'look',t);
 if(styleVenue(styleQuote(next)))return toast('Change at home, a dorm or Spin Cycle.');
 editModel=next;changeLook()
}
function runCard184(v,o){
 const dry=v.mode==='dry',active=v.left>0,here=v.place===p.lot,issue=!!(p.q.length||p.ride||G.heat),phase=phase184(v);
 const title=L[v.place].n,labels=v.ids.map(k=>esc(linenName96(k))).join(', ');
 const where=here&&v.home?(o.where184||'rack'):'vent';
 let cmds='',next=active?'The machine keeps running while you’re away.':dry?'Fold this load to put it back in your closet.':'The clothes are wet. Left in the drum, they’ll start to smell.';
 if(!here)cmds+=btn('Find '+title,()=>openMap(v.place),'fill small',false,'pin');
 if(active){
  if(stop184(v))next='The cycle resumes when service is restored.';
  else if(canWaitHere())cmds+=btn('Wait for cycle · '+spanLabel(v.left),()=>waitForTime(v.left),'fill small',false,'clock');
 }else if(here){
  if(!dry){
   const x=washInfo79(o,'dry',v.ids);
   if(v.home)cmds+=dest184(o);
   if(!x.issue)cmds+=btn('Tumble dry · '+x.minutes+' min'+(x.cost?' · '+money(x.cost):''),()=>wash79(o,'dry',v.ids),'fill primary',issue,'sun');
   else cmds+='<p>'+esc(x.issue)+'</p>'
  }
  cmds+=btn(dry?'Fold & put away':'Unload to '+rackNames184[where].toLowerCase(),()=>unload184(v,where),'fill '+(dry?'primary':''),issue,'shirt')
 }
 return `<section class="cycle184"><div class="between"><b>${phase}</b>${tag(active?spanLabel(v.left):dry?'Dry':'Wet',active?'gold':'good')}</div>${meter(100*(1-v.left/v.total),active?'#7dd7fa':'#82d5b2')}<small>${esc(title)} · ${labels}</small><p>${next}</p>${cmds}</section>`
}
function dest184(o){
 const line=o.where184==='line',q=line?outdoor182(now(),G.weather,homeLot()):room182();
 return tabs({rack:'Indoor rack',line:'Outdoor line'},o.where184||'rack',v=>{o.where184=v;redraw(true)})+`<small>${Math.round(q.rh)}% humidity · ${line&&q.rain>.12?'Rain can soak the load':q.evap>1?'Good drying conditions':'Allow extra drying time'}</small>`
}
function action184(o,k,ids){
 const x=washInfo79(o,k,ids);if(!x.f)return '';
 const desc={wash:'Wash, rinse & spin. Choose drying after.',deep:'For stains and heavy soil.'+(x.detergent?' Uses one detergent.':' Includes detergent.'),dry:'Low heat, then cool down.',hand:'Gentle cleaning and air drying.',soak:'Loosen stains before washing.',line:'Stay for the cycle. Air-dry afterward.'};
 const usage=x.home?` · ${x.litres?Math.round(x.litres)+' L · ':''}${x.energy.toFixed(2)} kWh`:'';
 return tile(k==='soak'||k==='hand'?'water':k==='dry'?'sun':'rain',x.title+' · '+x.minutes+' min',x.issue||desc[k]+usage,()=>wash79(o,k,ids),tag(x.cost?money(x.cost):'Free',x.issue?'':'good'),!!x.issue)
}
V.linen79=o=>{
 const load=load184(p),wear=worn96(p),nowWorn=piece97(p,wear)||rack96().look.find(x=>x.id===wear),on=washPiece79(p,wear),shop=L[p.lot]?.template==='laundry',home=p.lot===homeId();
 const all=rack96().look.filter(t=>t.id!==wear&&!washPiece79(p,t.id)?.busy184).sort((a,b)=>Number(worn79(washPiece79(p,b.id)))-Number(worn79(washPiece79(p,a.id))));
 const spa=shop||inHome70()||L[p.lot]?.dorm&&holdsKey(p.lot),next=all.find(t=>t.condition>=30&&!worn79(washPiece79(p,t.id))&&!damp183(washPiece79(p,t.id))&&t.size110>=targetSize110(p.f)-1);
 const dirty=all.filter(t=>worn79(washPiece79(p,t.id))).slice(0,4).map(t=>t.id);
 const ids=o.pick=[...new Set(o.pick??(dirty.length?dirty:all.filter(t=>damp183(washPiece79(p,t.id))).slice(0,1).map(t=>t.id)))].filter(k=>all.some(t=>t.id===k)).slice(0,4);
 const loadItems=ids.map(k=>washPiece79(p,k)),wet=loadItems.filter(damp183).length,mark=loadItems.some(t=>t?.spot&&!t.treated),machine=machine79(o),sink=closestFixture(['sink']);
 const disabled=!!(p.q.length||p.ride||G.heat||inFacility()),one=ids.length===1?piece97(p,ids[0]):null;
 let b=load?runCard184(load,o):'';
 b+=`<div class="wear184"><div class="row184">${nowWorn?garment184(nowWorn):''}<span><small>WEARING · ${esc(pieceLabel79(on))}</small><strong>${esc(linenName96(wear))}</strong><small>${pieceGuide183(wear)}</small></span></div><div class="wearstats184"><span>Condition<b>${nowWorn?.condition??100}%</b></span><span>Moisture<b>${Math.round(p.bio.wet)}%</b></span><span>Odor<b>${Math.round(on?.odor183||0)}%</b></span></div>`;
 if(stale183(p)>.16)b+='<p>Soiled fabric affects hygiene, comfort and close conversations.</p>';
 if(worn79(on)||p.bio.wet>6){
  if(next&&spa)b+=btn('Change into a clean spare',()=>wear184(next),'fill small',disabled,'shirt');
  else b+='<p>'+(spa?'Choose a dry spare before washing this outfit.':'Change into a spare at home or at Spin Cycle.')+'</p>';
  if(on?.spot&&!on.treated&&sink)b+=action184(o,'soak',[wear])
 }
 b+='</div>';
 const basket=all.map(t=>{
  const k=t.id,item=washPiece79(p,k),i=ids.indexOf(k),wet=damp183(item),fabric=layer182(p,k);
  const label=wet&&item.track183?rackNames184[item.track183]+' · '+Math.ceil(item.damp183)+'% wet':fabric.name+' · '+t.condition+'% condition';
  return `<button aria-pressed="${i>=0}" class="piece79 pick184" ${action(()=>{if(i>=0)ids.splice(i,1);else if(ids.length<4)ids.push(k);else return toast('Four outfits fit in one load.');redraw(true)})}>${garment184(t)}<span>${esc(linenName96(k))}<small>${esc(label)}</small></span><b>${esc(pieceLabel79(item))}</b><i>${i>=0?ic('check',14):''}</i></button>`
 }).join('');
 if(all.length){
  b+=`<div class="between"><h3>Load · ${ids.length} / 4</h3>${btn(ids.length?'Clear':'Worn only',()=>{o.pick=ids.length?[]:dirty;redraw(true)},'small',!ids.length&&!dirty.length)}</div><div class="basket79">${basket}</div>`;
  if(one){const item=washPiece79(p,one.id);b+=`<div class="care184"><small>${pieceGuide183(one.id)} ${Math.round(item?.odor183||0)}% odor</small>`;
   if(spa&&!wet)b+=btn('Wear',()=>wear184(one),'small',disabled||one.condition<30);
   if(inHome70()&&wet&&item.damp183)b+=btn(item.track183==='line'?'Bring in':'Hang outside',()=>rehang184(one.id,item.track183==='line'?'rack':'line'),'small',disabled);
   b+='</div>'
  }
  if(!ids.length)b+='<p>Select up to four pieces to wash or dry.</p>';
  else if(!load||sink){
   if(home&&(!load||load.left||load.mode==='dry'))b+=dest184(o);
   if(wet&&wet===ids.length&&!load&&machine)b+=action184(o,'dry',ids);
   const modes=mark?['soak','deep']:['wash','line','hand','deep'];
   b+='<div class="stack">'+modes.filter(k=>!load||['soak','hand'].includes(k)).map(k=>action184(o,k,ids)).join('')+'</div>'
  }
 }else if(!load)b+='<p>Get a second outfit before washing this one.</p>';
 if(!machine&&!load)b+=tile('pin','Find a laundromat','Wash, tumble dry or hang at '+L.laundry.n,()=>openMap('laundry'));
 if(!sink&&mark)b+='<p>Visit a sink to pre-treat stains.</p>';
 if(periodToday(p)&&recordOf(p).aidDay!==G.day)b+=btn('No daily set in use · Self-care',()=>show('health',{tab:'daily'}),'fill small',false,'heart');
 return panel('Outfits & laundry',esc(p.f.name)+' · '+(p.lot?esc(L[p.lot].n):'Wardrobe')+' · '+money(G.cash),`<div class="laundry184">${b}</div>`,btn('Back',back)+btn('Change outfit',()=>openLook(),'grow',disabled,'shirt'),'narrow','shirt')
};
