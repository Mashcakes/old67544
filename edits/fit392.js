// One object per existing plinth. A drawing is only a choice of positions and
// materials; condition, purchases and the home inventory remain authoritative.
const slabs392=[['Concrete','#908d86'],['Slate epoxy','#46586c'],['Pine epoxy','#46736b'],['Canyon tile','#9d6857']];
const label392=k=>k==='bench'?'Workbench':k==='rack'?'Storage cabinet':'Utility counter';
const module392=(k,v)=>({k,condition:num(v?.condition,100,0,100),upgrade:0});
function read392(data,deeds){
 const out={};for(const id of Object.keys(deeds)){
  const a=data?.[id];if(!a||!L[id]?.apron||!['house','let'].includes(deeds[id]))continue;
  const pair=arr(a.rail);if(pair.length!==2||!pair.some(f=>f?.k==='rack')||!pair.some(f=>['bench','counter'].includes(f?.k)))continue;
  out[id]={floor:int(a.floor,0,0,slabs392.length-1),rail:pair.map(f=>module392(f.k,f))}
 }return out
}
const default392={floor:0,rail:[module392('rack'),module392('counter')]};
const current392=()=>G.property.garage392?.[homeId()]||default392;
const private392=()=>!unit216().shared&&!!homeLot().apron&&ownership(homeLot())==='house';
function rail392(i,stand=false){const a=unit216();return {x:(i?1:-1)*(a.half-.815),z:-a.deep+(stand?1.231:.37)}}
const near392=()=>!inBay212()||!private392()?-1:[0,1].findIndex(i=>dist(p,rail392(i,true))<.5);
const shelf392=()=>current392().rail[near392()]?.k==='rack';
const working392=f=>f===current392().rail[near392()]&&f?.k==='bench';
function path392(i){
 const at=rail392(i,true);if(indoorBlocked(at.x,at.z,.335,roomId212))return null;
 const path=footPath(p,at,roomId212);if(!path||dist(path.at(-1)||p,at)>.26)return null;
 return path
}
function hold392(){
 if(!private392())return 'Shared parking · only the property manager can change these fittings.';
 if(!inBay212())return 'Enter your garage to do the work.';
 if(G.heat||p.armed||!canTravel()||p.q.length||G.access?.forced||G.accident)return 'Finish your current activity first.';
 return ''
}
function use392(i){
 const f=current392().rail[i],why=hold392();if(!f||why)return toast(why);
 if(near392()!==i)return do392(i,'Open '+label392(f.k).toLowerCase(),0,0,()=>use392(i));
 p.a=angle(p,rail392(i));
 if(f.k==='rack')show('shelves');
 else if(f.k==='bench'&&f.condition>0)show('bench240',{f});
 else if(current()?.id!=='fit392')openBuild();else toast('Select the workbench fitting below to begin.')
}
function do392(i,title,cost,minutes,finish,empty=false){
 const owner=p,lot=homeId(),rail=current392(),ok=()=>p===owner&&lot===homeId()&&!hold392()&&rail===current392()&&(!empty||!bays212().length)&&(!cost||!G.grid114.plug212)&&G.cash>=cost;
 if(!ok())return toast(hold392()||'Check your cash and the bays again.');
 if(!path392(i))return toast('The aisle is blocked. Move a vehicle first.');
 const begin=()=>{
  if(!ok())return;
  livedStep('garageWork',title,minutes/60,cost,null,{pos:rail392(i),garage392:{i},category:'solo',parts:['Prepare the surface','Fit and secure','Check clearance'],motions:minutes?['notes','garageWork','garageWork']:['packUp','packUp','packUp'],seconds:minutes?6.1:.48},()=>{
   if(!ok()||near392()!==i)return toast('Work canceled. Nothing charged.');
   if(cost&&!spend(cost,title))return;p.a=angle(p,rail392(i));finish();hudTimer=0;saveTimer=39
  })
 };
 if(minutes)guardTime(minutes/60,begin);else begin()
}
function marks392(g,v=current392()){
 const rail=v.rail.map((f,i)=>{const a=rail392(i),x=a.x-.65,c=f.k==='bench'?'#efa86b':f.k==='rack'?'#80d8ca':'#ccd4df';return `<rect x="${x}" y="${a.z-.29}" width="1.30" height=".59" rx=".06" fill="${c}"/><text x="${a.x}" y="${a.z+.133}" fill="#152435" text-anchor="middle" style="font:800 .39px Inter">${i?'B':'A'}</text>`}).join('');
 return `${rail}<rect x="${g.half-.32}" y="1.64" width=".29" height=".58" fill="#92cbff"/>`
}
V.fit392=o=>{
 const a=unit216(),u=current392(),can=private392(),why=hold392(),fleet=bays212(),cash=G.cash;
 const draw={floor:o.slab??u.floor,rail:u.rail.slice()};if(o.flip)draw.rail.reverse();
 const tool=draw.rail.findIndex(f=>f.k!=='rack'),old=draw.rail[tool],fitted=old.k==='bench',broken=fitted&&old.condition<1;
 if(o.bench)draw.rail[tool]=module392('bench');
 const change=draw.floor!==u.floor,price=(o.bench?broken?38:215:0)+(o.flip?18:0)+(change?54*a.count:0),duration=(o.bench?broken?20:45:0)+(o.flip?15:0)+(change?60*a.count:0);
 const problem=why||(price>cash?'Not enough cash for this drawing.':change&&fleet.length?'Move vehicles out before refinishing the slab.':price&&G.grid114.plug212?'Disconnect the charging lead before installation.':'');
 const side=draw.rail.map((f,i)=>`<div class="rail392"><b>${i?'B':'A'}</b><div><strong>${label392(f.k)}</strong><small>${f.k==='rack'?itemCount(G.carry.shelf)+' on home shelves':f.k==='bench'?Math.round(f.condition)+'% · tools and parts':'Ready for a bench top'}</small></div>${!price&&can&&f.k!=='counter'&&f.condition>0?btn(f.k==='rack'?'Open':'Use',()=>use392(i),'small',!!why):''}</div>`).join('');
 const preview=`<section class="draft392"><header><b>${price?'Proposed':'Installed'}</b><small>${fleet.length} of ${a.count} bays occupied</small></header>${garageView246(homeLot(),draw)}<small>Home door ↑ &nbsp; · &nbsp; Driveway ↓ &nbsp; · &nbsp; Charger on right</small></section>`;
 const turn=(k,v)=>{o[k]=v;redraw(true)};
 const slab=slabs392.map(([name,c],j)=>`<button aria-label="${name}" title="${name}" aria-pressed="${j===draw.floor}" style="--slab:${c}" ${action(()=>turn('slab',j))}>${j===draw.floor?ic('check',17):''}</button>`).join('');
 const options=!can?'':`<div class="actions">${btn(o.flip?'Undo swap':'Swap sides · $18',()=>turn('flip',!o.flip),'small grow')}${!fitted||broken?btn(o.bench?'Undo fitting':broken?'Fix workbench · $38':'Fit workbench · $215',()=>turn('bench',!o.bench),'small grow',!!why,'tool'):''}</div><h3>Floor · ${slabs392[draw.floor][0]}</h3><div class="slabs392">${slab}</div>`;
 const install=()=>confirmBox('Install garage fittings?',`A: ${label392(draw.rail[0].k)} · B: ${label392(draw.rail[1].k)} · ${slabs392[draw.floor][0]} · ${spanLabel(duration/60)}. Fixtures stay here when you move. Items on your shelves move with you.`,()=>{
  back();if(u!==current392()||change&&bays212().length||G.grid114.plug212)return;
  do392(tool,'Garage installation',price,duration,()=>{
   (G.property.garage392??={})[homeId()]={floor:draw.floor,rail:draw.rail.map(f=>module392(f.k,f))};skill('mechanic',.28);show('fit392')
  },change)
 },'Install · '+money(price));
 const details=`<div>${can?side:''}${options}<p>${problem||'Rear fittings stay clear of the doors and charging lead. The cabinet shares your home shelves.'}</p></div>`;
 const foot=btn('Back',back)+(price?btn('Review · '+money(price),install,'primary grow',!!problem,'check'):inBay212()?btn('Light switches',()=>show('lighting217'),'grow',false,'sun'):'');
 return panel('Build & Buy',esc(a.name)+' · '+money(cash)+' available',`<div class="fit392">${preview}${details}</div>`,foot,'','build')
};
function fixture392(s,back,lit){
 const i=Number(s>0),{x,z}=rail392(i),f=current392().rail[i],a=f.k==='rack',tool=f.k==='bench',steel='#344452',light='#dadbcf',wood='#b78350',red='#ad4835';
 box(x,.04,z,1.268,.872,.528,steel);
 if(a){
  for(let j=0;j<2;j++){
   const u=x-.302+j*.604;box(u,.096,z+.27,.584,.769,.049,'#427870');box(u+(j?-1:1)*.219,.59,z+.312,.036,.189,.045,light)
  }
  box(x,.916,z,1.30,.068,.578,'#97b4aa');
  if(back){for(let n=0;n<3;n++){const X=x+(n-1)*.376;box(X,.985,z,.366,.27,.355,n===1?steel:'#94613e');box(X,1.066,z+.182,.174,.072,.014,light)}}
 }else{
  for(let j=0;j<3;j++){box(x,.091+j*.271,z+.275,1.19,.246,.052,tool?red:'#566778');box(x,.247+j*.271,z+.314,.79,.026,.035,light)}
  box(x,.918,z,1.295,.072,.58,wood);
  if(tool){
   box(x-.453,1.001,z+.057,.236,.12,.268,steel);for(const k of [-1,1])box(x-.453,1.108,z+.069+k*.093,.254,.125,.067,'#45677a');
   if(back){
    box(x,1.162,z-.24,1.219,.822,.067,'#624c3e');
    for(let j=-2;j<=2;j++){const u=x+j*.196;box(u,1.448,z-.183,.04,.368,.043,light);box(u,1.32,z-.176,.077,.219,.059,j%2?red:'#e7aa55')}
    box(x,1.94,z-.159,1.091,.038,.07,lit?'#ffe8c1':'#484744',lit?.76:0)
   }
   if(p.q[0]?.live?.bench240&&p.q[0].elapsed){tr(x+.14,z,0,1,.63);boxKit239(true);tr()}
  }else for(let j=-1;j<2;j++){cylinder(x+j*.302,.993,z,.092,.242,j===0?wood:light,8);cylinder(x+j*.302,1.231,z,.062,.043,steel,8)}
 }
}
