const layers394={power:'Power',water:'Water',offices:'Offices'};
// A waterfront attraction can have a map label at the end of a pier. Locate
// service at the street end rather than rejecting a legitimate place at sea.
const point394=l=>({x:Math.min(sandLine,l.x),z:Math.min(sandLine,l.z),id:own(L,l.id)?l.id:'',n:l.n||l.name||L[l.id]?.n||street286(l)||'Map pin'});
const here394=()=>point394(inHome70()?homeLot():p.lot?house246(L[p.lot]):{...coords(p),n:street286(p)||'Current location'});
function open394(l,layer){
 const loc=point394(l),s={owner:p.id,loc,layer:layer||(l.grid164?.water?'water':'power'),zoom:2,cx:loc.x,cz:loc.z};
 if(!workspace83()&&appOn('Government'))return show('hall393',{civic393:s,page393:'map'});
 const nowTab=current()?.id==='internet'&&current().arg;
 if(nowTab){here84(nowTab).civic393=s;return browse43(nowTab,'city','','map')}
 follow266('city/map',!!workspace83());if(current()?.id==='internet'){here84(current().arg).civic393=s;redraw()}
}
function locate394(c,l,layer){
 const q=point394(l);go393(c,'map',{loc:q,layer:layer||c.s.layer||(q.id===homeId()&&outage114()===2?'water':'power'),cx:q.x,cz:q.z,zoom:Math.max(c.s.zoom||1,2.4)})
}
const mains394=k=>k==='water'||k==='power';
const plan394=(l,k)=>l.id===homeId()&&G.flags.rent&&G.grid114.mode===(k==='water'?2:1)&&G.grid114.end>now()?G.grid114:null;
function banner394(c){
 const broken=worksPlots114.filter(y=>ticket372(y)),h=homeLot(),out=outage114();
 const y=out?supply164(h,out===2):broken[0],water=y?.water;
 const note=out?(water?'Water':'Power')+' interruption at home':broken.length?broken.length+' active '+(broken.length===1?'outage':'outages'):'No district outages';
 return `<div class="sum394 ${out||broken.length?'alert394':''}">${row393('map','Service map',note,()=>locate394(c,!out&&y?y:h,water?'water':'power'),out?'View':'',out||broken.length?'warn393':'')}</div>`
}
function info394(l,k){
 const y=supply164(l,k==='water'),e=ticket372(y),plan=plan394(l,k),work=plan&&now()>=plan.start;
 const until=Math.max(e?.end||0,work?plan.end:0),where=y.name;
 return {y,e,plan,work,until,where,label:e?status372(e):work?crewStatus164():plan?'Scheduled':'In service'}
}
function tool394(c,l,k){
 const {y,e,plan,until,where,label}=info394(l,k),d=demand164(y),color=until?'red394':k==='power'?'':'blue394';
 const text=until?'Est. return · '+when393(until):'Station load · '+d+'%';
 let b=`<div class="data394 ${color}"><div class="by393"><strong>${esc(where)}</strong><b>${label}</b></div><span>${esc(text)}</span><div class="line394"><i style="width:${cl(d,0,100)}%"></i></div><small>${y.roofs} addresses · ${y.shops} business & public</small>`;
 if(plan)b+=para393('Home meter work · '+when393(plan.start)+' – '+usClock44(mod(plan.end,24))+(plan.reported?' · Reported':''));
 if(e)b+=para393('District interruption since '+when393(e.start)+(e.filed?' · Reported':''));
 b+=`<div class="buttons393">${c.kiosk?'':textBtn393('Palm Current',()=>webTo393(c,'flow/network'),'bolt')}${textBtn393('Station',()=>openMap(y.id),'pin')}</div></div>`;
 return b
}
function officeLayer394(c,q){
 return offices393().sort((a,b)=>dist(q,a)-dist(q,b)).slice(0,4).map(l=>row393('city393',l.n,usDistance44(Math.round(dist(l,q)))+' · '+hoursLabel(l),()=>go393(c,'visit',{office:l.id,day:0,slot:0,change:false}),serviceOpen(l)?'Open':'Closed',serviceOpen(l)?'':'muted393')).join('')
}
function marks394(k){
 if(!mains394(k))return offices393().map(l=>({l,name:l.n,on:serviceOpen(l),symbol:'C'}));
 return worksPlots114.filter(y=>y.water===(k==='water')).map(y=>({l:y,name:y.name,on:!ticket372(y),symbol:k==='power'?'P':'W'}))
}
function map394(c){
 const s=c.s,k=s.layer??=(outage114()===2?'water':'power'),q=s.loc??=point394(homeLot());
 const l=L[q.id],a=l&&location311(l),sub=(a?a+' · ':'')+district(q.x,q.z);
 const where=`<div class="pin394">${ic('pin',18)}<div><strong>${esc(q.n)}</strong><small>${esc(sub)}</small></div>${l?textBtn393('Maps',()=>openMap(l.id),'','plain393'):''}</div>`;
 const zoom=(key,label)=>`<button aria-label="${label}" data-view394="${key}">${ic(key==='fit'?'full':key,16)}</button>`;
 const bar=`<div class="layers394 choices393">${Object.entries(layers394).map(([key,title])=>`<button aria-pressed="${k===key}" ${action(()=>go393(c,'map',{layer:key}))}>${title}</button>`).join('')}</div>`;
 const list=mains394(k)?marks394(k).sort((a,b)=>a.on-b.on||dist(q,a.l)-dist(q,b.l)).map(({l:y})=>{
  const e=ticket372(y);return row393(y.water?'water':'bolt',y.name,e?status372(e)+' · '+when393(e.end):demand164(y)+'% load · '+y.roofs+' addresses',()=>locate394(c,y),e?'Outage':yardsOf372(homeLot()).includes(y)?'Home':'',e?'warn393':'')
 }).join(''):'';
 const events=(G.works372?.log||[]).filter(r=>L[r.id].grid164.water===(k==='water')).slice(0,3);
 return `<div class="by393"><h2>Service map</h2><span>${usClock44(G.h)}</span></div>`+bar+`<div class="spread393"><div><label class="find393">${ic('search',17)}<input id="lookup394" type="search" maxlength="70" placeholder="Street address or place" aria-label="Search service addresses" autocomplete="off"></label><div id="results394" class="sheet393" hidden></div><div class="by393 loc394">${textBtn393('My home',()=>locate394(c,homeLot()),'home','plain393')}${textBtn393('My location',()=>locate394(c,here394()),'pin','plain393')}</div><div class="map394"><canvas id="drawing394" width="840" height="720" aria-label="${layers394[k]} map. Search or select from the list below."></canvas><div>${zoom('plus','Zoom in')+zoom('minus','Zoom out')+zoom('fit','Show entire city')}</div></div><div class="key394"><span>${mains394(k)?'In service':'Open'}</span><span>${mains394(k)?'Outage':'Closed'}</span><span>Selected</span></div></div><div class="panel394"><div class="sheet393">${where}${mains394(k)?tool394(c,q,k):officeLayer394(c,q)}</div>`+para393('Drag to move, tap a point to check service.')+`</div></div>`+(list?box393(k==='power'?'Power grid':'Water network',list):'')+(events.length&&list?box393('Recently restored',events.map(e=>row393('check',L[e.id].n,when393(e.at)+' · '+e.mins+' min interruption',()=>locate394(c,L[e.id]))).join('')):'')
}
// Clip the service polygon against the half-plane nearer each station.
// This is the same Euclidean partition as supply164, not district labels.
const areas394=new WeakMap();
function cell394(y){
 if(areas394.has(y))return areas394.get(y);
 let lo=WORLD_MIN,hi=sandLine,points=[[lo,lo],[hi,lo],[hi,hi],[lo,hi]];
 for(const v of worksPlots114){
  if(y===v||v.water!==y.water)continue;
  const measure=([x,z])=>(x-(v.x+y.x)*.5)*(v.x-y.x)+(z-(v.z+y.z)*.5)*(v.z-y.z);
  const next=[];let a=points.at(-1);
  for(const b of points){const d=measure(a),e=measure(b);
   if((d<=0)!==(e<=0)){const t=d/(d-e);next.push([mix(a[0],b[0],t),mix(a[1],b[1],t)])}
   if(e<=0)next.push(b);a=b
  }points=next
 }
 const path=new Path2D();points.forEach(([x,z],i)=>path[i?'lineTo':'moveTo'](x,z));path.closePath();areas394.set(y,path);return path
}
function draw394(canvas,s){
 const k=s.layer,water=k==='water',w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d'),q=s.loc;
 const zoom=s.zoom||1,x=s.cx??MAP_CENTER,z=s.cz??MAP_CENTER,r=h/(MAP_SPAN+170)*zoom,pt=w/Math.max(150,canvas.clientWidth),v=pt/r;
 const marks=marks394(k),U=(a,b)=>[(a-x)*r+w/2,(b-z)*r+h/2],atlas=ink311();
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#a6d6e8';ctx.fillRect(0,0,w,h);
 ctx.setTransform(r,0,0,r,w/2-r*x,h/2-r*z);ctx.fillStyle='#99bfb0';ctx.fillRect(WORLD_MIN-2000,WORLD_MIN-2000,2000+sandLine-WORLD_MIN,2000+sandLine-WORLD_MIN);
 ctx.fillStyle='#e7edeb';ctx.fillRect(WORLD_MIN,WORLD_MIN,sandLine-WORLD_MIN,sandLine-WORLD_MIN);
 for(let i=EDGE;i<9;i++)for(let j=EDGE;j<9;j++){
  const type=zoneCode(i,j);if(type==='P'||type==='B'){ctx.fillStyle=type==='P'?'#aed4a3':'#f5dfa7';ctx.fillRect(road(i)+8,road(j)+8,SPAN-16,SPAN-16)}
 }
 ctx.save();mapRiver87(ctx,r,false,x,z,w/r);ctx.restore();
 if(zoom>2.5){ctx.fillStyle='#c2cfce';for(const l of entrances){const b=l.bounds;if(!b||l.parent67||abs(x-b.x)>w/r*.55||abs(z-b.z)>h/r*.55)continue;ctx.fillRect(b.x-b.w*.5,b.z-b.d*.5,b.w,b.d)}}
 ctx.lineJoin=ctx.lineCap='round';
 for(const [path,width,col] of [[atlas.local,8,'#fff'],[atlas.links,10,'#fff'],[atlas.avenues,16,'#fff7ce'],[atlas.cuts,12,'#fff8e2'],[atlas.esplanade,6,'#fff']]){ctx.strokeStyle=col;ctx.lineWidth=Math.max(width,v*.9);ctx.stroke(path)}
 ctx.save();mapBelt88(ctx,r,false,x,z,w/r);ctx.restore();
 if(mains394(k)){
  const mine=supply164(q,water);
  for(const {l,on} of marks){ctx.fillStyle=!on?'#fd795981':l===mine?(water?'#51b5ec60':'#38b8a560'):'#70cdb116';ctx.fill(cell394(l));ctx.strokeStyle=on?'#357782b8':'#ca542d';ctx.lineWidth=v;ctx.setLineDash([v*3,v*2]);ctx.stroke(cell394(l))}
  ctx.setLineDash([])
 }
 ctx.setTransform(1,0,0,1,0,0);
 const caption=(X,Z,t)=>{ctx.font=`700 ${pt*10}px Inter, sans-serif`;ctx.textAlign='center';ctx.lineWidth=pt*2.4;ctx.strokeStyle='#ffffffdd';ctx.strokeText(t,X,Z);ctx.fillStyle='#3e5664';ctx.fillText(t,X,Z)};
 const used=[];
 for(const [i,j] of [[-6,-7],[1,-4],[6,-3],[-6,2],[0,2],[5,6],[-4,7],[0,7],[-1,-1],[5,1],[-7,-2],[-2,4]]){
  const a=center(i),b=center(j),[X,Z]=U(a,b);if(X<29*pt||Z<9*pt||X>w-29*pt||Z>h-7*pt||X>w-74*pt&&Z<115*pt||used.some(m=>abs(X-m[0])<86*pt&&abs(Z-m[1])<38*pt))continue;
  used.push([X,Z]);caption(X,Z,district(a,b))
 }
 if(zoom>3)for(let j=EDGE;j<=9;j++){const [,Z]=U(x,road(j));if(Z>12&&Z<h-12)caption(w*.5,Z+pt*3,streetName153(idx(x),j,false))}
 for(const m of marks){const [X,Z]=U(m.l.x,m.l.z);m.cx=X;m.cz=Z;
  ctx.beginPath();ctx.arc(X,Z,pt*9,0,TAU);ctx.fillStyle=m.on?water?'#166c9b':'#087263':'#b83d27';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=pt*1.6;ctx.stroke();
  ctx.fillStyle='#fff';ctx.font=`800 ${pt*10}px Inter, sans-serif`;ctx.textAlign='center';ctx.fillText(m.on?m.symbol:'!',X,Z+pt*3.5)
 }
 const [X,Z]=U(q.x,q.z);ctx.save();ctx.translate(X,Z);ctx.scale(pt,pt);ctx.fillStyle='#142f51';ctx.strokeStyle='white';ctx.lineWidth=1.55;
 const pin=new Path2D('M0 0C-1-3-10-9-10-15a10 10 0 0 1 20 0C10-9 1-3 0 0Z');ctx.fill(pin);ctx.stroke(pin);ctx.fillStyle='#ffdc76';ctx.beginPath();ctx.arc(0,-15,3.6,0,TAU);ctx.fill();ctx.restore();
 const units=zoom>4?100:zoom>2?250:500;
 ctx.fillStyle='#ffffffe6';ctx.fillRect(6*pt,h-24*pt,units*r+14*pt,19*pt);ctx.fillStyle='#274759';ctx.fillRect(13*pt,h-10*pt,units*r,1.4*pt);ctx.font=`700 ${pt*9}px Inter, sans-serif`;ctx.fillText(usDistance44(units),13*pt+units*r*.5,h-13*pt);
 return {marks,x,z,r,pt}
}
function bind394(o){
 const c=context393(o,current().id==='internet'?here84(o):null),s=c.s,cv=$('drawing394');
 const find=$('lookup394'),results=$('results394');
 const choose=l=>locate394(c,l,l.grid164?l.grid164.water?'water':'power':s.layer);
 let all;
 find.oninput=()=>{
  const term=foldText(find.value);results.hidden=!term;results.replaceChildren();if(!term)return;
  all??=Object.values(L).filter(l=>l.id&&l.n&&!l.parent67&&Number.isFinite(l.x)&&Number.isFinite(l.z)).map(l=>({l,v:foldText([l.n,location311(l),district(l.x,l.z)].join(' '))}));
  const matches=all.filter(a=>term.split(' ').every(t=>a.v.includes(t))).sort((a,b)=>Number(b.v.startsWith(term))-Number(a.v.startsWith(term))||dist(s.loc,a.l)-dist(s.loc,b.l));
  for(const {l} of matches.slice(0,6)){const el=document.createElement('button');el.className='row393';el.innerHTML=ic('pin',15)+`<span><strong>${esc(l.n)}</strong><small>${esc(location311(l)||district(l.x,l.z))}</small></span>`;el.onclick=()=>choose(l);results.append(el)}
  if(!matches.length)results.textContent='No matching locations.'
 };
 find.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();results.querySelector('button')?.click()}};
 let m,drag;
 const draw=()=>{m=draw394(cv,s);cv.parentElement.querySelector('[data-view394="plus"]').disabled=s.zoom>=12;cv.parentElement.querySelector('[data-view394="minus"]').disabled=!(s.zoom>1)};
 for(const b of cv.parentElement.querySelectorAll('[data-view394]'))b.onclick=()=>{
  const k=b.dataset.view394;s.zoom=k==='fit'?1:cl((s.zoom||1)*(k==='plus'?1.6:1/1.6),1,12);
  if(s.zoom===1)s.cx=s.cz=MAP_CENTER;else if(s.cx==null||k==='plus'&&s.zoom===1.6){s.cx=s.loc.x;s.cz=s.loc.z}draw()
 };
 cv.onpointerdown=e=>{if(!e.isPrimary)return;cv.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,cx:m.x,cz:m.z}};
 cv.onpointermove=e=>{
  if(!drag||!e.isPrimary)return;const dx=e.clientX-drag.x,dz=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dz)<5)return;drag.moved=true;
  s.cx=cl(drag.cx-dx*m.pt/m.r,WORLD_MIN,sandLine);s.cz=cl(drag.cz-dz*m.pt/m.r,WORLD_MIN,sandLine);draw()
 };
 cv.onpointercancel=()=>drag=null;
 cv.onpointerup=e=>{
  if(!drag||!e.isPrimary)return;const still=!drag.moved;drag=null;if(!still)return;
  const rect=cv.getBoundingClientRect(),X=(e.clientX-rect.left)*cv.width/rect.width,Z=(e.clientY-rect.top)*cv.height/rect.height;
  const gap=b=>Math.hypot(X-b.cx,Z-b.cz)/m.pt,hit=m.marks.sort((a,b)=>gap(a)-gap(b))[0];if(hit&&gap(hit)<14)return choose(hit.l);
  const x=m.x+(X-cv.width*.5)/m.r,z=m.z+(Z-cv.height*.5)/m.r;
  if(Math.min(x,z)<WORLD_MIN||Math.max(x,z)>sandLine)return toast('Select a point inside Palmera.');
  const d=abs(road(street(x))-x)>abs(road(street(z))-z);choose({x,z,n:'Pin · '+street286({x,z,a:d?PI/2:0})})
 };
 const resize=new ResizeObserver(()=>{if(cv.isConnected)draw();else resize.disconnect()});resize.observe(cv);draw()
}