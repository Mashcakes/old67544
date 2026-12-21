const history106=()=>bookOfTrips().log105.filter(t=>t.owner===p.id);
const when106=t=>'Day '+forDay(t.at)+' · '+usClock44(t.at);
V.wallet106=()=>{
 const b=bookOfTrips();
 const card=(key,name,icon,caption)=>`<button class="method106" aria-pressed="${key===b.account105}" ${action(()=>{b.account105=key;saveTimer=38;back()})}>${ic(icon,23)}<span><b>${name}</b><small>${caption}</small></span><strong>${money(balance105(key))}</strong><i></i></button>`;
 return shell106(`<div class="vtBody106"><h1>Payment method</h1><p>Pay the quoted fare when a driver accepts. Cancel before boarding for a full refund to the same account.</p>${card(false,'Cash','money','On hand')}${card(true,'Palmera Trust','cards','Checking account')}<p>Extras and tips use the payment method you booked with.</p></div>`,{cls:'account106'})
};
V.activity106=()=>{
 const items=history106(),rows=items.map(t=>`<button class="past106" ${action(()=>show('receipt106',{t}))}>${carArt106(t.product,t.color)}<div><b>${esc(t.to)}</b><small>${when106(t)}${t.score?' · ★ '+t.score:''}</small></div><strong>${money(total106(t))}</strong>${ic('right',17)}</button>`).join('');
 return shell106(`<div class="vtBody106"><h1>Activity</h1>${rows||'<p>No trips yet. Completed rides will appear here.</p>'}</div><div class="tray106">${moneyButton106()}<button class="soft106" ${action(back)}>Back to rides</button></div>`,{cls:'account106'})
};
function tip106(t,amount){
 if(!history106().includes(t)||t.tip||!Number.isInteger(amount)||amount<1||amount>100)return;
 confirmBox('Tip '+t.driver.split(' ')[0]+'?',money(amount)+' from '+funds106(t.account)+'. The full tip goes to your driver.',()=>{
  if(!t.tip&&history106().includes(t)&&pay105(t.account,amount,'Vylo tip · '+t.driver)){t.tip=amount;saveTimer=38}back()
 },'Send '+money(amount))
}
V.receipt106=o=>{
 const t=o.t;if(!history106().includes(t))return V.activity106();
 const row=(label,v)=>`<div class="fareLine106"><span>${label}</span><strong>${money(v)}</strong></div>`;
 const bills=row(service105(t.product),t.base)+(t.extra?row('Priority',t.extra):'')+(t.shortcut?row(t.product==='express'?'Express service':'Skip ahead',t.shortcut):'')+(t.tip?row('Tip',t.tip):'')+row('Total · '+funds106(t.account),total106(t));
 const star=[1,2,3,4,5].map(k=>`<button aria-pressed="${k<=t.score}" aria-label="${k} star${k===1?'':'s'}" ${action(()=>{t.score=k;saveTimer=38;redraw(true)})}>${ic('star',24)}</button>`).join('');
 const tip=t.tip?'':`<div class="tip106">${[...new Set([.12,.18,.25].map(m=>Math.max(1,Math.round(t.paid*m))))].map(a=>`<button class="soft106" ${action(()=>tip106(t,a))} ${balance105(t.account)<a?'disabled':''}>Tip ${money(a)}</button>`).join('')}</div>`;
 const again=t.id&&publicStop(L[t.id])&&!t.early?`<button class="cta106" ${action(()=>{closeAll();openRides('share',L[t.id])})} ${distanceToLot(outside(),L[t.id])<10?'disabled':''}>Ride again</button>`:'';
 return shell106(`<div class="vtBody106"><h1>${t.early?'Early stop':'Trip receipt'}</h1><p>${when106(t)} · ${miles106(t.meters)} · ${t.duration} city min</p>${stops106(t.from,t.to)}<div class="bills106">${bills}</div><div class="driver106">${carArt106(t.product,t.color)}<div><b>${esc(t.driver)}</b><small>${esc(CAR[t.car].n)} · ${esc(t.plate)}</small></div></div><div class="stars106">${star}</div><div class="rateNote106">${!t.score?'How was your ride?':t.score<3?'We’ll avoid this car for future Vylo rides.':'Thanks for rating your ride.'}</div>${tip}</div><div class="tray106"><button class="soft106" ${action(back)}>Activity</button>${again}</div>`,{cls:'account106'})
}