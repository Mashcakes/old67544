function clothesGrid791(q){
 if(!q)return show('bag',{page707:'gear',layers727:true});
 const carried=on652(q),near=sources550(),m=near.find(t=>t.id!=='bag'&&at699(q,t));
 if(fullLining790(q)&&near.some(t=>t.coat706===q))return show('bag',{box:lining706(q),page707:'box'});
 if(!carried&&!m){
  const f=p.lot&&roomFurniture().find(v=>closet711(v)&&['at',p.lot,v.k,v.i,v.j,0].join('|')===q.at);
  if(f)return closetVisit711(f);
  return toast('Visit the place where you stored this piece.')
 }
 show('bag',{box:m?.id,layers727:true,pick:'obj:'+q.id,page707:carried?spot652(q)==='bag'?'bag':'gear':'box'})
}
function art791(k){
 const t=hasPiece790(p,k);return !t?ic('shirt',25):layer727(t)?icon727(t):garment184(t)
}
function wearing791(o,disabled){
 const stack=stack790(p),dressed=!base349(),k=stack.includes(o.on791)?o.on791:stack.find(id=>worn79(washPiece79(p,id)))??stack[0];
 if(k==null)return `<div class="wear184"><div class="row184">${ic('shirt',28)}<span><strong>No clothes equipped</strong><small>${dressed?'Choose clothing from Inventory.':'Mosaic on'}</small></span></div></div>`;
 const piece=hasPiece790(p,k),on=washPiece79(p,k),wet=layer727(piece)?moisture790(p,piece):p.bio.wet;
 const chips=stack.length>1?`<div class="on791" aria-label="Equipped clothes">${stack.map(id=>`<button type="button" aria-pressed="${id===k}" title="${esc(linenName96(id))}" aria-label="${esc(linenName96(id))}" ${action(()=>{o.on791=id;redraw(true)})}>${art791(id)}${worn79(washPiece79(p,id))?'<i></i>':''}</button>`).join('')}</div>`:'';
 let b=`<div class="wear184"><div class="row184">${art791(k)}<span><small>${dressed?'Wearing':'Set aside'} · ${esc(pieceLabel79(on))}</small><strong>${esc(linenName96(k))}</strong><small>${pieceGuide183(k)}</small></span></div>${chips}<div class="wearstats184"><span>Condition<b>${piece?.condition??100}%</b></span><span>Moisture<b>${Math.round(wet)}%</b></span><span>Odor<b>${Math.round(on?.odor183||0)}%</b></span></div>`;
 if(stale183(p)>.16)b+='<small>Soiled clothes affect hygiene, comfort and close conversations.</small>';
 if(dressed&&canDress245())b+=btn('Change clothes',()=>layer727(piece)?clothesGrid791(piece):dressGrid711(),'fill small',disabled||!loose245(),'shirt');
 if(!layer727(piece)&&on?.spot&&!on.treated&&closestFixture(['sink']))b+=action184(o,'soak',[k]);
 return b+'</div>'
}
function refresh791(){
 const top=$('panel').querySelector('.basket79')?.scrollTop||0;
 redraw(true);const list=$('panel').querySelector('.basket79');if(list)list.scrollTop=top
}
// The tailoring desk stores outfits by numeric copy. Repair a separate
// without creating a new copy or losing its dye, location or wash history.
function mend791(q){
 const b=rack96(),actor=p,lot=p.lot,shop=clothShop96(),fee=6,h=b.kit===2?.33:.59;
 const f=shop?closestFixture(['counter','fit','rack']):closestFixture(['desk','table']);
 if(!shop&&(!b.kit||!residing246(lot)))return toast('Use a sewing kit at home or visit the clothing store.');
 if(!f)return toast('Use a free desk or table.');
 const ready=()=>p===actor&&p.lot===lot&&roomFurniture().includes(f)&&!G.access?.forced&&hasPiece790(p,careID790(q))===q&&handy790(q)&&!worn727(q)&&!damp183(record791(q))&&!worn79(record791(q))&&!fullLining790(q)&&!q.folded790&&q.condition<100;
 if(!ready())return toast('Choose clean, dry clothing with empty pockets.');
 guardTime(h,()=>livedStep('notes','Mend '+cuts727[q.k].name,h,fee,f,{category:'solo',parts:['Check seams','Stitch fabric','Finish hem'],motions:['notes','notes','packUp']},()=>{
  if(!ready()||!spend(fee,'Tailoring · Mend layer'))return;
  q.condition=Math.min(100,q.condition+52+Math.round(b.skill*4));b.skill=cl(b.skill+.31,0,10);saveTimer=39;
  toast(cuts727[q.k].name+' · '+q.condition+'% condition','var(--green)')
 }))
}
V.linen79=o=>{
 ensure652();stock706();
 const load=load184(p),shop=L[p.lot]?.template==='laundry',home=residing246(p.lot),near=sources550();
 const machine=machine79(o),sink=closestFixture(['sink']),max=machine?drum218(machine).slots:4;
 const all=things652().objs.filter(q=>q.own===p.id&&careID790(q)!=null&&!worn727(q)&&!heldByWasher791(q)).map(q=>{
  const k=careID790(q),t=record791(q),piece=layer727(q)?q:piece706(q);
  return {q,k,t,ok:handy790(q,near),dirty:worn79(t),wet:damp183(t),condition:piece?.condition??100}
 });
 all.sort((a,b)=>Number(b.ok)-Number(a.ok)||Number(b.dirty)-Number(a.dirty)||Number(b.wet)-Number(a.wet)||Number(isLayer790(a.k))-Number(isLayer790(b.k)));
 const dirty=[];let group='';
 for(const r of all)if(r.ok&&r.dirty&&!r.q.folded790&&!fullLining790(r.q)&&loadSize790([...dirty,r.k])<=max){
  const fabric=layer182(p,r.k),method=fabric.fabric==='leather'?'wipe':fabric.delicate?'gentle':'normal';
  if(!group||group===method&&method!=='wipe'){group=method;dirty.push(r.k)}
 }
 const ids=o.pick=[...new Set(o.pick??(dirty.length?dirty:all.filter(t=>t.ok&&t.wet).slice(0,1).map(t=>t.k)))].filter(k=>all.some(t=>t.k===k&&t.ok)).slice(0,16);
 const loadItems=ids.map(k=>washPiece79(p,k)),wet=loadItems.filter(damp183).length,mark=loadItems.some(t=>t?.spot&&!t.treated);
 const disabled=!!(p.q.length||p.ride||G.heat||inFacility()),one=ids.length===1?object790(p,ids[0]):null;
 let b=load?runCard184(load,o):'';if(load&&load.place===p.lot)b+=machinePanel218(machineAt184(load),load.ids);
 b+=wearing791(o,disabled);
 const groups={all:['All',all],sets:['Outfits',all.filter(v=>!isLayer790(v.k))],layers:['Layers',all.filter(v=>isLayer790(v.k))],worn:['To wash',all.filter(v=>v.dirty)]};
 const tab=o.filter791||'all';
 const filter=`<div class="filters791">${Object.entries(groups).map(([id,[label,rows]])=>`<button type="button" aria-pressed="${id===tab}" ${action(()=>{o.filter791=id;redraw(true)})}>${label} <span>${rows.length}</span></button>`).join('')}</div>`;
 const basket=groups[tab][1].map(({q,k,t,ok,wet,condition})=>{
  const i=ids.indexOf(k),fabric=layer182(p,k),stored=q.at==='shelf'||q.at.includes('|mirror|');
  const note=fullLining790(q)?' · Check pockets':q.folded790?' · Folded':'';
  const label=!ok?(G.slots651.locks714?.includes(q.at)?'Locked · unlock the wardrobe':stored?'At home · bring in Inventory':'Out of reach · '+whereIs652(q)):wet&&t.track183?rackNames184[t.track183]+' · '+Math.ceil(t.damp183)+'% wet':fabric.name+' · '+condition+'% condition'+note;
  const select=()=>{o.fold791='';if(i>=0)ids.splice(i,1);else if(loadSize790([...ids,k])<=max)ids.push(k);else return toast('This load is full. Take something out first.');refresh791()};
  return `<button type="button" aria-pressed="${i>=0}" class="piece79 pick184" ${ok?action(select):'disabled'}>${art791(k)}<span>${esc(linenName96(k))}<small>${esc(label)}</small></span><b>${esc(pieceLabel79(t))}</b><i>${i>=0?ic('check',14):''}</i></button>`
 }).join('');
 if(all.length){
  const used=loadSize790(ids);
  const quick=ids.length||dirty.length?btn(ids.length?'Clear':'Sort a load',()=>{o.pick=ids.length?[]:dirty;o.filter791='all';o.fold791='';redraw(true)},'small'):'';
  b+=`<div class="between head791"><h3>Load · ${ids.length} ${ids.length===1?'piece':'pieces'}</h3>${quick}</div><div class="capacity791"><div>${Array.from({length:max},(_,i)=>`<i style="--filled:${cl(used-i,0,1)*100}%"></i>`).join('')}</div><small>${used} / ${max} slots</small></div>${filter}<div class="basket79">${basket||'<small class="empty791">No stored clothes in this group. Take off worn pieces in Inventory first.</small>'}</div>`;
  if(o.fold791)b+=`<small class="saved791" role="status">${esc(o.fold791)}</small>`;
  if(one){
   const id=ids[0],item=record791(one);
   b+=`<div class="care184 info791"><small>${pieceGuide183(id)} ${Math.round(item?.odor183||0)}% odor</small>`;
   if(fullLining790(one))b+=btn('Check pockets',()=>clothesGrid791(one),'small',disabled);
   else if(!wet)b+=btn('View in inventory',()=>clothesGrid791(one),'small',disabled);
   if(one.folded790)b+=btn('Unfold',()=>unfold791(o,one),'small',disabled);
   else if(layer727(one)&&one.condition<90&&!wet&&!worn79(item)&&!fullLining790(one)&&(home||clothShop96()))b+=btn('Mend · '+money(6),()=>mend791(one),'small',disabled);
   if(inHome70()&&wet&&item.damp183)b+=btn(item.track183==='line'?'Bring in':'Hang outside',()=>rehang184(id,item.track183==='line'?'rack':'line'),'small',disabled);
   b+='</div>'
  }
  const fold=ids.map(k=>object790(p,k)).filter(canFold791);
  if(fold.length)b+=btn('Fold '+(fold.length===1?'piece':fold.length+' clean pieces')+' · save '+fold.reduce((n,q)=>n+fabricBulk791(q)/2,0)+' L',()=>fold791(o,fold),'fill small',disabled,'shirt');
  if(!ids.length)b+='<small>Outfits take a full slot. Lighter layers share a slot. Fold clean, dry clothes to save space.</small>';
