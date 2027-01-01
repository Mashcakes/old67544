// Physical tops. The first row is the far edge when facing the furniture;
// local depth and rotation are identical in the editor and the world.
const setting779={keys779:1,mouse779:1,display779:1,date779:1,pad779:1,fork779:1,knife779:1,napkin779:1,linen779:1,check779:1,stripe779:1};
const cover779=q=>['linen779','check779','stripe779'].includes(q?.k);
const surface779=m=>m?.kind===1&&m.f&&FURN[m.f.k]&&!m.coat706;
const desk779=f=>f.k==='desk'&&!f.prop&&!watching&&!!G.slots651&&!!capacities550(f)[1];
function seed779(){
 if(!p?.lot||watching||!G.room)return;
 const s=things652(),seen=s.rooms779??=[];
 if(seen.includes(p.lot)||seen.length>=160||s.objs.length>1420)return;
 const home=residing246(p.lot),privateSite=!home&&residential186();
 const entries=roomFurniture().filter(f=>!f.prop&&['desk','table'].includes(f.k)&&capacities550(f)[1]);if(!entries.length)return;
 seen.push(p.lot);
 for(const f of entries){
  const at=['at',p.lot,f.k,f.i,f.j,1].join('|'),list=f.k==='desk'?[...(!deskPlace300(f)?['display779']:[]),'keys779','mouse779','date779','pad779','book','mug']:['linen779','fork779','knife779','fork779','napkin779'];
  if(!home&&!privateSite&&f.k==='table')list.push('plate','cup699');
  const pref=cells707()[at]??={};
  for(const k of list){
   const q=add652({t:'junk',k,at,...(privateSite?{hot:p.lot}:{}),...(k==='linen779'?{unfold779:true}:{})});
   const pos=({keys779:19,mouse779:22,display779:3,date779:7,pad779:16,mug:9,book:8})[k];if(pos)pref['id:obj:'+q.id]=pos
  }
  if(f.k==='table'){
   let plate=0,drink=0,fork=0,mat=0;
   for(const q of s.objs){if(q.at!==at)continue;
    const pos=q.k==='plate'?(plate++?23:18):q.k==='cup699'?(drink++?16:9):q.k==='fork779'?(fork++?22:17):q.k==='cloth699'?(mat++?6:2):({vase699:12,linen779:4,knife779:19,napkin779:24})[q.k];
    if(pos)pref['id:obj:'+q.id]??=pos
   }
   if(home&&p.lot===homeId()&&!s.linen779){s.linen779=true;for(const k of ['check779','stripe779'])add652({t:'junk',k,at:'shelf'})}
  }
 }
}
function foot779(a,m){
 if(!surface779(m))return footprint707(a);
 if(a.type==='unit699'&&a.icon==='desktop')return book300(a.u)?[3,2]:[4,1];
 if(a.q?.t==='junk')return ({keys779:[3,1],display779:[4,1],pad779:[1,2],date779:[2,1],cloth699:[2,1],umbrella:[3,1],vase699:[1,1]})[a.q.k]||[1,1];
 return footprint707(a)
}
function collect779(m,add){
 const s=store651(),at=key651(m);
 for(const q of s.objs||[])if(q.at===at)add({type:'obj',ref:'obj:'+q.id,q,box:true,icon:icon652(q),name:name652(q)});
 for(const id in s.left)if(s.left[id].key===at)add({type:'phone',ref:'boxphone:'+id,id,icon:'phone',name:handUnit(false,id).model.n,box:true});
 if(s.wallets[p.id]?.key===at)add({type:'wallet',ref:'boxwallet',icon:'cards',name:'Your wallet',box:true});
 if(s.cash[at])add({type:'cash',ref:'boxcash',icon:'money',name:money(s.cash[at]),box:true});
 for(const t of G.places550?.spots||[])if(t.pack&&t.holder706===at)add(bagParcel706(t));
 if(m.f.k==='desk'||Object.values(s.port699||{}).includes(at))for(const a of devices699(at))add({...a,box:true,type:'unit699'});
 if(furn652(m.f))add({type:'fix',ref:'fix:'+m.f.k,box:true,icon:FURN[m.f.k][7],name:FURN[m.f.k][0],f:m.f})
}
function layout779(m,items,request,save){
 const f=m.f,id=key651(m),wide=FURN[f.k][2]*TILE-.16,deep=FURN[f.k][3]*TILE-.16;
 const cols=Math.max(3,Math.min(10,Math.round(wide/.3))),rows=f.k==='shelf'?2:Math.max(3,Math.min(8,Math.round(deep/.28)));
 const b={side:'box',id,cols,rows,items,taken:[],m779:m,size:cols*rows,limit779:cols*rows,du:(wide-.04)/cols,dv:((f.k==='shelf'?.68:deep)-.02)/rows};
 const pref=cells707()[id]||{},fresh=request?.ok&&request.side==='box'&&items.find(r=>!request.keys.includes(r.id));
 const lock=(pos,kind,w=1,h=1,u)=>{const r={id:'lock:'+pos,w,h,locked779:kind,u},rect=rect707(r,pos,false,b);if(rect){install707(r,rect,b);b.items.push(r)}};
 if(f.k==='desk'&&!f.prop){
  for(const card of papers228(f))lock(card.slot%3+Math.floor(card.slot/3)*(rows-1)*cols,'Note');
  const book=bookAt300(f);if(book&&!mounted300(f,true))lock(5+cols,'Laptop',3,2,book)
 }
 if(f.k==='counter'&&!f.prop)lock(cols+6,'Till',2,2);
 for(const r of items){if(r.locked779)continue;
  const v=r===fresh?request.value:pref[r.id];if(!v)continue;
  const hit=rect707(r,Math.abs(v)-1,v<0,b);if(hit)install707(r,hit,b)
 }
 for(const r of items.filter(r=>!r.cells).sort((a,b)=>b.w*b.h-a.w*a.h)){
  let rect;
  if(f.k==='desk'&&r.a.type==='unit699')rect=rect707(r,r.w===4?2:13,false,b);
  for(let i=0;!rect;i++){
   // Older saves with overfull surfaces remain retrievable. New deposits
   // cannot create overflow, even by using the transfer menu.
   if(i>=b.size){b.size+=cols*rows;b.legacy779=true}
   rect=rect707(r,i,false,b)||r.w!==r.h&&rect707(r,i,true,b)
  }install707(r,rect,b)
 }
 b.legacy779=false;
 if(save)saveGrid707({...b,items:items.filter(r=>!r.locked779)});
 return b
}
function room779(m,a){
 if(!surface779(m))return true;
 const b=board707({draw779:true},null,m),[w,h]=foot779(a,m);
 if(a.type==='cash'&&b.items.some(r=>r.a?.type==='cash'))return true;
 for(let i=0;i<b.limit779;i++)if(rect707({w,h},i,false,b)||rect707({w,h},i,true,b))return true;
 return false
}
function fixed779(r,style,b){
 const click=r.locked779==='Note'?action(()=>visitBoard228(b.m779.f)):'disabled';
 return `<button type="button" class="permanent779" ${style} ${click}>${r.locked779}</button>`
}
function caption779(b){
 const cover=b.items.find(r=>r.a?.q?.unfold779&&cover779(r.a.q));
 return `<div class="scale779"><span>Back edge</span><span>${cover&&b.m779.f.k==='table'?esc(cover.a.name)+' · ':''}${b.cols} × ${b.rows}</span></div>`
}
function actions779(o,a,m){
 const q=a.q,fn=(label,work)=>btn(label,work,'small');
 if(cover779(q)&&a.box&&surface779(m)&&m.f.k==='table')return fn(q.unfold779?'Fold cloth':'Spread cloth',()=>{
  if(!can651(o)||read651(o,a.ref)?.q!==q)return;
  const spread=!q.unfold779;for(const b of things652().objs)if(b.at===q.at&&cover779(b))delete b.unfold779;
  if(spread)q.unfold779=true;o.pick='';say651(o,spread?'Table covered.':'Tablecloth folded.')
 });
 if(['fork779','knife779','plate','cup699','mug'].includes(q.k))return fn(q.k==='cup699'||q.k==='mug'?'Use for drink':'Use for food',()=>serve779(o,a,m));
 if(q.k==='date779')return fn('Calendar',()=>show('day308'));
 if(q.k==='pad779')return fn('Notes',()=>show('jots228'));
 if(['keys779','mouse779'].includes(q.k)&&a.box&&m.f?.k==='desk')return fn('Computer',()=>show('devices',{pc:true,unit:deskUnit300(m.f)?.id||G.modern.pc}));
 return ''
}
function serve779(o,a,m){
 if(!can651(o)||!read651(o,a.ref))return;
 const drink=['cup699','mug'].includes(a.q.k),test=k=>drink?['water','coffee','tea','soda','juice'].includes(k):solid514(k);
 if(p.meal514&&!drink){p.meal514.paused=false;closeAll();return}
 const here=surface779(m)&&!m.private&&keys550(m).find(test),k=here||Object.keys(G.inv).find(k=>G.inv[k]>0&&test(k));
 if(!k)return refuse707(o,drink?'Place a drink here or bring one with you.':'Place food here or carry a serving first.');
 if(!drink)open514(k,here?m.bin:G.inv);else useItem(k,here?m.bin:G.inv);
 if(here)box651(m);hudTimer=0;saveTimer=39
}
function prop779(o,y,c){
 if(o.t!=='junk'||!setting779[o.k])return false;
 const k=o.k;
 if(k==='keys779'){
  box(0,y,0,.746,.034,.225,c);for(let j=0;j<4;j++)for(let i=-6;i<=6;i++)box(i*.053,y+.034,(j-1.5)*.05,.046,.012,.041,i===-6&&j===0?'#c48456':'#647389')
 }else if(k==='mouse779'){oval(0,y+.023,0,.049,.037,.081,c,8);box(0,y+.054,-.031,.012,.011,.024,'#b3bfcc')}
 else if(k==='display779'){box(0,y,0,.34,.025,.2,c);box(0,y,0,.11,.283,.068,c);box(0,y+.23,0,1.04,.65,.067,c);box(0,y+.269,.036,.975,.571,.011,'#4d8996',.2)}
 else if(k==='date779')deskDate228(true);
 else if(k==='fork779'||k==='knife779'){
  const fork=k==='fork779';box(0,y,0,.014,.009,.216,c);if(fork){box(0,y,-.064,.043,.01,.03,c);for(let i=-1;i<=1;i++)box(i*.018,y,-.097,.008,.009,.052,c)}else box(.007,y,-.064,.023,.009,.099,c)
 }else if(k==='pad779'){box(0,y,0,.221,.03,.316,c);box(0,y+.03,0,.212,.005,.305,'#f3ecd6');for(let j=0;j<6;j++)flat(0,y+.036,.019*j-.11,.165,.003,'#88a1bd')}
 else{box(0,y,0,.208,.018,.214,c);for(let j=-1;j<=1;j++)box(.073*j,y+.018,0,.008,.003,.214,'#f4ebda')}
 return true
}
function surfacePoint779(f,b,r){
 const x=(r.pos%b.cols+(r.width-b.cols)/2)*b.du,z=(Math.floor(r.pos/b.cols)%b.rows+(r.height-b.rows)/2)*b.dv;
 return {...fixturePoint(f,x,z),a:(f.r+Number(r.turn))*PI/2,xLocal:x,zLocal:z}
}
function draw779(f,bin,y){
 if(!G.slots651||!FURN[f.k])return false;
 const m={id:'surface',kind:1,f,bin:bin||{},cap:capacities550(f)[1]},b=board707({draw779:true},null,m);
 if(f.k==='shelf'){
  const at=key651(m).slice(0,-1)+'0';let i=0;
  for(const o of G.slots651.objs||[])if(o.at===at&&i<12){const q=fixturePoint(f,-.305+(i%3)*.294,.08);junkMesh664(o,q.x,.18+Math.floor(i/3)*.44,q.z,f.r*PI/2);i++}
 }
 const spread=f.k==='table'&&b.items.find(r=>r.a?.q?.unfold779&&cover779(r.a.q));
 if(spread){const c=junk664[spread.a.q.k][2],pt=furnPos(f);tr(pt.x,pt.z,f.r*PI/2);
  box(0,.832,0,2.463,.012,1.162,c);for(const s of [-1,1]){box(s*1.225,.597,0,.014,.241,1.157,c);box(0,.702,s*.575,2.46,.142,.014,c)}
  const tint779=blend('#fff5df',c,.54);
  for(let i=-6;i<=6;i++){if(spread.a.q.k==='linen779'&&abs(i)<6)continue;flat(i*.175,.845,0,.034,1.154,tint779)}
  if(spread.a.q.k==='check779')for(let j=-3;j<=3;j++)flat(0,.846,j*.171,2.457,.034,tint779);tr();y+=.016
 }
 for(const r of b.items){
  if(r===spread||r.locked779&&!r.u||r.a?.type==='fix')continue;
  const a=r.a||{},q=surfacePoint779(f,b,r),h=y+.004+Math.floor(r.pos/b.limit779)*.079;
  const device=r.u||(a.type==='unit699'&&a.icon==='desktop'&&a.u);
  if(device&&f.k==='desk'&&(r.u||placed300(device)===f)){
   const book=book300(device),d=book?-.022:.22;
   tr(q.x-sin(q.a)*d,q.z+cos(q.a)*d,q.a);stationMesh300(f,device);
   if(!book){tr(q.x,q.z,q.a);box(.38,.038,.024,.311,.563,.46,'#29313c');box(.38,.497,.261,.175,.018,.012,'#758396')}tr();continue
  }
  if(a.type==='item'){goods651(a.k,q.x,q.z,h,q.a);continue}
  const item=a.q||(a.type==='parcel706'?{t:'pack706',k:a.spot.pack}:a.type==='wallet'?{t:'wallet'}:a.type==='cash'?{t:'notes'}:device?{t:'device699'}:{t:'junk',k:'phone'});
  junkMesh664(item,q.x,h,q.z,q.a)
 }
 return true
}
