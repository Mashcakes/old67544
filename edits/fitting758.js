// Startup selections are consumed by the existing stock727 first-wear gate.
// The draft and preview store no real ownership or slot addresses.
const start758=new WeakMap();
const looks758={
 outfit:['Current outfit',''],
 transit:['Morning commute','oxford:1 chino:5 cardigan:0 leather:5 crew:7'],
 shop:['Garage shift','tee:7 cargo:3 barn:0 cap:2 web:6 wool:7'],
 coast:['Boardwalk','camp:9 bermuda:1 bucket:5 braid:3'],
 courts:['Pickup game','jersey:2 run:6 visor:1 crew:1'],
 lounge:['Off duty','tee:1 hood:7 track:0 high:1'],
 night:['Evening out','rib:11 midi:6 blazer:6 necker:8 opaque:6'],
 trail:['Trail weather','raglan:1 cargo:3 zip:4 shell:10 beanie:0 glove:0 wool:7'],
 varsity:['Varsity','raglan:1 straight:4 bomber:0 cap:0 crew:1'],
 western:['County fair','snap:4 straight:0 ranch:5 concho:5 kerchief:2'],
 studio:['Gallery opening','rib:1 pleats:11 opaque:6 cardigan:3 beanie:11']
};
function style758(f,id='outfit'){
 const items={},add=(k,c)=>{const cut=cuts727[k];items[cut.slot]={k,c:colors727[c]||cut.c}};
 add(['team','lifeguard','cycling','recreation'].includes(f.background)?'tank':'undershirt');add(f.gender==='woman'?'highrise':'trunks');add('lin');
 for(const code of looks758[id][1].split(' '))if(code){const [k,c]=code.split(':');add(k,+c)}
 return {id,items}
}
function space758(o,f){const v=o.fit758?.items.bottom;return v?cuts727[v.k].cells||1:pocketSize(f)}
function autoBag758(o,f){
 const b=o.roll,d=o.edits||{};if(!b?.wear)return 'pack';
 const qty=loadoutStock[o.kit?.supplies]?usedSpace(loadoutStock[o.kit.supplies]):b.bulk758||0;
 const delta=space758(o,f)-pocketSize(f);
 return bag756({...f,background:b.history},d.role||b.id,mix69(b.seed,756,17),Math.max(0,qty-delta))
}
function queue758(g,o,id){if(o.fit758)start758.set(g,{id,items:clone(o.fit758.items)})}
function chapter758(g,o,id){
 const a=g.people[id],v=practice756(a.f,g.seed+g.day,'',0,a.f.background,0,!!g.municipal.people[id]?.license);
 Object.assign(a.skills,v.skills);a.origin756=readOrigin756({...v,history:a.f.background});queue758(g,o,id)
}
function issue758(){
 const q=start758.get(G);if(!q||q.id!==p.id)return;
 start758.delete(G);
 const choices=Object.values(q.items);if(q.items.top&&q.items.bottom)p.base706=true;
 for(const {k,c} of choices)add652(make727(k,at727(k),c));
 refresh727();return choices
}
function clearMain758(o){if(o.fit758){delete o.fit758.items.top;delete o.fit758.items.bottom;o.fit758.id=''}}
function switch758(o,tab='fit758'){
 Object.assign(o,{tab:'look',styleTab:tab,pose:'idle',closeUp:false});redraw()
}
function clothes758(o){
 if(o.fit758?.items.top)return `<div class="note notice758"><span>Your separates are on. Choosing an outfit stores the top and bottoms.</span>${btn('Wear outfit',()=>{clearMain758(o);redraw(true)},'small',false,'shirt')}</div>`;
 return ''
}
function summary758(o,f){
 const v=o.fit758?.items,clothes=v?.top?cuts727[v.top.k].name+' & '+cuts727[v.bottom.k].name:wardrobe[f.look][0];
 return `<div class="summary758"><span>${ic('shirt',18)}<b>${esc(clothes)}</b><small>${v?.coat?cuts727[v.coat.k].name+' · ':''}${space758(o,f)} L pockets</small></span>${btn('Edit layers',()=>switch758(o),'small',false,'edit')}</div>`
}
const order758=['top','bottom','mid','coat','head','scarf','gloves','belt','socks','tights','baseTop','underwear'];
const dyes758=['Navy','Cream','Oxide','Olive','Denim','Cedar','Ink','Pewter','Rose','Teal','Marigold','Plum','Clay','Ocean','Jade','Lavender','Wine','Sand'];
function editor758(o,f){
 const z=o.fit758??=style758(f),v=z.items,slot=o.slot758||'top',q=v[slot],cut=cuts727[q?.k],separate=!!v.top;
 const update=()=>{z.id='';redraw(true)};
 const main=slot==='top'||slot==='bottom';
 const put=k=>{
  if(!k){if(main)clearMain758(o);else delete v[slot];return update()}
  if(main&&!separate){v.top={k:'tee',c:f.pal.shirt};v.bottom={k:'straight',c:f.pal.pants}}
  const item=cuts727[k];if(item?.slot===slot)v[slot]={k,c:item.c};update()
 };
 const choose=Object.fromEntries(Object.values(cuts727).filter(d=>d.slot===slot).map(d=>[d.k,d.name]));
 if(!['baseTop','underwear'].includes(slot))choose['']=main?'Use full outfit':'None';
 const modes=Object.fromEntries(Object.entries(looks758).map(([key,row])=>[key,row[0]]));
 const worn=Object.values(v),warmth=worn.reduce((n,x)=>n+cuts727[x.k].warmth,0);
 const chip=s=>{const item=v[s];return `<button type="button" class="swatch758" aria-label="${slots727[s]}${item?' · '+cuts727[item.k].name:''}" aria-pressed="${s===slot}" ${action(()=>{o.slot758=s;o.closeUp=s==='head';redraw(true)})}>${item?icon727(item):ic('plus',17)}<span>${slots727[s]}</span></button>`};
 const colors=q?`<div class="colors758" aria-label="Layer color">${colors727.map((c,i)=>`<button type="button" title="${dyes758[i]}" aria-label="${dyes758[i]}" aria-pressed="${q.c===c}" style="--dye758:${c}" ${action(()=>{q.c=c;update()})}>${q.c===c?ic('check',14):''}</button>`).join('')}</div>`:'';
 const info=cut?`${fibers182[cut.fiber][0]} · ${sized727(cut)?'Size '+sizes110[targetSize110(f)]+' · ':''}${cut.space} L folded${cut.cells?' · '+cut.cells+' pockets':''}`:main?'Pick a top or bottom for a separate set. Your full outfit stays at home.':'Select a piece to wear it over your outfit.';
 const reset=()=>{o.fit758=style758(f);o.closeUp=false;o.slot758='top';redraw(true)};
 return `<section class="fit758"><div class="line758">${select('Starting style',z.id,{'':'Custom layers',...modes},id=>{if(looks758[id]){o.fit758=style758(f,id);o.closeUp=false;o.slot758='top';redraw(true)}})}${btn('Reset',reset,'small',false,'reset180')}</div><div class="select758">${order758.map(chip).join('')}</div><div class="piece758">${select(slots727[slot],q?.k||'',choose,put)}<small>${info}</small>${colors}</div><div class="facts758"><b>${worn.length} layers</b><span>Warmth ${warmth>=0?'+':''}${warmth.toFixed(1)}</span><span>${space758(o,f)} L pockets</span></div><small>Included at move-in. ${separate?'Your other outfit is stored at home.':'Extra layers go over your full outfit.'} Change pieces later in Inventory.</small></section>`
}
function wardrobe758(o,quick){
 const worn=Object.values(equipped727(p)),id=o.item758||'barn',cut=cuts727[id],list=Object.fromEntries(Object.entries(cuts727).map(([k,v])=>[k,slots727[v.slot]+' · '+v.name]));
 return group371('Clothing layers',worn.length+' worn · '+sizes110[targetSize110(p.f)],pick371(o,'item758','Piece',list,id)+action371(quick('Add to wardrobe',()=>{
  if(things652().objs.length>=1550)return toast('Storage is full.');
  const shelf=shelve711(cut.space);add652(make727(id,shelf));o.result=receiptText758(cut,shelf);refresh727()
 },'shirt'),btn('Open layers',()=>show('bag',{layers727:true,page707:'gear'}),'small',!can651(o),'bag')))
}
function receiptText758(cut,shelf){return cut.name+' → '+(shelf==='shelf'?'home storage':'wardrobe')}
