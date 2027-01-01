// Numeric IDs are tailored copies. L: points at a single real inventory
// object, not a style code (two identical pairs of socks have separate wear).
const isLayer790=k=>typeof k==='string'&&k.startsWith('L:');
const careID790=q=>layer727(q)?'L:'+q.id:q?.t==='piece706'&&q.k==='look'?q.copy:null;
const layerObj790=(a,k,g=G)=>g?.slots651?.objs?.find(q=>q.id===k.slice(2)&&q.own===a.id&&layer727(q));
const hasPiece790=(a,k)=>isLayer790(k)?layerObj790(a,k):Number.isInteger(k)&&piece97(a,k);
const object790=(a,k)=>G.slots651?.objs?.find(q=>q.own===a.id&&careID790(q)===k);
const isOn790=(a,k)=>isLayer790(k)?worn727(layerObj790(a,k)):!a.base706&&+k===worn96(a);
const stack790=a=>[...(a.base706?[]:[worn96(a)]),...Object.values(equipped727(a)).map(careID790)];
const contact790={underwear:1.52,socks:1.48,baseTop:1.31,tights:1.14,top:1,bottom:.72,mid:.52,coat:.29,head:.48,gloves:.65,scarf:.48,belt:.12};
function colors790(a,k){
 if(!isLayer790(k))return piece97(a,+k)?.colors;
 const q=layerObj790(a,k);return q?[q.c,tint(q.c,.73),tint(q.c,1.1)]:null
}
function fiber790(q){
 const {fiber:fabric,slot,space,warmth}=cuts727[q.k],d=fibers182[fabric];
 const kg=({head:.11,scarf:.12,gloves:.09,coat:.72,mid:.41,top:.19,belt:.13,bottom:.38,socks:.065,baseTop:.09,underwear:.07,tights:.16})[slot]*(fabric==='denim'?1.5:fabric==='leather'?1.3:fabric==='silk'?.64:1);
 const hand=['wool','silk','leather'].includes(fabric)||['head','belt'].includes(slot);
 const care=fabric==='leather'?'Wipe clean · air dry':hand&&!['silk','wool'].includes(fabric)?'Hand wash · air dry':d[5];
 return {fabric,kg,hand,name:fabric==='leather'?'Leather':d[0],care,odor:d[3],uptake:d[2],speed:d[1]*(space===1?1.29:space>2?.82:1),warmth,delicate:hand||['rayon','shell'].includes(fabric)}
}
function loadSize790(ids,a=p){
 return ids.reduce((n,k)=>{const q=isLayer790(k)&&layerObj790(a,k);return n+(q?[0,.25,.5,1,1][cuts727[q.k].space]||1:1)},0)
}
function soilStack790(a){
 let worst=a.base706?0:soilLevel183(washPiece79(a,worn96(a)));
 for(const q of Object.values(equipped727(a)))worst=Math.max(worst,soilLevel183(washPiece79(a,careID790(q))));
 return worst
}
function saturation790(a,q){
 const d=cuts727[q.k],wet=a.bio.wet,outer=equipped727(a).coat;
 const shield=outer&&outer!==q&&cuts727[outer.k].fiber==='shell'&&wet<72?.52:1;
 return cl(wet*(d.fiber==='shell'?.32:fibers182[d.fiber][2])*shield,0,100)
}
const moisture790=(a,q)=>Math.max(q.wet790||0,saturation790(a,q));
// A dry change of outfit cannot instantly dry the layers left underneath.
function dampLayers790(a,layers,h){
 for(const slot in layers){
  const q=layers[slot];if(!q.wet790&&a.bio.wet<.5)continue;
  const wet=Math.max(saturation790(a,q),(q.wet790||0)-h*22*fibers182[cuts727[q.k].fiber][1]);
  if(wet>.5)q.wet790=wet;else delete q.wet790
 }
}
function unwear790(q){
 const wet=moisture790(p,q);delete q.wet790;
 if(wet>.5)hang183(p,careID790(q),wet,'rack',wet>15)
}
// Inventory locations are retained while the machine reserves the piece.
// Nothing in its pockets can be charged, transferred, or washed along with it.
function fullLining790(q){
 if(!q||q.k!=='look'&&!pockets727(q))return false;
 const at=lining706(q),s=things652();
 return itemCount(q.bin||{})>0||!!s.cash[at]||s.objs.some(v=>v.at===at)||[...Object.values(s.left),...Object.values(s.wallets)].some(v=>v.key===at)
}
function handy790(q,near){
 if(!q||q.own!==p.id)return false;
 if(on652(q))return true;
 if(residing246(p.lot)){
  if(q.at==='shelf')return true;
  const [kind,id,k,i,j,b]=q.at.split('|');
  if(kind==='at'&&residing246(id)&&k==='mirror'&&b==='0'){
   const f=roomFurniture(id).find(v=>closet711(v)&&v.i===+i&&v.j===+j);
   if(f&&!G.slots651.locks714?.includes(q.at))return true
  }
 }
 return (near||sources550()).some(m=>!m.private&&m.id!=='bag'&&at699(q,m))
}
function checkCare790(ids,mode,transfer,committing=false){
 if(transfer)return '';
 let near;
 for(const k of ids){
  if(!hasPiece790(p,k))return 'Clothing not found';
  if(isOn790(p,k)){
   if(mode==='soak'&&!isLayer790(k))continue;
   return 'Take this piece off first'
  }
  const q=object790(p,k);
  if(!q||!committing&&!handy790(q,near??=sources550()))return 'Bring these clothes with you in Inventory';
  if(washPiece79(p,k)?.busy184)return 'Unload first';
  if(fullLining790(q))return 'Empty the pockets first';
  if(q.folded790)return 'Unfold before washing';
  if(layer727(q)&&fiber790(q).hand&&mode!=='hand'&&mode!=='soak')return cuts727[q.k].fiber==='leather'?'Wipe clean at a sink':'Hand wash at a sink';
  if(layer727(q)&&cuts727[q.k].fiber==='leather'&&ids.length>1)return 'Wipe leather separately'
 }
 return ''
}
