// These are not URLs on the public internet. Never navigate the host page,
// fetch an address, or allow an address to pick an arbitrary game function.
const hosts266={home:'palmera.hub',local:'dailypalm.fax',social:'loop.hub',tv:'beacon.cap',music:'soundwave.cap',game:'gameday.fax',life:'afterhours.cap',uni:'westgate.uni',pulse:'pulse.ass',rent:'porchlight.cap',jobs:'workboard.job',motors:'motormile.cap',store:'techrow.geek',city:'city.state',maps:'atlas.hub',bank:'trust.cap',flow:'flow.state',transit:'transit.state',parks:'parks.ass',coast:'coast.war',shelf:'seabreeze.geek',market:'quickcart.cap'};
const portals266={transit:['Palmera Transit','Departures, vehicle positions and connections','bus'],parks:['Palmera Parks','Trail conditions, wildlife and volunteer plots','sun'],coast:['Coast Guard','Marine outlook and beach patrol','water'],shelf:['Seabreeze','Apps, file formats and device support','folder'],market:['QuickCart','Pickup and delivery from local shops','bag']};
const pages266={transit:['b1','b2','b3','b4','a','c','l'],store:['circuit','orchard','byte'],shelf:['satchel','plumbline','jotpad','playbay'],parks:['cedar','laurel','source','willow','pelican']};
function page266(value){
 if(typeof value!=='string')return;
 const [site,part,extra]=value.split('/');if(!own(hosts266,site)||extra!==undefined||part&&!pages266[site]?.includes(part))return;
 return {site,section:part||'home'}
}
const token266=t=>t.site+(pages266[t.site]?.includes(t.section)?'/'+t.section:'');
const address266=(site,part)=>hosts266[site]+(pages266[site]?.includes(part)?'/'+part:'');
function resolve266(input){
 const path=input.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[?#]/)[0].replace(/\/+$/,'');
 const host=path.split('/')[0];if(!host||!/^[a-z0-9.-]+$/.test(host))return;
 const site=Object.keys(hosts266).find(k=>{const name=hosts266[k],ending=name.slice(name.indexOf('.'));return host===name||host===k+ending||host===k+'.pcity'||host===k||host===name.split('.')[0]});
 return site&&page266(site+path.slice(host.length))
}
function readTabs266(x){
 const tabs=arr(x?.tabs266).slice(0,5).filter(page266);
 return tabs.length?{tabs266:tabs,tab266:int(x.tab266,0,0,tabs.length-1)}:{}
}
function here84(o){
 if(!o.pages84){
  const t=page266(o.site)||page266('home');o.pages84=[{...tab84(),...t}];o.tab84=0;
  if(t.site!=='home')visit84(o,o.pages84[0])
 }
 return o.pages84[o.tab84]
}
function visit84(o,t){
 const w=web43(),key=token266(t),d=handUnit(!!o.pc).data;
 o.site=t.site;o.find=t.find;
 if(t.site!=='home')w.visited=[key,...w.visited.filter(s=>s!==key)].slice(0,24);
 d.tabs266=o.pages84.map(token266);d.tab266=o.tab84;saveTimer=38
}
// A link from another app belongs in the live browser, not a replacement
// window. Keep unsaved forms on its stack and reuse matching tabs first.
function follow266(key,pc){
 const target=page266(key);if(!target)return;
 const root=pc&&workspace83()?.arg;
 if(!root)return visitNet43(key,pc);
 if(!root.windows83.net)return openApp83(root,'net',{site:key});
 if(root.fore83!=='net')openApp83(root,'net');
 if(current()?.id!=='internet')return visitNet43(key,true);
 const o=current().arg,tab=here84(o),pages=o.pages84;
 const index=pages.findIndex(t=>!t.find&&token266(t)===key);
 if(index>=0)return switch84(o,index);
 if(pages.length<5&&(tab.site!=='home'||tab.find||tab.back.length)){
  o.tab84=pages.length;pages.push({...tab84(),...target});visit84(o,here84(o));redraw()
 }else browse43(o,target.site,'',target.section)
}
function directory266(o,ls,section,db){
 const d=handUnit(!!o.pc).data,restore=()=>{
  o.pages84=d.tabs266.map(s=>({...tab84(),...page266(s)}));o.tab84=d.tab266||0;visit84(o,here84(o));redraw()
 };
 const last=section==='home'&&o.pages84.length===1&&d.tabs266?.some(k=>k!=='home')&&!here84(o).back.length;
 const item=token=>{
  const {site:k,section:a}=page266(token),name=address266(k,a);
  return `<button aria-label="${db[k][0]} · ${name}" ${action(()=>browse43(o,k,'',a))}><i style="--tint:${style84[k]}">${ic(db[k][2],21)}</i><b>${db[k][0]}</b><small>${name}</small></button>`
 };
 return (last?`<button class="last266" ${action(restore)}>${ic('back',15)} Reopen last session · ${d.tabs266.length} tab${d.tabs266.length>1?'s':''}</button>`:'')+`<div class="favorites84">${ls.map(item).join('')}</div>`
}
function netSearch43(o,term=$('find43')?.value||''){
 const db=activeSites43(),value=term.trim().slice(0,64),r=resolve266(value);
 if(r)return browse43(o,r.site,'',r.section);
 const direct=Object.keys(db).find(k=>foldText(db[k][0])===foldText(value));
 browse43(o,direct||'home',direct?'':value)
}
// The list is attached to one toolbar. Closing a tab removes both nodes
// and listeners; it never retains an old panel or registers a global key.
function suggest266(input){
 const host=input.closest('.tools84'),box=document.createElement('section'),o=current().arg;
 box.className='suggest266';box.hidden=true;box.id='suggest266';input.setAttribute('aria-controls',box.id);host.append(box);
 const db=activeSites43(),w=web43();let i=-1;
 const close=()=>{box.hidden=true;input.setAttribute('aria-expanded','false');i=-1};
 input.addEventListener('input',()=>{
  const q=foldText(input.value.replace(/^https?:\/\/(www\.)?/i,''));i=-1;
  const entries=[...new Set([...w.favorites,...Object.keys(db),...w.visited,...Object.entries(pages266).flatMap(([k,a])=>a.map(part=>k+'/'+part))])];
  const rows=entries.filter(k=>{const r=page266(k);return r&&foldText(address266(r.site,r.section)+' '+db[r.site][0]).includes(q)}).slice(0,4);
  box.replaceChildren();if(!q||!rows.length)return close();
  for(const k of rows){
   const r=page266(k),d=db[r.site],b=document.createElement('button');
   b.type='button';b.innerHTML=`${ic(w.favorites.includes(k)?'star':d[2],17)}<b>${d[0]}</b><small>${address266(r.site,r.section)}</small>`;
   b.onpointerdown=e=>e.preventDefault();b.onclick=()=>browse43(o,r.site,'',r.section);box.append(b)
  }
  box.hidden=false;input.setAttribute('aria-expanded','true')
 });
 input.addEventListener('blur',()=>setTimeout(()=>{if(!box.contains(document.activeElement))close()},135));
 input.addEventListener('keydown',e=>{
  if(box.hidden)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();i=mod(i<0?e.key==='ArrowDown'?0:-1:i+(e.key==='ArrowUp'?-1:1),box.children.length);
   [...box.children].forEach((b,j)=>b.setAttribute('aria-selected',i===j))
  }else if(e.key==='Enter'&&i>=0){e.preventDefault();box.children[i].click()}
  else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
 })
}
function skyline266(){
 return `<svg class="dusk266" viewBox="0 0 720 142" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="dusk266" x2="0" y2="1"><stop stop-color="#23375f"/><stop offset=".78" stop-color="#d78788"/><stop offset="1" stop-color="#ffcd8b"/></linearGradient></defs><path fill="url(#dusk266)" d="M0 0h720v142H0z"/><circle cx="535" cy="93" r="34" fill="#ffe3ac"/><path fill="#655585" d="m0 83 88-22 56 22 84-15 166 30 108-11 70 15 100-36 48 5v71H0Z"/><path fill="#353d65" d="M0 142V57h28v15h8v18h16V43h6V29h13v14h5v48h10V69h35v31h13V57h15v-7h9v7h6v50h30V94h34v34h293V98h40V76h28v5h9v24h17V65h23V39h7V18h20v21h7v63h9V69h27V55h12v87Z"/><path d="M0 117q86-7 139 8t157-3l180 8 244-24v36H0Z" fill="#1c2c4e"/><path stroke="#efad87" d="M55 50h17M55 57h17M55 64h17m568 0h26m-26-6h26m-26-6h26M142 78h14m-14 8h14m413 1h13m-13 6h13" stroke-dasharray="3 5" stroke-width="2"/>${[102,612].map((x,i)=>`<path fill="#18253d" transform="translate(${x} ${i?36:47}) scale(${i?1:-1} 1)" d="M-6 99Q6 54 0 10Q-18 11-27 23Q-25 7-9 5Q-24 0-33 7Q-20-8-6 0Q-12-16-24-14Q-6-23 3-1Q17-22 28-14Q16-12 10 0Q29-5 33 11Q20 3 9 6Q26 10 24 24L6 10Q10 46 1 99Z"/>`).join('')}</svg>`
}