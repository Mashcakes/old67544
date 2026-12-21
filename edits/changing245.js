// One house set per person, not an infinite supply of fresh outfits. Leave
// the folded set in the linen closet until it is actually put on.
const canDress245=()=>inHome70()&&!inBay212()||!!(L[p.lot]?.dorm&&holdsKey(p.lot))||L[p.lot]?.template==='laundry'&&serviceOpen(L[p.lot]);
function houseSet245(){
 const b=rack96(),item=b.look.find(t=>t.id===robe245);
 if(item||b.look.length>=310||!inHome70()&&!L[p.lot]?.dorm)return item;
 return {id:robe245,model:robe245,size110:targetSize110(p.f),colors:['#426e72','#293d4d','#e8dbbe'],condition:100,material:0,trim:0,quality:65,label:'',source:'owned'}
}
const blocked245=t=>!t?'Not in the closet':damp183(washPiece79(p,t.id))?pieceLabel79(washPiece79(p,t.id)):t.condition<30?'Needs mending':t.size110<targetSize110(p.f)-1?'Too small':'';
const fit245=id=>piece97(p,id)||(id===robe245?houseSet245():null);
const loose245=()=>!p.ride&&!G.heat&&!inFacility()&&!p.armed&&!G.surrender&&!p.ward&&canDress245();
function layersLink245(bath=null){
 return btn(bath?'Lay out clothes for afterward':'Change clothes',()=>show('layers245',{bath}),'fill',!!p.q.length||!loose245()||!!bath&&bath.condition<=0,'shirt')
}
function putOn245(id){
 const t=fit245(id),old=worn96(p);if(old===id)return;
 const issue=blocked245(t);if(!loose245()||issue)return toast(issue||'Your clothes are back in the closet.');
 const next=clone(p.f);paintItem96(next,'look',t);
 const space=bagLimit(G.carry.wear,next);
 if(!atShelf()&&space<bagLimit()&&space<usedSpace(G.inv))return toast('Free up space in your bag before changing.');
 if(!piece97(p,id)){
  if(!wearingOwned('look',robe245))ownPieces().look.push(robe245);
  rack96().look.push(t)
 }
 hangOld183(p);paintItem96(p.f,'look',t);
 if(atShelf()&&usedSpace(G.inv)>space)lighten(space);
 wearFeel97(p);freshLook183(p);saveTimer=38;
 const used=washPiece79(p,old),reworn=worn79(washPiece79(p,id));
 const where=damp183(used)?'Damp clothes on the rack':worn79(used)?'Worn clothes in the hamper':'Previous outfit folded';
 banner(t.label||wardrobe[t.model][0],where+(reworn?' · Reworn':'')+(p.f.look===robe245?' · Outfits & laundry to change back':''),2440)
}
function change245(o,id){
 const t=fit245(id),issue=blocked245(t);
 if(!loose245()||p.q.length||issue)return toast(issue||'Finish your current activity first.');
 if(o.bath){
  const idx=roomFurniture().indexOf(o.bath);if(idx<0||o.bath.condition<=0)return back();
  return queueFurn(idx,'use',{out245:id,robe245:id===robe245?t:undefined})
 }
 const at=closestFixture(['mirror','fit','vanity','bed','bed2','washer','sink']),subject=p,from=worn96(p);
 if(from===id)return back();
 const next=clone(p.f);paintItem96(next,'look',t);
 perform('styleUp','Change clothes',5/60,0,()=>{
  if(p!==subject||worn96(p)!==from||!loose245())return;
  putOn245(id);advance(5/60)
 },at);
 if(p.q[0]?.kind==='styleUp')p.q[0].changing=next
}
V.layers245=o=>{
 const wear=worn96(p),b=rack96(),old=piece97(p,wear),robe=houseSet245(),list=b.look.filter(t=>t.id!==wear&&t!==robe);
 const clear=t=>!blocked245(t)&&!worn79(washPiece79(p,t.id)),fresh=list.filter(clear),dirty=washPiece79(p,wear);
 list.sort((a,b)=>Number(clear(b))-Number(clear(a))||Number(!!blocked245(a))-Number(!!blocked245(b)));
 const warn=!fresh.length&&wear!==robe245,where=damp183(dirty)||p.bio.wet>.5?'Drying rack':worn79(dirty)?'Hamper':'Folded away';
 const title=t=>t.label||wardrobe[t.model][0];
 const top=`<div class="wear184 dressing245"><div class="row184">${old?garment184(old):''}<span><small>WEARING · ${esc(pieceLabel79(dirty))}</small><strong>${esc(linenName96(wear))}</strong><small>${pieceGuide183(wear)}</small></span></div><div class="move245">${ic('shirt',15)} After changing ${ic('right',13)} <b>${where}</b></div></div>`;
 const row=t=>{
  const x=washPiece79(p,t.id),issue=blocked245(t),stored=t===robe&&!piece97(p,t.id);
  const state=issue||pieceLabel79(x),ready=!issue&&!worn79(x),name=title(t);
  const line=stored?'One set in your linen closet':layer182(p,t.id).name+' · '+sizes110[t.size110]+' · '+t.condition+'%';
  return `<button class="layer245${t===robe?' house245':''}" ${action(()=>change245(o,t.id))} ${!!issue||p.q.length||!loose245()?'disabled':''} aria-label="${o.bath?'Lay out':worn79(x)?'Rewear':'Wear'} ${esc(name)}">${garment184(t)}<span><strong>${esc(name)}</strong><small>${line}</small></span><em class="${ready?'good':'gold'}">${esc(state)}${!issue?ic('right',13):''}</em></button>`
 };
 const note=warn?'<p class="gold">No clean, dry outfit is ready. '+(robe&&!blocked245(robe)?'Use your robe while you wash a load, or rewear something dry.':'Rewear a dry outfit or check your laundry.')+'</p>':'';
 const kit=robe&&wear!==robe245?`<h3>Loungewear</h3>${row(robe)}`:'';
 const body=top+(o.bath?'<p>Pick what to wear after drying off. Your other clothes stay here until then.</p>':'')+note+kit+`<div class="between"><h3>Everyday outfits</h3><small>${fresh.length} fresh</small></div><div class="rail245">${list.map(row).join('')||'<small>No spare outfits in the closet.</small>'}</div>`;
 const end=o.bath?btn('Rewear current outfit',()=>queueFurn(roomFurniture().indexOf(o.bath)),'primary grow',!!p.q.length):btn('Outfits & laundry',()=>{if(ui.at(-2)?.id==='linen79')back();else show('linen79')},'primary grow',false,'rain');
 return panel(o.bath?'Lay out clothes':'Change clothes',esc(p.f.name)+' · '+(o.bath?objectName(o.bath):'5 min'),body,btn('Back',back,'grow')+end,'narrow layers245','shirt')
};