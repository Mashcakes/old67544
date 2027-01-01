function upper714(f,loading){
 if(!f||f.prop||f.bare217||!['sink','stove','washer','fridge'].includes(f.k))return false;
 // A stored appliance may not have a facing while it's off the floor.
 if(loading)return backed217(f)||!!f.bins550?.[2];
 return !!(backed217(f)&&(p.lot===homeId()||residential186()||f.k==='sink'&&glass329(f))||f.bins550?.[2]&&itemCount(f.bins550[2]))
}
const upperName714=f=>f.k==='sink'&&glass329(f)?'Mirror cabinet':'Upper cupboard';
const compartment714=(f,i)=>i===2?upperName714(f):i===1?'Surface':closet711(f)?'Wardrobe':f.prop==='lockers'?'Locker':({desk:'Drawer',sink:'Cabinet',shelf:'Shelves',fridge:'Inside',vanity:'Drawer',bed:'Under bed',bed2:'Under bed'})[f.k]||'Storage';
const address714=(lot,f,i)=>['at',lot,f.k,f.i,f.j,i].join('|');
const secured714=(f,i)=>!!G?.slots651?.locks714?.includes(address714(p.lot,f,i));
const sealedFixture714=f=>!!f&&[0,2].some(i=>secured714(f,i));
function occupied714(f,i){
 const addr=address714(p.lot,f,i),s=G.slots651;
 return !!(secured714(f,i)||itemCount(f.bins550?.[i]||{})||s&&(s.objs?.some(q=>q.at===addr)||s.cash?.[addr]||Object.values(s.left||{}).some(q=>q.key===addr)||Object.values(s.wallets||{}).some(q=>q.key===addr)||Object.values(s.port699||{}).includes(addr))||G.places550?.spots.some(q=>q.holder706===addr))
}
// A drawer is not the surface above it. Only keyed storage can be locked;
// an unlocked cabinet and its contents stay as-is until someone locks it.
const opened714=new WeakMap();
function privateLock714(f,i){
 return !i&&G.access?.forced&&!mineLot652(p.lot)&&(f.prop==='lockers'||L[p.lot]?.private&&f.k==='desk'&&!f.prop)
}
function locked714(f,i){
 if(i===1||!f)return false;
 if(secured714(f,i))return true;
 if(!privateLock714(f,i))return false;
 const v=opened714.get(f);return !v||v.who!==p||v.visit!==G.access
}
function locksNear714(){
 if(!p.lot||!loose550()||!G.slots651?.locks714?.length&&!G.access?.forced)return [];
 const rows=[];
 roomFurniture().forEach((f,n)=>{if(nearPiece550(f))for(const i of [0,2])if(locked714(f,i)&&capacities550(f)[i])rows.push({n,f,i})});
 return rows
}
function unlock714(f,i){
 const lot=p.lot,check=()=>p.lot===lot&&loose550()&&roomFurniture().includes(f)&&nearPiece550(f)&&!!capacities550(f)[i]&&locked714(f,i);
 if(!check())return toast('Move closer to the lock.');
 const mine=secured714(f,i),keyed=mine&&has652('home');
 const open=ok=>{
  if(!check())return;
  if(!ok){if(!mine)report714('Tampering');return}
  if(mine){const s=store651();s.locks714=s.locks714.filter(key=>key!==address714(lot,f,i))}
  else opened714.set(f,{who:p,visit:G.access});
  saveTimer=39;Sound.play('select');const box='piece:'+roomFurniture().indexOf(f)+':'+i;
  if(current()?.id==='bag')return chooseBox699(current().arg,box);
  show('bag',{box,page707:'box'})
 };
 if(keyed)return open(true);
 if(p.armed||p.q.length&&!seat244())return toast('Free your hands first.');
 const title=compartment714(f,i)+(mine?' · No key':' · Illegal');
 confirmBox(title,(mine?'You don’t have your home keys.':'This belongs to another resident.')+' Match three pulses to try opening it.'+(mine?'':' Someone may report you.'),()=>challenge713(title,check,open),'Attempt bypass')
}
function lockedRows714(){
 return locksNear714().map(({f,i})=>`<div class="paths713"><button type="button" ${action(()=>unlock714(f,i))}>${ic('key',16)}<b>${esc(compartment714(f,i))} · ${String.fromCharCode(65+f.i)}${f.j+1}</b><span>${secured714(f,i)&&has652('home')?'Unlock':'Locked'}</span>${ic('right',14)}</button></div>`).join('')
}
function secureButton714(m){
 const f=m.f;if(!f||p.lot!==homeId()||m.kind===1||m.kind===0&&!['desk','vanity','mirror'].includes(f.k)||!has652('home'))return '';
 return btn('Lock with home keys',()=>{
  const o=current()?.arg;if(!can651(o)||boxOf651(o)?.f!==f||!has652('home')||p.lot!==homeId())return;
  const s=store651(),k=key651(m);if(!(s.locks714??=[]).includes(k))s.locks714.push(k);
  o.pick='';say651(o,compartment714(f,m.kind)+' locked.')
 },'small',false,'key')
}
function debug714(){
 const locks=locksNear714(),key=find652('home');
 return group371('Locks & access',key?'Home keys · '+esc(whereIs652(key)):'No home keys',timeFact('Secured at home',String(G.slots651?.locks714?.length||0))+timeFact('Locked within reach',String(locks.length))+action371(btn('Check nearby storage',()=>show('bag',{page707:'box'}),'small',inFacility(),'bag'),btn('Try home door',()=>enterLot(homeId()),'small',!atEntry714(homeLot()),'key')))
}
