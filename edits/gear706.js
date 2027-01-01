// A location for each existing copy, not a second wardrobe. The layer left
// after taking off an outfit is an opaque running tee and shorts, with a
// single waistband pocket. The privacy / mosaic action stays separate.
function baseLayer706(a){
 const f=a.f;
 return a.base706?{...f,look:67,try334:null,pal:{...f.pal,shirt:'#c1cac9',pants:'#333d4c',accent:'#82909b'}}:f
}
const lining706=q=>'lining:'+q.id;
const coat706=k=>G?.slots651?.objs?.find(v=>v.t==='piece706'&&v.k==='look'&&lining706(v)===k);
const piece706=q=>q&&G.people[q.own]?.rack96?.[q.k]?.find(t=>t.id===q.copy);
const pieceName706=q=>{const t=piece706(q);return t?.label||(t?styleGoods[q.k][t.model]?.[0]:'')||'Clothes'};
const equipped706=(k,a=p)=>k==='look'&&a.base706||k==='shoes'&&a.f.shoes===bare458?null:rack96(a)[k].find(t=>t.id===(a.f[itemSlot96[k]]??a.f[k])&&t.model===a.f[k]);
const stored706=(k,t)=>t&&things652().objs.find(q=>q.t==='piece706'&&q.k===k&&q.copy===t.id&&q.own===p.id);
const pocketCap706=q=>q.k==='look'?pocketSize({look:piece706(q)?.model}):0;
const capacity706=(k,t)=>k==='shoes'?3:pocketSize({look:t?.model})>=5?4:2;
const print706=k=>G?.slots651?.objs?.find(q=>q.t==='print706'&&q.k===k&&q.own===p.id);
const printHere706=k=>{const q=print706(k);return !q||on652(q)};
const holderKey706=k=>typeof k==='string'&&/^(shelf|car:\d{1,9}:(cabin|trunk|glove)|at\|[\w-]+\|\w+\|\d{1,2}\|\d{1,2}\|[01])$/.test(k)?k:'';
function restorePiece706(g,s,q,o){
 if(!own(g.people,o.own)||!g.house.includes(o.own))return false;
 q.own=o.own;
 if(o.t==='print706'){
  if(!valid363(o.k,g.day)||s.objs.some(e=>e.own===o.own&&e.t===o.t&&e.k===o.k))return false;
  q.k=o.k;return true
 }
 if(!['look','shoes'].includes(o.k)||!Number.isInteger(o.copy)||!g.people[o.own].rack96?.[o.k]?.some(t=>t.id===o.copy)||s.objs.some(e=>e.own===o.own&&e.t===o.t&&e.k===o.k&&e.copy===o.copy))return false;
 if(q.at.startsWith('lining:'))q.at='shelf';
 q.k=o.k;q.copy=o.copy;q.bin={};
 if(q.k==='look'){
  let space=7;
  for(const k in ITEMS)if(o.bin?.[k]>0&&liters(k)===1){const n=int(o.bin[k],0,0,space);if(n)q.bin[k]=n;space-=n;if(!space)break}
  q.order={};for(const [ref,slot] of Object.entries(o.order||{}).slice(0,80))if(/^[\w-:@]{1,52}$/.test(ref)&&/^pocket:[0-6]$/.test(slot))q.order[ref]=slot
 }
 return true
}
function readWear706(k){
 if(k!=='look'&&k!=='shoes')return null;
 const t=equipped706(k);if(!t)return null;
 const q={k,copy:t.id,own:p.id};
 return {ref:'gear706:'+k,type:'gear706',slot:k,t,icon:'shirt',name:pieceName706(q),sub:pieceInfo706(q,true)}
}
function pieceInfo706(q,worn=false){
 const t=piece706(q),look=q.k==='look';
 return [worn?'Wearing':pieceSize706(q)+' L',look?sizes110[t?.size110]:'Footwear',Math.round(t?.condition??100)+'%',look?pocketCap706(q)+' pockets':''].filter(Boolean).join(' · ')
}
function contents706(key,bin={}){
 const s=G.slots651;let n=usedSpace(bin);if(!s)return n;
 for(const v of s.objs||[])if(v.at===key&&v.t!=='piece706'&&v.t!=='furn')n+=space699({q:v});
 for(const x of [...Object.values(s.wallets||{}),...Object.values(s.left||{})])if(x.key===key)n++;
 return n
}
function pieceSize706(q){return capacity706(q.k,piece706(q))+(q.k==='look'?contents706(lining706(q),q.bin):0)}
function pieceWeight706(q){
 let w=q.k==='shoes'?1.65:pocketCap706(q)>4?2.3:1.25;
 for(const k in q.bin)w+=q.bin[k]*unit652(k);
 for(const v of G.slots651.objs)if(v.at===lining706(q)&&v.t!=='piece706')w+=weigh652(v);
 return w
}
function bagSize706(t){
 const at='spot:'+t.id;
 let n=bagFold(t.pack)+contents706(at,t.bag);
 for(const q of G.slots651?.objs||[])if(q.t==='piece706'&&q.at===at)n+=pieceSize706(q);
 for(const [id,where] of Object.entries(G.slots651?.port699||{}))if(where===at)n+=volume300(id);
 return n
}
function bulk706(){
 const s=G?.slots651;if(!s||!p)return 0;
 const K=s.who?.[p.id];let n=0;
 for(const v of s.objs||[])if(v.at===me652('bag')&&v.t!=='print706')n+=space699({q:v});
 if(K?.phone==='bag'&&G.modern.phones[G.modern.phone]?.found121<=now())n++;
 if(K?.wallet==='bag'&&!s.wallets?.[p.id])n++;
 return n
}
function held706(hand){
 const s=G?.slots651,K=s?.who?.[p?.id];if(!K)return false;
 return s.objs?.some(o=>o.at===me652(hand))||K.wallet===hand&&wallet651()||K.phone===hand&&G.modern.phones[G.modern.phone]?.found121<=now()
}
function stock706(){
 const s=things652(),rack=rack96();
 for(const q of [...s.objs])if(q.own===p.id){
  if(q.t==='print706'&&!item363(q.k)?.loan?.print)drop652(q);
  if(q.t==='piece706'&&(!piece706(q)||equipped706(q.k)?.id===q.copy)){if(q.k==='look')restorePockets706(q);drop652(q)}
 }
 for(const k of ['look','shoes']){
  const active=equipped706(k)?.id;
  for(const t of rack[k])if(t.id!==active&&!stored706(k,t))add652({t:'piece706',k,copy:t.id,own:p.id,at:'shelf',bin:{}})
 }
 for(const [slot,field] of [['wrist','wrist'],['neck','jewel'],['eyes','glasses']]){
  for(const v of ownPieces()[field]||[])if(v&&v!==wearing652(slot)&&!s.objs.some(q=>q.t===slot&&q.own===p.id&&q.v===v))add652({t:slot,v,own:p.id,at:'shelf'})
 }
 for(const [k,e] of Object.entries(G.leaf363?.[p.id]?.entries||{}))if(e.loan?.print&&!print706(k))add652({t:'print706',k,own:p.id,at:me652(G.carry.wear==='none'?'pocket:0':'bag')});
 for(const t of G.places550?.spots||[])if(t.holder706&&!real651(t.holder706))t.holder706='shelf'
}
function reach706(list){
 const s=G.slots651;if(!s)return;
 const keys=new Set(list.map(key651).filter(Boolean));
 for(const t of G.places550?.spots||[])if(t.pack&&t.holder706&&keys.has(t.holder706)){
  list.push({id:'spot:'+t.id,name:bagTypes[t.pack].name+' · Contents',bin:t.bag,icon:'bag',cap:bagTypes[t.pack].space,spot:t});keys.add('spot:'+t.id)
 }
 for(const q of s.objs||[])if(q.t==='piece706'&&q.k==='look'&&q.own===p.id&&(on652(q)||keys.has(q.at))){
  const id=lining706(q);
  if(!itemCount(q.bin||{})&&!s.objs.some(v=>v.at===id)&&!s.cash[id]&&s.wallets[p.id]?.key!==id&&!Object.values(s.left).some(v=>v.key===id)&&current()?.arg?.box!==id)continue;
  list.push({id,name:pieceName706(q)+' · Pockets',icon:'shirt',coat706:q,cap:pocketCap706(q),bin:q.bin??={}})
 }
}
// Pocket positions use the very same counted stacks as a table. Small
// personal effects (cards, keys) ride alongside a stack, not in escrow.
function storePockets706(q){
 const s=store651(),K=kit651(),id=lining706(q),cells=[],bin=q.bin={},order=q.order={};
 for(const v of K.at)if(v.s.startsWith('pocket:')){
  cells.push({s:'box:'+slotNo651(v.s),k:v.k,n:v.n});bin[v.k]=(bin[v.k]||0)+v.n;G.inv[v.k]-=v.n
 }
 K.at=K.at.filter(v=>!v.s.startsWith('pocket:'));if(cells.length)s.box[id]=cells;
 for(const v of s.objs)if(v.at.startsWith(me652('pocket:'))){order[v.id]=spot652(v);v.at=id}
 if(K.phone.startsWith('pocket:')&&handUnit().data.found121<=now()){
  order.phone=K.phone;backupMobile43();handUnit().data.found121=AWAY651;s.left[G.modern.phone]={key:id,by:p.id}
 }
 if(K.wallet.startsWith('pocket:')&&wallet651()){
  order.wallet=K.wallet;const cash=inWallet651(K);s.wallets[p.id]={cash,key:id};G.cash-=cash
 }
 for(const [where,n] of Object.entries(K.loose))if(where.startsWith('pocket:')){
  order.cash=where;s.cash[id]=(s.cash[id]||0)+n;G.cash-=n;delete K.loose[where]
 }
}
function restorePockets706(q){
 const s=store651(),K=kit651(),id=lining706(q),index=k=>q.order?.[k]&&live651(q.order[k])?q.order[k]:'pocket:0';
 for(const k in q.bin)G.inv[k]=(G.inv[k]||0)+q.bin[k];
 for(const e of box651({id,coat706:q,bin:q.bin||{}}))K.at.push({...e,s:'pocket:'+slotNo651(e.s)});
 delete s.box[id];
 for(const v of s.objs)if(v.at===id)v.at=me652(index(v.id));
 for(const [device,left] of Object.entries(s.left))if(left.key===id){
  const d=G.modern.phones[device];if(!d)continue;
  d.found121=0;delete s.left[device];if(device===G.modern.phone)K.phone=index('phone');else d.place300=carried300()
 }
 const w=s.wallets[p.id];if(w?.key===id){K.wallet=index('wallet');G.cash+=w.cash;delete s.wallets[p.id]}
 if(s.cash[id]){const dest=index('cash');G.cash+=s.cash[id];K.loose[dest]=(K.loose[dest]||0)+s.cash[id];delete s.cash[id]}
}
function packDevices706(s,key){
 for(const u of units300())if(spot300(u)===carried300()){(s.port699??={})[u.id]=key;u.data.place300='rest699'}
 for(const u of spares301())if(!s.left[u.id]&&spareAt301(u)===carried300()){
  u.data.place300='shelf';u.data.found121=AWAY651;s.left[u.id]={key,by:p.id}
 }
}
function putAway706(k,t,at){
 const q=add652({t:'piece706',own:p.id,k,copy:t.id,at,bin:{}});
 if(k==='look')storePockets706(q);
 return q
}
function farWear706(f){
 for(const k of ['look','shoes']){
  const q=stored706(k,rack96()[k].find(t=>t.id===(f[itemSlot96[k]]??f[k])&&t.model===f[k]));
  if(q&&!on652(q)&&q.at!=='shelf'&&!sources550().some(m=>key651(m)===q.at))return pieceName706(q)+' is out of reach.'
 }
 return ''
}
function changed706(f){
 if(!G.slots651?.objs)return;
 for(const k of ['look','shoes']){
  const old=equipped706(k),next=rack96()[k].find(t=>t.id===(f[itemSlot96[k]]??f[k])&&t.model===f[k]);
  if(old===next)continue;
  const v=stored706(k,next);if(old&&!stored706(k,old))putAway706(k,old,v?.at||'shelf');
  if(k==='look')delete p.base706;
  if(v){if(k==='look')restorePockets706(v);drop652(v)}
 }
}
const pocketVolume706=()=>kit651().at.reduce((n,e)=>n+(e.s.startsWith('pocket:')?e.n*liters(e.k):0),0)+(G.slots651?.objs||[]).reduce((n,v)=>n+(v.at.startsWith(me652('pocket:'))?space699({q:v}):0),0)+(wallet651()&&kit651().wallet.startsWith('pocket:')?1:0)+(handUnit().data.found121<=now()&&kit651().phone.startsWith('pocket:')?1:0);
const wornSize706=(k,t)=>capacity706(k,t)+(k==='look'?pocketVolume706():0);
function wear706(o,a,dest,m,no){
 const putting=a.type==='obj',item=a.q,k=putting?item.k:a.slot,look=k==='look',old=equipped706(k),toBox=dest.startsWith('box');
 if(p.armed||swimming()||inFacility()||p.down||exchange||G.heat||p.ride||p.q.length&&!seat244())return no('Finish your activity and stop somewhere safe to change.');
 if(look&&(dialogue?.phone||ringing292()))return no('Finish using the phone first.');
 if(look&&base349())return no('Get dressed in the wardrobe before changing outfits.');
 if(putting&&item.own!==p.id)return no('This piece belongs to another resident.');
 if(!putting&&!old)return;
 const next=putting&&piece706(item);
 if(putting&&!next)return no('That copy is no longer here.');
 if(next&&look){const reason=blocked245(next);if(reason)return no(reason)}
 let at=putting?item.at:'';
 const space=old?wornSize706(k,old):0;
 if(!putting){
  if(toBox){
   if(!safe651(m)||m.coat706||m.side&&m.side!=='trunk'&&space>2)return no('Choose a larger container.');
   if(volume550(m)+space>m.cap)return no('Not enough room for the piece and its contents.');
   if(m.id==='ground')anchor699(m,o);if(m.spot)m.spot.rest699=true;at=key651(m)
  }else if(dest.startsWith('bag'))at=me652('bag');
  else if(dest.startsWith('hand:'))at=me652(dest);
  else return no('Use a hand, your bag or a nearby container.')
 }
 if(at===me652('bag')&&old&&(!live651('bag:0')||freeBag706()+(putting?pieceSize706(item):0)<space))return no('No room in your bag. Use a hand or a nearby surface.');
 if(putting&&a.box&&m&&volume550(m)-pieceSize706(item)+space>m.cap)return no('No room here for what you are wearing.');
 if(putting&&a.box&&m?.private)robbed662(m);
 if(look&&old)hangOld183(p);
 if(old)putAway706(k,old,at);
 if(putting){
  paintItem96(p.f,k,next);
  if(look){delete p.base706;restorePockets706(item);freshLook183(p);wearFeel97(p)}
  drop652(item)
 }else if(look)p.base706=true;else{p.f.shoes=bare458;delete p.f.pair96}
 kit651();o.pick='';burden652.at=-9;
 say651(o,(putting?'Wearing ':'Removed ')+a.name+(look&&old?' · Pockets stay with the outfit.':''))
}
function freeBag706(){return bagRoom651()-kit651().at.reduce((n,e)=>n+(e.s.startsWith('bag:')?liters(e.k)*e.n:0),0)}
function bagParcel706(t){return {ref:'parcel706:'+t.id,icon:'bag',name:bagTypes[t.pack].name,sub:bagSize706(t)+' L · Open to see contents',type:'parcel706',box:true,spot:t}}
function parcel706(o,ref){const key=key651(boxOf651(o)),t=G.places550?.spots.find(t=>'parcel706:'+t.id===ref&&t.pack&&key&&t.holder706===key);return t&&bagParcel706(t)}
function nearestFloor706(o){return sources550(o.car).find(m=>m.id==='ground'||m.spot&&!m.spot.name&&!m.spot.fixed&&dist(p,m.spot)<.5)}
function bagDrop706(o,m,no){
 if(!m||!safe651(m)||m.spot?.pack||m.coat706)return no('Choose the floor or a surface with room for a bag.');
 const key=holderKey706(key651(m)),size=bagFold(G.carry.wear)+bagTypes[G.carry.wear].space-freeBag706();
 if(!key&&m.id!=='ground'&&!m.spot)return no('Choose a stable surface.');
 if(key&&(m.side&&m.side!=='trunk'||volume550(m)+size>m.cap))return no('The bag and its contents won’t fit here.');
 if(ringing292()||dialogue?.phone)return no('Finish your call first.');
 const t=bagDown652();if(!t)return no('Stand up, step out and finish your activity first.');
 if(key)t.holder706=key;
 o.pick='';o.box='spot:'+t.id;say651(o,bagTypes[t.pack].name+' removed · Contents kept together.')
}
function wearAccessory706(o,a,m,no){
 const q=a.q;if(!q||!worn652[q.t])return no('Choose a wearable item.');
 if(p.ride&&abs(car()?.s||0)>1)return no('Stop safely before changing.');
 if(m?.private&&a.box)robbed662(m);
 const old=wearing652(q.t);wear652(q.t,q.v);if(old)q.v=old;else drop652(q);
 o.pick='';say651(o,'Wearing '+a.name)
}
function use706(o,a,m,no){
 if(a.type==='item'){
  if(a.box)return no('Take the item first.');
  hint651=a.ref;o.pick='';return useItem(a.k)
 }
 if(a.type==='phone'&&!a.box)return show('phone');
 if(a.type==='wallet'&&!a.box)return show('credentials');
 if(a.q?.t==='print706'&&!a.box)return openLeaf363(a.q.k,true);
 if(a.q?.t==='gun'&&!a.box){locker().choice=a.q.k;hudTimer=0;o.pick='';return say651(o,a.name+' selected.')}
 if(a.q?.t==='junk'&&!a.box&&a.q.k==='remote'){
  const tv=closestFixture(screenKeys82);if(tv)return openTV82(tv);return no('No TV in reach.')
 }
 if(a.q?.t==='junk'&&!a.box&&['cloth699','towel699'].includes(a.q.k)){
  p.bio.wet=cl(p.bio.wet-18,0,100);o.pick='';return say651(o,'Dried off.')
 }
 return no('Select an item action or choose a storage slot.')
}
// Common validation for click, drop, gear slots, and the console. Re-read
// the item and the current destination on release, not just at drag start.
function transfer706(o,a,dest,m,no){
 const t=slotType651(dest),put=t==='box',K=kit651(),q=a.q,wear=t==='wear706'||dest==='use706';
 if(t==='hand'&&a.type!=='item'&&a.type!=='fix'&&q?.t!=='furn'&&(!live651(dest)||K.at.some(e=>e.s===dest))){no('That hand is already full.');return true}
 if(put&&m?.coat706&&(a.type==='gear706'||a.type==='unit699'||q?.t==='piece706'||q?.t==='furn'||space699(a)>1)){no('Too large for a pocket.');return true}
 if(wear&&t==='wear706'){
  const slot=q?.t==='piece706'?q.k:q&&own(worn652,q.t)?q.t:['packup','bagat','parcel706'].includes(a.type)?'bag':'';
  if(dest!=='wear706:'+slot){no('That goes in a different slot.');return true}
 }
 if(a.type==='gear706'||q?.t==='piece706'&&wear){wear706(o,a,dest,m,no);return true}
 if(q&&worn652[q.t]&&wear){wearAccessory706(o,a,m,no);return true}
 if(a.type==='pack'){bagDrop706(o,put?m:nearestFloor706(o),no);return true}
 if(a.type==='parcel706'){
  if(bagUp652(a.spot)){o.pick='';say651(o,'Bag on.')}else no('Take off the current bag before wearing this one.');return true
 }
 if(wear&&!['bagat','packup'].includes(a.type)){use706(o,a,m,no);return true}
 if(put&&m?.side&&m.side!=='trunk'&&space699(a)>2){no('Use the trunk for a large item.');return true}
 if(!put&&a.type!=='item'&&a.type!=='unit699'&&!['packup','bagat','fix'].includes(a.type)&&q?.t!=='furn'){
  if(t==='bag'){
   const already=q?.at===me652('bag')||!a.box&&K[a.type]==='bag';
   if(!live651('bag:0')||!already&&space699(a)>freeBag706()){no('Make room in a bag first.');return true}
  }
  if(t==='pocket'&&(!live651(dest)||space699(a)>1)){
   no('Too big for a pocket.');return true
  }
 }
 return false
}
function actions706(o,a,m){
 const go=(name,d,disabled=false)=>btn(name,()=>move651(o,a.ref,d),'small',disabled),store=m&&safe651(m)?go(m.id==='ground'?'Put down':'Store','box'):'',hand=['hand:r','hand:l'].find(k=>live651(k)&&!kit651().at.some(t=>t.s===k)),take=hand?go('To hand',hand):'';
 const openPocket=q=>{o.box=lining706(q);o.pick='';o.result='';o.to699=true;redraw(true)};
 if(a.type==='gear706')return go('Take off',freeBag706()>=wornSize706(a.slot,a.t)?'bag':hand||'box')+store+btn('Wardrobe',()=>openLook(),'small');
 if(a.type==='pack')return go('Take off','down706')+(m&&holderKey706(key651(m))?store:'')+btn('Bags',()=>show('packs'),'small');
 if(a.type==='parcel706')return go('Put on','wear706:bag')+btn('Open bag',()=>chooseBox699(o,'spot:'+a.spot.id),'small');
 if(a.type!=='obj')return null;
 const q=a.q;
 if(q.t==='piece706')return go('Wear','wear706:'+q.k)+(q.k==='look'?btn('Pockets',()=>openPocket(q),'small'):'')+(a.box?go('Take','bag'):store)+take;
 if(q.t==='print706')return (a.box?go('Take',live651('bag:0')?'bag':'pocket:0'):go('Read','use706')+store)+take;
 if(worn652[q.t])return go('Wear','wear706:'+q.t)+(a.box?go('Take','pocket:0'):store)+take;
 if(q.t==='junk'&&!a.box&&['cloth699','towel699','remote'].includes(q.k))return go(q.k==='remote'?'Use remote':'Dry off','use706')+acts652(o,a,m);
 return null
}
function mesh706(q,y){
 if(q.t==='piece706'){
  const v=piece706(q),c=v?.colors[0]||'#617284';
  if(q.k==='shoes')for(const x of [-.069,.069]){box(x,y,0,.112,.034,.25,'#dacfc3');box(x,y+.034,0,.109,.069,.244,c);box(x,y+.1,.05,.102,.039,.126,tint(c,.75))}
  else{box(0,y,0,.31,.06,.245,v?.colors[1]||'#435068');box(0,y+.06,0,.305,.058,.24,c);box(-.105,y+.118,0,.066,.009,.235,tint(c,.75))}
 }else if(q.t==='print706'){box(0,y,0,.17,.038,.21,'#376e7f');box(.004,y+.004,0,.168,.028,.201,'#e6ddce')}
 else if(q.t==='pack706'){box(0,y,0,.29,.33,.22,'#344965');box(0,y+.02,.13,.24,.13,.09,'#526681')}
 else return false;
 return true
}
function gearDebug706(quick){
 const reset=()=>{if(G.slots651)delete G.slots651.grid707};
 return group371('Equipment & pockets','Contents move with each outfit. Use the live inventory to change or put things away.',timeFact('Clothing',esc(readWear706('look')?.name||'Base layer'))+timeFact('Shoes',esc(readWear706('shoes')?.name||'Barefoot'))+timeFact('Pockets',pocketCount651()+' L')+action371(quick('Reflow grids',reset,'bag')))
}