function previewBadge(f){return `<span id="fit-height">${standingCm(f)} CM</span> · ${walkProfile(f)[0].toUpperCase()}`}
function poseQuick(o){return btn(o.pose==='walk'?'Stand':'Walk',()=>{o.pose=o.pose==='walk'?'idle':'walk';o.closeUp=false;redraw(true)},'small '+(o.pose==='walk'?'selected':''),false,'body')}
function temperamentFields(f,refresh){
 return `<div class="facet-box"><h3>Temperament</h3><p>How you handle pressure, learn and talk to people.</p>${[['Patience','patience'],['Curiosity','curiosity'],['Assertiveness','assertive'],['Sensitivity','sensitivity']].map(([n,k])=>range(n,f[k],0,10,1,v=>f[k]=v)).join('')}</div><h3>What draws you in</h3>`+select('Relationship priorities',f.priority,priorityNames,v=>f.priority=v)+select('Style you notice',f.styleTaste,tasteNames,v=>f.styleTaste=v)+`<div class="cols keep">${select('Stature',f.stature,stanceNames,v=>f.stature=v)}${select('Build',f.buildTaste,frameTastes,v=>f.buildTaste=v)}</div><p class="style-copy">These are preferences, not requirements. Age, trust, how you treat one another and life plans can outweigh a first impression.</p>`
}
function attireOptions(k,f,o,sec='All'){
 const creation=current().id==='create';
 return Object.fromEntries(styleGoods[k].flatMap(([n,c,cm],i)=>{
  if(k==='look'&&sec!=='All'&&wardrobe[i][1]!==sec&&!(sec==='Surf'&&i>=30&&i<=32))return [];
  const have=!creation&&wearingOwned(k,i);if(o.owned&&!creation&&!have)return [];
  const desc=k==='shoes'&&cm?' · '+cm+' cm':k==='look'&&sec==='All'?' · '+wardrobe[i][1]:'';
  return [[i,n+desc+(creation||o.owned||!c?'':have?' · Owned':' · '+money(c))]]
 }))
}
function shoeNote(f,creator){
 const pair=footwear[f.shoes],rise=heelGain(f),high=rise>0,platform=f.shoes===10,block=f.shoes===7||platform;
 const silhouette=high?`<path d="M5 6Q12 8 17 4L32 20Q36 23 45 22Q52 23 53 28L51 30H31L14 15L${block?'15':'11'} 31H${block?'6':'8'}L7 16Z"/><path d="M17 8L31 23" stroke="#202333" stroke-width="2"/>`:'<path d="M4 12L12 15L20 10L31 17L48 21Q54 22 53 30H4Z"/><path stroke="#222332" stroke-width="2" d="M4 26H53M18 14l-3 5M23 16l-3 5M27 18l-3 5"/>';
 return `<div class="shoe-summary ${high?'lift':''}"><svg viewBox="0 0 57 36" fill="currentColor" aria-hidden="true">${silhouette}</svg><div><b>${high?pair[2]+' cm heel · +'+rise+' cm lift':'Flat sole · natural height'}</b><small>${standingCm(f)} cm standing${high?' · Shorter steps, '+(block?'more support':'more fatigue'):' · Easy movement'}</small></div></div>`
}
function dressingFields(f,o,refresh){
 const creation=current().id==='create',tab=o.styleTab||'clothes',sec=o.section||'All';
 const choice=(name,k,list)=>select(name,f[k],choiceMap(list),v=>{f[k]=+v;refresh()});
 const item=(name,k,section='All')=>select(name,wearingPiece(f,k),attireOptions(k,f,o,section),v=>{if(k==='glasses'){f.shades=+v===1;f.frames=+v>1?+v-1:0}else f[k]=+v;refresh()});
 const options=(label,k,list)=>select(label,f[k],list,v=>{f[k]=v;refresh()});
 let html=`<div class="style-tabs detail-tabs">${tabs({clothes:'Outfit',head:'Hair & face',shape:'Body',color:'Colors',motion:'Motion'},tab,v=>{o.styleTab=v;o.closeUp=v==='head';o.pose=v==='motion'?'walk':'idle';redraw()})}</div>`;
 if(!creation&&(tab==='clothes'||tab==='head'))html+=`<div class="catalog-mode">${tabs({owned:'My wardrobe · '+ownPieces().look.length,shop:'Shop all'},o.owned?'owned':'shop',v=>{o.owned=v==='owned';o.section='All';if(o.owned){for(const k in styleGoods)if(!wearingOwned(k,wearingPiece(f,k))){if(k==='glasses'){f.frames=p.f.frames;f.shades=p.f.shades}else f[k]=p.f[k]}}delete o.previousFace;refresh()})}</div>`;
 if(tab==='clothes'){
  const groups=['All','Female','Male','Unisex','Surf'].filter(k=>Object.keys(attireOptions('look',f,o,k)).length);
  html+=`<div class="wardrobe-filter">${groups.map(k=>btn(k,()=>{o.section=k;const ids=Object.keys(attireOptions('look',f,o,k)).map(Number);if(!ids.includes(f.look))f.look=ids[0];refresh()},'small '+(k===sec?'selected':''))).join('')}</div>`;
  html+=item('Outfit','look',sec)+item('Footwear','shoes')+shoeNote(f,creation)+`<div class="cols keep fit-pair">${item('Accessory','jewel')}${item('Wrist','wrist')}</div>`;
  html+=`<div class="label">Coordinated colors</div><div class="harmony">${harmonies.map(([name,...colors])=>`<button ${action(()=>{[f.pal.shirt,f.pal.pants,f.pal.accent,f.pal.shoes]=colors;refresh()})} aria-label="${name} palette" title="${name}">${colors.slice(0,3).map(c=>`<i style="background:${c}"></i>`).join('')}</button>`).join('')}</div>`;
  html+=btn('Shuffle outfit',()=>{const list=Object.keys(attireOptions('look',f,o,sec)).map(Number);f.look=pick(list.filter(i=>i!==f.look))??f.look;f.shoes=+pick(Object.keys(attireOptions('shoes',f,o)));let [,shirt,pants,accent,shoes]=pick(harmonies);Object.assign(f.pal,{shirt,pants,accent,shoes});refresh()},'small fill',false,'shuffle');
  html+=`<p class="style-copy">${wetClothes(f)?'Swimwear · easier movement in water.':f.look===40?'Rain shell · extra protection from rain.':[0,2,3,6,8,14,20,21,25,34,35,38,41,43,46,47,49,52].includes(f.look)?'Warm layers.':'Lightweight fabric.'} ${wardrobeSpace(f)}${creation?' Your starting look is included. Buy more pieces in town.':''}</p>`
 }else if(tab==='head'){
  html+=select('Hair style',f.hair,Object.fromEntries(hairNames.map((n,i)=>[i-1,n])),v=>{f.hair=+v;refresh()})+choice('Facial hair','beard',['None','Mustache','Short beard','Goatee'])+item('Eyewear','glasses');
  html+=`<div class="cols keep fit-pair">${choice('Hair finish','streak',['Solid','Honey lights','Silver at temples','Copper streak','Outfit accent'])}${choice('Resting expression','expression',expressionNames)}${choice('Face shape','jaw',['Classic','Tapered','Square','Round','Heart'])}${choice('Brows','brows',['Natural','Soft arch','Full','Straight'])}${choice('Eye makeup','makeup',['None','Soft liner','Winged','Smoky plum','Copper'])}${choice('Lip color','lip',['Natural','Rose','Berry','Brick red','Warm nude','Plum'])}</div>`;
  html+=toggle('Freckles',f.freckles,v=>f.freckles=v)+faceButtons(f,o,refresh)+colorRows(f,['hair','eyes'],refresh);
  if(!creation)html+='<small>Haircuts, highlights and hair color cost $40 together. Reapplying your usual style is free.</small>'
 }else if(tab==='shape'){
  html+=choice('Body shape','body',frameNames)+range('Height · cm',Math.round(f.height*175),148,206,1,v=>{f.height=v/175;if($('fit-height'))$('fit-height').textContent=standingCm(f)+' CM'})+range('Overall size',f.size,15,90,1,v=>f.size=v)+range('Shoulders',f.shoulders,20,80,1,v=>f.shoulders=v)+range('Waist',f.waist,20,80,1,v=>f.waist=v)+colorRows(f,['skin'],refresh);
  html+=`<h3>Hair growth</h3><div class="cols keep fit-pair">${options('Body growth','bodyRate',growthNames)}${options('Facial growth','faceRate',growthNames)}</div>`;
  if(creation)html+=range('Forearm hair',f.forearms,0,100,1,v=>f.forearms=v)+range('Leg hair',f.calves,0,100,1,v=>f.calves=v)+range('Stubble',f.shadow,0,100,1,v=>f.shadow=v);
  html+=`<p class="style-copy">${creation?'Starting coverage. ':''}With biology on, hair grows overnight. Use a sink or mirror to groom. Body hair does not affect hygiene.</p>`
 }else if(tab==='motion'){
  html+=options('Walk style','walk',{auto:'Automatic · '+walkStyles[naturalWalk(f)][0],...Object.fromEntries(Object.entries(walkStyles).map(([k,v])=>[k,v[0]]))});
  html+=select('Gestures',f.gesture,{...gestureNames,auto:'Automatic · '+gestureNames[gestureStyle({...f,gesture:'auto'})]},v=>{f.gesture=v;o.pose='greet';refresh()});
  html+=choice('Resting expression','expression',expressionNames);
  html+=`<h3>Try a movement</h3><div class="demo-moves">${tabs({idle:'Idle',walk:'Walk',greet:'Greet',smile:'Smile',tense:'Tense',sad:'Sad'},o.pose||'idle',v=>{o.pose=v;o.closeUp=['smile','tense','sad'].includes(v);refresh()})}</div>${shoeNote(f,creation)}<p class="style-copy">Automatic styles follow temperament, activity, build and identity. Pick any style to override them. Expressions also change with mood.</p>`
 }else html+=colorRows(f,['shirt','pants','accent','shoes','hair','eyes','skin'],refresh);
 return html
}
const outfitKeys=['pal','look','hair','shades','shoes','jewel','frames','beard','freckles','wrist','streak','lip','makeup','brows'];
const styleKeys=[...outfitKeys,'height','body','size','shoulders','waist','expression','jaw','walk','gesture','bodyRate','faceRate'];
function pinLook(f){
 if(styleQuote(f).newItems.length)return;
 p.outfits=p.outfits.filter(v=>!outfitKeys.every(k=>JSON.stringify(v[k])===JSON.stringify(f[k])));p.outfits.unshift(clone(f));p.outfits=p.outfits.slice(0,5);saveTimer=40
}
function editSavedLook(o,f){for(const k of outfitKeys)editModel[k]=clone(f[k]);o.section='All';delete o.previousFace;redraw(true)}
function changeLook(){
 const f=profile(clone(editModel)),{total,hair}=styleQuote(f),canStore=atShelf(),limit=bagLimit(G.carry.wear,f);
 if(p.q.length||p.ride||G.heat||p.armed||swimming()||inFacility()){toast('Finish your current activity first.');return}
 if(!canStore&&limit<usedSpace(G.inv)&&limit<bagLimit())return toast('Store a few items or wear a larger bag first.');
 if(!styleKeys.some(k=>JSON.stringify(p.f[k])!==JSON.stringify(f[k]))){closeAll();return}
 const place=closestFixture(hair?['stylist','mirror','vanity']:['fit','mirror','vanity']);
 const duration=(hair?25:5)/60,subject=p;
 perform(hair?'vanity':'styleUp',hair?'Hair & styling':'Change outfit',duration,total,()=>{
  if(p!==subject)return;const cost=styleQuote(f),limit=bagLimit(G.carry.wear,f);
  if(limit<bagLimit()&&usedSpace(G.inv)>limit&&!atShelf())return toast('Not enough room in this outfit.');
  if(cost.total>total||cost.total&&!spend(cost.total,cost.hair?'Styling & wardrobe':'Wardrobe purchase'))return;
  for(const {k,i} of cost.newItems)ownPieces()[k].push(i);
  if(atShelf()&&usedSpace(G.inv)>limit)lighten(limit);
  if(p.f.beard!==f.beard)p.f.shadow=f.beard?100:0;
  for(const k of styleKeys)p.f[k]=clone(f[k]);
  if(cost.newItems.length)pinLook(p.f);
  p.bio.wet=0;p.freshLookUntil=now()+8;advance(duration);moodlet('confident','A fresh new look.',5,33);saveTimer=42;
  toast(cost.total?'Added to wardrobe · '+money(cost.total):'Look updated','var(--green)')
 },place);
 if(p.q[0])p.q[0].changing=f
}
function wardrobeLink(){return tile('shirt','My wardrobe',ownPieces().look.length+' outfits · '+footwear[p.f.shoes][0]+' · Shop or change',()=>openLook(),'',!!p.ride||!!G.heat||inFacility()||!!p.q.length)}
V.look=o=>{
 const quote=styleQuote(editModel),total=quote.total;
 const items=quote.newItems.map(v=>[v.name,v.price]);if(quote.cut)items.push(['Hair & styling',quote.cut]);
 const purchase=quote.newItems.length>0,short=G.cash<total;
 const receipt=total?`<div class="fit-receipt"><div class="between"><b>${purchase?'New pieces':'Salon service'}</b>${tag(money(G.cash)+' available',short?'bad':'good')}</div>${items.map(([n,v])=>`<div class="between"><span>${esc(n)}</span><b>${money(v)}</b></div>`).join('')}<small>${short?'Need '+money(total-G.cash)+' more.':'Charged when styling finishes. Owned items are free to rewear.'}</small></div>`:'';
 const confirm=()=>styleQuote(editModel).total===total?changeLook():redraw(true);
 return panel(o.owned?'My wardrobe':'Fitting room',esc(p.f.name)+' · '+money(G.cash)+' available',`<div class="cols create-cols"><div>${wardrobeHistory()}${lookFields(editModel,()=>redraw(true))}</div><div class="creation-look"><div id="preview"><div class="id">${previewBadge(editModel)}</div></div><div class="actions">${previewZoom(o)}${poseQuick(o)}${btn('Save outfit',()=>{pinLook(editModel);redraw(true)},'small',purchase,'star')}</div>${receipt}${p.outfits.length?`<details class="fit-saved"><summary>Saved outfits · ${p.outfits.length} / 5</summary><div class="stack">${p.outfits.map((f,i)=>btn((i+1)+' · '+wardrobe[f.look][0],()=>editSavedLook(o,f),'small')).join('')}</div></details>`:''}</div></div>`,btn('Cancel',back)+btn((purchase?'Buy & wear':total?'Style':'Apply')+(total?' · '+money(total):''),confirm,'primary',short),'','shirt')
};
function groomLink(){return btn('Hair growth & grooming',()=>show('groom',{}),'fill',false,'shirt')}
function startGroom(part,trim){
 const f=closestFixture(['mirror','vanity','sink','stylist']);if(!f)return toast('Use a mirror, sink or styling station.');
 const duration=(part==='calves'?12:6)/60,k={shadow:'groomFace',calves:'groomLeg',forearms:'groomArm'}[part];
 const count=p.q.length;
 perform(k,(trim?'Trim ':'Shave ')+({shadow:'facial hair',calves:'legs',forearms:'arms'})[part],duration,0,()=>{p.f[part]=trim?17:0;if(part==='shadow')p.f.beard=0;advance(duration);changeNeed({comfort:4});moodlet('calm','Took some time for myself.',2,20);toast('Grooming complete.');saveTimer=39},f)
 if(p.q.length>count)p.q[count].trim=trim
}
V.groom=()=>{
 const f=p.f,here=closestFixture(['mirror','sink','vanity','stylist']);
 const name=v=>v<=.1?'Smooth':v<24?'Light':v<57?'Growing':v<85?'Natural':'Full';
 return panel('Grooming',esc(f.name)+' · Day '+G.day,`<div class="note">${here?'Groom here for free.':'Visit a sink, mirror or stylist to groom.'} ${G.flags.biology?'Hair grows at midnight.':'Biology is off. Growth is paused.'} Body hair is a personal choice, not a hygiene score.</div><div class="stack growth-list">${[['shadow','Facial hair'],['forearms','Forearms'],['calves','Legs']].map(([k,n])=>`<div class="box">${bar(n,f[k],'#efae78',k==='shadow'&&f.beard?['','Mustache','Beard','Goatee'][f.beard]:name(f[k]))}<div class="between"><small>${k==='calves'?12:6} min</small><div class="flex">${btn('Trim',()=>startGroom(k,true),'small',!here||f[k]<=17)}${btn('Shave',()=>startGroom(k,false),'small',!here||!f[k]&&!(k==='shadow'&&f.beard))}</div></div></div>`).join('')}</div><h3>Growth rate</h3><div class="cols keep">${select('Body',f.bodyRate,growthNames,v=>f.bodyRate=v)}${select('Face',f.faceRate,growthNames,v=>f.faceRate=v)}</div><small>Turning off growth leaves current hair in place.</small>`,btn('Back',back)+btn('Find a salon',()=>openMap('salon'),'primary',!!G.heat,'pin'),'narrow','shirt')
};
