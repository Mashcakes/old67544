// 651 · Slots. Item counts (G.inv, drawers, trunks) stay the one truth that
// every other system reads and changes. This keeps where each stack sits: in
// a hand, a pocket, a cell of the bag, a cell of a drawer or table top. After
// any change elsewhere, sync651 makes the places agree with the counts again,
// so an old feature that adds or eats an item needs no knowledge of slots.
const AWAY651=9e7;
const store651=()=>{const s=G.slots651??={};for(const k of ['who','box','left','wallets','cash'])s[k]??={};return s};
const pocketNames651=['Right front','Left front','Back right','Back left','Inside','Right cargo','Left cargo'];
const pocketCount651=()=>pocketSize(p.f);
const bagRoom651=()=>Math.max(0,bagTypes[G.carry.wear].space-load300()-printLoad363());
const slotType651=s=>s.split(':')[0],slotNo651=s=>+s.split(':')[1];
const slotName651=s=>s==='hand:r'?'Right hand':s==='hand:l'?'Left hand':s.startsWith('pocket')?pocketNames651[slotNo651(s)]+' pocket':s==='arms'?'Arms':s==='wallet'?'Wallet':s.startsWith('box')?'Nearby':bagTypes[G.carry.wear].name;
function live651(s){const t=slotType651(s);return t==='hand'&&!haul652()||t==='pocket'&&slotNo651(s)<pocketCount651()||t==='bag'&&bagRoom651()>0}
// How many of one thing a slot takes. A pocket holds a litre, a hand one
// large thing or up to four litres of small ones.
function fits651(s,k){const v=liters(k),t=slotType651(s);return t==='pocket'?Math.floor(1/v):t==='hand'?Math.max(1,Math.floor(4/v)):9999}
const cellsUsed651=(at,t)=>new Set(at.filter(e=>slotType651(e.s)===t).map(e=>slotNo651(e.s)));
const free651=(at,t)=>{const u=cellsUsed651(at,t);let c=0;while(u.has(c))c++;return t+':'+c};
let hint651='';
function kit651(){
 const all=store651().who,K=all[p.id]??={at:[],phone:'pocket:0',wallet:pocketCount651()>2?'pocket:2':'pocket:0',loose:{}};
 const left={};for(const k in G.inv)if(own(ITEMS,k)&&G.inv[k]>0)left[k]=G.inv[k];
 let room=bagRoom651();const keep=[],used=new Set();
 // The slot an item was used from gives it up; otherwise the last one filled.
 const order=hint651?[...K.at.filter(e=>e.s!==hint651),...K.at.filter(e=>e.s===hint651)]:K.at;
 for(const e of order){
  if(e.s==='arms'||used.has(e.s)||!live651(e.s))continue;
  let n=Math.min(e.n,left[e.k]||0,fits651(e.s,e.k));if(slotType651(e.s)==='bag')n=Math.min(n,Math.floor(room/liters(e.k)));
  if(n<1)continue;left[e.k]-=n;used.add(e.s);e.n=n;keep.push(e);if(slotType651(e.s)==='bag')room-=n*liters(e.k)
 }
 for(const k in left){
  let n=left[k];if(!n)continue;
  const put=(s,m)=>{if(m<1)return;const e=keep.find(e=>e.s===s);if(e)e.n+=m;else keep.push({s,k,n:m});n-=m;if(slotType651(s)==='bag')room-=m*liters(k)};
  put(keep.find(e=>e.k===k&&slotType651(e.s)==='bag')?.s||free651(keep,'bag'),Math.min(n,Math.floor(room/liters(k))));
  for(let i=0;n&&i<pocketCount651();i++)if(!keep.some(e=>e.s==='pocket:'+i))put('pocket:'+i,Math.min(n,fits651('pocket:'+i,k)));
  for(const s of ['hand:l','hand:r'])if(n&&!keep.some(e=>e.s===s))put(s,Math.min(n,fits651(s,k)));
  if(n)keep.push({s:'arms',k,n})
 }
 K.at=keep;hint651='';
 for(const t of ['phone','wallet'])if(K[t]!=='bag'&&!live651(K[t])||K[t]==='bag'&&!live651('bag:0'))K[t]='pocket:0';
 // Notes outside the wallet. The rest of the cash is in it; without a wallet
 // on you, all of it is loose.
 const cash=Math.max(0,num(G.cash)),L=K.loose;let sum=0;
 for(const s in L){if(!(L[s]>0)){delete L[s];continue}if(s!=='bag'&&!live651(s)||s==='bag'&&!live651('bag:0')){const v=L[s];delete L[s];L['pocket:0']=(L['pocket:0']||0)+v}}
 for(const s in L)sum+=L[s];
 if(sum>cash){let over=sum-cash;for(const s of Object.keys(L).reverse()){const v=Math.min(over,L[s]);L[s]-=v;over-=v;if(L[s]<=0)delete L[s];if(over<=0)break}sum=cash}
 if(!wallet651()&&cash>sum)L['pocket:0']=(L['pocket:0']||0)+cash-sum;
 return K
}
const wallet651=(id=p.id)=>!G.slots651?.wallets?.[id];
const inWallet651=K=>wallet651()?Math.max(0,num(G.cash)-Object.values(K.loose).reduce((a,b)=>a+b,0)):0;
// --- containers
const key651=m=>!m?'':m.f?['at',p.lot,m.f.k,m.f.i,m.f.j,m.kind].join('|'):m.spot||m.id==='shelf'||m.id.startsWith('car:')||m.id.startsWith('person:')?m.id:'';
// Somewhere of yours: a phone or wallet is never left on a street or a bar.
const safe651=m=>!!m&&!m.private&&(m.id==='shelf'||m.id.startsWith('car:')||!!m.f&&p.lot===homeId());
const lotPiece651=key=>{const [,lot,k,i,j]=key.split('|');return lot===homeId()&&G.room.fs.find(f=>f.k===k&&f.i===+i&&f.j===+j)};
const real651=key=>key==='shelf'||key.startsWith('at|')&&!!lotPiece651(key)||key.startsWith('car:')&&G.cars.some(c=>c.id===+key.split(':')[1]&&c.own&&(!c.removed||c.stored))||key.startsWith('person:');
function where651(key){
 if(key.startsWith('car:')){const c=G.cars.find(c=>c.id===+key.split(':')[1]);return c?'In your '+CAR[c.type].n+' · '+(key.endsWith('trunk')?'trunk':key.endsWith('glove')?'glove box':'cabin'):'In your car'}
 const f=key.startsWith('at|')&&lotPiece651(key);return (f?objectName(f)+(key.endsWith('|1')?', on top':', inside'):'Home shelves')+' · '+homeLot().n
}
// A sold car or a moved table: what was left there turns up on the shelves.
function tidy651(){
 const s=store651(),fix=key=>real651(key)?key:'shelf';
 for(const id in s.left){if(!G.modern.phones[id]||G.modern.phones[id].found121<AWAY651){delete s.left[id];continue}s.left[id].key=fix(s.left[id].key)}
 for(const id in G.modern.phones)if(G.modern.phones[id].found121>=AWAY651&&!s.left[id])G.modern.phones[id].found121=0;
 for(const id in s.wallets)s.wallets[id].key=fix(s.wallets[id].key);
 for(const k in s.cash)if(!real651(k)){s.cash.shelf=(s.cash.shelf||0)+s.cash[k];delete s.cash[k]}
 for(const k in s.box)if(k.startsWith('spot:')&&!G.places550?.spots.some(t=>'spot:'+t.id===k)||k.startsWith('at|'+homeId()+'|')&&!real651(k))delete s.box[k];
 const old=Object.keys(s.box);for(const k of old.slice(0,Math.max(0,old.length-160)))delete s.box[k]
}
function box651(m){
 const key=key651(m),all=store651().box,at=(key&&all[key])||[],left={};for(const k of keys550(m))left[k]=m.bin[k];
 const keep=[],used=new Set();
 for(const e of at){const n=Math.min(e.n,left[e.k]||0);if(n<1||used.has(e.s))continue;left[e.k]-=n;used.add(e.s);e.n=n;keep.push(e)}
 for(const k in left)if(left[k]){const e=keep.find(e=>e.k===k);if(e)e.n+=left[k];else keep.push({s:free651(keep,'box'),k,n:left[k]})}
 if(key){if(keep.length)all[key]=keep;else delete all[key]}
 return keep
}
function guests651(m){
 const s=store651(),key=key651(m),out=[];if(!key)return guests652(m);
 for(const id in s.left)if(s.left[id].key===key)out.push({ref:'boxphone:'+id,icon:'phone',name:handUnit(false,id).model.n,sub:'Phone'});
 const w=s.wallets[p.id];if(w?.key===key)out.push({ref:'boxwallet',icon:'cards',name:'Your wallet',sub:money(w.cash)});
 if(s.cash[key]>0)out.push({ref:'boxcash',icon:'money',name:money(s.cash[key]),sub:'Cash'});out.push(...guests652(m));return out
}
// --- moving
const can651=o=>current()?.id==='bag'&&current().arg===o&&!inFacility()&&!G.surrender&&!p.down&&!exchange&&!p.ward;
const boxOf651=o=>sources550(o.car).find(m=>m.id===o.box&&m.id!=='bag');
const share651=(o,n)=>o.batch==='all'?n:o.batch==='half'?Math.ceil(n/2):1;
const bills651=(o,n)=>o.batch==='sum'?Math.min(n,Math.max(0,Math.floor(num(o.sum652,20)))):o.batch==='all'?n:o.batch==='half'?Math.floor(n/2):Math.min(20,n);
function read651(o,ref){
 if(!ref)return null;if(/^(pack$|packup:|obj:|worn:|bagat:|fix:)/.test(ref))return read652(o,ref);const [t,x]=ref.split(':'),K=kit651();
 if(ref==='phone')return !(G.modern.phones[G.modern.phone].found121>now())?{ref,type:'phone',id:G.modern.phone,icon:'phone',name:handUnit().model.n,sub:Math.floor(handUnit().data.charge)+'% battery · '+(K.phone==='bag'?'In the bag':slotName651(K.phone))}:null;
 if(ref==='wallet')return wallet651()?{ref,type:'wallet',icon:'cards',name:'Wallet',sub:money(inWallet651(K))+' · '+slims652(K,'wallet').length+' cards'}:null;
 if(t==='cash'){const s=ref.slice(5),n=s==='wallet'?inWallet651(K):K.loose[s];return n>0?{ref,type:'cash',from:s,n,icon:'money',name:money(n),sub:s==='wallet'?'Cash in your wallet':'Loose cash · '+slotName651(s)}:null}
 const m=boxOf651(o);
 if(t==='boxphone'||t==='boxwallet'||t==='boxcash'){const g=m&&guests651(m).find(g=>g.ref===ref);return g?{...g,type:t.slice(3),id:x,n:t==='boxcash'?store651().cash[key651(m)]:1,box:true}:null}
 const at=t==='box'?m&&box651(m):K.at,e=at&&(ref.startsWith('arms:')?at.find(e=>e.s==='arms'&&e.k===x):at.find(e=>e.s===ref));
 return e?{ref,type:'item',e,k:e.k,n:e.n,box:t==='box',icon:icon550(e.k),name:ITEMS[e.k][0]+(e.n>1?' × '+e.n:''),sub:e.n*liters(e.k)+' L · '+ITEMS[e.k][2]}:null
}
const say651=(o,t)=>{o.result=t;hudTimer=0;saveTimer=39;useHands('packUp');Sound.play('action');redraw(true)};
function move651(o,ref,dest){
 if(!can651(o))return;const a=read651(o,ref);if(!a){o.pick='';return redraw(true)}
 const K=kit651(),s=store651(),toBox=dest.startsWith('box'),m=boxOf651(o),t=slotType651(dest),no=msg=>{o.result=msg;Sound.play('move');redraw(true)};
 if(toBox&&!m)return no('Nothing in reach to put this in.');
 if(['pack','packup','obj','worn','bagat','fix'].includes(a.type))return move652(o,a,dest,m);
 if(!toBox&&dest!=='wallet'&&dest!=='bag'&&!live651(dest))return no('That slot is not available in this outfit.');
 if(a.type==='phone'||a.type==='wallet'){
  if(toBox){
   if(a.box)return;if(!safe651(m))return no('Leave this at home or in your own car, not here.');
   if(a.type==='phone'){if(dialogue?.phone||ringing292())return no('Finish your call or alarm first.');backupMobile43();G.modern.phones[a.id].found121=AWAY651;s.left[a.id]={key:key651(m),by:p.id}}
   else{const cash=inWallet651(K);s.wallets[p.id]={key:key651(m),cash};G.cash-=cash}
   o.pick='';return say651(o,(a.type==='phone'?'Phone':'Wallet')+' left · '+where651(key651(m)))
  }
  if(!['pocket','bag'].includes(t))return no('It goes in a pocket or the bag.');
  if(t==='bag'&&!live651('bag:0'))return no('You are not wearing a bag.');
  if(a.type==='phone'&&a.box){const d=G.modern.phones[a.id];d.found121=0;delete s.left[a.id];if(a.id!==G.modern.phone){d.place300='shelf';o.pick='';return say651(o,a.name+' put with your spare phones')}}
  if(a.type==='wallet'&&a.box){G.cash+=s.wallets[p.id].cash;delete s.wallets[p.id]}
  K[a.type]=t==='bag'?'bag':dest;o.pick='';return say651(o,(a.type==='phone'?'Phone':'Wallet')+' · '+(t==='bag'?'in the bag':slotName651(dest)))
 }
 if(a.type==='cash'){
  if(t==='bag')dest='bag';if(!toBox&&dest!=='wallet'&&!['pocket','bag'].includes(t))return no('Cash goes in the wallet, a pocket or the bag.');
  if(dest==='wallet'&&!wallet651())return no('Your wallet is not with you.');
  const n=bills651(o,a.n),from=a.from,key=toBox?key651(m):'';if(!(n>0))return;
  if(toBox){if(a.box)return;if(!safe651(m))return no('Leave cash at home or in your own car, not here.')}
  if(from===dest)return;
  if(a.box){const at=key651(m);s.cash[at]-=n;if(!(s.cash[at]>0))delete s.cash[at];G.cash+=n}
  else if(from!=='wallet'){K.loose[from]-=n;if(!(K.loose[from]>0))delete K.loose[from]}
  if(toBox){s.cash[key]=(s.cash[key]||0)+n;G.cash-=n}else if(dest!=='wallet')K.loose[dest]=(K.loose[dest]||0)+n;
  o.pick='';return say651(o,money(n)+' → '+(toBox?m.name:dest==='wallet'?'wallet':dest==='bag'?'bag':slotName651(dest)))
 }
 // Items. "bag" and "box" mean anywhere inside.
 if(dest==='wallet')return no('Only cash and cards fit in a wallet.');
 const at=toBox?box651(m):K.at,any=dest==='bag'||dest==='box';
 if(any)dest=at.find(e=>e.k===a.k&&slotType651(e.s)===t&&e!==a.e)?.s||free651(at,t);
 if(dest===a.ref)return;
 let other=at.find(e=>e.s===dest);
 const cap=toBox?9999:fits651(dest,a.k),bagFree=()=>bagRoom651()-K.at.reduce((n,e)=>n+(slotType651(e.s)==='bag'?e.n*liters(e.k):0),0);
 let n=Math.min(share651(o,a.n),cap-(other?.k===a.k?other.n:0));
 if(other&&other.k!==a.k){
  // Two different things change places, if each fits where the other was.
  if(a.box!==toBox){dest=free651(at,t);other=null;if(!['bag','box'].includes(t))return no('That slot is taken.')}
  else{
   const back=a.ref.startsWith('arms')?'':a.ref;if(!back)return no('That slot is taken.');
   const grow=(slotType651(dest)==='bag'?a.n*liters(a.k)-other.n*liters(other.k):0)+(slotType651(back)==='bag'?other.n*liters(other.k)-a.n*liters(a.k):0);
   if(!toBox&&(a.n>fits651(dest,a.k)||other.n>fits651(back,other.k)||grow>bagFree()))return no('These two cannot change places.');
   a.e.s=dest;other.s=back;o.pick='';return say651(o,'Swapped')
  }
 }
 if(!toBox&&t==='bag'&&(a.box||slotType651(a.ref)!=='bag'))n=Math.min(n,Math.floor(bagFree()/liters(a.k)));
 if(a.box!==toBox){const list=sources550(o.car),me=list[0];n=Math.min(n,a.box?allowance550(m,me,a.k):allowance550(me,m,a.k))}
 if(n<1)return no(t==='pocket'&&liters(a.k)>1?'Too big for a pocket.':'No room there.');
 const label=ITEMS[a.k][0]+(n>1?' × '+n:'');
 if(a.box===toBox){a.e.n-=n;if(a.e.n<1)at.splice(at.indexOf(a.e),1);if(other)other.n+=n;else at.push({s:dest,k:a.k,n})}
 else if(toBox){
  a.e.n-=n;ship550(o,'me','box',sources550(o.car)[0],m,a.k,n);
  const now651=boxOf651(o),key=key651(now651)||key651(m);if(key){const L=store651().box[key]??=at;const e=L.find(e=>e.s===dest&&e.k===a.k);if(e)e.n+=n;else L.push({s:dest,k:a.k,n})}
 }else{
  a.e.n-=n;ship550(o,'box','me',m,sources550(o.car)[0],a.k,n);
  if(other)other.n+=n;else K.at.push({s:dest,k:a.k,n})
 }
 o.pick='';
 say651(o,label+' → '+(toBox?m.name:slotName651(dest)))
}
function use651(k,slot){hint651=slot}
// --- the panel
function cell651(o,ref,name,v,cls=''){
 // v: what is in the slot. Selecting and placing is two taps; dragging works too.
 const on=v&&o.pick===v.ref,placing=o.pick&&!on;
 // An empty slot, more of the same, or a phone beside something in a pocket:
 // that is a place to put it. Any other occupied slot is a new selection.
 const tap=()=>{
  const a=o.pick&&!on&&ref?read651(o,o.pick):null;
  if(a&&(!v||a.type==='item'&&v.k===a.k||a.type==='cash'&&ref==='wallet'||a.type==='obj'&&ref==='wallet'&&['id','license','bank'].includes(a.q.t)||a.type!=='item'&&ref.startsWith('pocket')))return move651(o,o.pick,ref);
  o.pick=on?'':v?.ref||'';o.result='';redraw(true)
 };
 return `<button type="button" class="slot651 ${cls} ${v?'':'empty651'} ${on?'on651':''} ${placing?'aim651':''}" data-to651="${ref||''}" data-ref651="${v?.ref||''}" aria-pressed="${!!on}" aria-label="${esc(name)}: ${v?esc(v.name):'empty'}" ${action(tap)}>${v?`<i>${ic(v.icon,21)}</i><b>${esc(v.label||v.name)}</b>${v.n>1?`<em>${v.n}</em>`:''}`:''}${name&&!cls.includes('cell651')?`<small>${esc(name)}</small>`:''}</button>`
}
const itemCell651=e=>e?{ref:e.s==='arms'?'arms:'+e.k:e.s,k:e.k,icon:icon550(e.k),name:ITEMS[e.k][0]+(e.n>1?' × '+e.n:''),label:ITEMS[e.k][0],n:e.n}:null;
function slim651(o,K,s){
 const out=[];if(K.phone===s&&read651(o,'phone'))out.push(['phone','phone','Phone']);if(K.wallet===s&&wallet651())out.push(['wallet','cards','Wallet']);if(K.loose[s]>0)out.push(['cash:'+s,'money',money(K.loose[s])]);out.push(...slims652(K,s));if(s==='bag'&&G.carry.wear!=='none')out.unshift(['pack','bag','The bag itself']);
 return out.map(([ref,icon,n])=>`<button type="button" class="slim651 ${o.pick===ref?'on651':''}" data-ref651="${ref}" aria-pressed="${o.pick===ref}" ${action(()=>{o.pick=o.pick===ref?'':ref;o.result='';redraw(true)})}>${ic(icon,15)}<span>${n}</span></button>`).join('')
}
function grid651(o,at,t,limit,row=5){
 const top=Math.max(-1,...cellsUsed651(at,t)),shown=Math.min(Math.max(limit,top+1),Math.max(row*2,Math.ceil((top+2)/row)*row));
 return `<div class="grid651">${Array.from({length:shown},(_,c)=>cell651(o,t+':'+c,t==='bag'?'Bag cell '+(c+1):'Cell '+(c+1),itemCell651(at.find(e=>e.s===t+':'+c)),'cell651')).join('')}</div>`
}
function worn651(o){
 const kit=G.carry.wear,busy=!!p.ride||!!G.heat||inFacility()||!!p.q.length,f=p.f;
 const cell=(icon,n,v,fn,off=busy,on=false)=>`<button type="button" class="worn651 ${on?'on651':''}" ${action(fn)} ${off?'disabled':''}>${ic(icon,18)}<span><small>${n}</small><b>${esc(v)}</b></span></button>`;
 return `<div class="wear651">${cell('shirt','Clothing',base349()?'Underwear':wardrobe[f.look]?.[0]||'Outfit',()=>openLook())}${cell('shirt','Shoes',footwear[f.shoes]?.[0]||'Barefoot',()=>openLook())}${Object.entries(worn652).map(([k,n])=>{const v=wearing652(k);return cell(k==='eyes'?'eye':k==='wrist'?'clock':'star',n,v?wearName652(k,v):'Nothing',()=>{if(!v)return openLook();o.pick=o.pick==='worn:'+k?'':'worn:'+k;o.result='';redraw(true)},v?false:busy,o.pick==='worn:'+k)}).join('')}${cell('bag','Bag',bagTypes[kit].name,()=>show('packs'),false)}${cell('star','Ready to use',moves[loadoutKey()].name,()=>show('gear',{}),false)}</div>`
}
function detail651(o,a,m){
 if(!a)return `<div class="pick651"><span role="status">${esc(o.result||'Tap something, then tap where it goes. You can also drag it.')}</span></div>`;
 const cash=a.type==='cash',go=(label,dest,off=false)=>btn(label,()=>move651(o,a.ref,dest),'small',off);
 const batch=cash||a.type==='item'&&a.n>1?tabs(cash?{one:'$20',half:'Half',all:'All',sum:'Amount'}:{one:'One',half:'Half',all:'All'},o.batch,k=>{o.batch=k;redraw(true)})+(cash&&o.batch==='sum'?`<div class="sum652">${input('Dollars',String(o.sum652??20),v=>{o.sum652=cl(Math.floor(num(+v,0)),0,1e9);redraw(true)},9,'number')}</div>`:''):'';
 let acts=['pack','packup','obj','worn','bagat','fix'].includes(a.type)?acts652(o,a,m):'';
 if(a.type==='item'){
  const d=ITEMS[a.k],use=!!d[3]||isSupply(a.k)||['med','kit','fuel','groceries','fish','pass','petfood'].includes(a.k);
  if(!a.box)acts+=`<span class="use651" data-use651="${esc(a.ref)}">${itemUseButton(a.k,use)}</span>`;
  if(a.box)acts+=go('Take','bag',!live651('bag:0'))+go('To hand',kit651().at.some(e=>e.s==='hand:r')?'hand:l':'hand:r');
  else acts+=(a.ref.startsWith('hand')?'':go('To hand',kit651().at.some(e=>e.s==='hand:r')?'hand:l':'hand:r'))+(slotType651(a.ref)==='bag'||!live651('bag:0')?'':go('To bag','bag'))
 }
 if(a.type==='phone'&&!a.box)acts+=btn('Open phone',()=>show('phone'),'small',false,'phone');
 if(a.type==='wallet'&&!a.box)acts+=btn('Documents',()=>show('credentials'),'small',false,'file');
 if((a.type==='phone'||a.type==='wallet')&&a.box)acts+=go('Take',a.type==='wallet'&&pocketCount651()>2?'pocket:2':'pocket:0');
 if(cash)acts+=a.from==='wallet'?go('To pocket','pocket:0'):go('To wallet','wallet',!wallet651());
 if(!a.box&&m&&['item','cash','phone','wallet'].includes(a.type))acts+=go((m.id==='ground'?'Put down':'Put in '+m.name.split(' · ')[0].toLowerCase()),'box',a.type!=='item'&&!safe651(m));
 return `<div class="pick651"><div><strong>${esc(a.name)}</strong><small>${esc(a.sub||'')}</small></div>${batch}<div class="acts651">${acts}</div><span role="status">${esc(o.result||'Tap where it goes, or use a button.')}</span></div>`
}
function slotPanel651(o){
 tidy651();ensure652();const K=kit651();o.batch??='one';
 const list=sources550(o.car).filter(m=>m.id!=='bag');
 if(o.want651){const m=list.find(m=>key651(m)===o.want651);if(m)o.box=m.id;delete o.want651}
 if(!list.some(m=>m.id===o.box))o.box=(list.find(m=>m.id!=='ground'&&(count550(m)||guests651(m).length))||list[0])?.id;
 const m=list.find(m=>m.id===o.box),a=read651(o,o.pick);if(!a)o.pick='';
 const by=s=>itemCell651(K.at.find(e=>e.s===s)),arms=K.at.filter(e=>e.s==='arms');
 const pocket=i=>{const s='pocket:'+i;return `<div class="pocket651">${cell651(o,s,pocketNames651[i],by(s))}<div class="slims651">${slim651(o,K,s)}</div></div>`};
 const purse=wallet651()?`<div class="purse651" data-to651="wallet"><header>${ic('cards',16)}<b>Wallet</b><small>${K.wallet==='bag'?'in the bag':slotName651(K.wallet).toLowerCase()}</small></header><div>${cell651(o,'wallet','Cash',inWallet651(K)>0?{ref:'cash:wallet',icon:'money',name:money(inWallet651(K))}:null)}${slim651(o,K,'wallet')}</div>${paying652()}</div>`:`<p class="note651">Your wallet is not with you. ${esc(where651(store651().wallets[p.id].key))}.</p>`;
 const lap=units300().filter(u=>u.data.place300===carried300()).map(u=>`<span class="card651">${ic('desktop',16)}${esc(u.model.n)} · ${volume300(u.id)} L</span>`).join('')+(printLoad363()?`<span class="card651">${ic('book',16)}Books · ${printLoad363()} L</span>`:'');
 const used=K.at.reduce((n,e)=>n+(slotType651(e.s)==='bag'?e.n*liters(e.k):0),0),room=bagRoom651();
 const lost=store651().left[G.modern.phone];
 const load=haul652(),mine=`<section class="body651">${loadLine652()}<h3>Hands</h3>${load?`<div class="slims651 wide651"><button type="button" class="slim651 ${o.pick==='obj:'+load.id?'on651':''}" data-ref651="obj:${load.id}" ${action(()=>{o.pick=o.pick?'':'obj:'+load.id;redraw(true)})}>${ic(icon652(load),16)}<span>${esc(name652(load))} · both hands</span></button></div>`:`<div class="hands651">${cell651(o,'hand:l','Left hand',by('hand:l'))}${cell651(o,'hand:r','Right hand',by('hand:r'))}</div>`}${arms.length?`<h3>In your arms</h3><div class="grid651">${arms.map(e=>cell651(o,'','Arms',itemCell651(e),'cell651')).join('')}</div>`:''}<h3>Pockets</h3><div class="pockets651">${Array.from({length:pocketCount651()},(_,i)=>pocket(i)).join('')}</div>${lost?`<p class="note651">Phone left behind. ${esc(where651(lost.key))}.</p>`:''}${purse}<h3>${esc(bagTypes[G.carry.wear].name)}${room?` <small>${used} / ${room} L</small>`:''}</h3>${lap||room||slim651(o,K,'bag')?`<div class="slims651 wide651">${slim651(o,K,'bag')}${lap}</div>`:''}${room?grid651(o,K.at,'bag',room):'<p class="note651">No bag. Hands and pockets only.</p>'}<h3>Wearing</h3>${worn651(o)}</section>`;
 const near=m?`<section class="near651"><h3>In reach</h3>${reachTabs664(o,list,m)}<small>${isFinite(m.cap)?volume550(m)+' / '+m.cap+' L':volume550(m)+' L stored'}${m.side==='cabin'?' · small items only':''}</small>${m.private?'<p class="alert550">Taking someone’s belongings is theft.</p>':''}${guests651(m).length?`<div class="slims651 wide651">${guests651(m).map(g=>`<button type="button" class="slim651 ${o.pick===g.ref?'on651':''}" data-ref651="${g.ref}" ${action(()=>{o.pick=o.pick===g.ref?'':g.ref;o.result='';redraw(true)})}>${ic(g.icon,15)}<span>${esc(g.name)}${g.ref==='boxwallet'?' · '+g.sub:''}</span></button>`).join('')}</div>`:''}${grid651(o,box651(m),'box',isFinite(m.cap)?m.cap:40)}</section>`:'<section class="near651"><h3>In reach</h3><p class="note651">Nothing to put things in here.</p></section>';
 return `<div class="slots651">${mine}${near}</div>${detail651(o,a,m)}`
}
function bind651(o){
 const el=$('panel');
 for(const u of el.querySelectorAll('.use651'))u.addEventListener('click',()=>{hint651=u.dataset.use651},{capture:true});
 for(const b of el.querySelectorAll('[data-ref651]:not([data-ref651=""])')){
  let start=null,ghost=null,over=null;const clear=()=>{ghost?.remove();over?.classList.remove('over651');start=ghost=over=null};
  b.onpointerdown=e=>{if(e.button!==0||!e.isPrimary)return;start={x:e.clientX,y:e.clientY,id:e.pointerId,touch:e.pointerType==='touch'};if(!start.touch)b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{
   if(e.pointerId!==start?.id||start.touch)return;
   if(!ghost){if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<8)return;ghost=document.createElement('div');ghost.className='float550';ghost.textContent=b.querySelector('b,span')?.textContent||'';el.append(ghost)}
   ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
   const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-to651]:not([data-to651=""])');over?.classList.remove('over651');over=z||null;over?.classList.add('over651')
  };
  b.onpointercancel=clear;
  b.onpointerup=e=>{
   if(e.pointerId!==start?.id)return;const to=over?.dataset.to651,drag=!!ghost,ref=b.dataset.ref651;clear();if(!drag)return;
   b.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault()},{capture:true,once:true});
   if(to)setTimeout(()=>{if(can651(o))move651(o,ref,to)},0)
  }
 }
}
// --- a phone left behind
function away651(){
 tidy651();const l=store651().left[G.modern.phone];if(!l)return V.phone({});
 const here=sources550().find(m=>key651(m)===l.key);
 return panel('Phone','Not with you',`<div class="note">You left your phone behind. ${esc(where651(l.key))}. Calls and messages wait on it until you pick it up.</div><div class="stack">${here?tile('phone','Pick it up','Within reach',()=>{G.modern.phones[G.modern.phone].found121=0;delete store651().left[G.modern.phone];kit651().phone='pocket:0';saveTimer=39;hudTimer=0;redraw()}):l.key.startsWith('car:')?'':tile('pin','Directions home',homeLot().n,()=>openMap(homeId()))}${tile('bag','Inventory','What you have with you',()=>show('bag'))}</div>`,btn('Back',back),'narrow','phone')
}
// --- saved games
function restore651(raw,g){
 if(!raw||typeof raw!=='object')return undefined;
 const slot=s=>typeof s==='string'&&/^(hand:[rl]|pocket:[0-6]|bag:\d{1,3})$/.test(s),box=s=>typeof s==='string'&&/^box:\d{1,3}$/.test(s),key=k=>typeof k==='string'&&k.length<80&&/^(shelf|car:\d{1,9}:(cabin|trunk|glove)|spot:\d{1,9}|at\|[\w-]+\|\w+\|\d{1,2}\|\d{1,2}\|[01])$/.test(k);
 const rows=(v,ok)=>arr(v).slice(0,200).filter(e=>e&&ok(e.s)&&typeof e.k==='string'&&own(ITEMS,e.k)&&e.n>=1).map(e=>({s:e.s,k:e.k,n:int(e.n,1,1,9999)}));
 const s={who:{},box:{},left:{},wallets:{},cash:{}};
 for(const id of Object.keys(raw.who||{}).slice(0,24))if(own(g.people,id)){
  const v=raw.who[id]||{},loose={},place=(x,d)=>x==='bag'||slot(x)&&x.startsWith('pocket')?x:d;
  for(const k of Object.keys(v.loose||{}))if((k==='bag'||slot(k)&&k.startsWith('pocket'))&&num(v.loose[k])>0)loose[k]=num(v.loose[k],0,0,1e9);
  s.who[id]={at:rows(v.at,slot),phone:place(v.phone,'pocket:0'),wallet:place(v.wallet,'pocket:0'),loose}
 }
 for(const k of Object.keys(raw.box||{}).slice(-160))if(key(k)){const r=rows(raw.box[k],box);if(r.length)s.box[k]=r}
 for(const id of Object.keys(raw.left||{}).slice(0,24))if(own(g.modern?.phones||{},id)&&key(raw.left[id]?.key))s.left[id]={key:raw.left[id].key,by:text(raw.left[id].by,'me',24)};
 for(const id of Object.keys(raw.wallets||{}).slice(0,24))if(own(g.people,id)&&raw.wallets[id])s.wallets[id]={key:key(raw.wallets[id].key)?raw.wallets[id].key:'shelf',cash:num(raw.wallets[id].cash,0,0,1e9)};
 restore652(raw,s,g);
 for(const k of Object.keys(raw.cash||{}).slice(0,60))if(key(k)&&num(raw.cash[k])>0)s.cash[k]=num(raw.cash[k],0,0,1e9);
 return s
}
// A new person in the same city does not inherit the last one's pockets.
function leave651(raw,id){
 const s=raw.slots651;if(!s)return;const w=s.wallets?.[id];if(s.who)delete s.who[id];if(Array.isArray(s.objs))s.objs=s.objs.filter(o=>o&&o.own!==id&&!String(o.at).startsWith('me:'+id+':'));
 if(w){delete s.wallets[id];(s.cash??={})[w.key]=num(s.cash[w.key])+num(w.cash)}
}
// Things on a table stand where their cell is: four across, two deep.
function top651(f,bin,y){
 const key=['at',p.lot,f.k,f.i,f.j,1].join('|'),at=G.slots651?.box?.[key],rows=[];
 if(at)for(const e of at)if(bin?.[e.k]>0)rows.push([e.k,slotNo651(e.s),e.n]);
 for(const k in bin||{})if(bin[k]>0&&!rows.some(r=>r[0]===k)){let c=0;while(rows.some(r=>r[1]===c))c++;rows.push([k,c,bin[k]])}
 const base=f.k==='desk'?.32:0,deep=f.k==='desk'?0:.24;
 for(const [k,c] of rows)if(c<8){const q=fixturePoint(f,((c%4)-1.5)*.23,base+(deep?(Math.floor(c/4)-.5)*deep:0));if(c<4||deep)goods651(k,q.x,q.z,y,f.r*PI/2)}
 const s=G.slots651;if(!s)return;
 const extra=(n,col,w)=>{const q=fixturePoint(f,n,base+(deep?.33:.1));tr(q.x,q.z,f.r*PI/2);box(0,y+.012,0,w,.018,.075,col);tr()};
 if(Object.values(s.left||{}).some(l=>l.key===key))extra(-.3,'#1b1f2a',.15);if(Object.values(s.wallets||{}).some(l=>l.key===key))extra(0,'#6b4630',.11);if(s.cash?.[key]>0)extra(.3,'#7fa67c',.15)
}
function goods651(k,x,z,y,a){
 tr(x,z,a);
 if(['water','soda','tea','coffee'].includes(k)||k.startsWith('sport')){cylinder(0,y+.004,0,.052,.22,k==='water'||k.startsWith('sport')?'#98d6eb':'#b86246',7);cylinder(0,y+.224,0,.033,.034,'#e8ecef',6)}
 else if(k==='fruit')oval(0,y+.075,0,.072,.076,.077,'#c0533e',6);
 else{box(0,y+.002,0,.159,.12,.156,k==='med'?'#e0e7e5':k==='parts'||k==='kit'?'#4a5665':'#c59058');box(0,y+.123,0,.045,.005,.15,'#ebd5af')}
 tr()
}
function surfacePrompt651(rows){
 if(!p.lot||rows.some(v=>v[0]==='r')||!G.places550&&!G.slots651&&!roomFurniture().some(f=>f.bins550))return;
 const m=sources550().find(m=>m.f&&m.kind===1&&(count550(m)||guests651(m).length));
 if(m)rows.push(['r','Pick up from '+objectName(m.f).toLowerCase(),()=>show('bag',{box:m.id})])
}
