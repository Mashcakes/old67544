const count246=l=>l.floors246.length+' '+(l.floors246.length===1?'story':'stories');
const street246=l=>(l.seq+101)+' '+streetName153(l.i,l.j+Number(l.front185.face>0),false);
function openFloors246(place){const l=house246(place);show('address246',{id:l.id,level:Math.max(0,l.floors246.indexOf(p.lot))})}
function floorCard246(l){
 if(!l?.floors246)return '';
 const a=l.front185,inside=l.floors246.includes(p.lot);
 return `<button class="card246" aria-label="Floor plans" ${action(()=>openFloors246(l))}>${facade246(l)}<span><strong>${inside?'Floor '+(L[p.lot].level246+1)+' of '+l.floors246.length:'Floor plans'}</strong><small>${count246(l)} · ${esc(a.name)}</small><small>${esc(unit216(l).name)}</small></span>${ic('right',17)}</button>`
}
function facade246(l){
 const a=l.front185,n=a.n,g=unit216(l),height=l.floors246.length,bay=g.count,flip=l.wing246<0,roof=a.gable||l.villa;
 const row=(y,j)=>Array.from({length:n},(_,i)=>{
  const x=17.5+i*95/(n-1);return `<rect x="${x-5.1}" y="${y}" width="10.2" height="9.6" fill="${a.sash}"/><rect x="${x-4.2}" y="${y+.8}" width="8.4" height="8" fill="${mod(a.v+i*3+j,8)<2?'#ffcb83':'#254052'}"/><path d="M${x} ${y}v9M${x-5} ${y+4}h10" stroke="${a.sash}" stroke-width=".7"/>`
 }).join('');
 const wide=bay===1?24:43;
 return `<svg viewBox="0 0 132 94" aria-hidden="true"><circle cx="101" cy="30" r="19" fill="#ffc88e"/><path fill="#486e64" d="M0 82V47l16-16 22 24 31-14 23 10 22-15 18 19v27Z"/><g transform="${flip?'translate(132) scale(-1 1)':''}"><rect x="9" y="${73-height*15}" width="113" height="${height*15+8}" fill="${a.wall}"/><rect x="7" y="${71-height*15}" width="117" height="4" fill="${a.roof}"/>${roof?`<path fill="${a.roof}" d="M6 ${73-height*15}l27-12 31 12Z"/>`:''}${l.floors246.slice(1).map((_,j)=>row(46-j*15,j)).join('')}<path fill="${a.trim}" d="M9 59h113v3H9z"/><path fill="${a.sash}" d="M53 81V62h21v19M16 77V64h29v13"/><path fill="${a.trim}" d="M57 81V64h13v17M18 75v-9h25v9"/><path d="M21 70h20m-10-5v11" stroke="${a.sash}" stroke-width="1.3"/><rect x="${97-wide/2}" y="63" width="${wide}" height="18" fill="${a.door}"/><path d="M${97-wide/2} 69h${wide}m0 5h-${wide}" stroke="${a.trim}"/><rect x="${98-wide/2}" y="65" width="${wide-2}" height="2" fill="#f7d6a1"/>${bay>1&&g.doors>1?`<path d="M${bay===2?97:90} 63v18${bay===3?'M104 63v18':''}" stroke="${a.sash}" stroke-width="1.6"/>`:''}<path d="M0 81h132" stroke="${a.green}" stroke-width="3"/><path d="M${97-wide/2} 81l-6 10h${wide+12}l-6-10Z" fill="#bfb5a1"/><path d="M54 90l4-10h11l4 10Z" fill="${a.paver}"/>${[10,21,31,45,119].map((x,i)=>`<circle cx="${x}" cy="78" r="${i%2?6:4}" fill="${i%2?a.green:'#416657'}"/>`).join('')}</g></svg>`
}
function planView246(l,fs){
 const a=l.front185,current=l.id===p.lot;
 const rect=(x,y,w,d,c,r=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${d}" rx="${r}" fill="${c}"/>`;
 const pieces=fs.map(f=>{
  const k=f.k,[nx,ny]=furnSize(f),w=26*nx,h=26*ny;
  const mid=(width,height,c,r=1)=>rect((w-width)/2,(h-height)/2,width,height,c,r);
  let part='';
  if(k==='wall'||k==='door'||k==='divider')part=mid(f.r%2?5:26,f.r%2?26:5,k==='wall'?'#ede3d0':k==='door'?'#68d6ac':'#b78c70');
  else if(k==='bed'||k==='bed2')part=mid(w-4,h-4,'#acb5dc',3)+mid(w-4,h-26,'#778bc6')+rect(6,f.r===2?38:4,17,9,'#f3ebe3',2)+rect(29,f.r===2?38:4,17,9,'#f3ebe3',2);
  else if(k==='sofa')part=mid(w-3,h-3,'#b16c50',4)+mid(w-10,h-9,'#fea97a',3)+mid(1,h-8,'#b16c50');
  else if(screenKeys82.includes(k))part=mid(w-8,h-13,'#0d1424')+mid(w-11,4,'#9596ab');
  else if(k==='plant')part='<circle cx="13" cy="13" r="9" fill="#528564"/><circle cx="10" cy="10" r="5" fill="#9ccc8d"/>';
  else if(k==='stove')part=mid(23,22,'#b7afa3')+[7,18].map(x=>[8,18].map(y=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#565768"/>`).join('')).join('');
  else if(['sink','toilet','shower','shower2','washer'].includes(k))part=mid(w-3,h-4,'#70b2c2',4)+mid(w-11,h-11,'#c0e6eb',5);
  else if(k==='rug')part=mid(w-3,h-3,'#ffffff14',2)+mid(w-12,h-12,'#ffffff0b',2);
  else part=mid(w-5,h-6,k==='lamp'?'#ffd484':'#b6845d',k==='lamp'?12:2)+mid(w-13,h-15,k==='lamp'?'#fff5e4':'#dcac82',4);
  return `<g transform="translate(${f.i*26} ${f.j*26})"><title>${esc(objectName(f))}</title>${part}</g>`
 }).join('');
 const rows=Array.from({length:10},(_,j)=>`M${26+j*26} 0v208`+(j<7?`M0 ${26+j*26}h286`:'')).join(' ');
 const flight=s=>`<g transform="translate(${143+s*35} 214)">${rect(-24,-5,48,11,'#885f3d')}${Array.from({length:9},(_,i)=>rect(-23+i*5.5,-5,1.8,11,'#fed492')).join('')}</g>`;
 const steps=(l.up67?flight(-l.wing246):'')+(l.down246?flight(l.wing246):'');
 const marker=current?`<g transform="translate(${143+20*p.x} ${104+20*p.z})"><circle r="11" fill="#83edcc52"/><circle r="5" fill="#56dbb1" stroke="#fafafa" stroke-width="2"/></g>`:'';
 return `<svg viewBox="-9 -9 304 235" role="img" aria-label="${esc(l.n)} floor plan"><rect width="286" height="208" fill="#253348"/><path d="${rows}" stroke="#ffffff0d"/>${pieces}<path d="M130 208H0V0H286V208H156" stroke="#e0dacd" fill="none" stroke-width="4"/>${Array.from({length:a.n},(_,i)=>rect(16+251*(i+.5)/a.n-9,-2,18,4,'#83b8c6')).join('')}${steps}<path d="M138 218l5-6 5 6Z" fill="#ffb77e"/>${marker}</svg>`
}
function garageView246(l){
 const g=unit216(l),home=l.id===homeId(),bays=home?bays212():[];
 let rows='';for(let i=0;i<g.count;i++){
  const c=bays.find(v=>v.i===i)?.c,x=across216(g.count,i)*g.pitch,model=c&&CAR[c.type];
  rows+=`<g transform="translate(${x})"><rect x="-1.397" y="${1-g.deep}" width="2.794" height="${g.deep*2-2}" fill="#ffffff05" stroke="#f2dfac" stroke-width=".033"/>${c?`<rect x="${-model.w/2}" y="${-model.l/2}" width="${model.w}" height="${model.l}" rx=".33" fill="${esc(c.col)}" stroke="#e9e4db" stroke-width=".043"/><rect x="${-.41*model.w}" y="${-.25*model.l}" width="${.82*model.w}" height="${model.l*.5}" fill="#354862" rx=".16"/>`:''}<text y=".14" fill="white" text-anchor="middle" style="font:600 .44px Inter">0${i+1}</text></g>`
 }
 const dx=g.half,dz=g.deep;
 return `<svg viewBox="${-dx-.37} ${-dz-.37} ${2*dx+.74} ${2*dz+.74}" role="img" aria-label="Garage bays"><rect x="${-dx}" y="${-dz}" width="${dx*2}" height="${dz*2}" fill="#334053" stroke="#ebe1d4" stroke-width=".129"/>${rows}<path d="M${-g.width/2} ${dz}h${g.width}" stroke="#f6b574" stroke-width=".22"/><path d="M-.72 ${-dz}h1.44" stroke="#63d7b1" stroke-width=".22"/></svg>`
}
V.address246=o=>{
 const l=L[o.id],ids=l.floors246,n=o.level||0,garage=n===-1,r=garage?null:L[ids[n]],at=ids.indexOf(p.lot),home=homeId()===l.id,g=unit216(l),a=l.front185;
 const fs=garage?[]:roomFurniture(r.id),available=at>=0&&!G.access?.forced&&!G.heat&&!p.q.length;
 const name=garage?g.name:n?r.short:home?'Main floor':l.style73||'Main floor';
 const labels=ids.map((id,i)=>[i,i?i+1+'F':'1F · Main']);if(l.apron)labels.push([-1,'Garage']);
 const tabs=labels.map(([v,k])=>`<button ${action(()=>{o.level=v;delete o.pick257;redraw(true)})} aria-pressed="${v===n}">${k}</button>`).join('');
 const extras=garage?g.count+' '+(g.count>1?'bays':'bay')+' · '+g.doors+' '+(g.doors===1?'door':'doors')+' · '+usDistance44(Math.round(g.deep*2))+' deep':[['bed','bed2'],['toilet'],['desk'],['stove'],['sofa']].map((group,i)=>{const num=fs.filter(f=>group.includes(f.k)).length;return num?(i<3?num+' ':'')+['Bed','Bath','Desk','Kitchen','Lounge'][i]+(num>1?'s':''):''}).filter(Boolean).join(' · ');
 const selected=fs[o.pick257],hint=!garage&&fs.length?'<div class="planHint257">Select a furnishing to inspect it</div>':'';
 const outline=`<div class="property246">${facade246(l)}<div><strong>${esc(street246(l))}</strong><small>${esc(a.name)} · ${count246(l)}</small><small>${esc(district(l.x,l.z))}</small></div></div><div class="storyTabs246" role="group" aria-label="Floor">${tabs}</div><section class="drawing246"><header><strong>${esc(name)}</strong>${!garage&&n===at||garage&&home&&inBay212()?'<b>You are here</b>':''}</header>${garage?garageView246(l):plan257(r,fs,o)}<small>${esc(extras)}</small>${selected?'':hint}</section>`;
 let info=garage?(home?'Your parked vehicles and the garage door face the driveway.':'Parking belongs to the primary residence.'):!n?home?'Your furnishings are shown as placed. Fitting to this address previews costs first.':'The entrance faces the street. Your furnishings move with you.':n===at?'Use the stairs by the entrance to change floors.':'Fittings stay with this floor when you move.';
 const match=home&&!n&&at===0&&l.match246!=null;
 const act=match?btn('Fit to address',()=>{if(!p.q.length&&p.lot===l.id){openBuild();show('plans186',{index:l.match246,flip:l.flip246,finish:true})}},'primary grow',!available,'build'):garage&&home&&at>=0?btn('Home garage',()=>show('homeGarage'),'primary grow',!available,'car'):!garage&&at>=0&&at!==n?btn(n>at?'Go upstairs':'Go downstairs',()=>climb246(r.id),'primary grow',!available||n>at&&!hasAccess(L[p.lot]),'home'):!garage&&at===n?btn('Use objects',()=>{if(ui.at(-2)?.id==='objects')back();else show('objects')},'primary grow',false,'grid'):!p.lot?btn('Map',()=>openMap(l.id),'primary grow',false,'map'):'';
 const inspect=selected&&at>=0?btn(n===at?'Open object':'Visit '+(n+1)+'F',()=>inspect257(r,selected),'primary grow',!available||!hasAccess(L[p.lot]),'grid'):act;
 const detail=selected?`<p class="look257"><strong>${esc(objectName(selected))}</strong><span>${selected.condition>0?Math.round(selected.condition)+'% condition':'Needs repair'}</span></p>`:`<p class="guide257">${info}</p>`;
 return panel('Floor plans',esc(l.n),outline+detail,btn('Back',back,'grow')+inspect,'narrow directory246','home')
};