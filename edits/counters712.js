// A sale creates a copy at payment time, never while sampling colors. Worn
// garments are packed at the counter, not teleported back to the apartment.
const slot712={jewel:'neck',wrist:'wrist',glasses:'eyes'},finishKey712={neck:'jewel166',wrist:'wrist166',eyes:'rims166'};
function finishPreview712(f){
 // Keep color inputs bound to the preview; only sell finishes on new pieces.
 const v=Object.create(f);
 for(const [k,t] of Object.entries(slot712)){
  if(wearingPiece(f,k)===wearingPiece(p.f,k)){
   if(k==='glasses'){v.frames=0;v.shades=false}else v[k]=0
  }
  const key=finishKey712[t];Object.defineProperty(v,key,{get:()=>f[key],set:x=>{f[key]=x}})
 }
 return v
}
function order712(f,o,spare=false){
 const lines=[];
 for(const k in styleGoods){
  const i=wearingPiece(f,k),copy=!!colorSlots96[k];
  if((spare||o.swimShop)&&k!=='look'||k==='shoes'&&i===bare458)continue;
  if(!copy&&(!i||i===wearingPiece(p.f,k)||wearingOwned(k,i)))continue;
  const original=copy&&equipped706(k);
  if(!spare&&original&&sameColor96(original,f,k))continue;
  if(k==='look'&&p.base706&&!spare&&f.look===p.f.look&&!o.swimShop&&!o.try712&&sameColor96(match96(p.f,'look')||{model:-1},f,'look'))continue;
  const v=styleGoods[k][i];if(!v||o.swimShop&&!wetClothes(f))continue;
  lines.push({k,i,name:v[0]+(k==='look'?' · '+sizes110[f.wear110??targetSize110(f)] :''),price:v[1]})
 }
 return {lines,total:lines.reduce((n,x)=>n+x.price,0)}
}
function packPlan712(plan,wear,f){
 const K=kit651(),where={},hands=['hand:r','hand:l'].filter(d=>live651(d)&&!K.at.some(v=>v.s===d));
 let free=Math.max(0,freeBag706());const needs=[];
 for(const {k,i} of plan.lines){
  const copy=!!colorSlots96[k],old=copy?equipped706(k):wearing652(slot712[k]);
  if(copy&&rack96()[k].length>=310)return {why:'No space for another copy.'};
  if(wear&&k==='look'){
   if((f.wear110??targetSize110(f))<targetSize110(f)-1)return {why:'This size won’t fasten.'};
   if(K.at.filter(e=>e.s.startsWith('pocket:')).length>pocketSize(f))return {why:'Empty a pocket before changing.'}
  }
  if(wear&&!old)continue;
  needs.push([k,copy?capacity706(k,wear?old:{model:i}):1])
 }
 // Put awkward pieces in a hand when a smaller article can still fit the bag.
 for(const [k,size] of needs.sort((a,b)=>a[1]-b[1])){
  if(size<=free){where[k]='bag';free-=size}
  else if(hands.length)where[k]=hands.shift();
  else return {why:'Free a hand or make room in your bag.'}
 }
 const slots=[...new Set(Object.values(where))].map(slotName651);
 return {where,info:slots.length?slots.join(' · '):'Worn'}
}
function pay712(f,lines,where,wear){
 const b=rack96();
 for(const {k,i} of lines){
  const slot=slot712[k],held=where[k]&&me652(where[k]);
  if(!wearingOwned(k,i))ownPieces()[k].push(i);
  if(slot){
   const finish=finishKey712[slot],prior=wearing652(slot);
   if(!wear||prior)add652({t:slot,v:wear?prior:i,finish712:(wear?p.f:f)[finish]||'',at:held,own:p.id});
   if(wear){wear652(slot,i);p.f[finish]=f[finish]||''}
   continue
  }
  const old=equipped706(k),id=b[k].some(v=>v.id===i)?b.next++:i,t=tagPiece96(f,k,id,'store');
  b[k].push(t);
  if(!wear||old)add652({t:'piece706',k,copy:wear?old.id:t.id,at:held,own:p.id,bin:{}});
  if(!wear)continue;
  // At checkout you explicitly move the pocket contents across. Removing a
  // garment directly in Inventory still stores everything in its own lining.
  if(k==='look'){if(old)hangOld183(p);delete p.base706;foldBack349()}
  paintItem96(p.f,k,t);
  if(k==='look'){freshLook183(p);wearFeel97(p)}
 }
 seen652=null;ensure652();kit651();burden652.at=-9;saveTimer=39;hudTimer=0
}
function checkout712(o,wear,spare=false){
 const shop=L[p.lot],who=p,f=clone(editModel),plan=order712(f,o,spare),h=(wear?5:3)/60;
 const ready=()=>p===who&&p.lot===o.store712&&plan.lines.length&&!p.armed&&!p.down&&!swimming()&&floorReady(shop,h)&&purse607()>=plan.total&&!styleVenue({newItems:plan.lines})&&JSON.stringify(order712(f,o,spare))===JSON.stringify(plan);
 if(!ready())return toast('Check the total, opening hours and your activity.');
 const issue=packPlan712(plan,wear,f).why;if(issue)return toast(issue);
 const booth=wear&&shop.template==='outfit',fixture=booth?available581(o.booth581):closestFixture(wear?['fit','mirror']:['till','counter','fit']);
 if(booth&&!fixture)return toast('No free fitting room with a clear entrance.');
 guardTime(h,()=>{
  if(!ready())return;
  perform(wear?'styleUp':'packUp',wear?'Try on & purchase':'Wrap purchase',h,0,()=>{
   const bag=packPlan712(plan,wear,f);
   if(!ready()||bag.why)return toast(bag.why||'Purchase canceled. Nothing charged.');
   if(!spend(plan.total,'Clothing · '+shop.n))return;
   pay712(f,plan.lines,bag.where,wear);advance(h);saveTimer=39;
   banner(shop.n,(wear?'Wearing new pieces':'Packed')+' · '+bag.info+' · '+money(plan.total))
  },fixture);
  if(wear&&p.q[0]?.kind==='styleUp')setChange336(p.q[0],f)
 })
}
function changeLook(){
 const o=current()?.arg;if(current()?.id!=='look'||!o)return;
 if(!o.salon712)return checkout712(o,true);
 const who=p,shop=L[p.lot],f=clone(editModel),service=service241(f);if(!service)return;
 const h=service.mins/60,place=closestFixture(['stylist','vanity']);
 const ready=()=>p===who&&p.lot===o.store712&&salonOpen96()&&floorReady(shop,h)&&!p.armed&&service241(f)?.fee===service.fee&&purse607()>=service.fee;
 if(!place||!ready())return toast('Check your balance, chair and closing time.');
 guardTime(h,()=>{
  perform('vanity',service.label,h,0,()=>{
   if(!ready()||!spend(service.fee,'Styling · '+shop.n))return;
   if(p.f.beard!==f.beard)p.f.shadow=f.beard?100:0;
   for(const k of ['hair','beard','streak'])p.f[k]=f[k];p.f.pal.hair=f.pal.hair;p.f.scalp241={...service.state};
   advance(h);saveTimer=39;toast(service.label+' · '+money(service.fee),'var(--green)')
  },place)
 })
}
