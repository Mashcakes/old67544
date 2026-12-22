const controls380=f=>['desk','bench','arcade','vanity','mirror','stove','piano','fridge'].includes(f.k);
function restricted380(f){return !!f.wc381&&structure257(f)||['county','station'].includes(p.lot)&&f.i>=7&&!inFacility()}
function fit380(l,fs){
 if(!l)return;
 const t=l.template||l.id,craft=['paint','service','workshop','warehouse','depot','walt','race'].includes(t),house=['loft','residence'].includes(t);
 for(const f of fs){
  if(f.k==='bench'&&!craft&&!house){f.k='sofa';f.wait380=true}
  if(f.k==='sofa'&&['office','agency','station','benchHall','county','clinic','bank','salon'].includes(t))f.wait380=true;
  if(f.wait380&&f.j>=3&&!f.r)f.r=2
 }
 face380(fs)
}
function face380(fs){
 for(const f of fs){
  if(!(controls380(f)||f.wait380||['shelf','counter','sofa','phone','easel'].includes(f.k))||face329(fs,f))continue;
  const r=f.r,[w,h]=furnSize(f);
  // Do not turn a rectangular footprint into its neighbor.
  for(const turn of w===h?[2,1,3]:[2])if(face329(fs,{...f,r:mod(r+turn,4)})){f.r=mod(r+turn,4);break}
 }
}
function waiting380(f){
 const taken=reserved(f),q=seat244();
 return panel('Waiting seats',esc(L[p.lot].n),'<p>'+ (taken?'Occupied. Try another seat.':'Take a break here. Stand up when you’re ready to leave.')+'</p><div class="stack">'+(q?.station===f?btn('Stand up',()=>{stand198();closeAll()},'primary fill'):btn('Take a seat',()=>startSeat198(f),'primary fill',taken||!!p.q.length||inFacility()||!!G.heat,'home'))+btn('Read a book · 30 min',()=>startSeat198(f,'book'),'fill',taken||!!p.q.length||inFacility()||!!G.heat,'book')+'</div>',btn('Back',back,'fill'),'narrow','clock')
}
function seats380(f,l){
 const court=(l||L[p.lot])?.template==='benchHall',metal=court?'#794f39':'#596572',trim=court?'#472e20':'#b3bfc4',pad=court?'#4a6073':f.i%2?'#3c6176':'#396d68';
 box(0,.304,.03,2.22,.109,.113,metal);
 for(const s of [-1,1]){
  const x=.58*s;
  box(x,.398,.02,1.008,.132,.757,metal);box(x,.514,.047,.945,.065,.654,pad);
  box(x,.489,-.317,1,.658,.115,metal);box(x,.65,-.241,.929,.447,.101,pad);
  box(.915*s,.068,0,.094,.307,.345,metal);box(.915*s,.037,.017,.114,.061,.708,trim)
 }
 for(let i=-1;i<=1;i++){box(i*1.128,.318,.023,.057,.411,.111,metal);box(i*1.128,.708,.04,.091,.057,.587,trim)}
}