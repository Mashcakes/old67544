// Blockline is public and neighborhood-first. No friend lists, private
// meetings, story previews or household addresses cross onto this board.
function openBoard419(pc=false,arg={}){
 if(!pc&&!appOn('Blockline'))return show('internet',{pc,site:arg.tab==='prices'?'block/prices':'block',...arg});
 show('block419',{pc,...arg})
}
function districts419(){
 const names=new Set([district417(outside())]);
 for(const l of places)if(!l.private&&l.n&&publicStop(l)&&!l.parent67)names.add(district417(l));
 return Object.fromEntries([...names].sort().map(n=>[n,n]))
}
function compose419(o){
 const names=districts419();o.area417||=district417(outside());o.topic417||='ask';
 return select('Neighborhood',o.area417,names,v=>o.area417=v)+select('Category',o.topic417,{ask:'Question',tips:'Local tip',shows:'Event',life:'Neighbors'},v=>o.topic417=v)+'<small>Visible on Blockline and in public search. Only the district you select is shown.</small>'
}
function sky419(){return `<svg viewBox="0 0 150 76" aria-hidden="true" fill="none"><circle cx="101" cy="28" r="22" fill="#ffdaa0"/><path d="M3 55q52-39 150-23v49H0" fill="#59c595"/><path d="M35 74V37l18-17 18 17v38" fill="#f7e7c5"/><path d="m29 40 24-22 24 22" stroke="#f2734c" stroke-width="6"/><path d="M74 72V43l17-16 18 16v30" fill="#ffc267"/><path d="M67 45l24-21 25 21" stroke="#fff6d4" stroke-width="5"/><path d="M41 48h11v12H41zm17-2h8v26h-8zm23 3h7v9h-7zm13 1h8v26h-8z" fill="#225d58"/><path d="M20 73V36m109 31V24" stroke="#123f39" stroke-width="4"/><path d="M21 14q13 10 12 25t-13 13Q9 50 9 39t12-25m109-8q17 16 16 30t-17 17q-16-4-15-16t16-31" fill="#0e534b"/><path d="M3 79q57-26 148-11v12" fill="#78dbab"/></svg>`}
function mast419(o){
 const zones=account417().zones,area=o.area419||'',near=district417(outside()),key=area||near,on=zones.includes(key);
 return `<header class="mast419">${sky419()}<small>PALMERA CITY</small><b>${esc(area||'All neighborhoods')}</b>${tap418(esc((on?'Following ':'Follow ')+key),()=>mark43(zones,key,36),'',on?'check':'plus','',on)}</header>`+select('Show posts from',area,{'':'All neighborhoods',...districts419()},v=>{o.area419=v;o.topic418='';o.offset317=0;o.more418=0;redraw()})
}
function board419(o,web=false){
 const area=o.area419||'',following=o.tab==='following',zones=account417().zones;
 const all=feed43(true).filter(t=>public418(t)&&(t.board417||zone417(t)&&['city','prices','shows','sports'].includes(t.source417.topic)));
 const relevant=all.filter(t=>following?zones.includes(zone417(t)):!area||zone417(t)===area);
 let b=following?'<h3>Following</h3><div class="topics418">'+zones.map(k=>tap418(esc(k),()=>{o.area419=k;switch418(o,'feed')},'','pin')).join('')+'</div>':mast419(o);
 if(relevant.length){
  b+=subjects418(o,relevant,true);
  b+=cards418(o,relevant.filter(t=>!o.topic418||t.source417.topic===o.topic418),true)||empty418('Nothing in this category','Choose All to see more updates.');
 }else b+=empty418(following?'No updates from followed areas':'No posts here yet',following?'Follow a neighborhood on the board to see its updates here.':'Try all neighborhoods or ask your neighbors a question.','home');
 if(!web)b+=tap418('Ask a neighbor',()=>show('post43',{pc:o.pc,board417:true,area417:area}),'end418','write');
 return b
}
function prices419(o){
 const all=sites366().filter(l=>!l.private&&publicStop(l));
 const goods=[...new Set(all.map(l=>l.retail357.feature))].filter(k=>own(ITEMS,k));
 const opts=Object.fromEntries(goods.map(k=>[k,ITEMS[k][0]]));if(!goods.includes(o.item419))o.item419='';
 const entries=all.map(l=>{
  const id=l.retail357.feature;if(!own(ITEMS,id)||o.item419&&id!==o.item419)return;
  const count=stock(l.id,id),cost=publicPrice366(l,id);return {l,id,cost,count,open:serviceOpen(l)}
 }).filter(Boolean).sort((a,b)=>Number(b.l.id===o.focus419)-Number(a.l.id===o.focus419)||Number(b.open&&!!b.count)-Number(a.open&&!!a.count)||a.cost-b.cost||dist(a.l,outside())-dist(b.l,outside()));
 const heading=`<div class="pricehead419"><small>BLOCKLINE MARKET</small><b>Price board</b><p>Store specials as of ${usClock44(now())}. Shelf prices before personal discounts.</p></div>`;
 return heading+select('Compare',o.item419,{'':'All featured items',...opts},v=>{o.item419=v;o.focus419='';redraw(true)})+entries.map(e=>{
  const {l,id,cost,count,open}=e,details=!count?'Sold out':open?'Open · '+count+' in stock':'Closed';
  return tap418(`<span><b>${esc(ITEMS[id][0])}</b><span>${esc(l.n)}</span><small>${esc(district417(l))} · ${details}</small></span><strong>${money(cost)}</strong>`+ic('pin',17),()=>openMap(l.id),'row419','','Map · '+l.n+' · '+ITEMS[id][0])
 }).join('')
}
V.block419=o=>{
 o.pc=client305(o).pc;o.tab??='feed';
 const body=o.tab==='prices'?prices419(o):o.tab==='me'?'<h3>Your posts</h3>'+(cards418(o,feed43(true).filter(t=>t.board417&&t.by===p.id),true)||empty418('No posts yet','Start a neighborhood conversation with Post.')):board419(o);
 const foot=nav418(o,[['feed','Board','home'],['following','Following','pin'],['create','Post','plus',()=>show('post43',{board417:true,area417:o.area419,pc:o.pc})],['prices','Prices','bag'],['me','My posts','user']]);
 return frame418(o,'Blockline',body,foot,key305('heart','Activity',()=>show('loop',{pc:o.pc,tab:'news'}))+key305('send','Inbox',()=>show('messages',{pc:o.pc})),true)
};
function web419(o,t,pc){
 const block=t.site==='block',section=t.section||'home',items=block?{home:'Board',prices:'Prices',neighbors:'My posts'}:{home:'Latest',city:'City buzz'};
 const change=k=>{o.topic418='';o.more418=0;browse43(o,t.site,'',k)};
 let b=tabs418(items,section,change);
 if(block){
  if(section==='prices')b+=prices419(o);
  else{
   b+=tap418('Ask a neighbor',()=>show('post43',{pc,board417:true,area417:o.area419}),'end418','write');
   b+=section==='neighbors'?cards418(o,feed43(true).filter(v=>v.board417&&v.by===p.id),true)||empty418('No public posts yet','Ask a neighbor to start a conversation.'):board419(o,true)
  }
 }else{
  const list=feed43().filter(t=>public418(t)&&(section!=='city'||t.source417));
  b+=tap418('Create post',()=>show('post43',{pc}),'end418','write')+(cards418(o,list)||empty418('No public posts','Check back after a city event.'))
 }
 return `<div class="web418${block?' block419':''}">${b}</div>`
}