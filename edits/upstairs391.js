// Structural presets for upper stories. The order is part of the drawing
// format. A floor with an existing bathroom must retain one.
const choices391=[...upper246,
 ['Study & guest room','bed@0,0 lamp@2,0 shelf@0,3,3 wall@3,0,1 door@3,1,1 wall@3,2,1 wall@3,3,1 wall@0,4 wall@1,4 wall@2,4 wall@3,4 desk@4,0 plant@6,0 wall@7,0,1 wall@7,1,1 wall@7,2 wall@8,2 door@9,2 wall@10,2 sink@8,0 toilet@9,0 shower@10,0 desk@0,7,2 shelf@2,7,2 lamp@3,7 stereo@7,7,2 sofa@8,7,2 rug@8,5 tv@8,4 plant@10,4'],
 ['Art workshop','easel@0,0 plant@1,0 desk@3,0 lamp@5,0 shelf@6,0 wall@7,0,1 wall@7,1,1 wall@7,2 wall@8,2 door@9,2 wall@10,2 sink@8,0 toilet@9,0 shower@10,0 bench@0,3,3 shelf@0,5,3 table@3,3 lamp@0,7 sofa@1,7,2 rug@7,5 easel@10,4,1 stereo@10,7,2']
];
const notes391=['Two bedrooms and a nursery off a central landing.','Private suite with a dressing area, bath and piano.','A separate music room and a TV lounge.','Two work areas, a bedroom and space to exercise.','A reading nook, yoga space and a private bath.','Two desks with a separate guest room and full bath.','A tool bench, easels and a shared worktable.'];
const name391=l=>choices391[G.property.fitted262?.[l.id]?.layout391]?.[0]||l.short;
function front391(plan,danger){
 let reason='';
 for(const f of plan.fs){
  if(!(controls380(f)||wet329(f))||face329(plan.fs,f))continue;
  const old=plan.base.fs[f.origin262];
  if(old&&old.r===f.r&&tile262(old)===tile262(f)&&!face329(plan.base.fs,old))continue;
  danger.add(tile262(f));reason||='Leave a clear approach to '+objectName(f)+' at '+coord262(tile262(f))+'.'
 }
 return reason
}
function arrange391(plan,index,reflect){
 if(!L[plan.base.id]?.level246)return 'Choose an upper floor first.';
 const [name,spec]=choices391[index],draft=layout186({name,spec,tone:[0,0]},reflect,false,plan);
 // Reuse the actual items, even a broken one. Unpurchased items removed
 // from a proposal go away, rather than appearing in the storage ledger.
 const bins=draft.stock.filter(f=>f.origin262!=null&&!fixed262(f.k));
 if(bins.length>90)return 'Clear space in storage on this floor first.';
 const fs=draft.fs;face380(fs);
 if(fs.some((f,i)=>!canPlace(fs,f,i)))return 'This layout does not fit the landing.';
 if(plan.base.fs.some(f=>f.k==='toilet')&&!fs.some(f=>f.k==='toilet'))return 'Keep a bathroom on this floor.';
 // Tile the new wet room, not the bedroom where the former bath was.
 // Never repaint an entire open floor because a previous partition moved.
 const bath=items=>{const seat=items.find(f=>f.k==='toilet');return seat?room263(items,tile262(seat))?.cells:null};
 const old=bath(plan.fs),next=bath(fs);
 if(old&&old.size<=16)for(const n of old)if(plan.tiles[n]===5&&!next?.has(n))plan.tiles[n]=plan.base.floor;
 if(next&&next.size<=16)for(const n of next)plan.tiles[n]=5;
 plan.fs=fs;plan.stock=bins;plan.layout391=index;return ''
}
function docks391(id,room){
 const live=new Set(),prefix='desk:'+id+':';
 for(const f of room.fs)if(f.k==='desk'&&f.station300!=null){
  if(live.has(f.station300))delete f.station300;else live.add(f.station300)
 }
 for(const f of room.stock)if(f.k==='desk')delete f.station300;
 for(const d of Object.values(G.modern.desks))if(d.place300?.startsWith(prefix)&&!live.has(+d.place300.slice(prefix.length))){d.place300='shelf';d.off370=true}
 desks300(id)
}
function chooser391(o,state){
 const id=state.base.id,l=L[id];
 return `<div class="picker391">${btn('Layouts',()=>{reset262(o);o.layout391=name391(l)==='Study & guest room'?0:5;o.reflect391=+!!l.flip246;redraw262(o,false)},'small',false,'home')}<small>${state.plan.fs.filter(f=>!structure257(f)).length} furnishings · ${state.plan.stock.length} stored</small></div>`
}
function preview391(o,state,head){
 const {base,sheet}=state,n=o.layout391,op=['layout391',n,o.reflect391,0],ops=sheet?.ops||[];
 const plan=plan262(base,[...ops,op]);
 if(plan.error){reset262(o);o.note=plan.error;return studio262(o)}
 const quote=quote262(plan,o.hire),access=access262(plan),windows=glazing263(base.id,plan.fs),preview={plan,quote,base,windows,access};
 const change=k=>{o.layout391=+k;redraw262(o)},labels=Object.fromEntries(choices391.map(([name,spec],i)=>[i,name,spec]).filter(t=>t[2].includes('toilet@')||!base.fs.some(f=>f.k==='toilet')));
 const keep=plan.fs.filter(f=>f.origin262!=null&&!structure257(f)).length,added=plan.fs.filter(f=>f.origin262==null&&!structure257(f)).length;
 const note=access.why||(ops.length>=72?'Finish this order before adding more work.':!quote.items.length?'Already set up this way.':'');
 const side=select('Room layout',String(n),labels,change)+`<p>${notes391[n]}</p>`+switches262({0:'Standard',1:'Mirrored'},String(o.reflect391),k=>{o.reflect391=+k;redraw262(o)},'Orientation')+
 `<div class="bill262"><div><span>Clear windows</span><b>${windows.filter(x=>x.clear).length} / ${windows.length}</b></div><div><span>Reused · new · stored</span><b>${keep} · ${added} · ${plan.stock.length}</b></div><div><span>${quote.crew?'Crew':'DIY'} · ${spanLabel(quote.mins/60)}</span><b>${money(quote.total)}</b></div></div>`+
 (note?`<div class="warn262">${esc(note)}</div>`:'')+btn('Add to drawing',()=>{o.tool='inspect';alter262(o,state,op)},'primary fill',!!note,'check')+btn('Cancel preview',()=>{reset262(o);redraw262(o,false)},'fill small')+'<small>Includes all changes in this drawing. Nothing is purchased until handover.</small>';
 return `<section class="studio262">${head}<div class="work262"><div><div class="scale262"><span>Layout preview</span><b>${choices391[n][0]}</b></div>${board262(o,preview)}<div class="key262"><span>Entrance ↓</span><span>${area262(access.space,o.metric262)} clear</span></div></div><div class="tools262 design391">${side}</div></div></section>`
}
