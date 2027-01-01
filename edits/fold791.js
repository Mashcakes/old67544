const packed791=(q,n)=>q.folded790?n/2:n;
const foldable790=q=>careID790(q)!=null&&(!layer727(q)||!['belt','head'].includes(cuts727[q.k].slot)&&cuts727[q.k].fiber!=='leather');
const record791=q=>careID790(q)==null?null:washPiece79(G.people[q.own],careID790(q));
const heldByWasher791=q=>!!record791(q)?.busy184;
const fabricBulk791=q=>layer727(q)?cuts727[q.k].space:capacity706(q.k,piece706(q));
function canFold791(q){
 if(!foldable790(q)||q.folded790||q.own!==p.id||worn727(q)||fullLining790(q))return false;
 const t=record791(q);return !damp183(t)&&!worn79(t)
}
function foldOne790(q){
 if(!canFold791(q))return 0;
 q.folded790=true;return fabricBulk791(q)/2
}
function fold791(o,items,fromBag=false){
 if(p.q.length||p.ward||p.down||G.heat||exchange||G.surrender)return toast('Finish your current activity first.');
 const near=sources550(),s=things652();let n=0,saved=0;
 for(const q of items){
  if(!q||!s.objs.includes(q)||!handy790(q,near))continue;
  const amount=foldOne790(q);if(!amount)continue;
  n++;saved+=amount
 }
 if(!n)return toast('Choose clean, dry clothes with empty pockets.');
 const message='Folded '+n+(n===1?' piece':' pieces')+' · '+saved+' L freed';
 if(fromBag){
  if(n>1&&wardrobe711(boxOf651(o)))delete cells707()[key651(boxOf651(o))];
  o.pick='';return say651(o,message)
 }
 saveTimer=39;useHands('packUp',1.6);o.pick=[];o.fold791=message;redraw(true)
}
function unfold791(o,q,fromBag=false){
 if(!q?.folded790||q.own!==p.id||!things652().objs.includes(q)||heldByWasher791(q))return;
 const delta=fabricBulk791(q)/2,source=sources550().find(m=>m.id!=='bag'&&at699(q,m));
 const carried=on652(q),slot=carried&&spot652(q);
 if(!carried&&(!source||source.private))return clothesGrid791(q);
 if(source&&surface779(source))return toast('Move the folded piece off the surface first.');
 if(slot==='bag'&&freeBag706()<delta||slot&&slot.startsWith('pocket:')&&delta*2>1||source&&(source.coat706||volume550(source)+delta>source.cap||source.side&&source.side!=='trunk'&&delta*2>2))return toast('Make more space or move the piece to a free hand first.');
 delete q.folded790;
 if(fromBag)return say651(o,'Unfolded · '+delta+' L more space used');
 saveTimer=39;o.fold791='';redraw(true)
}
function status791(q){
 const s=record791(q);return [pieceLabel79(s),q.folded790?'Folded':'',s?.odor183>1?Math.round(s.odor183)+'% odor':''].filter(Boolean).join(' · ')
}
function laundryButton791(){
 const n=Object.values(linen79(p).pieces).filter(worn79).length,load=load184(p);
 return `<button type="button" class="stack727 wash791" ${action(()=>show('linen79'))}>${ic('rain',16)} Laundry <small>${load?phase184(load):n?n+' to wash':'Clothing care'}</small>${ic('right',14)}</button>`
}
function foldRow791(o,m){
 const items=things652().objs.filter(q=>q.at===key651(m)&&q.own===p.id&&foldable790(q)),ready=items.filter(canFold791);
 const sum=items.reduce((n,q)=>n+(q.folded790?fabricBulk791(q)/2:0),0);
 return items.length?`<div class="foldRow791"><span>${sum?sum+' L saved by folding':'Fold to free space'}</span>${ready.length?btn('Fold clean · '+ready.length,()=>fold791(o,ready,true),'small',!!p.q.length):''}</div>`:''
}
function careActions791(o,a,m){
 const q=a.q,id=a.type==='gear706'&&a.slot==='look'?a.t.id:careID790(q);
 if(id==null||q&&q.own!==p.id)return '';
 const worn=isOn790(p,id),busy=heldByWasher791(q);
 let b=btn('Laundry',()=>show('linen79',{pick:busy||worn?[]:[id],on791:worn?id:undefined}),'small',false,'rain');
 if(!worn&&!busy&&!m?.private&&q){
  if(q.folded790)b+=btn('Unfold',()=>unfold791(o,q,true),'small');
  else if(canFold791(q))b+=btn('Fold',()=>fold791(o,[q],true),'small',!!p.q.length)
 }
 return b
}
function corner791(a){
 const q=a.q,id=a.type==='gear706'&&a.slot==='look'?a.t?.id:careID790(q);if(id==null)return '';
 const t=washPiece79(q?G.people[q.own]:p,id),mark=t?.busy184?'clock':damp183(t)?'water':worn79(t)?'rain':q?.folded790?'fold':'';
 if(!mark)return '';
 const label=mark==='fold'?'Folded':pieceLabel79(t);
 return `<span class="mark791 ${mark}" role="img" aria-label="${esc(label)}" title="${esc(label)}">${mark==='fold'?'<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="3" width="12" height="4" rx="1.5"/><rect x="2" y="9" width="12" height="4" rx="1.5"/></svg>':ic(mark,12)}</span>`
}
