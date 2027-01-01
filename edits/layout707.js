const names707={water:'Water',snack:'Snack',med:'First aid',kit:'Tool kit',groceries:'Groceries',coffee:'Coffee',parts:'Parts',fuel:'Fuel',pass:'Pass',soda:'Soda',seed:'Seeds',meal:'Meal',detergent:'Detergent'};
function short707(a){
 if(a.type==='item')return names707[a.k]||ITEMS[a.k][0];
 if(a.type==='obj')return ({license:'License',bank:'Bank card',id:'ID card',car:'Car keys',home:'Home keys'})[a.q.t]||a.name;
 return a.type==='phone'?'Phone':a.name
}
function choose707(o,ref){if(o.pick===ref)return cancel707(o);delete o.turn707;o.pick=ref;o.result='';redraw(true)}
function tap707(o,ref,to){
 const a=o.pick&&read651(o,o.pick);
 if(a&&o.pick!==ref&&to&&(to==='use706'||!ref||to.startsWith('pocket:')&&(a.type!=='item'||ref!==to)||to.startsWith('wear706:')&&(a.q?.t==='piece706'||worn652[a.q?.t]||['parcel706','bagat','packup'].includes(a.type))||to==='wallet'&&(a.type==='cash'||['id','bank','license'].includes(a.q?.t))))return move651(o,o.pick,to);
 if(ref)return choose707(o,ref);
 if(to==='use706')return openLook();
 if(to==='wear706:bag')return show('packs');
 if(to.startsWith('wear706:'))return openLook();
 if(to.startsWith('pocket:')||to.startsWith('hand:'))return refuse707(o,'Select something to put here.')
}
function tile707(o,a,to,label='',cls='',style='',click=null){
 const ref=a?.ref||'',on=ref&&o.pick===ref,txt=a?short707(a):'',size=a?.type==='item'&&a.n>1?`<em>×${a.n}</em>`:'',name=[label,a?.name||'Empty'].filter(Boolean).join(': ');
 return `<button type="button" class="thing707 ${cls} ${a?'slot651':'empty707'}${on?' on651':''}" ${style} aria-label="${esc(name)}" title="${esc(name)}" aria-pressed="${!!on}" data-to651="${esc(to)}" data-ref651="${esc(ref)}" ${action(click||(()=>tap707(o,ref,to)))}>${a?`${icon707(a)}<b>${esc(txt)}</b>${size}`:''}${label?`<small>${esc(label)}</small>`:''}</button>`
}
function stack707(o,K,to,title,cls){
 const stack=K.at.find(e=>e.s===to),refs=[];
 if(stack)refs.push(stack.s);
 if(K.phone===to&&read651(o,'phone'))refs.push('phone');
 if(K.wallet===to&&wallet651())refs.push('wallet');
 if(K.loose[to])refs.push('cash:'+to);
 refs.push(...slims652(K,to).map(row=>row[0]));
 return `<div class="bay707 ${cls}" data-to651="${to}"><button class="where707" type="button" ${action(()=>tap707(o,'',to))}>${title}</button>${refs.length?refs.map(r=>tile707(o,read651(o,r),to)).join(''):tile707(o,null,to,title)}</div>`
}
function avatar707(o){
 const equip=(slot,ref,label)=>tile707(o,read651(o,ref),'wear706:'+slot,label,'gear707');
 return `<div class="avatar707"><div>${equip('look','gear706:look',p.base706?'Base layer':'Outfit')}${equip('shoes','gear706:shoes',p.f.shoes===bare458?'Barefoot':'Shoes')}${equip('bag','pack','Bag')}</div><button type="button" class="actor707" data-to651="use706" aria-label="${o.pick?'Use or equip selected item':'Open wardrobe'}" ${action(()=>tap707(o,'','use706'))}>${figure707()}<b>${o.pick?'Use / wear':'Wardrobe'}</b></button><div>${equip('eyes','worn:eyes','Eyes')}${equip('neck','worn:neck','Jewelry')}${equip('wrist','worn:wrist','Wrist')}</div></div>`
}
function pockets707(o,K){
 const n=pocketCount651(),load=haul652(),arms=K.at.filter(e=>e.s==='arms');
 return `<h3 class="caption707">${ic('user',18)} Equipment <small>${esc(shortName(p))}</small></h3>${avatar707(o)}<h4 class="cap707">Hands</h4><div class="hands707">${load?tile707(o,read651(o,'obj:'+load.id),'','Both hands'):stack707(o,K,'hand:l','Left hand','hold707')+stack707(o,K,'hand:r','Right hand','hold707')}</div>${arms.length?'<h4 class="cap707">In your arms</h4><div class="loose707">'+arms.map(e=>tile707(o,read651(o,'arms:'+e.k),'')).join('')+'</div>':''}
 <h4 class="cap707">Pockets <small>${n} ${n>1?'slots':'slot'} · ${p.base706?'Waistband':esc(wardrobe[p.f.look][0])}</small></h4><div class="pouch707">${Array.from({length:n},(_,i)=>stack707(o,K,'pocket:'+i,pocketNames651[i],'pocket707')).join('')}</div>`
}
function boardView707(o,b){
 const markup=[],style=(pos,w,h)=>`style="grid-column:${pos%b.cols+1}/span ${w};grid-row:${Math.floor(pos/b.cols)+1}/span ${h}" data-idx707="${pos}"`;
 for(const r of b.items){
  const text=style(r.pos,r.width,r.height);
  markup.push(tile707(o,r.a,r.a.ref,'','block707'+(r.width*r.height>1?' multi707':'')+(r.turn?' turned707':''),text,()=>{
   const a=o.pick&&read651(o,o.pick);
   if(a&&a.ref!==r.a.ref&&a.type==='item'&&a.k===r.a.k)return move651(o,a.ref,r.a.ref);
   choose707(o,r.a.ref)
  }))
 }
 for(let i=0;i<b.size;i++)if(!b.taken[i])markup.push(`<button type="button" class="hole707" ${style(i,1,1)} aria-label="${b.side==='bag'?'Bag':'Nearby'} cell ${i+1}, empty" data-to651="${b.side}:${i}" ${action(()=>{if(o.pick)place707(o,o.pick,b.side,i);else refuse707(o,'Select an item to move here.')})}></button>`);
 return `<div class="board707" style="--cols:${b.cols}" data-board707="${b.side}" aria-label="${b.side==='bag'?'Bag slots':'Nearby slots'}">${markup.join('')}</div>`
}
function reflow707(o,b){
 if(b.id)delete cells707()[b.id];o.result='Repacked';o.pick='';saveTimer=39;redraw(true)
}
const sort707=(o,b)=>`<button type="button" class="order707" title="Auto arrange" aria-label="Arrange ${b.side==='bag'?'bag':'nearby items'}" ${action(()=>reflow707(o,b))}>${ic('grid',15)}</button>`;
function wallet707(o,K){
 if(!wallet651())return '';
 const f=inWallet651(K),refs=[...(f?['cash:wallet']:[]),...slims652(K,'wallet').map(q=>q[0])];
 return `<div class="wallet707" data-to651="wallet"><button type="button" class="cap707" ${action(()=>o.pick?tap707(o,'','wallet'):choose707(o,'wallet'))}>${ic('cards',17)} Wallet <small>${money(f)} · ${esc(slotName651(K.wallet))}</small></button><div class="notes707">${refs.map(ref=>tile707(o,read651(o,ref),'wallet')).join('')}${!f?tile707(o,null,'wallet','Cash'):''}</div>${paying652()}</div>`
}
function bag707(o,K,b){
 const pack=G.carry.wear,worn=pack!=='none',cap=bagTypes[pack].space;
 const used=Math.max(0,cap-freeBag706());
 return `<h3 class="caption707" data-to651="bag">${ic('bag',18)} ${esc(worn?bagTypes[pack].name:'Bag')} <small>${used} / ${cap} L</small>${worn?sort707(o,b):''}</h3>${worn?`<div class="weight707"><i style="width:${cl(used/cap*100,0,100)}%"></i></div>${boardView707(o,b)}`:`<button type="button" class="emptybag707" data-to651="wear706:bag" ${action(()=>tap707(o,'','wear706:bag'))}>${ic('bag',34)}<b>No bag equipped</b><small>Use your hands and pockets, or put on a bag.</small></button>`}${wallet707(o,K)}<div class="under707">${btn('Bags',()=>show('packs'),'small',false,'bag')}${btn('Equipment',()=>show('gear',{}),'small',false,'shield')}</div>`
}
function near707(o,list,m,b){
 if(!m)return `<h3 class="caption707">${ic('pin',17)} Nearby</h3><p class="note651">Nothing within reach.</p>`;
 const name=esc(m.name),links=list.map(v=>{
  const num=count550(v)+guests651(v).length;
  return `<button type="button" class="site707 ${v===m?'active707':''}" data-to651="site707" data-site707="${esc(v.id)}" aria-pressed="${v===m}" title="${esc(v.name)}" ${action(()=>chooseBox699(o,v.id))}>${ic(v.icon||'box',16)}<span>${esc(v.name)}</span><small>${num}</small></button>`
 }).join('');
 const vol=volume550(m);
 return `<h3 class="caption707" data-to651="box">${ic('pin',18)} Nearby <small>${list.length} in reach</small>${sort707(o,b)}</h3><nav class="reach707" aria-label="In reach">${links}</nav>
 <div class="bar707">${select('Nearby',m.id,Object.fromEntries(list.map(v=>[v.id,v.name])),id=>chooseBox699(o,id))}<small>${vol}${isFinite(m.cap)?' / '+m.cap:''} L</small></div>
 ${m.spot?.pack?tile707(o,read651(o,'packup:'),'','Bag · put on','takebag707'):''}${m.private?'<p class="alert550">Taking someone’s belongings is theft.</p>':''}
 ${boardView707(o,b)}
 <div class="under707">${m.side==='cabin'?'<small>Small items only</small>':''}${m.coat706?btn('Wear outfit',()=>{const v=m.coat706,key=v.at;const from=list.find(b=>key651(b)===key);if(from)o.box=from.id;move651(o,'obj:'+v.id,'wear706:look')},'small',false,'shirt'):''}${m.id!=='ground'&&count550(m)?btn('Move stacks',()=>show('transfer550',{right:m.id,car:o.car}),'small',false,'box'):''}</div>`
}
function actions707(o){
 if(o.page707==='more')return btn('Return to inventory',()=>{o.page707='bag';redraw(true)},'small');
 return detail651(o,read651(o,o.pick),boxOf651(o))
}
function layout707(o,K,list,m,a){
 const gear=o.boards707={bag:board707(o,K),...(m?{box:board707(o,K,m)}:{})};
 delete o.placement707;
 if(!o.page707)o.page707=m&&o.box===o.intent707?'box':'bag';
 const page=o.page707,wide=page!=='more';
 const size=load652(),limit=comfort652(),n=cl(100*size/limit,0,100),tabs=[['gear','You','user'],['bag','Bag','bag'],['box','Nearby','pin'],['more','More','grid']];
 const nav=`<nav class="nav707" aria-label="Inventory sections">${tabs.map(([k,label,icon])=>`<button type="button" data-page707="${k}" data-to651="${k==='bag'||k==='box'?k:k==='gear'?'use706':''}" ${action(()=>{o.page707=k==='more'&&!wide?'bag':k;if(!wide||k==='more'){o.pick='';o.result=''}redraw(true)})} aria-pressed="${k===page}">${ic(icon,16)} ${label}</button>`).join('')}</nav>`;
 const stat=`<div class="bulk707" title="Comfortable up to ${lbs652(limit)}"><span>${ic('bag',16)} <b>${lbs652(size)}</b> / ${lbs652(limit)}${size>limit?' · Heavy':''}</span><div class="weight707"><i style="width:${n}%;${size>limit?'background:var(--orange)':''}"></i></div></div>`;
 return `<div class="above707">${stat}${nav}</div><div class="panes707 ${a?'placing707':''}" data-view707="${page}" ${wide?'':'hidden'}>
 <section class="body651" data-pane707="gear">${pockets707(o,K)}</section><section class="pack707" data-pane707="bag">${bag707(o,K,gear.bag)}</section><section class="near651" data-pane707="box">${near707(o,list,m,gear.box)}</section></div>`
}