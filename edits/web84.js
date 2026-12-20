V.internet=o=>{
 const w=web43(),db=activeSites43(),t=here84(o),k=t.site,page=db[k],pc=!!o.pc,go=s=>browse43(o,s);
 const tools=toolbar84(o,t,db);let b='';
 if(t.find)b=search84(o,t.find);
 else if(k==='home'){
  const section=t.section,ls=(section==='home'?Object.keys(db).slice(1):w[section]).filter(id=>own(db,id));
  b=`<section class="logo84"><strong>Palmera<span>Net</span></strong><div>${ic('search',18)}<input id="query84" enterkeyhint="search" autocomplete="off" aria-label="Search PalmeraNet" placeholder="Search sites, places, cars, posts…" maxlength="64"><button aria-label="Search" ${action(()=>netSearch43(o,$('query84').value))}>${ic('right',18)}</button></div></section>`;
  b+=tabs({home:'Discover',favorites:'Saved',visited:'History'},section,v=>browse43(o,'home','',v));
  if(section==='home')b+=`<div class="headline84">${newsHeadline43(()=>go('local'))}</div>`;
  b+=`<div class="favorites84">${ls.map(id=>`<button ${action(()=>go(id))}><i style="--tint:${style84[id]}">${ic(db[id][2],21)}</i><b>${db[id][0]}</b><small>${id}.pcity</small></button>`).join('')}</div>`;
  if(section==='visited'&&ls.length)b+=btn('Clear history',()=>{w.visited=[];saveTimer=38;redraw()},'small');
  if(!ls.length)b+='<p>'+(section==='favorites'?'Use the star in the address bar to save a site.':'Visit a site to see it here.')+'</p>'
 }else{
  const related=({local:['life','game','city'],tv:['music','game','life'],music:['life','tv','social'],uni:['jobs','game','rent'],jobs:['bank','uni','maps'],rent:['maps','bank','jobs'],game:['tv','uni','local'],store:['bank','maps','music'],bank:['jobs','motors','rent'],motors:['bank','maps','store']})[k]||['local','maps','life'];
  b=`<article class="domain84 site84-${k}" style="--brand:${style84[k]}"><header><i>${ic(page[2],30)}</i><div><small>${k}.pcity</small><h2>${page[0]}</h2><p>${page[1]}</p></div>${!['local','motors','store'].includes(k)?btn('Open '+page[0],()=>netLink43(k,pc),'launch84'):''}</header><div class="stack">${webContent43(k,pc)}</div><footer>${related.filter(s=>s!==k).map(s=>btn(db[s][0],()=>go(s),'small',false,db[s][2])).join('')}</footer></article>`
 }
 return panel('Internet',(pc?handUnit(true):handUnit()).model.n+' · City network',tools+`<main class="web84">${b}</main>`,'',pc?'net84 desktop43':'net84 narrow','search')
};