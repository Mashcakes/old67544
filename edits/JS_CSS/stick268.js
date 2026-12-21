function pinsRead268(x){
 const pins268=[...new Set(arr(x?.pins268).filter(id=>Number.isInteger(id)&&id>0&&id<=1e7))].slice(0,3);
 return pins268.length?{pins268,sx268:num(x.sx268,.97,0,1),sy268:num(x.sy268,.32,0,1)}:{}
}
function pinLink268(c){
 const d=handUnit(true).data,all=(d.pins268||[]).filter(jot228),on=all.includes(c.id);
 return btn(on?'Unpin from desktop':'Pin to desktop',()=>{
  if(!on&&all.length===3)return toast('Unpin a note first. There are three spots on this desktop.');
  d.pins268=on?all.filter(id=>id!==c.id):[c.id,...all];jotSave228();redraw(true);toast(on?'Unpinned':'Minimize to see your sticky')
 },'small',false,'pin')
}
function stick268(u,o){
 const d=u.data,ids=(d.pins268||[]).filter(jot228);if(!ids.length)return '';
 const i=cl(o.active268||0,0,ids.length-1),c=jot228(ids[i]);
 const nav=ids.map((k,j)=>`<button aria-label="Sticky ${j+1}" aria-pressed="${i===j}" style="background:${sheets228[jot228(k).color]}" ${action(()=>{o.active268=j;redraw()})}></button>`).join('');
 const launch=()=>{openApp83(o,'jotpad',{});show('jotView228',{id:c.id})};
 const remove=()=>{d.pins268=ids.filter(n=>n!==c.id);jotSave228();redraw()};
 const text=c.list?lines228(c.body).map((v,j)=>(c.checks[j]?'☑ ':'☐ ')+v).join('\n'):c.body;
 const x=d.sx268??(osOf43(u)==='fruit'?.03:.97),y=d.sy268??.32;
 return `<aside class="stick268" id="sticky268" style="--paper:${sheets228[c.color]};--sx:${x*100}%;--sy:${y*100}%"><div id="grip268"><i></i>${nav}<button title="Unpin" aria-label="Unpin from desktop" ${action(remove)}>${ic('close',15)}</button></div><button class="read268" aria-label="Open sticky · ${esc(label228(c))}" ${action(launch)}>${c.photo?`<img src="${c.photo}" alt="">`:''}<strong>${esc(label228(c))}</strong>${!c.photo?`<span>${esc(c.title?text:lines228(text).slice(1).join('\n'))}</span>`:''}</button></aside>`
}
function bindStick268(){
 const sticky=$('sticky268'),grip=$('grip268');if(!grip||!sticky)return;
 const a=sticky.parentElement,d=handUnit(true).data;let held;
 grip.onpointerdown=e=>{
  if(e.target.closest('button')||e.button!==0)return;
  const rect=sticky.getBoundingClientRect();grip.setPointerCapture(e.pointerId);held={x:e.clientX-rect.x,y:e.clientY-rect.y}
 };
 grip.onpointermove=e=>{
  if(!held)return;const r=a.getBoundingClientRect();
  d.sx268=cl((e.clientX-held.x-r.x)/Math.max(1,r.width-sticky.offsetWidth),0,1);
  d.sy268=cl((e.clientY-held.y-r.y)/Math.max(1,r.height-sticky.offsetHeight),0,1);
  sticky.style.setProperty('--sx',d.sx268*100+'%');sticky.style.setProperty('--sy',d.sy268*100+'%');saveTimer=38
 };
 grip.onpointercancel=grip.onlostpointercapture=grip.onpointerup=()=>{held=null}
}