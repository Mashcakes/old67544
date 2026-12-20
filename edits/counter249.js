const verbs249={buy:'Buy',sell:'Sell',pawn:'Pawn',redeem:'Redeem',extend:'Extend'};
function emblem249(v){
 const k=v.k,face=v.kind==='phone',gold=held249(v),keys=v.kind==='furn'&&k==='piano',tool=v.kind==='tool';
 const ink=face?deviceSpec(handsetModels[k]).color:gold?'#d6a758':tool?'#ce7351':v.col||'#799eac';
 const svg=face?'<rect x="14" y="3" width="20" height="34" rx="4" fill="#121623" stroke="currentColor" stroke-width="2"/><rect x="16.5" y="7" width="15" height="25" rx="1" fill="currentColor"/><path fill="#ffffff5e" d="M17 20L31 8V20L17 30Z"/><circle cx="24" cy="34.5" r="1" fill="white"/>':v.kind==='wrist'?'<path stroke="currentColor" stroke-width="12" d="M24 2V38"/><circle cx="24" cy="20" r="12" fill="#0c1923" stroke="#ffd987" stroke-width="3"/><path d="M24 13V20L30 23" stroke="#fff" stroke-width="2" fill="none"/>':gold?'<path d="M6 5Q23 40 42 5M10 5Q24 35 38 5" stroke="#ffe8b4" stroke-width="1.4" fill="none"/><path fill="currentColor" stroke="#ffe8b4" d="M24 20l7 7-7 8-7-8Z"/>':tool?'<rect x="5" y="12" width="38" height="23" rx="4" fill="currentColor"/><path stroke="#ffc298" stroke-width="3" d="M17 12V7h14v5M6 22h36" fill="none"/><path stroke="#263346" stroke-width="5" d="M14 20v5m21 0v-5"/>':keys?'<rect x="2" y="8" width="44" height="24" rx="3" fill="currentColor"/><path stroke="#f6ede5" stroke-width="13" d="M5 23h38"/><path stroke="#202438" stroke-width="3" d="M10 16v8m6 0v-8m11 0v8m6 0v-8m6 0v8"/>':/radio|speaker|stereo|console|disco/.test(k)?'<rect x="3" y="9" width="42" height="25" rx="3" fill="currentColor"/><g stroke="#b1d9d9" fill="#273344" stroke-width="2"><circle cx="14" cy="22" r="7"/><circle cx="34" cy="22" r="7"/></g><path stroke="white" d="M8 9L32 2"/>':['weights','bike','coffeemaker','arcade'].includes(k)?'':'<rect x="2" y="6" width="44" height="27" rx="2" fill="currentColor"/><path fill="#1a2133" d="M5 9h38v21H5zM14 35h20v2H14z"/><path fill="#86c9ea45" d="M5 26L24 9h13L12 30H5Z"/>';
 return `<i class="emblem249" style="color:${ink}">${svg?`<svg aria-hidden="true" viewBox="0 0 48 40">${svg}</svg>`:ic(FURN[k][7],24)}</i>`
}
function lotCard249(v,mode){
 const [name,,where]=info249(v),pledged=mode==='slips',sell=mode==='sell',tag=sell?'Appraise':pledged?money(v.amount+fee249(v)):money(price249(v).ask);
 const state=v.kind==='furn'?Math.round(v.condition)+'% · ':'';
 const detail=pledged?'#'+v.id+' · By '+dueLabel249(v.due):state+(sell?where:v.kind==='phone'?info249(v)[2]+' · Reset':where);
 return `<button class="lot249" aria-label="${sell?'Appraise':pledged?'Ticket '+v.id:'Inspect'} ${esc(name)}" ${action(()=>show('deal249',{v,mode}))}>${emblem249(v)}<span><b>${esc(name)}</b><small>${esc(detail)}</small></span><strong>${tag}</strong>${ic('right',14)}</button>`
}
function slips249(){
 const s=G.pawn249;if(!s?.loans.length&&!s?.closed256.length)return '';
 const n=s.loans.length;
 return tile('clock',n?'Pawn tickets · '+n:'Pawn tickets',n?'Next due '+dueLabel249(Math.min(...s.loans.map(v=>v.due))):'Closed tickets and resale tags',()=>show('slips249'))
}
V.slips249=()=>panel('Pawn tickets','Pawn Kings · '+money(G.cash),tickets256(G.pawn249),btn('Back',back)+btn('Find counter',()=>openMap('pawn'),'primary',false,'pin'),'narrow pawn249','clock');
function counter249(o){
 const s=G.pawn249??=readPawn249(G);roll249(s);due249();
 const tab=['sell','slips'].includes(o.tab)?o.tab:'buy',selling=tab==='sell',tickets=tab==='slips',l=L.pawn;
 const list=selling?goods249():s.stock,empty=selling?'Nothing to appraise just now. Bring tools, unworn jewelry or a spare phone.':'Sold out. New arrivals tomorrow.';
 let notes=selling?'We take repair kits, parts, spare phones and unworn watches or jewelry not in saved outfits. We collect working equipment from home storage.':tickets?'Finish at the counter by closing. Each ticket can be extended once for seven days.':'Each tag is for one item. Inspect it for condition and delivery.';
 const top=`<div class="sign249"><span>PK <i>•</i> MARKET ROW</span><strong>Pawn Kings</strong><small>${hoursLabel(l)} · ${short227(G.day,true)}</small></div>`;
 const cash=`<div class="till249"><span>Cash <b>${money(G.cash)}</b></span><span>Register <b>${money(s.funds)}</b></span></div>`;
 const page=top+cash+tabs({buy:'Showcase',sell:'Sell or pawn',slips:'Tickets · '+s.loans.length},tab,k=>{o.tab=k;redraw()})+collectionLink()+`<p>${notes}</p>`+(tickets?tickets256(s):list.length?list.map(v=>lotCard249(v,tab)).join(''):`<div class="note">${empty}</div>`);
 return panel('Pawn counter','Market Row · '+usClock44(G.h),page,btn('Back',back)+btn('Inventory',()=>show('bag',{}),'primary',false,'bag'),'narrow pawn249','bag')
}
V.deal249=o=>{
 const {v,mode}=o,s=G.pawn249,[name,,where]=info249(v),held=mode==='slips',sale=mode==='sell';
 const kind=held?'redeem':sale?'sell':'buy';
 const nowDeal=brokerDeal249(v,kind,o.raise),other=held&&!v.renew?'extend':sale?'pawn':'',alt=other&&brokerDeal249(v,other,o.raise);
 const offsite=!counterOpen(L.pawn),when=held?v.due:G.day+7;
 let line=`<div class="hero249">${emblem249(v)}<div><h2>${esc(name)}</h2><small>${esc(where)}</small></div></div>`;
 if(v.kind==='furn')line+=timeFact('Tested condition',Math.round(v.condition)+'%')+`<p>Pickup and delivery between the counter and home storage included. Place it through Build &amp; Buy.</p>`;
 if(v.kind==='phone')line+=seal256(v)+`<p>${sale?'A sale resets this phone. A pawn loan keeps your apps, settings and accessories sealed until expiry.':held?'Redeem to get your phone back intact. It will be wiped if the ticket expires.':'Factory reset · No accessories. Switch to this phone in Devices.'}</p>`;
 if(!sale&&!held)line+=timeFact('Tag','#'+v.id);
 if(sale){
  const t=price249(v,o.raise);
  line+=timeFact('Cash offer',money(t.sale))+timeFact('Loan advance',money(t.loan));
  if(s.asked!==G.day)line+=btn('Ask for a better offer',()=>{
   if(s.asked===G.day)return;s.asked=G.day;saveTimer=40;
   const high=p.skills.social+relation('ray').trust*.06+mix69(G.day,G.seed,249)%8>=4;
   o.raise=high?.08:0;o.say=high?'“I can do a little better on this one.”':'“That’s as far as I can go today.”';redraw(true)
  },'fill',false,'chat');
  line+=`<p>${o.say||'One counteroffer a day. A sale is final.'}</p>`
 }
 if(held||sale){
  const amount=held?v.amount:price249(v,o.raise).loan,fee=fee249({amount});
  line+=`<div class="ticket249"><div>${held?'CLAIM #'+v.id:'7-DAY PAWN LOAN'}</div>${timeFact('Advance + fee',money(amount)+' + '+money(fee))}${timeFact('To redeem',money(amount+fee))}${timeFact('Due',dueLabel249(when))}${held?terms256(v):''}<p>${held?'':'Check Inventory or Calendar. '}After closing, unclaimed items go on sale and you owe nothing.</p></div>`
 }else line+=timeFact('Purchase',money(-nowDeal.amount));
 line+=timeFact('Cash available',money(G.cash))+timeFact('At the counter',nowDeal.mins+' min');
 if(!offsite){for(const issue of new Set([nowDeal.issue,alt?.issue]))if(issue)line+=`<p class="gold">${esc(issue)}</p>`}
 const act=(k,d,cls)=>btn(verbs249[k]+' '+money(abs(d.amount)),()=>commit249(o,k),cls,!!d.issue);
 return panel(held?'Claim ticket':sale?'Appraisal':'Inspect item','Pawn Kings · '+short227(G.day,true),line,offsite?btn('Find counter',()=>openMap('pawn'),'primary fill',false,'pin'):btn('Back',back)+(other?act(other,alt,''):'')+act(kind,nowDeal,'primary'),'narrow pawn249','bag')
};