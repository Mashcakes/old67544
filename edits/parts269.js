function kitCard269(a){
 return `<article class="gear-model grove269"><div class="machine-frame" style="--tone:${a.color}">${machineDrawing(a)}${tag(a.line)}</div><strong>${a.n}</strong><p>6 cores · 8 GB RAM<br>32 GB · Desk required<br>Build from ${money(a.price+16)}</p>${btn('Configure tower',()=>show('rig269',{unit:'grove',build:true}),'primary fill',false,'tool')}</article>`
}
function board269(fit,k,d){
 const fan=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r+3}" fill="#111827" stroke="#526971" stroke-width="1.7"/>${Array.from({length:8},(_,i)=>`<path d="M0 0Q${r*.8} -4 ${r*.53} ${-.8*r}Q2 ${-r} 0 0" fill="#81b4b4" transform="rotate(${i*45})"/>`).join('')}<circle r="${r*.29}" fill="#344855" stroke="#9aded4"/></g>`;
 const color=p=>k===p?'#ffbf80':d[p]?'#73d9af':'#8297ad';
 const pins=Array.from({length:12},(_,i)=>`<path d="M${47+i*4} 28v9m0 57v9" stroke="#8fbfc3" stroke-width="2"/>`).join('');
 const traces=Array.from({length:9},(_,i)=>`<path d="M21 ${119+3*i}h${72-2*i}l26 -26h68l22 -22v-37" fill="none" stroke="#49757a"/>`).join('');
 const battery=fit.book?'pack269':'psu269';
 return `<svg class="board269" viewBox="0 0 258 207" aria-label="${fit.book?'Notebook':'Tower'} components" role="img"><rect x="6" y="5" width="246" height="196" rx="12" fill="#131d27" stroke="#566477" stroke-width="2"/><rect x="15" y="14" width="228" height="179" rx="6" fill="#27434d" stroke="#3c6068"/>${traces}${pins}<path d="M21 43h9v11h-9zm0 20h9v20h-9zm0 31h10v14H21Z" fill="#94b3ba"/><rect x="39" y="33" width="62" height="64" rx="5" fill="#0f212b" stroke="${color('chip')}" stroke-width="3"/><rect x="46" y="40" width="48" height="50" rx="4" fill="${color('chip')}"/><text x="70" y="68" text-anchor="middle">${fit.cores}C</text>${[0,1,2,3].map((v,i)=>`<rect x="${115+i*12}" y="23" width="8" height="78" rx="2" fill="${v<=d.ram269?color('ram269'):'#182c37'}"/><path d="M${119+i*12} 30v63" stroke="#334855" stroke-width="4" stroke-dasharray="7 4"/>`).join('')}<rect x="176" y="22" width="56" height="60" rx="5" fill="#152830" stroke="${color('fan269')}" stroke-width="2"/>${fan(204,52,22)}<rect x="163" y="91" width="67" height="17" rx="3" fill="${color('storage')}"/><text x="171" y="103">${fit.gb} GB</text><rect x="29" y="119" width="195" height="28" rx="3" fill="#172335" stroke="${color('graphics')}" stroke-width="2"/>${d.graphics?fan(51,133,9)+fan(83,133,9):'<path d="M36 133h64" stroke="#697b8d" stroke-width="4" stroke-dasharray="1.5 2"/>'}<text x="117" y="137" style="fill:${color('graphics')}">${fit.labels.graphics}</text><rect x="25" y="158" width="207" height="25" rx="4" fill="${color(battery)}"/><text x="33" y="174">${fit.book?'BAT':'PSU'} · ${fit.labels[battery]}</text><path d="M153 164h70m-70 6h70m-70 6h70" stroke="#1e2c3966" stroke-width="3" stroke-dasharray="2 3"/></svg>`
}
function kit269(o){
 if(o.build){const data=o.kit269??=loadMachine(null,true);return {id:'grove',model:deviceSpec(computerModels.grove),data,pc:true}}
 return handUnit(true)
}
V.rig269=o=>{
 if(o.build&&G.modern.desks.grove||!o.build&&o.unit!==G.modern.pc)return V.devices({pc:true});
 const u=kit269(o),d=u.data,book=u.model.os==='book',fruit=u.model.line==='MacFruit OS',build=!!o.build;
 const spec=o.plan269??=Object.fromEntries(Object.keys(parts269).map(k=>[k,d[k]]));
 const q=rigQuote269(u,spec,build),f=q.fit;
 const keys=book?(u.id==='reed'?['ram269','storage','pack269']:u.id==='dash'?['storage','pack269']:['pack269']):fruit?['storage']:['chip','ram269','storage','graphics','psu269','fan269'];
 const k=o.part269??=keys[0],selected=spec[k],cost=n=>parts269[k][1+n]-parts269[k][1+d[k]];
 const choices=[0,1,2].map(n=>{
  const test=fit269(u,{...spec,[k]:n});
  return `<button aria-pressed="${selected===n}" ${n<d[k]?'disabled':''} ${action(()=>{spec[k]=n;redraw(true)})}><strong>${test.labels[k]}</strong><small>${n===d[k]?build?'Included':'Installed':n<d[k]?'Lower tier':'+'+money(cost(n))}</small></button>`
 }).join('');
 const list=keys.map(part=>`<button aria-pressed="${k===part}" ${action(()=>{o.part269=part;redraw(true)})}><span>${parts269[part][0]}</span><b>${spec[part]!==d[part]?'+ ':''}${f.labels[part]}</b></button>`).join('');
 const tips={chip:'More cores shorten paid briefs. Fast chips need more cooling.',ram269:'Faster previews and more room for open programs.',graphics:'Dedicated graphics raise creative pay and practice gains.',storage:'Space for apps, queued packages and local files.',psu269:'Power every part at peak load. The whole machine must fit.',fan269:'Keep sustained projects at full speed.',pack269:'More watt-hours extend unplugged use. The charger stays the same.'};
 const data=book?`${f.mem} GB RAM · ${f.gb} GB SSD`:`${f.watts} / ${f.power} W · ${f.heat} / ${f.limit} W cooling`;
 const warning=f.why||(!book&&f.heat>f.limit?'Thermal limit · 9% slower on long jobs. Upgrade cooling to recover speed.':'');
 const issue=q.issue&&q.issue!==f.why?q.issue:'';
 const summary=`<section class="case269"><small>${u.model.line} · ${book?'Notebook':fruit?'Integrated':'Desktop'}</small><h2>${u.model.n}</h2><div class="core269">${board269(f,k,spec)}<div class="parts269">${list}</div></div><div class="load269"><b>${data}</b><strong>${f.speed.toFixed(2)}×</strong></div>${book?'':meter(100*Math.min(1,f.watts/f.power),f.watts>f.power?'#ff846e':'#78cdbb')}</section>`;
 const option=`<div class="between"><h3>${parts269[k][0]}</h3>${q.lines.length?btn('Reset parts',()=>{delete o.plan269;redraw(true)},'small'):''}</div><div class="options269">${choices}</div><p>${tips[k]} ${keys.length===1?'Other components are sealed on this model.':''}</p>`;
 const terms=`<section class="invoice269"><div class="between"><b>${q.doIt?'Home workshop':q.shop.n}</b>${tag(q.cost?q.mins+' min':hoursLabel(q.shop))}</div>${build?timeFact('Base tower',money(q.start)):''}${q.lines.map(([key,c])=>timeFact(parts269[key][0]+' · '+f.labels[key],money(c))).join('')}${q.cost?timeFact(q.doIt?'Self-install':'Assembly & testing',q.doIt?'No labor fee':money(q.labor))+timeFact('Total',money(q.cost)):''}</section>`;
 const directions=!q.doIt&&techAt()!==q.shop?btn('Find '+q.shop.n,()=>openMap(q.shop.id),'fill small',false,'pin'):'';
 const hint=!fruit&&!build&&!q.doIt?'<p>Install at home with a working bench, power and Mechanic level 1 to save labor.</p>':'';
 const buttons=btn('Back',back)+btn((build?'Build':'Install')+(q.cost?' · '+money(q.cost):''),()=>install269(u,build,spec),'primary grow',!!q.issue,'tool');
 return panel(build?'Configure tower':'Hardware',money(G.cash)+' available',`<div class="workshop269"><div>${summary}${book?powerPanel269(u):''}</div><div>${option}${warning?`<p class="advice269">${warning}</p>`:''}${terms}${issue?`<p>${issue}</p>`:''}${directions}${hint}</div></div>`,buttons,'partsPanel269','tool')
};