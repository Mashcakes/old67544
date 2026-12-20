function prepare301(g){
 const used=new Set();let i=0;
 for(const f of g.room.fs)if(f.k==='desk'){
  if(f.station300==null||used.has(f.station300)){while(used.has(i))i++;f.station300=i}
  used.add(f.station300)
 }
 for(const d of Object.values(g.modern.desks))if(d.place300?.startsWith('desk:home:')&&!used.has(+d.place300.slice(10)))d.place300='shelf'
}
function restore301(g,raw){
 const s=g.modern;
 for(const [id,d] of Object.entries(s.phones))if(id!==s.phone){
  const key=raw?.phones?.[id]?.place300;
  d.place300=typeof key==='string'&&key.startsWith('bag:')&&g.house.includes(key.slice(4))?key:'shelf'
 }
 for(const id of g.house){
  const {wear,items}=g.active===id?{wear:g.carry.wear,items:g.inv}:g.carry.away?.[id]||{wear:'none',items:{}};
  let left=Math.min(bagTypes[wear].space,bagLimit(wear,g.people[id].f)-usedSpace(items));
  for(const [model,d] of Object.entries(s.desks))if(d.place300==='bag:'+id){
   const n=volume300(model);if(n>left)d.place300='shelf';else left-=n
  }
  for(const d of Object.values(s.phones))if(d.place300==='bag:'+id){if(left<1)d.place300='shelf';else left--}
 }
}
const spares301=()=>Object.keys(G.modern.phones).filter(k=>k!==G.modern.phone).map(k=>handUnit(false,k));
const packed301=()=>{let n=0;for(const id in G.modern.phones)if(id!==G.modern.phone&&G.modern.phones[id].place300===carried300())n++;return n};
const canPack301=()=>load300()<bagTypes[G.carry.wear].space&&usedSpace(G.inv)+1<=bagLimit();
function spareAt301(u){
 if(u.data.found121>now())return 'lost';
 if(u.id===G.modern.phone)return 'active';
 const key=u.data.place300;
 return key?.startsWith('bag:')&&G.house.includes(key.slice(4))?key:'shelf'
}
function location301(u){
 const key=spareAt301(u);
 return key==='lost'?'Lost & Found':key==='active'?'In pocket':key==='shelf'?'Home shelves':key===carried300()?'In your bag':esc(shortName(G.people[key.slice(4)]))+'’s bag'
}
function switch301(id){
 if(!G.modern.phones[id]||id===G.modern.phone)return false;
 const u=handUnit(false,id),key=spareAt301(u),old=handUnit();
 if(key!==carried300()&&!(atShelf()&&key==='shelf')){toast(key==='shelf'?'Pick up this phone at home.':'This phone is not with you.');return false}
 if(p.q.length||dialogue?.phone||ringing292())return toast('Finish your call, alarm or activity first.');
 if(old.data.found121<=now())backupMobile43();
 old.data.place300=old.data.found121>now()?'shelf':key;
 delete u.data.place300;G.modern.phone=id;hudTimer=0;saveTimer=38;
 return true
}
function move301(u){
 if(!atShelf()||p.q.length||u.id===G.modern.phone||G.modern.phones[u.id]!==u.data)return;
 const key=spareAt301(u);if(key===carried300())u.data.place300='shelf';else if(key==='shelf'&&canPack301())u.data.place300=carried300();else return;
 hudTimer=0;saveTimer=38;redraw(true);toast(location301(u)+' · '+u.model.n)
}
function phoneBag301(){return spares301().filter(u=>spareAt301(u)===carried300()).map(u=>tile('phone',u.model.n,'Spare phone · 1 L · '+Math.floor(u.data.charge)+'% battery',()=>show('devices',{spare301:u.id}),tag('Switch'))).join('')}
function phoneShelf301(){
 const stored=spares301().filter(u=>spareAt301(u)==='shelf');
 return stored.length||packed301()?tile('phone','Spare phones',stored.length+' stored · '+packed301()+' carried',()=>show('devices',{spare301:stored[0]?.id})):''
}
function phones301(o){
 const u=handUnit(),a=u.model,spares=spares301(),lost=u.data.found121>now(),tab=tabs({phone:'Phones',pc:'Computers'},'phone',v=>{o.pc=v==='pc';redraw()});
 let body=`<div class="device-slab" style="--tone:${a.color}">${machineDrawing(a)}<div><strong>${a.n}</strong><small>${a.desc}</small>${storageStrip(u)}<small>${location301(u)} · ${Math.floor(u.data.charge)}% · Active line</small></div></div>`;
 body+=`<div class="actions">${btn(lost?'Locate phone':'Open phone',()=>show('phone'),'primary grow',false,'phone')}${lost?'':cloudButton43(false)}${btn('Tech stores',()=>openDeviceShop(false),'grow',false,'pin')}</div>`;
 if(spares.length){
  body+='<h3>Spare phones</h3><div class="spares301">';
  spares.sort((x,y)=>Number(y.id===o.spare301)-Number(x.id===o.spare301));
  for(const v of spares){
   const key=spareAt301(v),mine=key===carried300(),shelf=key==='shelf',access=mine||shelf&&atShelf(),can=access&&!p.q.length;
   let buttons=access?btn('Switch',()=>{if(switch301(v.id)){delete o.spare301;let phone=ui.find(t=>t.id==='phone');if(phone)phone.arg={};redraw();toast('Switched to '+v.model.n)}},'small primary',!can,'phone'):shelf?btn('Directions',()=>openMap(homeId()),'small',false,'pin'):'';
   if(access&&atShelf())buttons+=btn(mine?'Store at home':'Pack · 1 L',()=>move301(v),'small',!can||!mine&&!canPack301(),'bag');
   body+=`<article>${machineDrawing(v.model)}<div><b>${v.model.n}</b><small>${v.model.line} · ${Math.floor(v.data.charge)}%</small><small>${installed235(v)}</small><strong>${location301(v)}</strong></div><div class="actions">${buttons}</div></article>`
  }
  body+='</div><p>Switching moves your line, not your files. Only the active phone runs alarms and downloads. Spares need 1 L of bag space each.</p>'
 }
 if(!lost)body+=manage235(u)+quickDeviceLinks(u)+select('Wallpaper',u.data.paper,wallpapers,v=>{u.data.paper=+v;redraw(true)})+upgradeLinks(u);
 return panel('My devices',money(G.cash)+' · '+(techAt()?.n||'Household devices'),tab+body,btn('Back',back)+btn('Browse models',()=>openDeviceShop(false),'primary'),'narrow','phone')
}
