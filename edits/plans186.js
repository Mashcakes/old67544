const plans186=[
 {name:'Sunset studio',room:'Open kitchen and living room with a desk by the entrance.',tone:[0,0],spec:initialFurniture.map(([k,...t])=>k+'@'+t.join(',')).join(' ')},
 {name:'Gallery flat',room:'A long kitchen with a washer and a separate media nook.',tone:[4,1],spec:'bed@9,0 lamp@8,0 divider@7,0,1 divider@7,1,1 divider@7,2,1 mirror@10,3,1 shower@0,0 toilet@1,0 divider@2,0,1 divider@2,1,1 fridge@3,0 stove@4,0 sink@5,0 table@4,2 desk@0,3,3 sofa@8,7,2 tv@8,4 rug@8,5 shelf@0,6 plant@0,7 washer@6,0'},
 {name:'Corner suite',room:'A side galley, laundry alcove and quiet corner bedroom.',tone:[2,3],spec:'bed@0,6,2 divider@2,6,1 divider@2,7,1 mirror@0,4,3 lamp@0,5 shelf@3,7 tv@3,0 sofa@3,3,2 rug@3,1 desk@0,0,3 fridge@10,0,1 stove@10,1,1 sink@10,2,1 table@7,1,1 shower@10,7,2 toilet@9,7,2 divider@8,6,1 divider@8,7,1 divider@10,5 plant@5,0 washer@10,4,1'},
 {name:'Garden loft',room:'A central lounge between the work area and dining space.',tone:[1,4],spec:'bed@0,0 desk@0,3,3 mirror@2,0 divider@2,1,1 divider@2,2,1 plant@0,7 fridge@8,7,2 stove@9,7,2 sink@10,7,2 table@8,5 sofa@6,1,1 tv@3,1,3 rug@4,1 shelf@4,5 lamp@7,3 divider@8,0,1 divider@8,1,1 shower@10,0 toilet@9,0 divider@10,2'}
];
function layout186(plan,flip,finish){
 const rm=G.room,available=rm.fs.concat(rm.stock),matched=new Set(),buy=[];
 const fs=plan.spec.split(' ').map(f=>{
  const [k,loc]=f.split('@');let [i,j,r=0]=loc.split(',').map(Number);
  const item=available.find(g=>g.k===k&&!matched.has(g));if(item)matched.add(item);else buy.push(k);
  if(flip){i=COLS-i-FURN[k][r%2?3:2];r=mod(-r,4)}
  return {...(item||{k,col:'',condition:100,upgrade:0}),i,j,r}
 });
 const stock=available.filter(g=>!matched.has(g)),moved=rm.fs.filter(f=>!matched.has(f)).length;
 const [wall,floor]=plan.tone,tiles=Array.from({length:88},(_,n)=>{
  const i=n%11,j=n/11|0;
  const near=(k,dx,dz)=>fs.some(f=>f.k===k&&abs(i-f.i)<=dx&&abs(j-f.j)<=dz);
  return near('shower',2,2)?5:near('stove',2,1)?4:-1
 });
 const issue=G.house.some(id=>load184(G.people[id])?.home)?'Unload the washer before rearranging your home.':stock.length>90?'Make room in furniture storage first.':p.lot!==homeId()||p.q.length||G.party||guests.some(g=>g.lot===p.lot&&!g.gone)?'Finish activities and wait until guests have left.':'';
 const cost=buy.reduce((sum,k)=>sum+FURN[k][1],finish?140:0);
 return {fs,stock,moved,buy,cost,issue,surface:finish?{wall,floor,tiles}:{}}
}
function install186(o,quote){
 const plan=plans186[o.index],name=plan.name,price=quote.cost;
 confirmBox('Use '+name+'?',`Rearrange your current pieces${quote.moved?' and store '+quote.moved+' unused items':''}. ${o.finish?'Install the new floors and paint. ':'Keep your wall and floor finishes. '}${price?'Total: '+money(price)+'. ':''}Use Undo in Build & Buy to reverse this change.`,()=>{
  const q=layout186(plan,o.flip,o.finish),check=pathProblems(q.fs);
  if(q.issue||q.cost!==price||price>G.cash||check.cut||check.bad.length||q.fs.some((f,i)=>!canPlace(q.fs,f,i))){back();return toast(q.issue||'Your room changed. Check the layout again.')}
  buildRemember();if(price)spend(price,'Home layout · '+name);
  Object.assign(G.room,{fs:q.fs,stock:q.stock},q.surface);Object.assign(build,{k:'',sel:-1,stock:-1,rot:0,floor:G.room.floor,wall:G.room.wall});
  saveTimer=38;safeRoom();back();back();toast(name+' · furniture arranged.','var(--green)')
 },price?'Install · '+money(price):'Rearrange')
}
function sketch186(q){
 const units=q.fs.map(f=>{const [w,h]=furnSize(f),color={bed:'#bcc9f2',sofa:'#fb9b79',tv:'#53627d',shower:'#6acce6',sink:'#7fbece',toilet:'#bfeafb',lamp:'#fccc71',plant:'#8ad294',rug:'#9a6e64',divider:'#a4a3a4',washer:'#72d4b4',desk:'#ad8ed6'}[f.k]||'#d3ae89';return `<rect x="${f.i*10+1}" y="${f.j*10+1}" width="${w*10-2}" height="${h*10-2}" rx="1.25" fill="${color}"/>`}).join('');
 return `<svg viewBox="0 0 110 80" aria-hidden="true"><rect width="110" height="80" fill="#181b26"/><path fill="#557763" d="M51 68h8v12h-8z"/>${units}</svg>`
}
V.plans186=o=>{
 o.index??=0;const plans=plans186.map(t=>layout186(t,o.flip,o.finish)),q=plans[o.index],plan=plans186[o.index];
 let body=`<div class="layouts186">${plans.map((x,i)=>`<button aria-pressed="${o.index===i}" ${action(()=>{o.index=i;redraw(true)})}>${sketch186(x)}<b>${plans186[i].name}</b><small>${x.cost?money(x.cost):'Rearrange for free'}</small></button>`).join('')}</div><p>${plan.room}</p>`;
 body+=`<div class="actions">${btn('Mirror plan',()=>{o.flip=!o.flip;redraw(true)},o.flip?'selected grow':'grow',false,'shuffle')}${btn((o.finish?'✓ ':'')+'Floor & paint · $140',()=>{o.finish=!o.finish;redraw(true)},o.finish?'selected grow':'grow')}</div>`;
 body+=`<div class="box"><div class="between"><strong>${plan.name}</strong>${tag(q.cost?money(q.cost):'Free','good')}</div><p>${q.fs.length-q.buy.length} pieces reused · ${q.moved} moved to storage${q.buy.length?'<br>Buy: '+q.buy.map(k=>FURN[k][0]).join(', '):''}</p>${o.finish?`<span class="pair186" style="--wall:${walls[plan.tone[0]]};--floor:${floors[plan.tone[1]]}">New finishes · tile in the bath and kitchen</span>`:'<small>Keep current floors and paint.</small>'}</div>`;
 if(q.issue||q.cost>G.cash)body+=`<p class="gold">${q.issue||'Not enough cash for this layout.'}</p>`;
 return panel('Home layouts',homeLot().n+' · '+money(G.cash)+' available',body,btn('Back',back)+btn('Use layout',()=>install186(o,q),'primary',!!q.issue||q.cost>G.cash,'home'),'narrow','build')
};