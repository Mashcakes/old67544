V.look=o=>{
 const f=editModel,salon=o.salon712,motion=o.motion709,shop=L[o.store712];
 const refresh=()=>redraw(true);
 const preview=extra=>`<div class="creation-look"><div id="preview"><div class="id">${motion?previewBadge(f):salon?esc(hairNames[f.hair+1]):esc(wardrobe[f.look][0])}</div></div><div class="actions">${previewZoom(o)}${salon?'':poseQuick(o)}</div>${extra}</div>`;
 const view=(title,sub,head,extra,buttons)=>panel(title,sub,`<div class="cols create-cols counter712"><div>${head}${dressingFields(f,o,refresh)}</div>${preview(extra)}</div>`,btn('Cancel',back)+buttons,'',salon?'spark':'shirt');
 if(motion)return view('Movement',esc(p.f.name),'','',btn('Apply',()=>{for(const k of ['walk','gesture','expression'])p.f[k]=f[k];saveTimer=39;back()},'primary',false,'check'));
 if(!shop||p.lot!==o.store712)return panel('Counter closed','','<p>Return to the shop to continue.</p>',btn('Back',back));
 const ok=!p.q.length&&!p.armed&&!G.heat&&!inFacility(),sub=esc(shop.n)+' · '+money(purse607())+' available';
 if(salon){
  const v=service241(f);
  const cost=v?`<div class="fit-receipt"><div class="between"><b>${v.label}</b><strong>${money(v.fee)}</strong></div><small>${v.mins} min · Pay after styling</small></div>`:'';
  return view('Stylist',sub,'',cost,btn(v?'Book · '+money(v.fee):'Choose a service',changeLook,'primary',!v||!ok||purse607()<v.fee,'check'))
 }
 const q=order712(f,o),spare=!q.lines.length,plan=spare?order712(f,o,true):q;
 const wrap=packPlan712(plan,false,f),wear=packPlan712(plan,true,f),cost=money(plan.total),short=purse607()<plan.total;
 const receipt=plan.lines.length?`<section class="fit-receipt purchase712"><div class="between"><b>${spare?'Spare copy':'Your selection'}</b><strong>${cost}</strong></div>${plan.lines.map(v=>`<div class="between"><span>${esc(v.name)}</span><b>${money(v.price)}</b></div>`).join('')}<small>${short?'Not enough funds.':wrap.why||'Pack in '+esc(wrap.info)}${spare?'':wear.why?'<br>'+esc(wear.why):'<br>Wear out · '+(wear.info==='Worn'?'Put on at checkout':'Old pieces → '+esc(wear.info))+(q.lines.some(l=>l.k==='look')?'<br>Move pocket contents to the new outfit.':'')}</small></section>`:'';
 const change=btn(spare?'Buy spare · '+cost:'Buy to inventory',()=>checkout712(o,false,spare),spare?'primary':'',!plan.lines.length||!ok||!!wrap.why||short,'bag');
 return view(o.swimShop?'Swimwear':'Fitting room',sub,'',receipt,change+(spare?'':btn('Buy & wear · '+cost,changeLook,'primary',!!wear.why||!ok||short,'check')))
};
