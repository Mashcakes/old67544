// Navigation within the gated console uses the same sections as search.
function jump685(o,k,name=modules371[k][0],setup=null){
 return btn(name,()=>{if(setup)setup();delete o.undo371;o.tab=k;o.menu371=false;o.search371='';redraw()},'small',false,modules371[k][1])
}
function quickLinks685(o){
 return `<div class="actions jump685">${['slots685','device','cycle687','mods688','hud689'].filter(k=>own(modules371,k)).map(k=>jump685(o,k)).join('')}</div>`
}
function match685(term,visible){
 const names={device:'phone phones pairing pair battery cable charger charging usb laptop computer computers wireless',slots685:'wallet pockets slots backpack bags keys cards watch',cycle687:'menstrual period ovulation fertility',mods688:'mods upgrades drivetrain transmission engine gearbox wheels tires tyres custom',hud689:'glass transparent translucent'};
 const id=Object.keys(names).find(k=>names[k].split(' ').includes(term));
 return id&&visible.find(b=>b.textContent===modules371[id]?.[0])
}
const pair685=(...fields)=>`<div class="pair685">${fields.join('')}</div>`;
const receipt685=text=>text?`<div class="result685" role="status">${esc(text)}</div>`:'';
function refresh685(o){delete o.undo371;hudTimer=0;saveTimer=39;redraw(true)}
function choose685(o,label,value,list,set){
 return select(label,value,list,v=>{if(!own(list,v))return;set(v);refresh685(o)})
}
function recover685(o,type,id){
 const s=store651(),k=kit651();
 if(type==='phone'){
  const d=G.modern.phones[id];if(!d||!s.left[id]||d.found121<AWAY651)return;
  delete s.left[id];d.found121=0;d.cord672='';
  if(id!==G.modern.phone){d.place300=canPack301()?carried300():'shelf';burden652.at=-9;kit651();return}
  k.phone='pocket:0';radar139.next=0
 }else if(type==='wallet'){
  const w=s.wallets[p.id];if(!w)return;
  G.cash+=w.cash;delete s.wallets[p.id];k.wallet='pocket:0'
 }else{
  const q=ensure652().objs.find(q=>q.id===id&&q.own===p.id&&mine652.includes(q.t));if(!q||on652(q)||!real651(q.at))return;
  q.at=me652('pocket:0')
 }
 o.result='Returned to '+slotName651('pocket:0').toLowerCase()+'.';burden652.at=-9;kit651()
}
function inventory685(o,{quick}){
 tidy651();const s=ensure652(),k=kit651(),bag=bagTypes[G.carry.wear],carried=k.at,objects=s.objs.filter(q=>q.own===p.id&&mine652.includes(q.t));
 const volume=carried.reduce((n,e)=>n+(slotType651(e.s)==='bag'?e.n*liters(e.k):0),0),extra=load300()+printLoad363();
 const arms=carried.filter(e=>e.s==='arms').reduce((n,e)=>n+e.n,0),weight=load652();
 const pack=()=>{k.at=[];kit651();o.result='Repacked the stacks. Personal items stayed in place.'};
 let h=group371(esc(bag.name),`${pocketCount651()} pockets · ${lbs652(weight)} carried · ${lbs652(comfort652())} comfort limit`,
  `<div class="meter685" aria-hidden="true"><i style="width:${bag.space?Math.min(100,100*(extra+volume)/bag.space):0}%"></i></div>`+
  timeFact('Bag space',(volume+extra)+' / '+bag.space+' L')+(extra?timeFact('Devices & books',extra+' L'):'')+(arms?timeFact('Overflow',arms+' in arms'):'')+(haul652()?timeFact('Both hands',name652(haul652())):'')+
  action371(btn('Open inventory',()=>show('bag'),'small',!can651(o),'bag'),quick('Repack',pack,'reset180',!carried.length),jump685(o,'inventory','Edit counts'),jump685(o,'storage550','Nearby storage')));
 const slot=s=>slotType651(s)==='bag'&&s.includes(':')?bag.name+' '+(slotNo651(s)+1):slotName651(s);
 const refs=Object.fromEntries(carried.map(e=>[itemCell651(e).ref,ITEMS[e.k][0]+' × '+e.n+' · '+slot(e.s)]));
 const add=(ref,where)=>{const a=read651(o,ref);if(a&&!a.box)refs[ref]=a.name+' · '+(where==='worn'?'Worn':slot(where))};
 add('phone',k.phone);add('wallet',k.wallet);add('cash:wallet','wallet');for(const x of Object.keys(k.loose))add('cash:'+x,x);
 for(const v of s.objs)if(on652(v)&&v.t!=='furn'&&v.t!=='notes')add('obj:'+v.id,spot652(v));
 for(const t in worn652)if(wearing652(t))add('worn:'+t,'worn');
 const ref=own(refs,o.ref685)?o.ref685:Object.keys(refs)[0],a=read651(o,ref);
 if(a){
  const target={},item=a.type==='item',cash=a.type==='cash';
  const from=item?a.e.s:cash?a.from:a.q?spot652(a.q):a.type==='worn'?'worn':k[a.type];
  const offer=d=>{if(d===from||d==='bag'&&slotType651(from)==='bag')return;const e=item&&carried.find(v=>v.s===d);target[d]=slot(d)+(e?' · '+ITEMS[e.k][0]:'')};
  if(item&&!haul652()){offer('hand:l');offer('hand:r')}
  const bulky=a.q?.t==='gun'&&long664(a.q.k)||a.q?.t==='junk'&&a.q.k==='umbrella';
  if(!bulky)for(let n=0;n<pocketCount651();n++)offer('pocket:'+n);
  if(live651('bag:0'))offer('bag');if(wallet651()&&(cash||['bank','id','license'].includes(a.q?.t)))offer('wallet');
  const dest=own(target,o.to685)?o.to685:Object.keys(target)[0],split=(cash||item)&&a.n>1,batch=split?valid(o.batch,['one','half','all'],'one'):'one';
  const pick=pick371(o,'ref685','Carried item',refs,ref);
  const fields=dest?pair685(pick371(o,'to685','Move to',target,dest),split?pick371(o,'batch','Amount',{one:cash?'Up to $20':'One',half:'Half',all:'All'},batch):''):'<p>No other slot fits this item. Use inventory to put it down.</p>';
  const place=()=>{delete o.undo371;o.batch=batch;delete o.ref685;delete o.to685;burden652.at=-9;move651(o,ref,dest)};
  h+=group371('Slot placement','Use a free slot, combine stacks or swap items that fit. Open inventory to transfer to a container.',pick+fields+action371(btn('Move item',place,'small primary',!dest||!can651(o),'right'))+receipt685(o.result))
 }
 const goods=Object.fromEntries(Object.entries(ITEMS).sort((a,b)=>a[1][0].localeCompare(b[1][0])).map(([id,d])=>[id,d[0]+' · '+liters(id)+' L']));
 const id=own(goods,o.good685)?o.good685:'water',n=G.inv[id]||0;
 const give=count=>{const got=giveItem(id,count);burden652.at=-9;const e=kit651().at.find(e=>e.k===id);o.ref685=e?itemCell651(e).ref:'';o.result=ITEMS[id][0]+' · '+(got<0?'Removed one':got+' carried, '+(count-got)+' sent home')};
 h+=group371('Counted goods',n+' carried · '+(G.carry.shelf[id]||0)+' on home shelves. Extras go home when full.',pick371(o,'good685','Item to give',goods,id)+action371(quick('Give one',()=>give(1)),quick('Give five',()=>give(5)),quick('Remove one',()=>give(-1),'close',!n)));
 const parked=s.wallets[p.id],left=s.left[G.modern.phone];
 const lost=objects.filter(q=>!on652(q)&&real651(q.at));
 const returnRow=(title,text,fn)=>`<div class="row685"><span>${esc(title)}<small>${esc(text)}</small></span>${quick('Recover '+title,fn,'back')}</div>`;
 h+=group371('Wallet & essentials','Recover an existing belonging without copying it or reissuing documents.',
  (parked?returnRow('wallet',where651(parked.key)+' · '+money(parked.cash),()=>recover685(o,'wallet')):timeFact('In wallet',money(inWallet651(k)))+timeFact('Loose cash',money(G.cash-inWallet651(k)))+paying652())+
  (left?returnRow('phone',where651(left.key),()=>recover685(o,'phone',G.modern.phone)):timeFact(handUnit().model.n,mapUnit160().found121>now()?'Lost & Found':slot(k.phone)))+
  objects.filter(on652).map(q=>timeFact(name652(q),spot652(q)==='wallet'&&parked?'Stored wallet':slot(spot652(q)))).join('')+
  lost.map(q=>returnRow(name652(q),where651(q.at),()=>recover685(o,'object',q.id))).join(''));
 return h
}
