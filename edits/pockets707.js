// Spatial placement is metadata on the live inventory, not another source
// of items. Missing, sold, eaten or revoked entries leave no ghost tile.
const bagKey707=()=>`pack:${p.id}:${G.carry.wear}`;
const cells707=()=>store651().grid707??={};
function restore707(value){
 const out={};let total=0;
 for(const [id,items] of Object.entries(value||{}).slice(-180)){
  if(!/^(pack:|at\||car:|spot:|lining:|shelf$|person:)[\w|:@-]{0,78}$/.test(id)||!items||typeof items!=='object')continue;
  const row={};for(const [k,v] of Object.entries(items).slice(0,800)){
   if(!/^[a-z]+:[\w:@-]{1,72}$/.test(k)||!Number.isInteger(v)||Math.abs(v)>2400||!v)continue;
   row[k]=v;if(++total>5400)break
  }
  if(Object.keys(row).length)out[id]=row;if(total>5400)break
 }
 return out
}
function carryGrid707(from,to){const d=cells707();if(d[from]){d[to]=d[from];delete d[from]}else delete d[to]}
const footprint707=a=>{
 if(!a)return [1,1];
 const q=a.q;
 if(q?.t==='gun'&&long664(q.k))return [1,3];
 if(q?.t==='piece706'||a.type==='gear706')return (q?.k||a.slot)==='shoes'?[2,1]:[2,2];
 if(['parcel706','pack','bagat','fix'].includes(a.type)||q?.t==='furn')return [2,2];
 if(a.type==='unit699'&&a.icon==='desktop')return [2,2];
 if(a.type==='item'){
  const n=liters(a.k);return n>6?[3,2]:n>3?[2,2]:n>1?[2,1]:[1,1]
 }
 if(q?.t==='print706')return [2,1];
 if(q?.t==='junk'&&['umbrella','vase699'].includes(q.k))return [1,2];
 return [1,1]
};
function packEntries707(o,K,m){
 const result=[],known=new Set();
 function add(a){
  if(!a||known.has(a.ref))return;known.add(a.ref);
  const id=a.type==='item'?'stack:'+a.k+':'+slotNo651(a.ref):a.type==='phone'?'phone:'+a.id:a.type==='cash'?'owner:cash':a.type==='wallet'?'owner:wallet':'id:'+a.ref;
  const [w,h]=footprint707(a);result.push({id,a,w,h})
 }
 for(const e of (m?box651(m):K.at))if(e.s.startsWith(m?'box:':'bag:'))add({ref:e.s,k:e.k,type:'item',box:!!m,icon:icon550(e.k),name:ITEMS[e.k][0],n:e.n});
 if(m){for(const g of guests651(m))if(!['packup:'].includes(g.ref))add(read651(o,g.ref))}
 else{
  for(const name of ['phone','wallet'])if(K[name]==='bag')add(read651(o,name));
  if(K.loose.bag)add(read651(o,'cash:bag'));
  for(const q of G.slots651.objs)if(q.at===me652('bag'))add({ref:'obj:'+q.id,type:'obj',q,icon:icon652(q),name:name652(q)});
  for(const d of devices699(carried300()))add({...d,type:'unit699'})
 }
 return result
}
function rect707(r,pos,turn,board,skip=[]){
 const w=turn?r.h:r.w,h=turn?r.w:r.h,cols=board.cols;
 if(pos<0||pos%cols+w>cols||pos+(h-1)*cols+w>board.size)return;
 const cells=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const at=pos+x+y*cols,b=board.taken[at];if(b&&!skip.includes(b))return;
  cells.push(at)
 }
 return {cells,pos,turn,width:w,height:h}
}
const pos707=r=>(r.turn?-1:1)*(r.pos+1);
function saveGrid707(b){
 if(!b.id)return;
 const s=cells707();if(!b.items.length)delete s[b.id];else s[b.id]=Object.fromEntries(b.items.map(r=>[r.id,pos707(r)]));
 if(Object.keys(s).length>180)delete s[Object.keys(s)[0]]
}
function install707(r,rect,board){Object.assign(r,rect);for(const n of r.cells)board.taken[n]=r}
function board707(o,K,m){
 const id=m?key651(m):bagKey707(),side=m?'box':'bag',items=packEntries707(o,K,m),space=m?m.cap:bagTypes[G.carry.wear].space;
 const cols=space<=4?3:space<=12?4:5;
 const room=space<=4?6:space<=12?Math.ceil(space/4)*4:Math.ceil(Math.min(35,space)/5)*5;
 const b={side,cols,id,items,taken:[],size:Math.max(cols,room)},pref=cells707()[id]||{};
 const slot=o.placement707;
 const newOne=slot?.ok&&slot.side===side&&items.find(r=>!slot.keys.includes(r.id));
 // Preserve the position of each split stack across other insertions. A
 // droppable object saved in the last row may require a longer shelf.
 for(const r of items){
  const v=r===newOne?slot.value:pref[r.id];if(!v)continue;
  if(m&&Math.abs(v)>b.size&&Math.abs(v)<Math.max(60,items.length*6+15))b.size=cols*Math.ceil(Math.abs(v)/cols+1);
  const hit=rect707(r,Math.abs(v)-1,v<0,b);if(hit)install707(r,hit,b)
 }
 // Large items first. Existing legacy placements are never deleted for
 // lack of space. Auto packing can reclaim gaps left between them.
 for(const r of items.filter(r=>!r.cells).sort((a,b)=>b.w*b.h-a.w*a.h)){
  let best;for(let i=0;!best;i++){
   if(i>=b.size)b.size+=cols*Math.max(r.h,r.w);
   best=rect707(r,i,false,b)||r.w!==r.h&&rect707(r,i,true,b)
  }
  install707(r,best,b)
 }
 if(m&&space>12){const count=cols*Math.ceil((b.taken.length+Math.min(5,Math.max(0,space-b.taken.length)))/cols);b.size=Math.max(count,Math.min(b.size,space<24?15:25))}
 saveGrid707(b);return b
}
const locate707=(o,ref)=>Object.values(o.boards707||{}).map(b=>[b,b.items.find(r=>r.a.ref===ref)]).find(([,r])=>!!r)||[];
function refuse707(o,msg){o.result=msg;Sound.play('move');redraw(true)}
function cancel707(o){o.pick='';o.result='';delete o.turn707;redraw(true)}
function rotatable707(o,a){const [w,h]=footprint707(a);return w!==h}
function rotate707(o,ref){
 const [b,r]=locate707(o,ref);if(!r){o.turn707=!o.turn707;o.result=o.turn707?'Rotated · Pick a free space.':'';return redraw(true)}
 for(const pos of [r.pos,...r.cells,...Array.from({length:b.size},(_,i)=>i)]){
  const place=rect707(r,pos,!r.turn,b,[r]);if(!place)continue;
  install707(r,place,b);saveGrid707(b);o.pick=ref;o.result='Rotated';saveTimer=39;return redraw(true)
 }
 o.turn707=!r.turn;o.result='Choose a free space for the rotated item.';redraw(true)
}
function propose707(o,ref,side,index,turn,dragged=false){
 const b=o.boards707[side];if(!b)return;
 const [from,r]=locate707(o,ref),v=read651(o,ref);if(!v)return;
 const [w,h]=footprint707(v),shape=r||{w,h},same=from===b;
 const split=same&&v.type==='item'&&v.n>1&&o.batch!=='all'&&(!dragged||o.pick===ref);
 const other=b.taken[index],merge=other&&other!==r&&v.type==='item'&&other.a.k===v.k;
 if(merge)return {b,r,other,v,merge};
 if(r&&other===r&&index===r.pos)return {stay:true};
 const swap=same&&other&&other!==r;
 const drop=rect707(shape,index,turn??o.turn707??r?.turn??false,b,swap?[r,other]:same&&!split?[r]:[]);
 if(!drop)return;
 if(swap){
  const back=rect707(other,r.pos,other.turn,b,[r,other]);
  if(back&&!back.cells.some(x=>drop.cells.includes(x)))return {b,r,other,v,same,drop,back};return
 }
 return {b,r,v,drop,same:same&&!split}
}
function place707(o,ref,side,index,turn,dragged){
 const result=propose707(o,ref,side,index,turn,dragged);
 if(!result)return refuse707(o,'That space is occupied or too small.');
 if(result.stay)return cancel707(o);
 const {b,r,other,v,merge,drop,back,same}=result;
 delete o.turn707;
 if(same){
  install707(r,drop,b);if(back)install707(other,back,b);saveGrid707(b);o.pick='';return say651(o,back?'Swapped':v.name+' moved.')
 }
 if(merge)return move651(o,ref,other.a.ref);
 o.placement707={value:pos707(drop),side,keys:b.items.map(x=>x.id)};
 const at=side==='bag'?kit651().at:box651(boxOf651(o)),want=side+':'+index;
 const dest=at.some(e=>e.s===want)?free651(at,side):want;
 move651(o,ref,dest);delete o.placement707
}
const mobile707=a=>a.type==='obj'&&!['furn','notes'].includes(a.q.t)||['wallet','phone','cash','unit699','parcel706'].includes(a.type);
function route707(o,a,m){
 if(!m)return '';
 const list=sources550(o.car).filter(b=>b.id!=='bag'&&b.id!==m.id&&safe651(b));
 if(!list.length)return '';
 return select('Transfer to','',{'':'Choose nearby…',...Object.fromEntries(list.map(b=>[b.id,b.name]))},id=>{if(id)across707(o,a.ref,id)})
}
function across707(o,ref,id){
 if(!can651(o))return;
 const a=read651(o,ref),old=boxOf651(o),to=sources550(o.car).find(v=>v.id===id&&v.id!=='bag');
 if(!a||!to)return refuse707(o,'That is out of reach.');
 if(!a.box){o.box=id;return move651(o,ref,'box')}
 if(!old||old.id===id)return;
 if(a.type==='item'){
  const n=Math.min(share651(o,a.n),allowance550(old,to,a.k));if(!n)return refuse707(o,'No room there.');
  a.e.n-=n;ship550(o,'box','other699',old,to,a.k,n);o.box=id==='ground'?o.other699:id
 }else{
  const no=msg=>refuse707(o,msg),q=a.q,sz=a.spot?bagSize706(a.spot):a.vol||space699(a);
  if(!mobile707(a)||!safe651(to)||to.coat706&&(q?.t==='piece706'||a.type==='unit699'||sz>1)||to.side&&to.side!=='trunk'&&sz>2||to.coat706&&to.coat706.at===key651(old)&&a.type==='parcel706')return no('Choose a different container.');
  if(volume550(to)+sz>to.cap)return no('No room there.');
  if(old.private)robbed662(old);
  if(a.type==='parcel706'){
   if(!holderKey706(key651(to))||to.side&&to.side!=='trunk')return no('Use a shelf, trunk or stable surface.');
   a.spot.holder706=key651(to)
  }else{
   if(to.id==='ground')anchor699(to,o);if(to.spot)to.spot.rest699=true;
   const key=key651(to),was=key651(old),s=store651();
   if(q)q.at=key;
   else if(a.type==='wallet')s.wallets[p.id].key=key;
   else if(a.type==='cash'){const n=bills651(o,a.n);s.cash[was]-=n;if(!s.cash[was])delete s.cash[was];s.cash[key]=(s.cash[key]||0)+n}
   else if(a.type==='phone')s.left[a.id].key=key;
   else if(a.type==='unit699'){
    if(a.icon==='desktop'){a.u.data.place300='rest699';(s.port699??={})[a.u.id]=key}
    else{a.u.data.found121=AWAY651;s.left[a.u.id]={key,by:p.id}}
   }
  }
  o.box=to.id
 }
 o.pick='';o.to699=true;say651(o,a.name+' → '+to.name)
}
function restrict707(o,a,dest,m,no){
 const t=slotType651(dest),reject=msg=>{no(msg);return true};
 if(t==='hand'&&a.q?.t==='furn'&&['hand:l','hand:r'].some(h=>held706(h)||kit651().at.some(e=>e.s===h)))return reject('Empty both hands before lifting.');
 if(dest==='use706'&&a.box&&a.type==='item')return reject('Take the item first.');
 if(a.type==='unit699'&&!dest.startsWith('box')&&!dest.startsWith('bag'))return reject('Choose a bag or another container.');
 if(t==='box'&&m?.coat706&&a.type==='item'&&liters(a.k)>1)return reject('Too large for a pocket.');
 if(t==='pocket'&&a.type==='obj'&&space699(a)&&!['furn','notes'].includes(a.q.t)&&G.slots651.objs.some(q=>q!==a.q&&q.at===me652(dest)&&space699({q})))return reject('Use a different pocket.');
 if(a.q?.t==='piece706'&&a.q.k==='look'&&['box','hand','bag'].includes(t)&&a.box&&m?.coat706===a.q)return reject('Choose another container.');
 if(t==='hand'&&a.type==='obj'&&a.q.at===me652(dest))return reject('Already in that hand.');
 return false
}