// A change of platform starts clean even if the household has an earlier
// phone in the destination family. Restoring that phone is a separate choice.
function offers379(u,m){
 const os=m.os,same=u.model.os===os,account=osTitle43(os),store=market375(os);
 const rows=[],live=same&&web43()[os].auto&&!issue375(u);
 const add=(copy,vault=false,fresh=false)=>{
  const n=handsetModels[copy.model][0],keys=titles375(copy.apps).filter(k=>!builtIn(k));
  const space=keys.reduce((s,k)=>s+programCost(k),0),size=space?' · '+size230(space):'';
  const title=fresh?'Back up & restore':vault?'Nimbus app list':account+' backup';
  const time=fresh?'This phone':date376(u,copy);
  rows.push({copy,vault,fresh,key:fresh?'current':(vault?'list:':'saved:')+copy.model,brand:vault?'nimbus':os,title,from:n+' · '+time,detail:count376(keys.length)+size+(vault?' · Apps only':' · Settings included')})
 };
 if(live)add(snapshot375(u,false),false,true);
 const saved=backups375(os);
 for(const v of saved)if(!live||v.model!==u.id)add(v);
 if(planOn('vault'))for(const v of backups375(os,true))add(v,true);
 rows.push({key:'new',title:'Set up as new',from:saved.length||live?'Built-in apps only':'No '+account+' backup',detail:'Get apps from '+store+'.'});
 return rows
}
function localRisk379(u){
 const n=waiting378(u).length,files=diskBytes261.get(u.data)||0;
 return [n?n+' unsynced photo'+(n===1?'':'s'):'',web43()[u.model.os].local[u.id]?'1 local note':'',files?size260(files)+' in Satchel':''].filter(Boolean).join(' · ')
}
function source379(row,fn,active){
 const mark=row.brand?mark376(row.brand):ic('phone',20);
 const label=fn?`<button ${action(fn)} aria-label="${esc(active==null?'Change setup source':row.title+' · '+row.from)}" class="source379">`:'<div class="source379">';
 return label+`<i class="${row.brand||'empty'}379">${mark}</i><span><b>${esc(row.title)}</b><small>${esc(row.from)}</small><small>${esc(row.detail)}</small></span>`+(fn?(active==null?ic('right',17):active?ic('check',18):'')+'</button>':'</div>')
}
function setup379(o,u,m,value,cost,pair){
 const same=m.os===u.model.os,market=market375(m.os),rows=offers379(u,m),fresh=rows.at(-1);
 const pick=o.source379??=(same&&o.restore!==false&&!rows[0].vault?rows[0].key:'new');
 const choice=rows.find(r=>r.key===pick),risk=o.trade?localRisk379(u):'',lost=u.data.found121>now();
 if(o.choosing379){
  const close=()=>{delete o.choosing379;redraw()};
  const list=rows.map(row=>source379(row,()=>{o.source379=row.key;close()},row.key===pick)).join('');
  return panel('Apps & data',esc(m.n)+' · '+market,`<div class="choices379">${list}</div><p>Apps download again from ${market}. Nimbus lists don’t include settings. Local files stay on their original phone.</p>`,btn('Cancel',close,'fill'),'narrow setup379','cloud')
 }
 const open=()=>{o.choosing379=true;redraw()};
 const row=choice?source379(choice,rows.length>1?open:null):source379({...fresh,title:'Choose again',from:'That copy is unavailable'},open);
 const hint=same?'':`<small class="why379">${platform375(u.model.os)} apps and settings can’t transfer to ${platform375(m.os)}. Your contacts and messages follow your line.</small>`;
 const keep=o.trade?'Trading in erases the old phone, including its local files.':lost?'Your old phone is at Lost & Found.':canPack301()?'Keep this phone in your bag · 1 L':'Your bag is full. Keep this phone on your home shelf.';
 const alert=risk?`<div class="loss379"><b>Only on ${esc(u.model.n)}</b><small>${esc(risk)}</small>${btn('Review on phone',()=>show('myCloud'),'small',lost,'cloud')}</div>`:'';
 const body=`<div class="compare-grid">${pair}</div><p>${esc(m.line)} · ${esc(m.desc)}</p><h3>Apps & data</h3>${row}${hint}`+toggle('Trade in '+esc(u.model.n)+' · −'+money(value),!!o.trade,v=>{o.trade=v;redraw(true)})+`<small class="why379">${keep} ${transferNotice235(u,o.trade)}</small>${alert}<div class="total379"><span>Due today · 15 min setup</span><b>${money(cost)}</b></div>`;
 const pay=()=>{
  if(!choice)return;
  const order={model:o.model,trade:!!o.trade,cost,choice,risk};
  if(!risk)return start379(u,m,order);
  confirmBox('Erase '+u.model.n+'?',risk+'. These local items will be lost, even if you restore the apps. Keep your phone or save copies first to protect them.',()=>{back();start379(u,m,order)},'Erase & trade in')
 };
 return panel('Change phone',esc(techAt().n)+' · '+money(G.cash)+' cash',body,btn('Back',back)+btn('Buy & set up · '+money(cost),pay,'primary grow',!choice||G.cash<cost||o.trade&&lost),'narrow setup379','phone')
}
function start379(u,m,{model,trade,cost,choice,risk}){
 const shop=techAt(),{copy,vault,fresh}=choice,receipt={id:model,source:choice.title};
 const ready=()=>{
  const b=G.modern;
  if(!shop||techAt()!==shop||!stockedDevice(shop,model)||b.phones[model]||handUnit().data!==u.data||trade&&(u.data.found121>now()||localRisk379(u)!==risk)){
   toast('The phone or counter changed. No payment was taken.');return false
  }
  if(copy&&(!matching375(copy,m.os,vault)||vault&&!planOn('vault')||(fresh?copy.model!==u.id||!web43()[m.os].auto||issue375(u):!backups375(m.os,vault).includes(copy)))){
   toast('Backup unavailable. No payment was taken.');return false
  }
  return true
 };
 if(!ready())return;
 serviceInstall(m.n,cost,()=>{
  const b=G.modern;
  if(fresh)save375(u,false,false,true,copy);else if(u.data.found121<=now())backupMobile43();
  if(!trade)u.data.place300=canPack301()&&u.data.found121<=now()?carried300():'shelf';
  b.phones[model]=loadMachine(null,false);b.phone=model;
  if(trade){wipePhone261(u.id);delete b.phones[u.id]}
  const next=handUnit();
  if(copy){
   const ok=vault?apply375(next,copy,true,null,false,false):restoreCloud43(next,true,copy);
   receipt.problem=!ok;receipt.count=pending235(next).length
  }
 },'devices',{setup379:receipt},ready)
}
function receipt379(u,r){
 const store=market375(u.model.os),subtitle=r.problem?'Open your account to try again.':r.count?count376(r.count)+' requested from '+store:'Browse '+store+' for apps.';
 return tile(r.problem?'cloud':'download',r.problem?'Restore interrupted':esc(r.source),subtitle,()=>r.problem?show('myCloud',{tab:'backups'}):show('phone',{store:true}))
}
