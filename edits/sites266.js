const apps266={satchel:'Satchel',plumbline:'Plumbline',playbay:'Playbay',jotpad:'Jotpad'};
function clipBar266(o,t,page){
 const host=address266(t.site,t.section),save=()=>{
  let content=page[1];
  if(t.site==='transit'&&t.section!=='home')content=lines134[t.section.toUpperCase()].stops.map(place134).join(' → ');
  if(t.site==='coast')content=(coastInfo().rough?'Rough surf':'Marine outlook')+' · '+tide85().name;
  if(t.site==='parks'&&t.section!=='home'){
   const i=pages266.parks.indexOf(t.section);content=park259(i).n+' · '+plants259[i][0]+' · '+status259(i)
  }
  if(t.site==='store'&&t.section!=='home'){
   const l=L[['circuit','orchardTech','portables'][pages266.store.indexOf(t.section)]];content=l.n+' · '+hoursLabel(l)+'\n'+l.desc
  }
  const at=short227(G.day,true)+' · '+deviceTime237(G.h,handUnit(!!o.pc));
  editor228(null,0,{title:page[0],body:host+'\n'+content.slice(0,338-host.length-at.length)+'\n'+at,color:3})
 };
 return `<div class="clip266">${t.section!=='home'?btn('All '+page[0],()=>browse43(o,t.site),'small',false,'back'):`<span>${ic('shield',14)} City network</span>`}${btn('Save to Jotpad',save,'small',false,'file')}</div>`
}
function placePage266(o,t,pc){
 const k=t.site,route=t.section==='home'?'':t.section,open=id=>browse43(o,k,'',id);
 const routeBtn=(id,icon,title,sub)=>tile(icon,title,sub,()=>open(id));
 if(k==='transit'){
  if(!route)return patterns134.map(([id,n,c,stops])=>tile('bus',id+' · '+n,stops.length+' stops · '+(id.length===1?'Rail':fleet252(lines134[id]).length+' buses in service'),()=>open(id.toLowerCase()),shield135(lines134[id]))).join('')+btn('Plan a trip',()=>busRide(),'fill primary',false,'pin');
  const r=lines134[route.toUpperCase()];
  return `<h3>${r.key} · ${r.name}</h3>`+serviceBoard252(r)+r.stops.map((s,i)=>tile('pin',place134(s),'Stop '+(i+1)+' · Check departures',()=>busRide(s))).join('')+btn('View line map',()=>show('bus',{page:'lines',line:r.key}),'fill',false,'map')
 }
 if(k==='coast'){
  const info=coastInfo(),u=handUnit(pc),swell=t=>G.modern.miles?(t.swell*3.281).toFixed(1)+' ft':t.swell.toFixed(1)+' m';
  return coastNote()+`<h3>Marine watch · ${short227(G.day)}</h3>`+Array.from({length:4},(_,i)=>{const time=now()+2*i,b=tide85(time);return timeFact(deviceTime237(time,u)+(forDay(time)>G.day?' +1d':''),b.name+' · '+swell(b))}).join('')+tile('water','Bay conditions',info.rough?'Rough surf · Check restrictions':'Water quality, currents and swimming',()=>show('bay86',{id:'beach',tab:'health'}))+tile('pin','Pier lookout',hoursLabel(L.pier),()=>openMap('pier'))
 }
 if(k==='parks'){
  const j=pages266.parks.indexOf(route);
  if(j<0)return pages266.parks.map((id,i)=>routeBtn(id,'sun',park259(i).n,plants259[i][0]+' · '+status259(i))).join('');
  const site=park259(j);return reserveCard259(site,j,solar85(),j<2?'Forest':'River')+tile('pin','Plan a visit',district(site.x,site.z),()=>openMap(site.id))
 }
 if(k==='store'){
  const vendors=['circuit','orchardTech','portables'],i=pages266.store.indexOf(route);
  if(i<0)return vendors.map((id,n)=>routeBtn(pages266.store[n],'desktop',L[id].n,hoursLabel(L[id])+' · '+L[id].desc)).join('')+tile('folder','Software directory','Satchel, Plumbline, Playbay and Jotpad',()=>browse43(o,'shelf'));
  const l=L[vendors[i]],list=Object.entries(computerModels).filter(([id])=>stockedDevice(l,id,true));
  return `<h3>${l.n} · ${hoursLabel(l)}</h3>`+list.map(([id,v])=>timeFact(v[0]+' · '+v[1],id==='grove'?'From '+money(v[5]+16):money(v[5]||89))).join('')+btn('Browse devices',()=>show('techShop',{id:l.id,tab:'pc'}),'fill primary',false,'desktop')+btn('Directions',()=>openMap(l.id),'fill',false,'pin')
 }
 if(k==='shelf'){
  const u=handUnit(pc),menu=pages266.shelf,sub={satchel:'Read, compress and transfer .bag archives',jotpad:'Household notes, lists and paper boards',plumbline:'Survey and renovate a home',playbay:'Night Line and Postcard Pairs'};
  if(!route)return menu.map(id=>routeBtn(id,id==='jotpad'?'file':id==='satchel'?'folder':id==='plumbline'?'build':'play',apps266[id],sub[id])).join('');
  const app=apps266[route],built=app==='Jotpad',installed=built||u.data.apps.includes(app);
  const run=()=>{
   if(built)return show('jots228',{pc});
   if(!pc)return installed?launch230(app):show('phone',{store:true,sku230:app});
   const desk=workspace83()?.arg;if(!desk)return show('devices',{pc:true});
   if(installed)openApp83(desk,app);else show('info230',{key:app,pc:true})
  };
  return `<h3>${app}</h3><p>${sub[route]}</p>`+timeFact(u.model.line,built?'Included':size230(appMB230(pc,app)))+timeFact('Device',u.model.n)+btn(installed?'Open '+app:'View in '+storeTitle230(u),run,'fill primary',false,installed?'right':'getapp')
 }
 if(k==='market')return tile('bag','Browse shops','Delivery and pickup',()=>show('orders',{pc}))+tile('file','My shopping lists',G.paper228.cards.filter(c=>c.list).length+' in Jotpad',()=>show('jots228',{tab:'list',pc}));
 return webContent43(k,pc)
}