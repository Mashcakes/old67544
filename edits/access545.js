// A floor reachability check alone can pass an appliance with its controls
// against a wall. A service side must also face a usable tile.
const useFace545=new Set(['weights','table','bike','tv','speakers','stereo','coffeemaker','aquarium','sofa']);
const service545=f=>!f.prop&&(useFace545.has(f.k)||screenKeys82.includes(f.k));
function finish545(l,fs){
 if(!l)return;
 const shift=(k,i,j,x,z,r)=>{
  const n=fs.findIndex(f=>f.k===k&&!f.prop&&f.i===i&&f.j===j);
  if(n<0)return;
  const g={...fs[n],i:x,j:z,r},next=fs.slice();next[n]=g;
  if(!canPlace(fs,g,n)||!face329(next,g))return;
  const t=pathProblems(next);if(t.bad.length||t.cut)return;
  if(next.some(v=>v!==g&&(wet329(v)||controls380(v)||v.wait380||service545(v))&&face329(fs,v)&&!face329(next,v)))return;
  fs[n]=g
 };
 // Reopen the mat and bike aisles that the public bathroom displaced.
 if(l.template==='gym')shift('yoga',1,3,6,2,0);
 if(l.id==='fieldhouse')shift('bike',1,4,3,4,0);
 if(l.id==='screenHall')shift('speakers',9,0,6,0,0);
 if(l.id==='summitHouse')shift('speakers',7,0,5,0,3);
 if(l.id==='groveHouse')shift('table',8,4,6,4,0);
 // A mirrored Orchard dining table needs two free chair positions. Some
 // addresses have the original plan text rather than an editable template.
 if(l.template==='residence'||l.template==='loft'){
  for(const f of fs)if(f.k==='table'&&f.j===3&&!face329(fs,f)){
   if(f.i===2)shift('table',2,3,4,3,3);
   if(f.i===7)shift('table',7,3,6,3,1)
  }
 }
 for(const f of fs){
  if(!service545(f)&&!['bed2','disco','yoga'].includes(f.k)||f.prop||face329(fs,f))continue;
  const [w,h]=furnSize(f);
  for(const dr of w===h?[2,1,3]:[2]){
   const r=mod(f.r+dr,4);
   if(face329(fs,{...f,r})){f.r=r;break}
  }
 }
}
function quadWalk545(a,b,to){
 const from=L[a.where];
 if(!from?.campus||!to?.campus||from===to||from.i!==to.i||from.j!==to.j||dist(a,b)>92)return;
 const inside=q=>abs(q.x-center(to.i))<SPAN/2-9&&abs(q.z-center(to.j))<SPAN/2-9;
 if(!inside(a)||!inside(b))return;
 const options=[[b]];
 for(const l of [from,to])if(l.bounds){
  const box=l.bounds,dir=Math.sign(b.z-a.z)||1;
  for(const side of [-1,1]){
   const x=box.x+side*(box.w/2+1.6),d=box.d/2+5.7;
   const start={x,z:box.z-dir*d},end={x,z:box.z+dir*d};
   if(inside(start))options.push([start,b]);
   if(inside(end))options.push([end,b]);
   if(inside(start)&&inside(end))options.push([start,end,b])
  }
 }
 const length=path=>path.reduce((n,q,i)=>n+dist(i?path[i-1]:a,q),0);
 return options.sort((p,q)=>length(p)-length(q)).find(path=>path.every((q,i)=>footSegment(i?path[i-1]:a,q,'',.5)))
}
function sill545(a,t,lot=a.lot){
 const entering=lot!==a.lot;
 if(!entering&&dist(a,t)>2.95)return t;
 const occupants=[...people(),...guests].filter(b=>b!==a&&b.lot===lot&&!b.gone&&!b.ride&&!b.dead&&dist(b,t)<1.54);
 if(!occupants.some(b=>dist(b,t)<.64))return t;
 const side=entering?1:a.x<t.x?-1:1;
 for(const x of [side*.7,-side*.7]){
  const q={x:t.x+x,z:t.z};
  if(!indoorBlocked(q.x,q.z,.32,lot)&&occupants.every(b=>dist(b,q)>.64))return q
 }
 return entering?null:t
}
function access545(o){
 const id=p.lot,fs=roomFurniture(id);
 if(!id||!fs.length||id==='motorRoom212')return group371('On site','Enter a furnished room to inspect its layout and check the path from the door.','');
 const from={lot:id,...door};
 const items=fs.map((f,i)=>{
  const secure=restricted380(f)||structure257(f),route=!secure&&roomPath(from,f),front=wet329(f)||controls380(f)||f.wait380||service545(f);
  const issue=secure?'':!canPlace(fs,f,i)?'Overlapping footprint':!route?'No route from entry':front&&!face329(fs,f)?'Blocked front':'';
  return {f,i,secure,issue,route,front}
 });
 const usable=items.filter(t=>!t.secure),issues=usable.filter(t=>t.issue),active=usable.find(v=>v.i===o.piece545)||issues[0]||usable[0];
 const pick=i=>{o.piece545=i;redraw(true)};
 const floor=items.map(({f,i,secure,issue})=>{
  const [w,h]=furnSize(f),pos=`grid-area:${f.j+1}/${f.i+1}/span ${h}/span ${w}`;
  if(secure)return `<i class="wall545" style="${pos}"></i>`;
  const label=esc(objectName(f));
  return `<button type="button" style="${pos}" aria-label="${label} · ${f.i+1}, ${f.j+1}" title="${label}" aria-pressed="${active?.i===i}" class="${issue?'issue545':''}" ${action(()=>pick(i))}>${ic(FURN[f.k][7]||'box',15)}</button>`
 }).join('');
 const report=pathProblems(fs),text=usable.length+' objects · '+issues.length+' access issues · '+report.cut+' isolated tiles';
 let h=group371(esc(L[id]?.n||'Interior'),text,`<div class="plan545">${floor}<em title="Entry">${ic('exit',16)}</em></div>`);
 if(!active)return h;
 const {i,f,route,issue,front}=active;
 const spot=route&&(route.at(-1)||door),cell=spot&&cell314(spot),side=front?['South','West','North','East'][f.r]+' facing · ':'';
 return h+group371(esc(objectName(f)),issue||side+'approach tile '+(cell.i+1)+', '+(cell.j+1),
  select('Inspect object',i,Object.fromEntries(usable.map(v=>[v.i,objectName(v.f)+' · '+(v.f.i+1)+', '+(v.f.j+1)+(v.issue?' · '+v.issue:'')])),v=>pick(+v))+
  action371(btn('View object',()=>{if(p.lot===id&&roomFurniture()[i]===f){closeAll();show('object',{i})}},'small',!route||!!p.q.length||inFacility(),'right'),issues.length>1?btn('Next issue',()=>pick(issues[(issues.indexOf(active)+1)%issues.length].i),'small'):'')
 )
}
