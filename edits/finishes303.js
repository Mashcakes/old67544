const lines303=[
 {name:'Honey oak',style:'Flat panel',wood:'#af7950',trim:'#f1e4ce',cab:'#936745',metal:'#574032',tile:'#ece2ce',accent:'#7c8e73',fee:110},
 {name:'Lakeshore',style:'Two-panel Shaker',wood:'#ece4d1',trim:'#fff7e9',cab:'#66887e',metal:'#d1ac63',tile:'#d7e5e0',accent:'#61949a',fee:170},
 {name:'Pacific modern',style:'Reeded walnut',wood:'#87583e',trim:'#47362e',cab:'#374f56',metal:'#e1b877',tile:'#aab9b6',accent:'#cf9061',fee:215},
 {name:'Prairie house',style:'Craftsman',wood:'#64817a',trim:'#f1e3ce',cab:'#ddc6aa',metal:'#394347',tile:'#d2dbd2',accent:'#b86947',fee:195}
];
function finish303(){
 const l=L[p.lot],v=p.lot===homeId()?G.room.mill303:mod((l?.seq||0)+(l?.level246||0)+(l?.front185?.type||0),4);
 return lines303[v]||lines303[0]
}
function finishSamples303(){
 const active=G.room.mill303||0;
 const choices=lines303.map((v,i)=>{
  const on=i===active,apply=()=>{
   if(p.lot!==homeId()||!build||G.cash<v.fee||G.room.mill303===i)return;
   buildRemember();if(!spend(v.fee,v.name+' · interior finishes'))return;
   G.room.mill303=i;saveTimer=38;Sound.play('place221');redraw(true)
  };
  const breaks=[[],[47],[20,27,34,41,48,55,62],[29,36,55]][i];
  const shade=(c,k)=>cssRGB(tint(c,k));
  const doors=[0,1].map(j=>`<rect x="${14+j*20}" y="11" width="19" height="60" fill="${v.wood}"/><rect x="${17+j*20}" y="15" width="13" height="52" fill="${shade(v.wood,.87)}"/>${breaks.map(y=>`<path d="M${16+j*20} ${y}h15" stroke="${v.wood}" stroke-width="3"/>`).join('')}<rect x="${29+j*7}" y="41" width="2" height="7" rx="1" fill="${v.metal}"/>`).join('');
  const fig=`<svg viewBox="0 0 132 78" aria-hidden="true"><rect width="132" height="78" fill="${walls[G.room.wall]}"/><path d="M0 70h132v8H0" fill="${floors[G.room.floor]}"/><path d="M0 67h132v4H0M10 71V7H57V71" fill="${v.trim}"/><rect x="13" y="10" width="41" height="61" fill="${shade(v.wood,.57)}"/>${doors}<path d="M69 7h63v65H69" fill="${v.cab}"/><path d="M69 8h63v22H69" fill="${shade(v.cab,1.15)}"/><path d="M90 8v22m21 0V8m-10 42v21" stroke="${shade(v.cab,.62)}"/><path d="M69 32h63v15H69" fill="${v.tile}"/><path d="M67 48h65" stroke="${v.trim}" stroke-width="3"/><path d="M85 20v7m10 0v-7m21 0v7M97 53v6m8 0v-6" stroke-width="2" stroke="${v.metal}"/><path d="M79 47v-6h9v6" fill="${v.accent}"/></svg>`;
  return `<button aria-pressed="${on}" ${on||G.cash<v.fee?'disabled':''} ${action(apply)}>${fig}<b>${v.name}</b><small>${v.style}</small><strong>${on?'Installed':'Fit · '+money(v.fee)}</strong></button>`
 }).join('');
 return `<hr><h3>Doors &amp; trim</h3><p>Refinish the main floor’s pocket doors, cabinets, tile backsplash and hardware together. Keep your wall paint and flooring.</p><div class="samples303">${choices}</div>`
}
