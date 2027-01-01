// Stable style IDs, not positions in a store list. Worn and stored rows
// have one ID throughout. The only change on a move is their normal address.
const slots727={head:'Headwear',scarf:'Neckwear',gloves:'Gloves',coat:'Outerwear',mid:'Mid layer',top:'Tops',belt:'Belts',bottom:'Bottoms',socks:'Socks',baseTop:'Base tops',underwear:'Underwear',tights:'Legwear'};
const colors727=['#213043','#e7e1cd','#91423b','#60705a','#547492','#a07956','#202327','#9ca0a4','#bf9aaa','#447f7b','#e0af5c','#73445e'];
const cuts727={};
// SKU, name, ticket, textile, insulation, color, folded liters, pocket cells.
for(const [slot,items] of Object.entries({
 head:[['cap','Washed ball cap',19,'cotton',.1,4],['beanie','Cuffed beanie',26,'wool',.63,2],['bucket','Canvas bucket',23,'cotton',.15,3],['ranch','Western felt hat',64,'wool',.3,5,3],['trucker','Shop trucker',24,'poly',.1,0],['visor','Court visor',16,'poly',0,1]],
 scarf:[['kerchief','Cotton bandana',12,'cotton',.08,2],['scarf','Ribbed scarf',28,'wool',.85,0],['necker','Silk square',35,'silk',.1,8],['tie','Woven necktie',24,'silk',0,2]],
 gloves:[['driver','Driving gloves',38,'leather',.18,5],['glove','Knit gloves',14,'wool',.38,3],['work','Canvas gloves',21,'cotton',.15,10],['thermal','Thermal gloves',27,'poly',.42,6]],
 coat:[['barn','Canvas barn jacket',94,'cotton',1.33,3,3],['bomber','Ribbed bomber',89,'poly',1.45,0,3],['truckerJ','Denim trucker',76,'denim',1.2,4,3],['shell','Packable rain shell',62,'shell',.8,10,2],['puffer','Quilted vest',59,'poly',1.72,6,3],['blazer','Relaxed blazer',115,'wool',1.5,7,3],['moto','Moto jacket',149,'leather',1.32,6,4],['parka','Hooded parka',138,'shell',2.65,2,4]],
 mid:[['zip','Fleece quarter-zip',45,'poly',1.08,0,2],['rugby','Striped rugby',49,'cotton',.58,2,2],['vest','Argyle sweater vest',36,'wool',.96,3,2],['hood','Heavy hoodie',55,'cotton',1.23,7,3],['cardigan','Knit cardigan',51,'wool',1.33,8,2],['check','Plaid overshirt',39,'cotton',.78,9,2]],
 top:[['tee','Boxy pocket tee',18,'cotton',.09,1,2],['raglan','Baseball tee',23,'cotton',.13,4,2],['polo','Textured polo',35,'cotton',.25,3,2],['snap','Western snap shirt',46,'denim',.48,4,2],['oxford','Oxford shirt',42,'cotton',.42,1,2],['camp','Camp collar',39,'linen',-.48,9,2],['rib','Fitted rib top',22,'cotton',.08,8,2],['jersey','Court jersey',28,'poly',-.2,2,2]],
 belt:[['braid','Braided belt',23,'cotton',0,5],['leather','Brass buckle',37,'leather',0,6],['web','Webbing belt',17,'poly',0,3],['concho','Rodeo buckle',46,'leather',0,5]],
 bottom:[['straight','Straight jeans',48,'denim',.8,4,3,5],['barrel','Barrel jeans',64,'denim',.78,0,3,5],['cargo','Utility cargos',59,'cotton',.5,3,3,7],['trouser','Pleated trousers',62,'wool',.9,7,2,4],['chino','Relaxed khakis',43,'cotton',.47,5,2,4],['pleats','Pleated skort',33,'poly',-.1,0,2,2],['midi','Bias midi skirt',47,'rayon',.03,11,2,1],['bermuda','Bermuda shorts',29,'cotton',-.25,5,2,4],['run','Running shorts',26,'poly',-.35,6,2,1],['track','Side-stripe pants',41,'poly',.35,2,2,3]],
 socks:[['lin','No-show liners',5,'cotton',0,7],['crew','Striped crew',8,'cotton',.12,1],['wool','Trail socks',15,'wool',.4,3],['ankle','Ankle socks',6,'poly',.06,6],['high','Knee socks',11,'cotton',.25,0]],
 baseTop:[['tank','Ribbed tank',12,'cotton',.09,1],['undershirt','Crew undershirt',11,'cotton',.14,1],['sport','Sports bra',24,'poly',.02,0],['bralette','Cotton bralette',17,'cotton',.06,8],['heat','Thermal crew',21,'wool',.83,7],['cami','Camisole',13,'rayon',.03,9]],
 underwear:[['briefs','Cotton briefs',7,'cotton',.04,1],['boxers','Woven boxers',11,'cotton',.08,4],['trunks','Boxer briefs',10,'cotton',.06,0],['highrise','High-rise briefs',9,'cotton',.04,6],['seamless','Seamless briefs',12,'poly',.03,8],['shortie','Boyshorts',9,'cotton',.06,11]],
 tights:[['opaque','Opaque tights',13,'poly',.26,6],['runners','Run tights',34,'poly',.24,0,2],['waffle','Thermal leggings',26,'wool',.76,7,2],['bike','Bike shorts',20,'poly',.06,11,2]]
}))for(const [k,name,price,fiber,warmth,col,space=1,cells=0] of items)cuts727[k]={k,slot,name,price,fiber,warmth,c:colors727[col],space,cells};
const sized727=v=>!['head','scarf','socks'].includes(v.slot);
const layer727=q=>q?.t==='layer727';
const pockets727=q=>layer727(q)?cuts727[q.k].cells:0;
const worn727=q=>layer727(q)&&q.at===`me:${q.own}:wear727:${cuts727[q.k].slot}`;
const address727=o=>layer727(o)&&own(cuts727,o.k)&&worn727(o);
const at727=k=>me652('wear727:'+cuts727[k].slot);
const make727=(k,at,c=cuts727[k].c,size=targetSize110(p.f))=>({t:'layer727',own:p.id,k,at,c,size});
function restore727(g,s,q,o){
 if(!g.house.includes(o.own)||!own(g.people,o.own)||!own(cuts727,o.k)||o.at.endsWith(':wallet')||o.at.endsWith(':hands'))return false;
 const v=cuts727[o.k];Object.assign(q,{k:o.k,own:o.own,c:typeof o.c==='string'&&isColor(o.c)?o.c:v.c,size:int(o.size,3,0,sizes110.length-1)});
 if(worn727(q)&&(s.objs.some(t=>t.at===q.at)||['top','bottom'].includes(v.slot)&&!g.people[o.own].base706))q.at='shelf';
 if(v.cells&&!worn727(q)){
  if(q.at.startsWith('lining:'))q.at='shelf';q.bin={};readLining727(q,o,v.cells)
 }
 return true
}
let cache727=new WeakMap();
function refresh727(){cache727=new WeakMap();cache720=null;burden652.at=-9}
function equipped727(a){
 const s=G?.slots651;if(!s?.objs||!a)return {};
 const prev=cache727.get(a);if(prev?.s===s&&prev.n===s.objs.length)return prev.layers;
 const layers={};for(const q of s.objs)if(q.own===a.id&&worn727(q))layers[cuts727[q.k].slot]=q;
 cache727.set(a,{s,n:s.objs.length,layers});return layers
}
function stock727(s){
 const ids=s.kit727??=[];if(ids.includes(p.id)||!G.house.includes(p.id))return;
 ids.push(p.id);if(s.objs.some(q=>layer727(q)&&q.own===p.id))return;
 const active=['team','lifeguard','cycling','recreation'].includes(p.f.background),shop=['repair','shipping','rider'].includes(p.f.background);
 for(const k of [active?'tank':'undershirt',p.f.gender==='woman'?'highrise':'trunks','lin'])add652(make727(k,at727(k)));
 for(const k of [active?'jersey':shop?'snap':'tee',active?'run':shop?'cargo':'straight',shop?'barn':active?'zip':'check','cap','crew'])add652(make727(k,shelve711(cuts727[k].space)));
 refresh727()
}
function weather727(a,base){
 const v=equipped727(a),items=Object.values(v);if(!items.length)return base;
 const result=a.base706?{...base,warmth:0,uptake:1,speed:1}:base,outer=v.coat||v.mid||v.top;
 for(const q of items)result.warmth+=cuts727[q.k].warmth;
 if(outer){const fiber=cuts727[outer.k].fiber,d= fibers182[fiber];result.fabric=fiber;result.name=d[0];result.uptake*=d[2];result.speed=mix(result.speed,d[1],.56)}
 return result
}
const bulk727=q=>cuts727[q.k].space+(pockets727(q)?worn727(q)?pocketVolume706():contents706(lining706(q),q.bin):0);
function weight727(q){
 const v=cuts727[q.k];let n=v.space*(v.fiber==='denim'||v.fiber==='leather'?.57:v.space>1?.36:.21);
 for(const k in q.bin)n+=q.bin[k]*unit652(k);
 if(v.cells&&!worn727(q))for(const t of G.slots651.objs)if(t.at===lining706(q)&&!pockets727(t))n+=weigh652(t);
 return n
}
function detail727(q){
 const v=cuts727[q.k];return [worn727(q)?'Worn':bulk727(q)+' L',fibers182[v.fiber][0],sized727(v)?sizes110[q.size]:'',v.cells?v.cells+' pockets':''].filter(Boolean).join(' · ')
}
function displaced727(slot){
 const worn=equipped727(p);
 if(slot==='look')return [worn.top,worn.bottom].filter(Boolean);
 if((slot==='top'||slot==='bottom')&&!p.base706){const set=equipped706('look');if(set)return [{set}]}
 return worn[slot]?[worn[slot]]:[]
}
// A set occupies the top and bottom together. Reserve real space for every
// outgoing piece before moving anything. Lining contents stay in that piece
// except at paid checkout, where the same pocket transfer as a set applies.
function exchange727(slot,source,box,lay=false,atTill=false){
 const swaps=[],atBag=me652('bag'),K=kit651();
 const hands=['hand:r','hand:l'].filter(s=>source?.at===me652(s)||live651(s)&&!K.at.some(e=>e.s===s));
 let bag=live651('bag:0')?freeBag706()+(source?.at===atBag?space699({q:source}):0):0;
 let nearby=source&&box&&safe651(box)&&!box.coat706&&key651(box)===source.at?box.cap-volume550(box)+space699({q:source}):0;
 for(const q of displaced727(slot)){
  const size=q.set?capacity706('look',q.set)+(atTill?0:pocketVolume706()):atTill?cuts727[q.k].space:bulk727(q);
  let at,where;
  if(nearby>=size&&(!box.side||box.side==='trunk'||size<=2)){at=source.at;where=box.name;nearby-=size}
  else if(bag>=size){at=atBag;where=slotName651('bag');bag-=size}
  else if(hands.length){const d=hands.shift();at=me652(d);where=slotName651(d)}
  else if(!lay)return {why:'Make room for '+(q.set?'the outfit':cuts727[q.k].name.toLowerCase())+' or free a hand.'};
  swaps.push({q,at,where})
 }
 return {swaps}
}
function stow727(plan,atTill=false){
 for(const {q,at} of plan.swaps){
  if(q.set){
   hangOld183(p);
   if(atTill)add652({t:'piece706',k:'look',own:p.id,copy:q.set.id,at,bin:{}});else putAway706('look',q.set,at);
   p.base706=true
  }else{
   if(!atTill&&pockets727(q))storePockets706(q);
   if(at)q.at=at;else lay664(q)
  }
 }
 refresh727()
}
function fit727(q){return sized727(cuts727[q.k])&&q.size<targetSize110(p.f)-1?'This size is too small to fasten.':''}
function equip727(o,a,dest,m,no){
 const q=a.q,v=cuts727[q.k],t=slotType651(dest),wear=t==='wear706'||dest==='use706';
 if(p.armed||p.down||p.ward||swimming()||inFacility()||exchange||G.heat||p.q.length&&!seat244()||p.ride&&(abs(car()?.s||0)>.35||!['gloves','head','scarf'].includes(v.slot)))return no('Stop somewhere safe to change.');
 if(base349())return no('Get dressed before changing individual layers.');
 if((v.cells||v.slot==='top')&&(dialogue?.phone||ringing292()))return no('Finish using the phone first.');
 if(wear){
  if(t==='wear706'&&dest!=='wear706:'+v.slot)return no('Use the '+slots727[v.slot].toLowerCase()+' slot.');
  if(worn727(q))return no('Already wearing this piece.');
  if(q.own!==p.id)return no('This belongs to another resident.');
  if(fit727(q))return no(fit727(q));
  const plan=exchange727(v.slot,q,a.box?m:null);if(plan.why)return no(plan.why);
  if(a.box&&m?.private)robbed662(m);
  stow727(plan);q.at=at727(q.k);refresh727();
  if(v.cells&&q.bin){restorePockets706(q);delete q.bin;delete q.order}
  o.result='Wearing '+v.name+(plan.swaps.length?' · '+(plan.swaps[0].q.set?'Outfit':'Previous piece')+' → '+plan.swaps[0].where:'')
 }else{
  const size=bulk727(q),box=t==='box';
  if(box){
   if(!safe651(m)||m.coat706&&size>1||m.side&&m.side!=='trunk'&&size>2||volume550(m)+size>m.cap)return no('Choose a larger container.');
  }else if(t==='bag'){if(!live651('bag:0')||freeBag706()<size)return no('Not enough bag space. Try a hand or nearby storage.')}
  else if(t==='pocket'){if(size>1||!live651(dest)||kit651().at.some(e=>e.s===dest))return no('Choose a free pocket or a larger container.')}
  else if(t!=='hand')return no('Choose a hand, bag or nearby storage.');
  if(v.cells)storePockets706(q);
  if(box&&m.id==='ground')lay664(q);else q.at=box?key651(m):me652(t==='bag'?'bag':dest);
  if(box&&m.spot)m.spot.rest699=true;
  o.result=v.name+' → '+(box?m.name:slotName651(dest))+(v.cells?' · Pockets stay with the piece.':'')
 }
 refresh727();kit651();o.pick='';o.layers727=true;say651(o,o.result)
}
function actions727(o,a,m,go,store,take,hand,openPocket){
 const q=a.q,bag=live651('bag:0')&&freeBag706()>=bulk727(q);
 if(worn727(q))return go('Take off',bag?'bag':hand||'box')+store+putInCloset711(o,a,m);
 return go('Wear','wear706:'+cuts727[q.k].slot)+(pockets727(q)?btn('Pockets',()=>openPocket(q),'small'):'')+(a.box?(bag?go('Take','bag'):''):store)+take
}
function find727(o,slot){
 const list=sources550(o.car).slice(1),items=things652().objs.filter(q=>q.own===p.id&&layer727(q)&&!worn727(q)&&cuts727[q.k].slot===slot);
 const held=items.find(on652);if(held){o.page707=spot652(held)==='bag'?'bag':'gear';return choose707(o,'obj:'+held.id)}
 for(const m of list){const q=items.find(v=>at699(v,m));if(q){o.box=m.id;o.page707='box';return choose707(o,'obj:'+q.id)}}
 refuse707(o,'No '+slots727[slot].toLowerCase()+' within reach. Try your wardrobe or a clothing store.')
}
function grid727(o){
 const layers=equipped727(p),items=Object.values(layers),on=!!o.layers727;
 const cells=on?`<div class="pieces727">${Object.entries(slots727).map(([s,label])=>tile707(o,layers[s]?read651(o,'obj:'+layers[s].id):null,'wear706:'+s,label,'gear707')).join('')}</div>`:'';
 return `<button class="stack727" type="button" aria-expanded="${on}" ${action(()=>{o.layers727=!on;redraw(true)})}>${ic('shirt',16)} Clothing layers <small>${items.length} worn</small><i>${items.filter(q=>!['underwear','baseTop'].includes(cuts727[q.k].slot)).slice(0,4).map(q=>`<b style="background:${q.c}"></b>`).join('')}</i>${ic('right',14)}</button>${cells}`
}