// Catalog prices are also the basis for resale. Machines in legacy homes
// retain the original washer price, capacity, and normal water demand.
const drums218=[
 {n:'Whirlwell Duo 400',short:'Duo 400',brand:'WHIRLWELL',price:420,kg:6,slots:4,minutes:1,dry:1,power:1,water:1,spin:1,c:'#d0d5d7',desc:'Vented · mixed loads'},
 {n:'Haiven Mini 3',short:'Mini 3',brand:'HAIVEN',price:315,kg:3,slots:2,minutes:.86,dry:1.17,power:.79,water:.73,spin:1.09,c:'#c3cebf',desc:'Compact · 2 outfits'},
 {n:'Luma HeatShift 9',short:'HeatShift 9',brand:'LUMA',price:845,kg:9,slots:4,minutes:1.1,dry:1.28,power:.62,water:.82,spin:.81,c:'#5c686f',desc:'Heat pump · high spin'},
 {n:'Spin Cycle Pro 12',brand:'SPIN CYCLE',kg:12,slots:4,minutes:.91,dry:.84,power:1,water:1,spin:1,c:'#adb5c2',desc:'Commercial · soap included'}
];
const drum218=f=>drums218[f?.prop==='washer'?3:f?.model218||0];
const price218=f=>f.k==='washer'?drum218(f).price:FURN[f.k][1];
const machine218=f=>f.k==='washer'?{model218:int(f.model218,0,0,2),lint218:int(f.lint218,0,0,100)}:{};
function variants218(b){
 return drums218.slice(0,3).map((d,i)=>btn(`<span>Washer-dryer · ${d.short}<small>${money(d.price)} <em>${d.kg} kg</em></small><small>${d.desc}</small></span>`,()=>{b.k=b.k==='washer'&&b.machine218===i?'':'washer';b.machine218=i;b.sel=b.stock=-1;b.rot=0;b.col=d.c;redraw(true);if(innerWidth<711)$('panel').scrollTop=0},'small '+(b.k==='washer'&&i===(b.machine218||0)?'selected':''),G.cash<d.price,'rain')).join('')
}
const soap218=[['Tidal Fresh','Everyday liquid · 8 doses',14],['Cloud Soft','Gentle wash · 8 doses',16],['Oxydrop','Stain lift · 8 doses',19]];
const readSoap218=x=>({d:[0,1,2].map(i=>int(x?.d?.[i],0,0,99)),pick:int(x?.pick,0,0,2)});
const supply218=()=>G.room.soap218??=readSoap218();
const packs218=()=>Number(G.inv.detergent||0)+(p.lot===homeId()?Number(G.carry.shelf.detergent||0):0);
function available218(i){return supply218().d[i]+(!i?8*packs218():0)}
function dose218(i,n){
 if(!n)return;
 const s=supply218();
 if(s.d[i]<n&&!i){if(!take('detergent'))G.carry.shelf.detergent--;s.d[0]+=8}
 s.d[i]-=n
}
function soapPanel218(){
 const s=supply218(),d=soap218[s.pick],canShop=L[p.lot]?.template==='laundry'&&counterOpen(L[p.lot]);
 const choose=i=>{s.pick=i;redraw(true);saveTimer=38};
 const buy=()=>{if(!canShop||s.d[s.pick]>91||!spend(d[2],d[0]))return;s.d[s.pick]+=8;Sound.play('cash');saveTimer=38;redraw(true)};
 const bottles=soap218.map(([n],i)=>`<button aria-pressed="${s.pick===i}" ${action(()=>choose(i))}><i style="background:${['#e38045','#6ab7b3','#857cc9'][i]}"></i>${n}<small>${available218(i)} doses</small></button>`).join('');
 return `<div class="soaps218"><div>${bottles}</div><small>${d[1]} · ${!s.pick?'Includes unopened packs in reach.':s.pick===1?'Reduces fabric wear on gentle cycles.':'One dose for a deep clean.'}</small>${canShop?btn('Buy '+d[0]+' · '+money(d[2]),buy,'small fill',G.cash<d[2]||s.d[s.pick]>91,'bag'):''}</div>`
}
function cycle218(f,ids,mode,shop,base,time){
 const d=drum218(f),layers=ids.map(k=>layer182(p,k)),wash=mode!=='dry'&&mode!=='soak',manual=mode==='hand'||mode==='soak',count=Math.max(0,ids.length-1),s=supply218(),heavy=mode==='deep';
 const mass=layers.reduce((n,l)=>n+cl(.87*l.uptake/l.speed,.34,1.76),0),strength=heavy&&s.pick!==2?2:1;
 const i=wash&&!shop&&mode!=='hand'&&available218(s.pick)>=strength||mode==='hand'&&!shop&&s.pick===1&&available218(1)?s.pick:-1;
 const units=i<0?0:strength;
 const cost=(shop?base:0)+(i===-1&&wash&&!manual&&!shop?(heavy?3:1):0);
 const dryness=layers.map((l,j)=>cl((washPiece79(p,ids[j])?.damp183||0)/50,.15,1.85)/l.speed);
 const wet=Math.max(.12,...dryness),avg=dryness.reduce((x,y)=>x+y,0)/Math.max(1,ids.length);
 const lint=f?.prop?0:(f?.lint218||0)*.01,condition=(100-(f?.condition??100))*.0019,upgrade=f?.upgrade||0;
 const slow=1+condition-upgrade*.047,rate=mode==='dry'?d.dry*(1+.39*lint):d.minutes;
 const span=mode==='dry'?9+16*wet+12*avg+5*count:time+count*(manual?5:3)+(heavy?6:0)+Math.max(0,mass-2)*4;
 const minutes=Math.round(cl(manual?span:span*rate*slow,5,179));
 const power=(1-upgrade*.105)*(1+.08*count);
 const energy=mode==='dry'?(d.kg===9?.93:1.68)*minutes/40*power:({hand:.04,soak:0,deep:.88,wash:.37,line:.19})[mode]*power*(manual?1:d.power);
 const litres=({hand:7,soak:2,deep:48,wash:36,line:30,dry:0})[mode]*(1-upgrade*.105)*(1+(manual?.61:.13)*count)*(manual?1:d.water);
 const reason=manual?'':ids.length>d.slots||mass>d.kg?'Split the load · '+d.kg+' kg, '+d.slots+' outfits max':mode==='dry'&&lint>=.8?'Clean the lint filter':mode==='dry'&&layers.some(l=>l.fabric==='linen')?'Line or rack dry linen':'';
 const label=mode==='dry'?'Sensor drying · low heat':units?soap218[i][0]+' · '+units+' dose'+(units===1?'':'s'):shop?'Detergent included':manual?'Sink supplies':'Single-dose soap · '+money(cost);
 return {i,units,minutes,energy,litres,h:minutes/60,cost,reason,label,mass,d}
}
function machinePanel218(f,ids){
 if(!f)return '';
 const d=drum218(f),lint=f.lint218||0,x=cycle218(f,ids,'wash',!!f.prop,0,36);
 return `<section class="unit218"><div><svg viewBox="0 0 58 68" width="53" aria-hidden="true"><rect x="2" y="2" width="54" height="64" rx="5" fill="${d.c}"/><rect x="6" y="6" width="46" height="11" rx="2" fill="#2a343f"/><path d="M10 11h14" stroke="#9ba6af" stroke-width="3"/><circle cx="32" cy="11.5" r="3.6" fill="#d6d9df"/><rect x="40" y="9" width="9" height="4" fill="#87d9ce"/><circle cx="29" cy="40" r="18.5" stroke="#858d98" stroke-width="4" fill="#293c54"/><path d="M16 39q6-6 13-1t14 0a14 14 0 1 1-27 1" fill="#6c9bb8"/></svg><span><b>${d.n}</b><small>${d.desc}</small><small>${x.mass.toFixed(1)} / ${d.kg} kg · ${d.slots} outfits max</small></span></div>${f.prop?'':`<div class="between"><small>Lint filter · ${lint}% full</small>${btn('Clean filter',()=>clearLint218(f),'small',!lint||!!p.q.length||!!load184(p)?.left)}</div>`}</section>`
}
function clearLint218(f){
 if(!f?.lint218||p.lot!==homeId()||p.q.length||load184(p)?.left)return;
 livedStep('washer','Clean lint filter',.05,0,f,{category:'solo',laundry184:true,parts:['Slide out filter','Remove lint','Replace filter'],motions:['reach','clean','washer']},()=>{f.lint218=0;saveTimer=38;toast('Lint filter clear.');show('linen79',{machine:roomFurniture().indexOf(f)})})
}
function cheats218(quick,session){
 const pieces=()=>rack96().look.map(v=>v.id),slot=k=>linen79(p).pieces[k]??={use:0},all=fn=>{for(const k of pieces()){let t=slot(k);if(!t.busy184)fn(t,k)}};
 const clean=t=>Object.assign(t,{spot:false,treated:false,odor183:0,use:0});
 const dry=t=>{t.until=t.damp183=0;delete t.track183;delete t.notify183};
 const v=load184(p);
 const finish=()=>{if(!v||v!==load184(p))return;if(v.left){v.left=0;finishDrum184(p,v)}clearDrum184(p,v,'rack');for(const k of v.ids){dry(slot(k));clean(slot(k))}};
 return `<div class="debug-split"><div><h3>Outfits · ${pieces().length} owned</h3><p>Applies to ${esc(p.f.name)}’s wardrobe outside the machine.</p><div class="cheat-quick">${quick('Clean all outfits',()=>all(clean),'shirt')}${quick('Dry all outfits',()=>{p.bio.wet=0;all(dry)},'sun')}${quick('Restore fabrics',()=>all((t,k)=>piece97(p,k).condition=100),'spark')}${quick('Soil spare outfits',()=>all((t,k)=>{if(k!==worn96(p))Object.assign(t,{odor183:72,use:36})}),'rain')}${quick('Add stain',()=>Object.assign(slot(worn96(p)),{spot:true,treated:false}),'water')}${quick('Restock detergents',()=>supply218().d.fill(24),'bag')}${quick('Service home washers',()=>{for(const f of G.room.fs)if(f.k==='washer'){f.lint218=0;f.condition=100}},'tool')}${quick('Finish & fold load',finish,'clock',!v)}</div></div><div class="box"><h3>Session cheats</h3>${session('No clothing soil or odor','fresh218')}${session('Instant rack & line drying','dry218')}${session('No laundry wear','wear218')}${session('Fast cycles · 8×','fast218')}<p>${v?esc(L[v.place].n)+' · '+phase184(v):'No load running'}</p>${btn('Reset laundry cheats',()=>{for(const k of ['fresh218','dry218','wear218','fast218'])delete cheats[k];redraw(true)},'small fill')}</div></div>`
}
