const last753=new WeakMap();
const point753=l=>({...coords(l.entry||l),n:l.n||'Map point',site:l.id||'',a:l.a??(l.v<0?PI:0)});
function restriction753(){
 if(inFacility()||p.ward||p.down||G.surrender||held338())return 'Finish the stay or custody first.';
 if(G.rideJob||exchange||G.task?.ride||G.task?.time||motorRun||washJob||parkAssist||rolling710()||car()?.bay710||lessonFor(car())||aboard325()||surf?.rescue)return 'Finish the current ride or assignment first.';
 if(p.q.length||p.seated||deciding())return 'Finish the current action first.';
 return ''
}
function landing753(t,c){
 if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.z)||t.x<WEST553-1||t.z<NORTH617-1||t.x>OUTER_LIMIT||t.z>OUTER_LIMIT)return null;
 // Test the whole vehicle, not just the point under the pointer. Do not
 // let the normal spawn fallback jump to a different part of the map.
 const near=[...people(),...walkers,...G.officers].filter(a=>a!==p&&!a.lot&&!a.gone&&!a.ride&&!a.dead&&dist(a,t)<50);
 const fits=q=>{
  if(!canStand(q,c?.type!=null?.55:.35)||seaDistance(q)>.03||swimmingDepth(q)>.085)return false;
  if(!c)return !near.some(a=>dist(q,a)<.64);
  if(wheels126(q)>.06||blockedAt(c,q.x,q.z,q.a,null,true,0))return false;
  const body={...q,type:c.type};return !near.some(a=>inCarBounds(body,a.x,a.z,.48))&&!!doorSide(body)
 };
 for(let i=0;i<=48;i++)for(let j=0;j<(i?24:1);j++){
  const r=i<9?i*.45:3.6+(i-8)*.95,a=j*TAU/24;
  const q={x:t.x+r*sin(a),z:t.z-r*cos(a),a:t.a||0};
  if(fits(q))return q;
  if(c&&r>2){q.a+=PI/2;if(fits(q))return q}
 }
 return null
}
function travel753(t,bring){
 const c=car(),why=restriction753();if(why)return toast(why);
 const q=landing753(t,bring&&c);if(!q)return toast('No clear ground here. Pick another point.');
 const origin={...coords(p.lot?L[p.lot].entry||L[p.lot]:p),a:p.a,n:'Previous location'};
 if(scene)finishScene();forgetHello();resetKeys();if(roadTrip())stopRoadTrip();
 if(c){c.s=0;cruiseOff();if(!bring){stepOut284(c,sideSpot(c));clearDriving()}}
 closeAll();const pin=G.pin;
 if(bring&&c){
  Object.assign(c,q,{s:0,slip:0,ix:0,iz:0,steer:0,deck88:0,braking:false});
  delete c.apron729;delete parkingBook().parked[c.id];setTurn(c,0);
  Object.assign(p,q);walkTarget=null;jump=jumpV=0;camMode=0;camPitch=.24;camZoom=1;camHold=0;syncNPCs(true)
 }else{
  visitAt(coords(q));p.a=q.a;roomViewLot='';if(t.site&&L[t.site]&&!G.visited.includes(t.site))G.visited.push(t.site)
 }
 G.pin=pin;camYaw=p.a;hudTimer=0;saveTimer=39;last753.set(p,origin);
 banner(t.n||'Map point',district(q.x,q.z)+' · '+clock(G.h)+(dist(q,t)>1?' · Nearest clear spot':''),1650)
}
function teleporter753(o){
 const prev=last753.get(p),c=car(),why=restriction753();
 const m=o.atlas753??={zoom:1,off:{x:0,z:0},to:point753(G.pin||L[p.lot]||{...coords(p),n:'Current location'}),bring:!!c};
 const target=(name,l,icon='pin')=>btn(name,()=>{if(l)setTarget753(m,point753(l),true)},'small',!l,icon);
 const coord=(label,k)=>`<label><span>${label}</span><input id="${k}753" type="number" step="any" inputmode="decimal" value="${+m.to[k].toFixed(2)}"></label>`;
 return `<section class="jump753"><div class="view753"><canvas tabindex="0" aria-label="Teleport map. Tap to choose a point, drag to pan or use the arrow keys." id="atlas753" width="768" height="768"></canvas><nav aria-label="Map zoom">${btn('−',()=>zoom753(m,1/1.8),'small')}${btn('All',()=>zoom753(m,0),'small')}${btn('+',()=>zoom753(m,1.8),'small')}</nav></div><div class="dest753"><div class="seek371">${ic('search',16)}<input type="search" maxlength="64" id="find753" placeholder="Find a place or address" aria-label="Find a place or address" autocomplete="off"></div><select id="places753" aria-label="Destinations"></select>${action371(target('Home',homeLot(),'home'),target('GPS',G.pin),target('Return',prev,'back'))}<div class="xy753">${coord('X','x')}${coord('Z','z')}</div><div class="to753" aria-live="polite"><strong id="target753"></strong><small id="info753"></small></div>`+
 (c?toggle('Bring current vehicle',m.bring,v=>{m.bring=v;refresh753(m)}):'')+
 `<button class="btn primary fill" id="go753" ${action(()=>travel753(m.to,!!c&&m.bring))}>${ic('pin',16)}Teleport</button></div></section><p>${why||'Tap a point or enter coordinates. Drag to pan. A blocked spot moves you to nearby clear ground.'}</p>`
}
function draw753(m){
 const canvas=$('atlas753');if(!canvas)return;
 const old=[mapOff,mapZoom,mapGroup,mapPick,mapTransform];
 try{
  mapZoom=m.zoom;mapOff={...m.off};mapPick=null;mapGroup='all';mapDraw(canvas,true);
  const {cx,cz,w,s}=mapTransform;m.view={cx,cz,w,s};m.off={...mapOff};
  const ctx=canvas.getContext('2d'),x=w*.5+(m.to.x-cx)*s,y=w*.5+(m.to.z-cz)*s;
  ctx.save();ctx.translate(x,y);ctx.lineCap='round';
  for(const dark of [true,false]){
   ctx.strokeStyle=dark?'#102431':'#ffcd76';ctx.lineWidth=dark?10:5;ctx.beginPath();ctx.arc(0,0,19,0,TAU);ctx.stroke();
   for(let i=0;i<4;i++){ctx.rotate(PI/2);ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(32,0);ctx.stroke()}
  }
  ctx.fillStyle='#ffcd76';ctx.beginPath();ctx.arc(0,0,4,0,TAU);ctx.fill();ctx.restore()
 }finally{[mapOff,mapZoom,mapGroup,mapPick,mapTransform]=old}
}
function zoom753(m,factor,focus=m.to){
 m.zoom=cl(m.zoom*factor,1,21);m.off={x:focus.x-MAP_CENTER,z:focus.z-MAP_CENTER};draw753(m)
}
function refresh753(m){
 const q=landing753(m.to,m.bring&&car()),why=restriction753();
 $('target753').textContent=m.to.n;$('go753').disabled=!!why||!q;
 $('info753').textContent=!q?'No clear ground nearby':district(q.x,q.z)+(dist(m.to,q)>1?' · '+usDistance44(dist(m.to,q))+' to clear ground':' · On target')
}
function setTarget753(m,t,focus=false,typed=false){
 m.to=t;
 if(!typed){$('x753').value=+t.x.toFixed(2);$('z753').value=+t.z.toFixed(2)}
 if(!t.site)$('places753').selectedIndex=0;
 if(focus){m.zoom=Math.max(4,m.zoom);zoom753(m,1)}else draw753(m);refresh753(m)
}
function bind753(o){
 const c=$('atlas753'),m=o.atlas753,input=$('find753'),field=$('places753');
 const sites=[...new Set([...destinations(),...marks553,...marks617])].filter(l=>!l.parent67&&Number.isFinite(l.x+l.z)&&l.n).map(l=>{
  const zone=district(l.x,l.z),title=l.n+(l.n.endsWith(zone)?'':' · '+zone),street=l.parcel&&l.front185?street246(l):'';
  return {l,title,index:foldText([title,l.id,l.desc,l.template,street,l.lane748?'trailer park':''].join(' '))}
 }).sort((a,b)=>a.title.localeCompare(b.title));
 const filter=()=>{
  const key=foldText(input.value).trim(),words=key.split(/\s+/),match=sites.filter(s=>words.every(w=>s.index.includes(w)));
  if(key)match.sort((a,b)=>+foldText(b.title).startsWith(key)-+foldText(a.title).startsWith(key));
  field.replaceChildren(new Option(match.length?`Select destination · ${match.length}`:'No matching places',''));
  const rows=document.createDocumentFragment();match.forEach((r,i)=>rows.append(new Option(r.title,String(i))));field.append(rows);
  field.onchange=()=>{if(field.value!=='')setTarget753(m,point753(match[+field.value].l),true)}
 };
 filter();input.oninput=filter;input.onkeydown=e=>{if(e.key==='Enter'&&field.options.length>1){e.preventDefault();field.selectedIndex=1;field.onchange()}};
 const edit=()=>{
  const x=$('x753').valueAsNumber,z=$('z753').valueAsNumber;
  if(Number.isFinite(x+z))setTarget753(m,{x,z,n:'Coordinates'},true,true);
  else{$('go753').disabled=true;$('info753').textContent='Enter both X and Z.'}
 };
 for(const k of ['x753','z753'])$(k).oninput=edit;
 const point=e=>{const {s,cx,cz,w}=m.view,r=c.getBoundingClientRect();return {x:cx+((e.clientX-r.left)/r.width-.5)*w/s,z:cz+((e.clientY-r.top)/r.height-.5)*w/s,n:'Map point'}};
 let drag=null;
 c.onpointerdown=e=>{if(e.button!==0||drag)return;c.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,off:{...m.off}}};
 c.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return;const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(x,y)<6)return;
  drag.moved=true;const scale=m.view.w/m.view.s/c.clientWidth;m.off={x:drag.off.x-x*scale,z:drag.off.z-y*scale};draw753(m)
 };
 c.onpointerup=e=>{if(e.pointerId===drag?.id){if(!drag.moved)setTarget753(m,point(e));drag=null}};
 c.onlostpointercapture=c.onpointercancel=()=>{drag=null};
 c.onwheel=e=>{e.preventDefault();zoom753(m,e.deltaY<0?1.42:1/1.42,point(e))};
 c.onkeydown=e=>{const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!dir)return;e.preventDefault();const step=e.shiftKey?10:1;setTarget753(m,{x:m.to.x+step*dir[0],z:m.to.z+step*dir[1],n:'Map point'},true)};
 draw753(m);refresh753(m)
}
