// Keep the first home's spare garments in a real, reachable wardrobe. When
// that fixture is removed, normal recovery sends them to the home shelves.
const closet711=f=>f?.k==='mirror'&&!f.prop;
const wardrobe711=m=>m?.kind===0&&closet711(m.f);
const closetHere711=()=>p.lot&&roomFurniture().filter(closet711).sort((a,b)=>dist(furnPos(a),p)-dist(furnPos(b),p))[0];
function shelve711(size){
 const f=G.room?.fs.find(closet711);if(!f)return 'shelf';
 const at=['at',homeId(),f.k,f.i,f.j,0].join('|');
 const used=contents706(at,f.bins550?.[0])+things652().objs.reduce((n,q)=>n+(q.t==='piece706'&&q.at===at?pieceSize706(q):0),0);
 return used+size<=capacities550(f,true)[0]?at:'shelf'
}
function closetStock711(s,rack){
 const seen=s.closet711??=[];
 if(!seen.includes(p.id)){
  // One-time upgrade only. Never rearrange anything placed on a surface or
  // in a vehicle, and never move a copy back after it has been put away.
  for(const q of s.objs)if(q.own===p.id&&q.at==='shelf'&&(q.t==='piece706'||own(worn652,q.t)))q.at=shelve711(space699({q}));
  seen.push(p.id)
 }
 if(p.lot===homeId()&&!rack.look.some(t=>t.id===robe245)){
  const robe=houseSet245();if(robe){rack.look.push(robe);if(!wearingOwned('look',robe245))ownPieces().look.push(robe245)}
 }
}
function closetVisit711(f){
 if(!f||!roomFurniture().includes(f))return;
 if(!nearPiece550(f)){
  if(p.q.length)return toast('Stand up to walk to the wardrobe.');
  return visit550(f,0)
 }
 const box='piece:'+roomFurniture().indexOf(f)+':0';
 if(current()?.id==='bag')return chooseBox699(current().arg,box);
 show('bag',{box})
}
function dressGrid711(t=null,bath=null){
 if(!p||!G||inFacility())return;
 ensure652();stock706();const list=sources550(),q=t&&stored706('look',t);
 const at=q&&list.find(m=>key651(m)===q.at),closet=list.find(wardrobe711),f=closetHere711();
 if(!bath&&f&&!p.q.length&&!closet&&(!t||q?.at===['at',p.lot,f.k,f.i,f.j,0].join('|')))return closetVisit711(f);
 if(q&&!at&&!on652(q))return toast('That piece is not within reach.');
 const m=at||closet,gear=q&&on652(q),o={box:m?.id,bath711:bath,pick:q?'obj:'+q.id:'',page707:gear?spot652(q)==='bag'?'bag':'gear':m?'box':'gear'};
 if(bath)o.result='Select an outfit to lay out after your bath.';
 if(current()?.id==='bag'){Object.assign(current().arg,o);redraw(true)}else show('bag',o)
}
function findWear711(o,slot){
 const list=sources550(o.car).slice(1),match=q=>q.own===p.id&&(q.t==='piece706'&&(!slot||q.k===slot)||own(worn652,q.t)&&(!slot||slot===q.t));
 const objs=things652().objs.filter(match);
 const near=list.find(m=>slot==='bag'?m.spot?.pack||storedAt652(m).length:objs.some(q=>at699(q,m)));
 if(near)return chooseBox699(o,near.id);
 const carried=objs.find(on652);if(carried){o.page707=spot652(carried)==='bag'?'bag':'gear';return choose707(o,'obj:'+carried.id)}
 const f=closetHere711();if(f&&slot!=='bag'&&p.lot===homeId()&&!nearPiece550(f))return closetVisit711(f);
 refuse707(o,'Select an item, then tap a matching slot. You can also drag it onto your character.')
}
function putInCloset711(o,a,m){
 const closet=sources550(o.car).find(wardrobe711);
 return closet&&closet.id!==m?.id?btn('Put in wardrobe',()=>across707(o,a.ref,closet.id),'small',false,'shirt'):''
}
function closetActions711(o,m){
 const n=guests651(m).length;
 return `<small>${n} ${n===1?'item':'items'} · Select or drag to wear</small>`+btn('Laundry',()=>show('linen79'),'small',!inHome70(),'rain')
}
