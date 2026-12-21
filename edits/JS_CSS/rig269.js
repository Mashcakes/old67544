// Installed hardware belongs to the machine, not the operating system. Old
// CPU + RAM upgrades retain their memory and get a compatible power supply.
function readRig269(x){
 const legacy=x&&x.ram269==null,old=int(x?.chip,0,0,2),oldGPU=int(x?.graphics,0,0,2);
 return {ram269:int(x?.ram269,legacy?Math.max(old,oldGPU===2?1:0):0,0,2),psu269:int(x?.psu269,legacy&&(oldGPU||old===2)?2:0,0,2),fan269:int(x?.fan269,legacy?old:0,0,2),pack269:int(x?.pack269,0,0,2),cell269:num(x?.cell269,84,0,100),pace269:int(x?.pace269,1,0,2),share269:!!x?.share269}
}
const socket269=()=>!!(plugAtHome()||techAt()||workingDesk());
const canLink269=()=>planOn('plus')&&handUnit().data.charge>2.001&&handUnit().data.found121<=now();
const net269=u=>socket269()?u.model.os==='book'?'Wi-Fi':'Broadband':u.data.share269&&canLink269()?'Hotspot':'Offline';
const portable269=()=>{const u=handUnit(true);return u.model.os==='book'&&!p.ride&&!inFacility()&&!swimming()&&(u.data.cell269>=2||socket269())};
const cap269=u=>({trail:45,pear:72,air:65,dash:59,slate:68,reed:54}[u.id]||50)+14*(u.data.pack269||0);
const speeds269=['Economy','Balanced','Boost'];
function speed269(m,d){
 const level=d?.chip||0,fan=d?.fan269||0;
 return (m.chip+.52*level+.08*(d?.ram269||0))*(m.os==='book'?[.75,1,1.12][d?.pace269??1]:1)*(level>fan?.91:1)
}
function draw269(u){
 const d=u.data;return u.model.os==='book'?Math.round((12+u.model.chip*2+4*d.chip)*[.58,1,1.5][d.pace269]):Math.round((.51+.08*d.graphics)*fit269(u,d).watts)
}
function watt269(u,h,power=draw269(u)){
 if(socket269()){if(inHome70())useMeter114(h*power/1000);return}
 if(u.model.os!=='book')return;
 const before=u.data.cell269;u.data.cell269=cl(before-100*h*power/cap269(u),0,100);
 if(before>=12&&u.data.cell269<12)toast('Notebook battery low. Plug in at home or at a tech store.')
}
function powerClock269(h,lost){
 const d=G.modern.desks[G.modern.pc],l=p.q[0]?.live;
 if(!d||(!l?.pc269&&l?.beacon?.device!=='pc'&&computerModels[G.modern.pc][2]!=='book'))return;
 const u=handUnit(true),work=l?.pc269===u.id||l?.beacon?.device==='pc',book=u.model.os==='book';
 if(book&&d.cell269<100){
  const home=inHome70(),t=home?Math.max(0,h-lost):socket269()?h:0;
  if(t>0){
   const gain=Math.min(100-d.cell269,t*(d.cell269<80?39:21)*54/cap269(u));d.cell269+=gain;
   if(home)useMeter114(gain*cap269(u)/90000)
  }
 }
 if(work){
  if(l.online269){
   const link=net269(u);if(link==='Offline')l.cut269=true;
   else if(link==='Hotspot'){useCharge(handUnit(),h*3.2);if(!canLink269())l.cut269=true}
  }
  if(!book&&(!workingDesk()||lost>0)||book&&!socket269()&&d.cell269<2){l.cut269=true;return}
  if(!l.pc269&&l.beacon)watt269(u,h,draw269(u)*.64);else watt269(u,h);
  if(book&&!socket269()&&d.cell269<1)l.cut269=true
 }
}
function gamePower269(u,t){watt269(u,t,draw269(u)*.8)}
function transferPower269(u,size,part){
 const d=u.data;if(u.model.os==='book'&&!socket269()){
  const cost=.17+size*.39;part=Math.min(part,Math.max(0,(d.cell269-2)/cost));
  const phone=handUnit();part=Math.min(part,Math.max(0,(phone.data.charge-2)/chargeCost235(phone,cost*.72)));
  d.cell269=Math.max(2,d.cell269-part*cost);useCharge(phone,part*cost*.72);
  const el=$('tray269'),level=Math.floor(d.cell269)+'%';if(el&&el.textContent!==level)el.textContent=level
 }
 return part
}
function jobIssue269(u,k,h){
 if(!canOpenPC())return 'Connect this computer to power.';
 if(['artroom','contracts','lectures','party'].includes(k)&&net269(u)==='Offline')return 'This project needs a connection.';
 if(!socket269()&&u.model.os==='book'){
  const need=2+100*h*draw269(u)/cap269(u);
  if(u.data.cell269<need)return 'Charge to '+Math.ceil(need)+'% or switch to Economy for this session.'
 }
 return ''
}
function chargeBook269(u){
 const where=p.lot,ready=()=>!p.q.length&&where===p.lot&&socket269()&&handUnit(true).data===u.data&&u.data.cell269<100;
 if(!ready())return toast('Use a socket at home or at a tech shop.');
 const h=Math.min(.5,Math.ceil((100-u.data.cell269)*60/21*cap269(u)/54)/60);
 guardTime(h,()=>{if(ready())livedStep('notes','Charge notebook',h,0,closestFixture(['desk','counter','table']),{category:'solo',parts:['Connect adapter','Charging','Check battery'],motions:['reach','notes','reach'],seconds:4.9},()=>{
  saveTimer=39;banner(u.model.n,'Battery · '+Math.floor(u.data.cell269)+'%');if(!ui.length)openRig269(u)
 })})
}
function powerIcon269(u){
 if(u.model.os!=='book')return '';
 const c=Math.floor(u.data.cell269);return `<button class="meter269 ${c<=12?'low269':''}" aria-label="Notebook power" title="${net269(u)} · ${speeds269[u.data.pace269]}" ${action(()=>openRig269(u))}>${ic(socket269()?'bolt':'battery225',17)}<small id="tray269">${c}%</small></button>`
}
const openRig269=u=>show('rig269',{unit:u.id});
function netHelp269(u,message=''){
 const why=message||(low235(u)?'Reserve power. Connect the charger.':'Connect at home or share a 5G+ phone connection.');
 return `<div class="net269">${ic(low235(u)?'bolt':'signal',21)}<span>${esc(why)}</span>${btn('Power & network',()=>openRig269(u),'small')}</div>`
}
function rigLink269(u){
 const d=u.data,book=u.model.os==='book';
 const desc=book?Math.floor(d.cell269)+'% · '+(socket269()?'Plugged in':speeds269[d.pace269])+' · '+net269(u):'Parts, compatibility & service · '+draw269(u)+' W under load';
 return tile('tool',book?'Notebook hardware':'Computer hardware',desc,()=>openRig269(u))
}
function powerPanel269(u){
 const d=u.data,watts=draw269(u),mins=Math.floor(.6*cap269(u)*d.cell269/watts),plug=socket269();
 const pace=tabs(speeds269,d.pace269.toString(),k=>{d.pace269=+k;saveTimer=38;redraw(true)});
 const net=plug?'Connected · Wi-Fi':canLink269()?toggle('Share phone hotspot',d.share269,v=>{d.share269=v;saveTimer=38;redraw(true)}):'Offline · A 5G+ plan and charged phone are needed for a hotspot.';
 return `<section class="plug269"><div class="between"><b>${ic(plug?'bolt':'battery225',20)} ${Math.floor(d.cell269)}% · ${cap269(u)} Wh</b><span>${plug?'External power':Math.floor(mins/60)+'h '+mins%60+'m at load'}</span></div>${meter(d.cell269,d.cell269<12?'#ff9777':'#72d6ac')}${pace}<small>${watts} W under load · ${u.speed.toFixed(2)}× speed</small><div class="wire269">${net}</div>${plug&&d.cell269<100?btn('Charge up to 30 min',()=>chargeBook269(u),'fill small',!!p.q.length,'bolt'):!plug?btn('Find a socket at home',()=>openMap(homeId()),'fill small',false,'pin'):''}</section>`
}
// Charge the difference between tiers. A parts list never credits a sale
// for an uninstalled piece or downgrades disks that still contain apps.
const parts269={chip:['Processor',0,136,315],ram269:['Memory',0,48,104],storage:['Storage',0,62,156],graphics:['Graphics',0,168,372],psu269:['Power supply',0,74,133],fan269:['Cooling',0,39,84],pack269:['Battery',0,57,97]};
function fit269(u,d){
 const {chip:c,graphics:g,ram269:r,storage:s,psu269:b,fan269:f,pack269:pack}=d;
 const book=u.model.os==='book',base={harbor:4,grove:6,tower:12,miniM:10,pro:16,reed:6,trail:4,dash:8,slate:8,air:8,pear:10}[u.id]||4;
 const mem=+(u.model.desc.match(/(\d+) GB RAM/)?.[1]||8)+[0,8,24][r];
 const cores=base+2*c,gb=u.model.gb+s*24,power=(u.id==='tower'||u.id==='pro'?450:210)+[0,190,420][b];
 const heat=48+37*c,limit=68+41*f,watts=43+heat+12*r+4*s+[16,124,232][g]+5*f+(base>8?45:0);
 const why=book?'':watts>power?'Load exceeds the '+power+' W supply. Choose a larger power supply.':g===2&&mem<16?'The Studio card needs at least 16 GB of memory.':c===2&&!f?'Fit a larger cooler for this processor.':'';
 const labels={chip:cores+' cores',ram269:mem+' GB',storage:gb+' GB',graphics:['Onboard','Vector 6','Studio 12'][g],psu269:power+' W',fan269:['Stock','Twin fan','Liquid loop'][f],pack269:cap269({...u,data:d})+' Wh'};
 return {why,book,power,heat,limit,watts,labels,gb,mem,cores,speed:speed269(u.model,d)}
}
function specLine269(u){const a=fit269(u,u.data);return a.cores+' cores · '+a.mem+' GB RAM · '+u.speed.toFixed(2)+'×'}
function rigQuote269(u,spec,build){
 const keys=Object.keys(parts269).filter(k=>spec[k]>u.data[k]),fit=fit269(u,spec);
 const board=u.model.line==='MacFruit OS'?'orchardTech':fit.book&&techAt()!==L.circuit?'portables':'circuit';
 const bench=!build&&residing246(p.lot)&&closestFixture(['bench']);
 const doIt=!!(bench&&bench.condition>0&&!reserved(bench)&&p.skills.mechanic>=1&&board!=='orchardTech'&&!outage114());
 const shop=L[board],start=build?u.model.price:0;
 const lines=keys.map(k=>[k,parts269[k][1+spec[k]]-parts269[k][1+u.data[k]]]);
 const labor=doIt||!keys.length&&!build?0:16+keys.length*5,cost=lines.reduce((n,v)=>n+v[1],start+labor);
 const mins=Math.ceil((build?42:11)+keys.length*(doIt?15:8));
 let issue=fit.why;
 if(!issue){
  if(!cost)issue='Choose a component to upgrade.';
  else if(!doIt&&techAt()!==shop)issue='Visit '+shop.n+' for installation.';
  else if(!doIt&&!floorReady(shop,mins/60))issue='Allow time to finish before closing.';
  else if(p.q.length||p.ride||G.heat||G.rideJob)issue='Finish your current activity.';
  else if(u.data.transfer230)issue='Complete or cancel software downloads before opening the case.';
  else if(G.cash<cost)issue='You need '+money(cost-G.cash)+' more.'
 }
 return {lines,start,labor,cost,mins,fit,shop,issue,bench,doIt}
}
function install269(u,build,spec){
 const owner=p,place=p.lot,cart={...spec},q=rigQuote269(u,cart,build);
 const available=()=>owner===p&&place===p.lot&&(build?!G.modern.desks.grove:handUnit(true).data===u.data);
 if(q.issue||!available())return redraw(true);
 const label=(build?'Build ':'Upgrade ')+u.model.n;
 confirmBox(label+'?',(q.doIt?'Fit the parts at your workbench.':'Parts and setup at '+q.shop.n+'.')+' Allow '+q.mins+' minutes. Pay '+money(q.cost)+' after diagnostics. '+(build?'Your other computers stay in Devices.':'Files and apps stay on this device.'),()=>{
  back();guardTime(q.mins/60,()=>{
   const check=rigQuote269(u,cart,build);
   if(!available()||check.issue||check.cost!==q.cost||check.doIt!==q.doIt||check.doIt&&check.bench!==q.bench)return toast('Check the installation details again.');
   const data={category:q.doIt?'solo':'service',title:label,parts:['Disconnect and inspect',build?'Assemble components':'Fit new components','Boot and test'],motions:['notes',q.doIt?'bench124':'listen','notes'],seconds:5.42+q.lines.length*.54};
   livedStep('packUp',label,q.mins/60,q.cost,q.doIt?q.bench:closestFixture(['counter','till']),data,()=>{
    if(!available()||G.over||u.data.transfer230||(!q.doIt?techAt()!==q.shop:!roomFurniture().includes(q.bench)||q.bench.condition<=0||outage114()))return toast('Installation stopped. Nothing was charged.');
    if(!spend(q.cost,label))return;
    for(const [k] of q.lines)u.data[k]=cart[k];
    if(build){G.modern.desks[u.id]=u.data;G.modern.pc=u.id;pairDesktop43(u.id)}
    if(q.doIt){q.bench.condition=Math.max(1,q.bench.condition-.6);if(L[p.lot]?.level246)keepFixture246(q.bench);skill('mechanic',.23)}else skill('logic',.09);
    saveTimer=40;const item=handUnit(true);msg(q.doIt?'Home workshop':q.shop.n,label+' · '+specLine269(item)+' · '+item.space+' GB storage · '+money(q.cost)+' paid.');
    banner('Diagnostics passed',item.model.n+' · '+money(q.cost));show('devices',{pc:true})
   })
  })
 },'Install · '+money(q.cost))
}