function shield135(r){return `<b class="line135${r.rail?' rail135':''}" style="--line135:${r.color}">${r.id}</b>`}
function serviceMap135(c,s){
 c.save();c.globalAlpha=.94;c.lineJoin='round';c.lineCap='round';
 for(const r of Object.values(lines134)){
  if(r.reverse)continue;
  for(const link of r.links){
   c.beginPath();if(r.rail){const a=hub134(link.from),b=hub134(link.to);c.moveTo(a.x,a.z);c.lineTo(b.x,b.z)}else for(const v of link.path.points)c.lineTo(v.x,v.z);
   c.strokeStyle='#172233';c.lineWidth=(r.rail?7:4)/s;c.stroke();c.strokeStyle=r.color;c.lineWidth=(r.rail?4:2.3)/s;c.stroke()
  }
 }
 c.restore()
}
function transitMapCard135(){
 return `<div class="box"><h3>Palmera Transit</h3><p>Choose a stop or plan a ride from your nearest station.</p>${btn('Plan a trip',()=>busRide(),'primary fill',false,'map')}<div class="routes135">${patterns134.map(([id,n])=>`<button ${action(()=>show('bus',{page:'lines',line:id}))}>${shield135(lines134[id])}<span>${n}</span></button>`).join('')}</div></div>`
}
// A schematic rather than an atlas. Keep all transfer nodes in the same
// column and use the detailed street map for the actual road geometry.
const track135=[null,[269,256],[223,298],[368,229],[228,171],[136,181],[288,135],[368,135],[135,256],[135,298],[191,141],[288,93],[106,256],[228,74],[84,194],[134,103],[82,256],[191,75],[57,256],[228,31],[31,256],[191,31],[31,181]];
function chart135(o,r){
 const paths=patterns134.map(([id,n,c,st])=>{
  const rail=id.length===1,list=rail?st:st.concat(st[0]);return `<polyline points="${list.map(i=>track135[i].join(',')).join(' ')}" stroke="${c}" opacity="${r.id===id?1:rail?.58:.31}" stroke-width="${r.id===id?6:rail?4:2.7}" stroke-linejoin="round" ${rail?'':'stroke-dasharray="6 3"'} fill="none"/>`
 });
 const labels={1:[10,18],2:[10,18],3:[-7,23,'end'],4:[-11,-6,'end'],7:[0,-15,'end'],8:[-8,-14,'end'],9:[-8,18,'end'],11:[12,3],18:[-9,26],19:[10,5],21:[-10,5,'end'],22:[-9,-17]};
 return `<svg class="chart135" viewBox="0 0 402 344" role="img" aria-label="Transit line diagram. ${r.name} highlighted."><path d="M402 0V344H0V331L373 331Q390 330 390 303V0" fill="#254868"/><path d="M0 151 Q117 130 191 155T402 158" fill="none" stroke="#254868" stroke-width="8"/>${paths.join('')}${stations134.map(i=>{const [x,y]=track135[i],lab=labels[i],on=r.stops.includes(i);return `<g transform="translate(${x} ${y})"><circle r="${on?7.4:4.2}" stroke="#0c192a" stroke-width="2.7" fill="${on?'#fff8df':'#849eb0'}"/>${lab?`<text x="${lab[0]}" y="${lab[1]}" text-anchor="${lab[2]||'start'}" fill="${on?'#fffbf0':'#cadce8'}">${place134(i)}</text>`:''}</g>`}).join('')}</svg>`
}
function routePanel135(o,from){
 const r=lines134[o.line]||lines134.A;
 const jump=i=>{o.from=i;o.to=0;o.page='plan';o.mode='all';delete o.first;redraw()};
 return `<div class="routePick135">${patterns134.map(([k,n])=>`<button aria-label="${k} ${n}" aria-pressed="${r.id===k}" ${action(()=>{o.line=k;redraw(true)})}>${shield135(lines134[k])}</button>`).join('')}</div>`+chart135(o,r)+`<div class="between"><h3>${r.name} · ${r.rail?'Subway':'Bus'}</h3>${tag(r.rail?'Both directions':'One-way loop')}</div><p>Solid lines are subways. Dashed lines are bus routes. Tap a stop below for its departures.</p><div class="sequence135" style="--line135:${r.color}">${r.stops.map(i=>`<button ${action(()=>jump(i))}><b>${place134(i)}</b><span>${patterns134.filter(([k,,,st])=>k!==r.id&&st.includes(i)).map(([k])=>shield135(lines134[k])).join('')}</span>${ic('right',14)}</button>`).join('')}</div>`
}