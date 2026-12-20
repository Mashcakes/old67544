const prefs332=o=>({cycle330:o?.cycle330,cool331:!!o?.cool331});
const dirty332=f=>(f.dirt332||0)>.01;
const surface332=f=>plumbing331(f)&&dirty332(f)?{dirt332:num(f.dirt332,0,0,100)}:{};
const cleanFactor332=f=>1-cl(((f.dirt332||0)-65)/140,0,.25);
const fixtureName332=f=>f.k==='sink'&&washZone329(f)?'Bathroom sink':objectName(f);
function keep332(f){if(L[p.lot]?.parent67&&ownerKey(L[p.lot]))keepFixture246(f)}
function spot332(q,litres){
 const f=q.station,rate=({sink:1.32,toilet:1.12,shower:.144,shower2:.109})[f.k];
 f.dirt332=cl((f.dirt332||0)+rate*litres,0,100);keep332(f)
}
const minutes332=f=>Math.ceil((f.k==='sink'?3:f.k==='toilet'?5:7)+(f.dirt332||0)*.059);
function clean332(f){
 if(!residing246(p.lot)||!roomFurniture().includes(f)||!dirty332(f)||f.condition<=0||fault114(f.k))return;
 const q={index:-1,option:'clean331',kind:'clean331',label:'Clean '+fixtureName332(f).toLowerCase(),duration:minutes332(f)/60,fee:0,total:4.52};
 q.done=()=>{
  if(!residing246(p.lot)||!dirty332(f)||!roomFurniture().includes(f))return;
  const load=f.dirt332;f.dirt332=0;keep332(f);
  G.room.clean=cl(G.room.clean+load*.26,0,100);skill('cleaning',Math.min(.63,load/86));
  if(load>48)wish('clean');saveTimer=38;toast(fixtureName332(f)+' · cleaned','var(--green)')
 };
 prepareStep(q,f,p);startStep(q)
}
function airSwitch332(f,o){
 const prior=G.grid114.vent331>now();
 touch315(f,prior?'Turn off exhaust fan':'Turn on exhaust fan',()=>{
  if(!residing246(p.lot)||outage114()===1&&!prior)return toast('Power interrupted.');
  G.grid114.vent331=prior?0:now()+.75;saveTimer=38;Sound.play('click');
  const i=roomFurniture().indexOf(f);if(i<0)return;
  if(current()?.id==='object'&&current().arg===o)redraw(true);else show('object',{...prefs332(o),i})
 })
}
function details332(f){
 if(bath123(f.k)&&residing246(p.lot)&&[f.j===0,f.i===10,f.j===7,f.i===0][f.r]){
  const on=G.grid114.vent331>now()&&outage114()!==1,x=f.k==='shower2'?-.64:.247;
  box(x,2.39,-.55,.493,.358,.115,'#d4d5ce');box(x,2.412,-.489,.434,.307,.016,'#4d585c');
  for(let n=-3;n<=3;n++)box(x,2.547+n*.037,-.47,.428,.021,.054,'#bec7c7');
  box(x+.166,2.716,-.489,.038,.019,.018,on?'#6cddc8':'#6c7980',on?.9:0)
 }
 const dirt=f.dirt332||0;if(dirt<31)return;
 const y=({sink:.936,shower:.184,shower2:.214,toilet:.034})[f.k],size=f.k==='shower2'?.897:f.k==='sink'?.291:.393;
 for(let j=0;j<Math.ceil(dirt*.14);j++){
  const x=size*cos(2.1*j+.02),z=f.k==='toilet'?.434:.106+.204*sin(j*3.27);
  disc(x,y+.0006*j,z,.029+.022*cos(j),.021+.012*sin(j),j%2?'#ad9c81':'#b8b0a1',7)
 }
}
function waterDisplay332(f,c,o){
 const home=residing246(p.lot),toilet=f.k==='toilet',k=f.k,d=FURN[k],cool=!!o.cool331;
 const settings=(label,key,values,active)=>`<div role="group" aria-label="${label}" class="choices332">${values.map(([v,n])=>`<button aria-pressed="${active===v}" ${action(()=>{o[key]=v;redraw(true)})}>${n}</button>`).join('')}</div>`;
 const amount=volume331(f,c?.volume||(toilet?5:2.2)),water=+amount.toFixed(1),start=c?.hours||d[5];
 const stock=warm331(),cold=c&&home&&!cool&&stock<amount;
 const target=toilet?'Bladder':'Hygiene',benefit=(c?.effects||d[6])[toilet?'bladder':'hygiene'];
 const currentNeed=p.need[toilet?'bladder':'hygiene'];
 const after=Math.min(100,currentNeed+benefit*(1+.22*f.upgrade)*(toilet?1:cleanFactor332(f)));
 const effects=Math.round(currentNeed)+' → '+Math.round(after);
 const draw=c?settings('Routine','cycle330',cycles331[k].map(t=>[t.mode,t.title]),c.mode):'';
 const mixer=c?`<div class="mixer332"><span>Water temperature</span>${settings('Water temperature','cool331',[[true,'Cool'],[false,'Warm']],cool)}</div>`:'';
 const tank=home&&!toilet?`<div class="gauge332"><span>Hot water</span><b>${supply331()}</b><i><i style="width:${stock/1.12}%"></i></i></div>`:'';
 const note=cold?'<small class="gold">The hot supply is low. The water may turn cool.</small>':cool&&c?'<small>Less comfort on cool days. No hot water used.</small>':'';
 const time=spanLabel(start);
 return `<section class="flow332">${draw}<div class="readings332"><div>${ic('water',18)}<b>${water} L</b><small>${toilet?'Per flush':'Water use'}</small></div><div>${ic('clock',18)}<b>${time}</b><small>Time</small></div><div>${ic(toilet?'body':'spark',18)}<b>${effects}</b><small>${target}</small></div></div>${mixer}${tank}${note}</section>`
}
function panel332(f,o,d,home){
 const c=bath123(f.k)?cycle331(f,o):null,own=residing246(p.lot),bad=f.condition<=0,issue=fault114(f.k),blocked=!face329(roomFurniture(),f);
 const setup=prefs332(o),title=fixtureName332(f),need=c?.item,missing=need&&!G.inv[need],active=G.grid114.vent331>now();
 const text=c?c.name+' · '+spanLabel(c.hours):actionDescription(f);
 const fail=bad||!!issue||blocked||!!missing;
 const header=waterDisplay332(f,c,o);
 const tool=bad?'<p class="gold">This fixture needs repair.</p>':blocked?'<p class="gold">Clear the front tile or rotate the fixture.</p>':issue?objectNote114(f):reserved(f)?'<small class="gold">In use. You’ll wait your turn.</small>':'';
 const consumable=need?`<div class="supply332"><span>${ic('bag',16)}${esc(careGoods[need][0])}</span>${missing?atShelf()&&G.carry.shelf[need]?btn('Shelf',()=>show('shelves'),'small'):btn('Order',()=>show('orders',{store:'chemist',pick:need}),'small'):tag('Uses 1 of '+G.inv[need],'good')}</div>`:'';
 const start=btn(text,()=>queueFurn(o.i,'use',setup),'primary fill',fail,d[7]);
 const fan=c&&own?`<button class="exhaust332" ${action(()=>airSwitch332(f,o))} aria-pressed="${active}" ${bad||!active&&outage114()===1?'disabled':''}><svg width="23" height="23" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">${[0,90,180,270].map(r=>`<path d="M11 9Q4 1 13 1C19 1 15 5 13 9Z" transform="rotate(${r} 12 12)"/>`).join('')}<circle cx="12" cy="12" r="2"/></svg><span><b>Exhaust fan</b><small>${Math.round(air182().rh)}% humidity · ${active?fanState331():outage114()===1?'Power off':'45 min timer'}</small></span><i></i></button>`:'';
 const upkeep=own?`<div class="fixture332"><div><span>Condition <b>${Math.round(f.condition)}%</b></span><span>Upgrade <b>${f.upgrade}/2</b></span></div><div><span>${cleanFactor332(f)<1?'Needs cleaning':'Cleanliness'} <b>${Math.round(100-(f.dirt332||0))}%</b></span>${btn('Wipe down · '+minutes332(f)+'m',()=>clean332(f),'small',!dirty332(f)||bad||blocked||!!issue,'spark')}</div></div>`:`<small>Condition ${Math.round(f.condition)}% · Upgrade ${f.upgrade}/2</small>`;
 const service=home||L[p.lot].parent67&&ownerKey(L[p.lot])?`<details class="service332" ${bad?'open':''}><summary>Repair, upgrade${home?' & move':''}</summary><div class="stack">${btn('Repair · 1 spare part',()=>queueFurn(o.i,'repair'),'fill',f.condition>=99||!G.inv.parts,'tool')}${btn('Upgrade · 2 spare parts',()=>queueFurn(o.i,'upgrade'),'fill',f.upgrade>=2||(G.inv.parts||0)<2,'spark')}${home?btn('Move or sell',()=>{openBuild();build.sel=o.i;redraw()},'fill',false,'build'):''}</div></details>`:'';
 const acts=f.k==='sink'?sinkActions333(f,fail):routineOptions(f);
 return panel(title,L[p.lot].n+' · '+coord262(tile262(f)),`<div class="stack uses332">${header}${consumable}${tool}${start}${fan}${acts}${upkeep}${service}</div>`,btn('Back',back,'fill'),'narrow basin332',d[7])
}
