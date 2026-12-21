function streetNo257(l){return l.seq+((l.i===-9||l.j===-9)&&!isEstate67(l)?1100:101)}
function floorLabel257(l){
 if(!l.floors246||l.floors246.length<2)return l.n;
 const root=house246(l);return (l.level246+1)+'F · '+(root.villa?.name||root.n.split(' · ')[0])
}
function bath257(){
 const l=L[p.lot];if(!l?.floors246)return;
 const has=id=>roomFurniture(id).some(f=>f.k==='toilet'&&!f.prop&&stationAvailable(f));
 if(has(p.lot))return l;
 if(!hasAccess(l)||G.access?.forced)return;
 for(let n=1;n<l.floors246.length;n++)for(const s of [-n,n]){
  const id=l.floors246[l.level246+s];if(id&&has(id))return L[id]
 }
}
function otherBath257(){
 const target=bath257();if(!target||target.id===p.lot)return toast('A working toilet is needed.');
 const subject=p;
 climb246(target.id,()=>{
  if(subject!==p||p.lot!==target.id||!hasAccess(target)||p.q.length)return;
  const f=closestFixture(['toilet']);if(!f)return toast('The bathroom is unavailable.');
  queueFurn(roomFurniture().indexOf(f))
 })
}
const structure257=f=>f.k==='wall'||f.k==='door'||f.k==='divider';
function objectList257(fs){
 const group=p.lot===homeId()||L[p.lot]?.floors246,fixtures=[],walls=[];
 fs.forEach((f,i)=>{
  const folded=group&&structure257(f),hint=folded?String.fromCharCode(65+f.i)+(f.j+1)+' · ':'';
  (folded?walls:fixtures).push(tile(FURN[f.k][7],objectName(f),hint+(f.prop?'Interact':actionDescription(f)),()=>show('object',{i}),f.condition<=0?tag('Broken','bad'):tag(Math.round(f.condition)+'%')))
 });
 const grid=a=>'<div class="cols">'+a.join('')+'</div>';
 return grid(fixtures)+(walls.length?`<details class="walls257"><summary>Walls &amp; doors · ${walls.length}</summary>${grid(walls)}</details>`:'')
}
function plan257(l,fs,o){
 const points=fs.map((f,i)=>{
  if(structure257(f))return '';
  const [x,z]=furnSize(f),name=objectName(f)+' · '+String.fromCharCode(65+f.i)+(1+f.j),active=i===o.pick257;
  const style=`left:${(9+26*f.i)*100/304}%;top:${(9+26*f.j)*100/235}%;width:${x*2600/304}%;height:${z*2600/235}%`;
  return `<button style="${style}" aria-label="Select ${esc(name)}" title="${esc(name)}" aria-pressed="${active}" ${action(()=>{o.pick257=active?null:i;redraw(true)})}></button>`
 }).join('');
 return `<div class="map257">${planView246(l,fs)}${points}</div>`
}
function inspect257(l,f){
 const index=roomFurniture(l.id).indexOf(f),who=p;
 const open=()=>{
  if(p!==who||p.lot!==l.id||roomFurniture()[index]!==f)return;
  show('object',{i:index})
 };
 if(p.lot===l.id)return open();
 if(hasAccess(L[p.lot])&&l.floors246.includes(p.lot))climb246(l.id,open)
}
