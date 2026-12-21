function readTransfer230(v,pc,apps){
 if(!v)return;
 const installed=new Set(arr(apps).map(name106));
 const [key,...wait235]=[...new Set([v.key,...arr(v.wait235).slice(0,63)])].filter(k=>typeof k==='string'&&own(pc?pcTitles:sizes230,k)&&!installed.has(k));
 if(key)return {key,pct:key===v.key?num(v.pct,0,0,.99999):0,paused:!!v.paused,wait235}
}
function storeView230(pc){const v=current();return pc?['info230','software83'].includes(v?.id):v?.id==='phone'&&v.arg.store}
function storeRefresh230(){
 const v=current();if(v?.id==='phone')v.arg.top230=$('panel').querySelector('.device-scroll')?.scrollTop||0;
 restoreFocus235($('panel'))
}
function bindStore230(v){
 const el=$('panel').querySelector('.market-scroll.device-scroll');if(!el)return;
 el.scrollTop=v.arg.top230||0;el.onscroll=()=>{v.arg.top230=el.scrollTop}
}
function downloadProgram(u,key){
 const a=u.data;if(handUnit(u.pc).data!==a||pending235(u).includes(key)||a.apps.includes(key))return;
 if(!u.pc&&a.charge<2)return show('controlCenter');
 if(!u.pc&&builtIn(key))return;
 if(!enqueue235(handUnit(u.pc),[key]).count)return toast('Not enough storage. Remove an app or switch devices.');
 storeRefresh230()
}
function transferBar230(u){
 const a=u.data,d=a.transfer230;if(!d)return '';
 const name=title230(u,d.key),pct=Math.floor(d.pct*100),size=appMB230(u.pc,d.key);
 const toggle=()=>{d.paused=!d.paused;saveTimer=38;storeRefresh230()};
 const cancel=()=>{remove235(u,d.key);storeRefresh230()};
 const power=low235(u)?`<button class="waitPower235" ${action(()=>show('controlCenter'))}>${ic('bolt',15)} Charge to resume ${ic('right',13)}</button>`:'';
 return `<section class="batch235" aria-label="Downloads"><div class="transfer230">${infoFor230(u,d.key).icon}<div><strong>${esc(name)}</strong><small><span id="status235">${status235(u,d,size)}</span> · <span id="percent230">${pct}%</span></small><progress id="progress230" value="${d.pct}" max="1" aria-label="Downloading ${esc(name)}"></progress></div><button aria-label="${d.paused?'Resume':'Pause'} download" ${action(toggle)}>${icon190(d.paused?'play':'pause',17)}</button><button aria-label="Cancel download" ${action(cancel)}>${ic('close',16)}</button></div>${power}${waiting235(u)}</section>`
}
function transferTick230(dt){
 // Menus freeze city time; just like Soundwave, the transfer uses real
 // time. Inactive, disconnected or sleeping hardware keeps its offset.
 const s=G.modern;
 if(s.phones[s.phone]?.transfer230)step230(handUnit(),dt);
 if(s.desks[s.pc]?.transfer230&&canOpenPC())step230(handUnit(true),dt)
}
function step230(u,dt){
 const a=u.data,d=a.transfer230,k=d.key;
 const size=appMB230(u.pc,k),visible=storeView230(u.pc);
 const done=a.apps.includes(k)||!u.pc&&builtIn(k);
 if(!done){
  if(d.paused||low235(u)||!u.pc&&a.found121>now()||u.used+size>u.space+1e-7)return;
  let part=Math.min(1-d.pct,dt/duration235(u,size));
  if(!u.pc){
   // Spend only the charge for bytes actually transferred. Keep the last
   // percent for essential controls, even across a long rendering frame.
   const cost=.12+.72*size;
   part=Math.min(part,(a.charge-1)/chargeCost235(u,cost));useCharge(u,part*cost)
  }
  d.pct=Math.min(1,d.pct+part)
 }
 if(!done&&d.pct<1-1e-9){
  if(low235(u)){saveTimer=38;if(visible)storeRefresh230();return}
  if(visible&&$('progress230')){
   $('progress230').value=d.pct;
   const label=status235(u,d,size);if($('status235').textContent!==label)$('status235').textContent=label;
   const line=Math.floor(d.pct*100)+'%';if($('percent230').textContent!==line)$('percent230').textContent=line
  }
  return
 }
 remove235(u,k,true);
 if(!done){a.apps.push(k);if(visible)Sound.play('select221')}
 const view=current();if(!view)return;
 const {id,arg}=view;
 const home=!u.pc&&id==='phone'&&!arg.app151&&!arg.app230&&(!arg.settings170||arg.settings170==='Apps & storage');
 const cloud=!u.pc&&id==='myCloud'&&!arg.pc&&(!arg.tab||arg.tab==='sync');
 if(visible||home||cloud||u.pc&&id==='computer'||id==='devices'&&!!arg.pc===u.pc)storeRefresh230()
}