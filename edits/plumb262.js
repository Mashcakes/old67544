const projectLink262=()=>tile('build','Renovate home',Object.keys(G.property.sheets262||{}).length?'Plumbline · Continue a drawing':'Floor plans, furnishings & contractor quotes',()=>open262());
function open262(id=residing246(p.lot)?p.lot:homeId()){show('plumb262',{floor262:id})}
function redraw262(o,keep=true){
 const d=$('panel').querySelector('.device-scroll'),pos=d?.scrollTop||0;redraw(keep);
 if(d&&keep){const next=$('panel').querySelector('.device-scroll');if(next)next.scrollTop=pos}
}
function reset262(o){delete o.pick;delete o.anchor;delete o.note;delete o.moving;delete o.ruler263;o.before=false}
function tool262(o,k){reset262(o);o.tool=k;o.turn=0;redraw262(o)}
function alter262(o,state,t){
 const {base,sheet}=state,ops=sheet?.ops||[];
 if(ops.length>=72){o.note='Finish this order before adding more work.';return redraw262(o)}
 const trial=plan262(base,[...ops,t]);
 if(trial.error){o.note=trial.error;return redraw262(o)}
 (G.property.sheets262??={})[base.id]={base:base.stamp,ops:[...ops,t]};
 o.redo=[];reset262(o);saveTimer=38;redraw262(o)
}
function history262(o,redo=false){
 const id=o.floor262,d=G.property.sheets262?.[id];
 if(redo){const t=o.redo?.pop();if(!t)return;const base=survey262(id);if(base.stamp!==t.base)return toast('The room has changed.');(G.property.sheets262??={})[id]={base:t.base,ops:[...d?.ops||[],t.step]}}
 else if(d){(o.redo??=[]).push({base:d.base,step:d.ops.pop()});if(!d.ops.length)delete G.property.sheets262[id]}
 reset262(o);saveTimer=38;redraw262(o)
}
function discard262(o){confirmBox('Discard drawing?','Only the unbuilt changes for this floor will be removed.',()=>{
 if(G.property.sheets262)delete G.property.sheets262[o.floor262];reset262(o);o.redo=[];o.view='';saveTimer=38;back()
},'Discard')}
function onTile262(o,state,n){
 if(o.before)return;
 const fs=state.plan.fs,f=ref262(fs,n),action=t=>alter262(o,state,t);
 delete o.note;
 if(o.ruler263!=null){if(o.ruler263<0)o.ruler263=n;else o.pick=n;return redraw262(o)}
 if(o.tool==='build'){
  if(o.part==='wall'){
   if(o.anchor==null){o.anchor=n;return redraw262(o)}
   return action(['run',o.anchor,n,o.turn])
  }
  return action(['order',n,o.part,f&&fixed262(f.k)?f.r:o.turn])
 }
 if(o.tool==='finish'){
  if(o.anchor==null){o.anchor=n;return redraw262(o)}
  return action(['floor',o.anchor,n,o.finish])
 }
 if(o.tool==='shop'){
  if(o.product.startsWith('@'))return action(['retrieve',n,+o.product.slice(1),o.turn]);
  if(o.product.startsWith('washer:'))return action(['washer',n,+o.product.split(':')[1],o.turn]);
  return action(['order',n,o.product,o.turn])
 }
 if(o.tool==='out')return action(['out',n,0,0]);
 if(o.moving!=null)return action(['move',o.moving,n,o.turn]);
 o.pick=o.pick===n?null:n;redraw262(o)
}
function switches262(options,active,fn,what){return `<div class="modes262" role="group" aria-label="${what}">${Object.entries(options).map(([k,label])=>`<button aria-pressed="${active===k}" ${action(()=>fn(k))}>${label}</button>`).join('')}</div>`}
function chips262(colors,colorsText,selected,choose){return `<div class="tints262">${colors.map((c,i)=>`<button style="--paint262:${c}" aria-label="${colorsText[i]}" title="${colorsText[i]}" aria-pressed="${i===selected}" ${action(()=>choose(i))}></button>`).join('')}</div>`}
function tools262(o,state){
 const {plan,base,access}=state,n=o.pick,f=n==null?null:ref262(plan.fs,n),part=o.part,meters=o.metric262;
 const toggle=(key,value)=>{o[key]=value;delete o.note;redraw262(o)};
 const rotate=()=>btn('Rotate · '+(o.turn*90)+'°',()=>toggle('turn',(o.turn+1)%4),'small',false,'shuffle');
 const nudge=(t='Cancel')=>btn(t,()=>{reset262(o);redraw262(o)},'small');
 const size=f=>furnSize(f).map(x=>length262(x*TILE,meters)).join(' × ');
 if(o.before)return '<p>Existing room. Switch to the proposal to edit.</p>';
 let html=switches262({inspect:'Select',build:'Build',shop:'Furnish',finish:'Finish',out:'Remove'},o.tool,k=>tool262(o,k),'Drawing tools');
 if(o.note)html+=`<div class="warn262" role="status">${esc(o.note)}</div>`;
 if(o.tool==='inspect'){
  if(o.ruler263!=null)return html+`<p>${measure263(o)}</p>`+nudge('Done measuring');
  if(f){
   html+=`<div class="piece262"><b>${esc(objectName(f))}</b><span>${coord262(tile262(f))} · ${Math.round(f.condition)}%</span></div><small>${size(f)} · ${f.r*90}° · ${f.upgrade?'Upgrade '+f.upgrade:'Standard'}</small>`;
   if(o.moving!=null)return html+`<p>Tap the new top-left cell to move this piece.</p><div class="actions">${rotate()}${nudge()}</div>`;
   html+=`<div class="actions">${btn('Move',()=>{o.turn=f.r;toggle('moving',n)},'small')}${btn('Rotate',()=>alter262(o,state,['move',n,tile262(f),(f.r+1)%4]),'small',false,'shuffle')}${btn(fixed262(f.k)?'Demolish':'Store',()=>alter262(o,state,['out',n,0,0]),'small bad')}</div>`;
   html+=`<details class="edge262"><summary>Refinish · $6</summary>${chips262(paints.slice(0,8),['Red','Blue','Gold','Green','Ivory','Graphite','Russet','Purple'],paints.indexOf(f.col),i=>alter262(o,state,['color',n,i,0]))}</details>`
  }else if(n!=null){
   const steps=access.path(n).length,zone=room263(plan.fs,n);
   html+=`<p><b>${coord262(n)} · ${n===82?'Entrance':n===71?'Entry path':zone.name} · ${area262(zone.cells.size,meters)}</b><br>${finish262[plan.tiles[n]<0?base.floor:plan.tiles[n]]} · ${steps?length262((steps-1)*TILE,meters)+' from entry':'No open route'}</p>`
  }else html+='<p>Select a piece to move, rotate or store it. Tap open space to trace a route from the entrance.</p>'
  html+=`<button class="tape263" ${action(()=>{o.ruler263=n??-1;delete o.pick;redraw262(o)})}>${n==null?'Measure distance':'Measure from '+coord262(n)}</button>`;
  const panes=state.windows,clear=panes.filter(w=>w.clear).length;
  html+=`<div class="light263"><i aria-hidden="true">${panes.map(w=>`<b class="${w.clear?'':'shut263'}"></b>`).join('')}</i>${clear} of ${panes.length} windows clear</div>`;
  if(clear<panes.length)html+='<small>Amber dashes mark windows covered by a tall piece or cabinet.</small>'
 }else if(o.tool==='build'){
  html+=switches262({wall:'Partition',door:'Sliding door',divider:'Divider'},part,k=>{delete o.anchor;toggle('part',k)},'Building elements');
  const label=part==='wall'?o.anchor!=null?'From '+coord262(o.anchor)+' · Choose an end on this row or column. Tap again for one section.':'Tap each end of a partition. Tap twice on one tile for a single section.':part==='door'?'Tap a partition to cut an opening. Leave a wall beside it for the door to slide into, with a clear path on both sides.':'Place a freestanding divider. Unlike a partition, this can be stored.';
  html+=`<p>${label}</p><div class="actions">${rotate()}${o.anchor!=null?nudge():''}<small>${money(FURN[part][1])} / ${length262(TILE,meters)}</small></div>`
 }else if(o.tool==='shop'){
  const bins=plan.stock,options=Object.fromEntries(bins.map((v,i)=>['@'+i,'Stored · '+objectName(v)+' · '+Math.round(v.condition)+'%']));
  for(const k of Object.keys(FURN).filter(k=>allowed262(k)&&!fixed262(k)).sort((a,b)=>FURN[a][0].localeCompare(FURN[b][0]))){
   if(k==='washer')for(const [i,machine] of drums218.slice(0,3).entries())options['washer:'+i]='Washer · '+machine.n+' · '+money(machine.price);
   else options[k]=FURN[k][0]+' · '+money(price218({k}))
  }
  if(!own(options,o.product))o.product='sofa';const k=o.product.startsWith('@')?bins[+o.product.slice(1)].k:o.product.split(':')[0];
  html+=select('Storage & catalog',o.product,options,k=>{o.turn=0;toggle('product',k)})+`<div class="actions">${rotate()}<small>${size({k,r:o.turn})}</small></div><p>Tap the top-left tile for placement.${service262(k)?' Utility connection required.':''}</p>`
 }else if(o.tool==='finish'){
  const zone=room263(plan.fs,o.anchor);
  html+=`<div class="piece262"><b>${finish262[o.finish]} floor</b><span>$3 / tile</span></div>`+chips262(floors,finish262,o.finish,i=>toggle('finish',i))+`<p>${o.anchor==null?'Pick a tile to fill its room, or tap two corners for a rectangle. Tap twice on one tile to replace it.':'From '+coord262(o.anchor)+' · Select the opposite corner.'}</p>`;
  if(zone)html+=`<small>${zone.name} · ${area262(zone.cells.size,meters)} · ${zone.cells.size} tiles</small>`;
  html+=`<div class="actions">${zone?btn('Fill room',()=>alter262(o,state,['room',o.anchor,0,o.finish]),'small'):''}${btn('Entire floor',()=>alter262(o,state,['floor',0,87,o.finish]),'small')}${o.anchor!=null?nudge():''}</div><div class="piece262"><b>${paint262[plan.wall]} walls</b><span>$55 / floor</span></div>`+chips262(walls,paint262,plan.wall,i=>i!==plan.wall&&alter262(o,state,['coat',0,0,i]))
 }else html+='<p>Tap a wall or doorway to mark it for demolition. Other pieces move to storage. Removal is not final until work finishes.</p>';
 return html
}
function bid262(o,state){
 const {base,quote:q,access,issue}=state;
 const item=(a,v)=>`<div><span>${a}</span><b>${v}</b></div>`;
 const where=base.id===p.lot,stairs=!where&&residing246(p.lot);
 let body=`<button class="return262" ${action(()=>{o.view='';redraw262(o,false)})}>${ic('back',15)} Drawing</button><h3>Work order · ${q.items.length} ${q.items.length===1?'change':'changes'}</h3>`;
 if(q.licensed)body+='<p>Bayline Interiors handles fixed walls, doorways and utility work. The crew files the permit and checks access at handover.</p>';
 else body+=switches262({self:'Do it yourself',crew:'Hire a crew'},q.crew?'crew':'self',k=>{o.hire=k==='crew';redraw262(o)},'Installation');
 body+=`<div class="bill262">${item('Materials & furniture',money(q.materials))}${q.hauling?item('Debris removal',money(q.hauling)):''}${q.rough?item('Pipe & cable work',money(q.rough)):''}${q.permit?item('Permit & inspection',money(q.permit)):''}${item(q.crew?'Labor & callout':'Your labor',money(q.labor))}${item('Total · '+spanLabel(q.mins/60),money(q.total))}</div>`;
 if(issue)body+=`<div class="warn262">${esc(issue)}</div>`;
 body+=!where?btn(stairs?'Go to this floor':'Find home',()=>stairs?climb246(base.id,()=>open262(base.id)):openMap(homeId()),'primary fill',false,stairs?'home':'pin'):btn(q.crew?'Book installation':'Begin work',()=>startSite262(base.id,o.hire),'primary fill',!!issue,'build');
 body+=`<p>${money(G.cash)} cash · ${q.crew?'Crew hours '+usClock44(8)+' – '+usClock44(19):'Earn repair experience with hands-on work.'} ${q.permit&&homeId()==='home'?'Includes landlord approval.':''}</p>`;
 body+=`<details class="edge262" open><summary>Scope of work</summary><div class="bill262">${q.items.map(([desc,pt,c])=>item(esc(desc)+' · '+pt,c?money(c):'—')).join('')}</div></details>`;
 return body
}
function studio262(o){
 const ids=address262(),id=o.floor262=ids.includes(o.floor262)?o.floor262:ids.includes(p.lot)?p.lot:ids[0],site=L[id];
 o.tool??='inspect';o.turn??=0;o.part??='wall';o.finish??=1;o.metric262??=G.modern.miles===false;
 const state=review262(id,o.hire),floor=ids.indexOf(id)+1;
 const tabs=ids.map((n,i)=>`<button aria-pressed="${n===id}" ${action(()=>{reset262(o);o.redo=[];o.view='';o.tool='inspect';o.floor262=n;redraw262(o,false)})}>${i+1}F${G.property.sheets262?.[n]?'<i></i>':''}</button>`).join('');
 const head=`<header><span><small>PLUMBLINE · ${floor}F</small><b>${esc(floor===1?homeLot().n:site.short)}</b></span><nav aria-label="Floor">${tabs}</nav></header>`;
 const discard=()=>btn('Discard drawing',()=>discard262(o),'small bad');
 if(state.error)return `<section class="studio262">${head}<div class="warn262">${esc(state.error)}</div>${discard()}</section>`;
 const {sheet,quote:q,access}=state,m=o.metric262,open=o.view==='quote';
 const size=`${length262(11*TILE,m)} × ${length262(8*TILE,m)}`;
 const stats=`<div class="scale262"><span>${size}</span><button ${action(()=>{o.metric262=!m;redraw262(o)})} aria-label="Switch measurement units">${area262(88,m)} ${ic('shuffle',13)}</button></div>`;
 const adjust=`<div class="commands262">${btn('Undo',()=>history262(o),'small',!sheet,'back')}${btn('Redo',()=>history262(o,true),'small',!o.redo?.length,'right')}${btn(o.before?'Proposal':'Before',()=>{o.before=!o.before;redraw262(o)},'small',!sheet)}</div>`;
 const clear=o.before?access262({...state.base,base:state.base}).space:access.space;
 const note=`<div class="key262"><span><i></i>${o.before?'Existing':'Proposed'}</span><span>${!o.before&&sheet?.ops.length?sheet.ops.length+(sheet.ops.length===1?' edit':' edits'):'1 tile · '+length262(TILE,m)}</span><span>${area262(clear,m)} clear</span></div>`;
 const board=`<div>${stats}${board262(o,state)}${note}${open?'':adjust}</div>`;
 let side=open?bid262(o,state):tools262(o,state);
 if(!open){
  if(access.why)side+=`<div class="warn262" role="status">${esc(access.why)}</div>`;
  side+=`<button class="quote262" ${action(()=>{o.view='quote';o.before=false;redraw262(o,false)})} ${!q.items.length?'disabled':''}><span>${q.items.length?'Review work order':'Estimate'}<small>${q.items.length?spanLabel(q.mins/60)+' · '+(q.crew?'Crew':'DIY'):'Select changes to price'}</small></span><b>${money(q.total)}</b>${ic('right',16)}</button>`;
  side+=`<small class="copy262">${floor>1?'Fixtures and storage stay on this floor if you move.':'Plans save with your game. Nothing is purchased until work is complete.'}</small>`;
  if(sheet)side+=discard();
  const receipts=G.property.receipts262||[];
  if(receipts.length)side+=`<details class="edge262"><summary>Project history</summary>${receipts.map(r=>`<p><b>${short227(r.day,true)} · ${money(r.cash)}</b><br>${esc(house246(L[r.id]).n)} · ${(L[r.id].level246||0)+1}F<br>${r.crew?'Bayline Interiors':'DIY'} · ${spanLabel(r.mins/60)}${r.permit?' · Passed inspection':''}</p>`).join('')}</details>`
 }
 return `<section class="studio262">${head}<div class="work262 ${open?'pricing262':''}">${board}<div class="tools262">${side}</div></div></section>`
}
V.plumb262=o=>panel('Plumbline','Home design · '+money(G.cash)+' available',studio262(o),btn('Back',back),'sheet262','build');