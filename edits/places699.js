// Only a location is stored for a unique item. Stacks remain in the owner's
// existing bin so cooking, shops and other uses can't duplicate an item.
function fixture699(key){
 const [,id,k,i,j]=key.split('|');if(id==='bench699')return true;
 if(id===homeId())return !!lotPiece651(key);
 if(!own(L,id)||!own(FURN,k)||!(+i>=0&&+j>=0))return false;
 return true
}
function grounds699(m){return m.id==='ground'||m.spot&&!m.spot.name&&!m.spot.fixed&&dist(p,m.spot)<.5}
function at699(q,m){
 if(q.at===key651(m))return true;
 if(!grounds699(m)||!q.at.startsWith('floor|'))return false;
 const t=floor652(q);return t.lot===p.lot&&dist(t,p)<1.8&&(!p.lot||roomLine213(p,t))
}
function anchor699(m,o){
 const t=addSpot550(p,p.lot,m.bin);t.rest699=true;m.spot=t;m.id=o.box='spot:'+t.id
}
function kept699(t){
 const s=G.slots651,at='spot:'+t.id;if(!s)return false;
 return s.objs?.some(q=>q.at===at)||!!s.cash?.[at]||[...Object.values(s.wallets||{}),...Object.values(s.left||{})].some(a=>a.key===at)||Object.values(s.port699||{}).includes(at)
}
function clean699(s){
 const list=G.places550?.spots;
 if(list)for(let i=list.length-1;i>=0;i--){const t=list[i];if(t.rest699&&!t.pack&&!itemCount(t.bag)&&!kept699(t))list.splice(i,1)}
 for(const [id,key] of Object.entries(s.port699||{})){
  const d=G.modern.desks[id];if(d?.place300!=='rest699'||!real651(key)){if(d?.place300==='rest699')d.place300='shelf';delete s.port699[id]}
 }
}
function space699(a){
 if(a.type==='cash')return 0;
 if(a.q?.t==='gun')return long664(a.q.k)?6:1;
 if(a.q?.t==='junk')return ['umbrella','vase699'].includes(a.q.k)?2:1;
 if(a.q&&['car','home','id','license','bank','notes'].includes(a.q.t))return 0;
 return 1
}
function extra699(m){
 if(!m||m.id==='bag'||m.id==='ground'||m.a||m.private)return 0;
 const k=key651(m),s=G?.slots651;if(!k||!s)return 0;
 let n=0;
 for(const q of s.objs||[])if(q.at===k&&q.t!=='furn')n+=space699({q});
 for(const q of [...Object.values(s.left||{}),...Object.values(s.wallets||{})])if(q.key===k)n++;
 for(const id in s.port699)if(s.port699[id]===k)n+=volume300(id);
 return n
}
function pack699(t,K){
 const s=store651(),key='spot:'+t.id,id=G.modern.phone;
 for(const q of s.objs||[])if(q.at===me652('bag'))q.at=key;
 const d=G.modern.phones[id];if(K.phone==='bag'&&d.found121<=now()){backupMobile43();d.found121=AWAY651;s.left[id]={key,by:p.id}}
 if(K.wallet==='bag'&&wallet651()){const cash=inWallet651(K);s.wallets[p.id]={cash,key};G.cash-=cash}
 if(K.loose.bag){s.cash[key]=K.loose.bag;G.cash-=K.loose.bag;delete K.loose.bag}
}
function unbox699(t,K){
 const s=store651(),key='spot:'+t.id;
 for(const q of s.objs||[])if(q.at===key)q.at=me652('bag');
 for(const [id,d] of Object.entries(s.left))if(d.key===key){const a=G.modern.phones[id];a.found121=0;if(id===G.modern.phone)K.phone='bag';else a.place300=carried300();delete s.left[id]}
 if(s.wallets[p.id]?.key===key){K.wallet='bag';G.cash+=s.wallets[p.id].cash;delete s.wallets[p.id]}
 if(s.cash[key]){G.cash+=s.cash[key];K.loose.bag=(K.loose.bag||0)+s.cash[key];delete s.cash[key]}
 for(const [id,v] of Object.entries(s.port699||{}))if(v===key){G.modern.desks[id].place300=carried300();delete s.port699[id]}
}
function devices699(key){
 if(!key||!G.modern)return [];
 const out=[],s=store651();
 const add=(u,k,vol)=>out.push({ref:'unit699:'+k+':'+u.id,icon:k==='pc'?'desktop':'phone',name:u.model.n,sub:vol+' L · '+(k==='pc'?'Computer':'Spare phone'),u,vol});
 for(const u of units300()){
  const a=spot300(u),where=a==='rest699'?s.port699?.[u.id]:a;
  if(where===key||key.startsWith('at|')&&u.data.place300?.startsWith('desk:')&&(()=>{const f=placed300(u);return f&&key===['at',p.lot,f.k,f.i,f.j,1].join('|')})())add(u,'pc',volume300(u.id))
 }
 for(const u of spares301())if(!s.left[u.id]&&spareAt301(u)===key)add(u,'phone',1);
 return out
}
function read699(o,ref){
 const carried=devices699(carried300()).find(a=>a.ref===ref),a=carried||devices699(key651(boxOf651(o))).find(a=>a.ref===ref);
 return a?{...a,type:'unit699',box:!carried}:null
}
function moveDevice699(o,a,m,put,dest,no){
 if(put===a.box)return no('Choose the other side.');
 if(p.q.length||G.surrender||exchange)return no('Finish this activity first.');
 const u=a.u,d=u.data,s=store651(),pc=a.icon==='desktop';s.port699??={};
 if(put){
  if(!safe651(m))return no('Choose a surface or container.');
  if(m.side&&m.side!=='trunk'&&a.vol>2||a.vol>m.cap-volume550(m))return no('Not enough room here.');
  if(m.id==='ground')anchor699(m,o);if(m.spot)m.spot.rest699=true;
  const key=key651(m);
  if(m.id==='shelf')d.place300='shelf';
  else if(!pc){d.found121=AWAY651;d.place300='shelf';s.left[u.id]={key,by:p.id}}
  else if(m.kind===1&&m.f?.k==='desk'&&deskPlace300(m.f)&&!mounted300(m.f,book300(u))&&m.f.condition>0)d.place300=deskPlace300(m.f);
  else{s.port699[u.id]=key;d.place300='rest699'}
 }else{
  if(!dest.startsWith('bag')||!(pc?fits300(u.id):canPack301()))return no('Make '+a.vol+' L of room in a bag.');
  if(m?.private)robbed662(m);if(pc)delete s.port699[u.id];d.place300=carried300()
 }
 o.pick='';burden652.at=-9;say651(o,a.name+' → '+(put?m.name:'bag'))
}
function options699(o,a,m){
 const v=a.u,pc=a.icon==='desktop';
 return btn(a.box?'Take':'Store',()=>move651(o,a.ref,a.box?'bag':'box'),'small',!a.box&&!safe651(m))+btn('Device details',()=>show('devices',pc?{pc:true,unit:v.id}:{spare301:v.id}),'small',false,a.icon)
}
function take699(a){
 const K=kit651(),room=bagRoom651()-K.at.reduce((n,e)=>n+(e.s.startsWith('bag:')?e.n*liters(e.k):0),0);
 if(room>=liters(a.k))return 'bag';
 const slots=Array.from({length:pocketCount651()},(_,i)=>'pocket:'+i).concat('hand:r','hand:l');
 return slots.find(s=>{const e=K.at.find(q=>q.s===s);return live651(s)&&(!e||e.k===a.k)&&fits651(s,a.k)>(e?.n||0)})||'bag'
}
function route699(o,a,m){
 if(!m)return '';
 const list=sources550(o.car).filter(b=>b.id!=='bag'&&b.id!==m.id&&allowance550(m,b,a.k)>0);
 if(!list.length)return '';
 return select('Transfer to','',{'':'Choose nearby…',...Object.fromEntries(list.map(b=>[b.id,b.name]))},id=>{
  if(!id||!can651(o))return;
  const src=boxOf651(o),to=sources550(o.car).find(b=>b.id===id),row=read651(o,a.ref);if(!src||!to||!row||row.k!==a.k)return;
  const n=Math.min(share651(o,row.n),allowance550(src,to,row.k));if(!n)return;
  row.e.n-=n;ship550(o,'box','other699',src,to,row.k,n);o.box=to.id==='ground'?o.other699:to.id;o.pick='';say651(o,ITEMS[row.k][0]+' × '+n+' → '+to.name)
 })
}
function chooseBox699(o,id){
 if(!sources550(o.car).some(m=>m.id===id))return;
 if(o.pick&&read651(o,o.pick)?.box)o.pick='';o.box=id;o.result='';o.to699=true;redraw(true)
}
function tools699(o,list,m){
 return btn('On you',()=>document.querySelector('.body651')?.scrollIntoView({block:'start'}),'small',false,'bag')+(!m?'':select('Nearby',m.id,Object.fromEntries(list.map(b=>[b.id,b.name+' · '+(count550(b)+guests651(b).length)])),v=>chooseBox699(o,v))+btn('In reach',()=>document.querySelector('.near651')?.scrollIntoView({block:'start'}),'small',false,'box'))
}
function links699(o){
 const m=boxOf651(o),c=nearbyCargo();
 return (m?tile('box','Move stacks','Bulk transfer of counted supplies',()=>show('transfer550',{right:m.id,car:o.car})):'' )+(c?tile('car','Vehicle interior',CAR[c.type].n+' · Cabin, cargo and trim',()=>show('carStorage',{id:c.id,side:isOpenRide(c)?'cabin':'comfort'})):'')+(atShelf()?storageBagLink()+shelf300()+phoneShelf301()+collectionLink():'')
}
function bind699(o){
 const el=$('panel');if(o.to699){delete o.to699;el.querySelector('.near651')?.scrollIntoView({block:'nearest'})}
 const nav=el.querySelector('.reach664');if(nav){const b=nav.querySelector('.on664');if(b){nav.scrollLeft=Math.max(0,b.offsetLeft-nav.offsetLeft-6);if(b.offsetTop-nav.offsetTop>=nav.clientHeight)nav.scrollTop=b.offsetTop-nav.offsetTop-8}}
 for(const button of el.querySelectorAll('.slim651,.slot651'))button.title=button.getAttribute('aria-label')||button.innerText
}
// Initial room dressing becomes normal, finite inventory. Consuming or moving
// a piece never spawns its replacement, including after a reload.
const set699=f=>!!f&&!f.prop&&G?.slots651?.rooms699?.includes(p?.lot);
function seed699(){
 if(!p?.lot||!G?.room||watching||p.lot!==homeId()&&!residential186())return;
 const s=things652(),done=s.rooms699??=[];if(done.includes(p.lot)||done.length>=36||s.objs.length>296)return;
 done.push(p.lot);
 const home=p.lot===homeId(),hot=home?'':p.lot;
 for(const f of roomFurniture()){
  if(f.prop||s.objs.length>=324)continue;
  const keys=({table:['cloth699','plate','cup699','vase699','cloth699','plate','cup699'],stove:['mitt699'],shelf:['book','recipe699','frame','magazine','book','candle','book','mug'],sink:['towel699']})[f.k];if(!keys)continue;
  for(const k of keys){const inside=f.k==='shelf'&&k!=='mug';add652({t:'junk',k,at:['at',p.lot,f.k,f.i,f.j,inside?0:1].join('|'),...(hot?{hot}:{})})}
 }
}
const height699=f=>({stove:.976,shelf:1.936,fridge:1.983,desk:.837,counter:.836,washer:1.055,rug:.058,yoga:.054,bed:.618,bed2:.62,sofa:.57,vanity:.839,sink:.928,table:.834,shower:.06,shower2:.072,crib:.48,lamp:1.39,plant:.423,stereo:.84,arcade:1.99,weights:.52,bench:.84})[f.k]||.84;
function mesh699(o,y,c){
 if(o.k==='cloth699'||o.k==='towel699'){
  const w=o.k==='cloth699'?.44:.24;box(0,y,0,w,.014,.246,c);box(0,y+.014,.012,w-.02,.009,.218,tint(c,1.14));
  for(const s of [-1,1])box(s*(w*.5-.043),y+.023,.01,.012,.003,.21,'#fff4db')
 }else if(o.k==='mitt699'){
  box(0,y,0,.158,.032,.238,c);oval(0,y+.015,-.11,.08,.016,.074,c,9);oval(.086,y+.016,-.044,.041,.02,.073,c,8);box(0,y+.031,.103,.166,.006,.034,'#ffe5c0');for(let j=-3;j<=1;j++)box(0,y+.033,j*.034,.151,.003,.005,'#ed9169')
 }else if(o.k==='vase699'){
  cylinder(0,y,0,.083,.172,c,10,.104);for(let j=0;j<6;j++)link([0,y+.164,0],[.116*sin(j),y+.3+.07*cos(j*2),.12*cos(j)],.038,'#60854f',.012,5)
 }else if(o.k==='cup699'){cylinder(0,y,0,.056,.136,c,10,.063);cylinder(0,y+.138,0,.051,.003,'#f4e1bc',10)}
 else if(o.k==='recipe699'||o.k==='book'){box(0,y,0,.145,.038,.203,c);box(0,y+.006,0,.15,.026,.19,'#e0d4ae')}
 else if(o.t==='device699'){box(0,y,0,.278,.035,.205,'#283447');box(0,y+.035,0,.051,.004,.05,'#aabbcc')}
 else if(o.t==='car'||o.t==='home'){box(0,y,0,.046,.021,.079,'#111412');box(.008,y+.012,.05,.019,.006,.064,'#d5caa1')}
 else return false;
 return true
}
function items699(f,y){
 const s=G.slots651;if(!s?.objs)return;
 const base=['at',p.lot,f.k,f.i,f.j,''].join('|'),z=f.k==='desk'?.24:0;
 const group=s.objs.filter(o=>o.at===base+'1'||f.k==='shelf'&&o.at===base+'0');
 for(const id in s.port699)if(s.port699[id]===base+'1')group.push({t:'device699'});
 let n=0,inside=0;
 for(const o of group){
  let x=((n%4)-1.5)*.2,d=z+Math.floor(n/4)*.21,h=y+.004,a=0;
  if(o.at===base+'0'){
   x=-.305+(inside%3)*.294;h=.18+Math.floor(inside/3)*.44;d=.08;inside++;if(inside>12)continue
  }else{
   if(f.k==='table'&&n<7){x=n===3?0:(n<3?-.61:.61);d=0;if(o.k==='plate')h+=.032;if(o.k==='cup699'){d=-.235;x+=.217}if(!['cloth699','plate','cup699','vase699'].includes(o.k)){x=-.73+n*.245;d=.29}}
   else if(f.k==='stove'&&o.k==='mitt699'){x=0;d=.196;a=.14}
   else if(n>7)continue;n++
  }
  const q=fixturePoint(f,x,d);junkMesh664(o,q.x,h,q.z,f.r*PI/2+a)
 }
}
function looseMesh699(){
 const s=G.slots651;if(!s)return;
 const paint=(at,t,y)=>{let j=0;const place=o=>{junkMesh664(o,t.x-.19+(j%3)*.175,y+Math.floor(j/3)*.032,t.z,0);j++};
  for(const q of s.objs||[])if(q.at===at)place(q);
  if(Object.values(s.left).some(b=>b.key===at))place({t:'junk',k:'phone'});
  if(Object.values(s.wallets).some(b=>b.key===at))place({t:'wallet'});
  if(s.cash[at])place({t:'notes'});for(const id in s.port699)if(s.port699[id]===at)place({t:'device699'})
 };
 for(const t of G.places550?.spots||[])if(t.rest699&&!t.pack&&t.lot===p.lot&&dist(p,t)<28)paint('spot:'+t.id,t,.048);
 if(!p.lot)for(const b of nearby552(p,14))paint(key651({id:b.key}),b.at,.543)
}
function clutterDebug699(o,quick){
 const list=Object.fromEntries(['cloth699','mitt699','towel699','vase699','recipe699',...loose664].map(k=>[k,junk664[k][0]]));
 const k=own(list,o.prop699)?o.prop699:'cloth699';return group371('Loose objects','Give a physical item, or inspect the surfaces around you.',pick371(o,'prop699','Object',list,k)+action371(quick('Give object',()=>{const q=add652({t:'junk',k,at:me652('pocket:0')});o.ref685='obj:'+q.id;burden652.at=-9},'plus',things652().objs.length>=380),btn('Nearby inventory',()=>show('bag'),'small',inFacility(),'box')))
}
