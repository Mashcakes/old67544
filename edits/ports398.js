const pct398=v=>Math.floor(v+.00001)+'%';
const level398=(u,bank)=>bank?u.data.cell397.bank*10:u.data.charge;
const name398=(u,bank)=>bank?'SnapPack':u.model.n;
function open398(id=G.modern.phone,bank=false,kind='',f=null){
 const native=phone361()&&['phone','controlCenter'].includes(current()?.id);
 show(native?'phone':'power398',{settings170:'Charging',id398:id,bank398:bank,kind398:kind,stamp398:f?stamp315(f):''})
}
function outlet398(f){
 return !f.prop&&!f.wait380&&(local397()?['desk','table','lamp','bed','bed2','sofa'].includes(f.k):own(stops398,p.lot)&&f.k==='counter')
}
function free398(f){return f&&f.condition>0&&!restricted380(f)&&!reserved(f)&&!!routeStep(p,{kind:'notes',station:f})}
function station398(stamp){
 if(!p.lot)return null;
 const fs=roomFurniture().filter(f=>outlet398(f)&&(!stamp||stamp315(f)===stamp));
 const order=['counter','desk','table','lamp','bed','bed2','sofa'];
 return fs.sort((a,b)=>order.indexOf(a.k)-order.indexOf(b.k)||dist(p,furnPos(a))-dist(p,furnPos(b))).find(free398)
}
function plugLink398(){
 if(!local397()&&!own(stops398,p.lot))return '';
 return btn('Charge phone',()=>open398(),'small',!!p.q.length,'bolt')
}
const portLink398=f=>outlet398(f)?btn('Charge phone',()=>open398(G.modern.phone,false,'',f),'fill',!!p.q.length,'bolt'):'';
function offers398(u,bank,stamp){
 const rows=[],a=u.data,site=L[p.lot],station=own(stops398,p.lot),wall=local397();
 if(!held397(u)||p.ride||inFacility()||bank&&!a.power)return rows;
 const add=(kind,icon,desc,why='',f=null,pc='',watts=0)=>{
  const key=kind+(pc?':'+pc:''),job={id:u.id,kind,bank,pc,watts,where:p.lot};
  if(!why&&!portOK397(job,u,now()))why='Source unavailable';
  const power=watts397(u,kind,job);
  rows.push({job,f,key,icon,desc,why,power})
 };
 if(wall||station){
  const f=station398(stamp),powered=wall?mains397(now()):powerAt397(site),why=!powered?'No power':station&&!serviceOpen(site)?'Closed':!f?'No clear access':'';
  if(wall)add(wall397(a),'bolt',f?objectName(f)+' · '+(inHome70()?'Home meter':'Dorm outlet'):'Wall outlet',why,f);
  else add('public','bolt',stops398[p.lot][0]+' · Free',why,f,'',stops398[p.lot][1])
 }
 if(!bank&&a.power)add('pack','battery225',packLabel397(a)+' left',a.cell397.bank<.01?'Empty':'');
 for(const id of Object.keys(G.modern.desks)){
  const pc=handUnit(true,id),d=pc.data,bag=book300(pc)&&d.place300===carried300(),f=wall&&placed300(pc);
  if(!bag&&!f||bag&&bank||f&&stamp&&stamp315(f)!==stamp)continue;
  const label=pc.model.n+(bag?' · '+pct398(d.cell269):'');
  add(bag?'laptop':'usb','desktop',label,d.off370?'Powered off':bag&&d.cell269<=20.00001?'20% reserve':f&&!mains397(now())?'No power':f&&!free398(f)?'No clear access':'',f||null,id)
 }
 return rows
}
function available398(row,u){
 const {job}=row;
 let limit=balance397(u,job.kind,12,job).elapsed,reason='';
 if(job.kind==='public'){
  const h=L[p.lot].hours[1]-G.h;
  if(limit>.5){limit=.5;reason='Shared outlet · 30 min per session'}
  if(h<=limit){limit=Math.max(0,h);reason='Until closing'}
 }
 const g=G.grid114;
 if(['wall','boost','usb'].includes(job.kind)&&inHome70()&&G.flags.rent&&g.mode===1&&g.start>now()&&g.start<now()+limit){limit=g.start-now();reason='Power work starts at '+usClock44(mod(g.start,24))}
 return {limit,reason}
}
function ok398(){return !p.ride&&!p.down&&!p.ward&&!p.armed&&!p.q.length&&!swimming()&&canWaitHere()&&safeHere219()}
function start398(o,u,row,requested){
 const who=p,chosen=row.job,stamped=row.f?stamp315(row.f):'',ready=()=>{
  if(p!==who||p.lot!==chosen.where||!ok398()||!held397(u))return;
  const next=offers398(u,chosen.bank,stamped).find(d=>d.key===row.key&&!d.why);
  if(next&&next.f===row.f&&available398(next,u).limit>=requested-1e-6)return next
 };
 if(!(requested>0)||!ready())return toast('Check this charger again.');
 guardTime(requested,()=>{
  const v=ready();if(!v)return toast('The charging point is no longer available.');
  const job=v.job,name=name398(u,job.bank),prev=level398(u,job.bank);
  const data={category:'solo',title:name,port397:job,outdoors:!p.lot,advance:false,parts:['Connect cable','Charging','Disconnect'],motions:['reach','listen','reach'],seconds:cl(4.7+requested*5.4,5,16)};
  livedStep('notes','Charge '+name,requested,0,v.f,data,()=>{
   if(who!==p||!held397(u))return;
   const done=level398(u,job.bank),line=(job.cut?'Interrupted · ':'')+pct398(prev)+' → '+pct398(done);
   saveTimer=39;hudTimer=0;banner(name,line,2900);
   if(!ui.length)show('power398',{id398:u.id,bank398:job.bank,receipt398:{name,prev,done,minutes:Math.round((data.passed||0)*60),source:names397[job.kind],cut:job.cut}})
  })
 })
}
function progress398(q){
 const v=q.live,j=v.port397,u=handUnit(false,j.id);
 if(!q.elapsed||!u.data)return 'Connect cable';
 return names397[j.kind]+' · '+pct398(level398(u,j.bank))+' · '+spanLabel(Math.max(0,q.duration-(v.passed||0)))+' left'
}
function tick398(q){
 const v=q.live,j=v.port397,u=handUnit(false,j.id);
 if(!portOK397(j,u,now())||G.heat||G.accident||G.surrender||p.down){j.cut=true;q.elapsed=q.total;return}
 const expected=q.duration*q.elapsed/q.total,part=expected-(v.passed||0);
 if(part<1/90&&q.elapsed<q.total)return;
 if(!j.started){j.started=true;u.data.cell397.portable=false}
 const {limit}=available398({job:j},u),take=Math.min(part,limit);
 if(take>1e-6){v.passed=(v.passed||0)+take;advance(take);hudTimer=0;saveTimer=38}
 if(take<part-1e-6&&level398(u,j.bank)<(j.bank?100:limit225(u))-.00001&&!portOK397(j,u,now()))j.cut=true;
 if(j.cut||take<part-1e-6||level398(u,j.bank)>=(j.bank?100:limit225(u))-.00001)q.elapsed=q.total
}
function unplug398(){
 if(!p.q[0]?.live?.port397)return redraw();
 cancel159(0);saveTimer=39;hudTimer=0;redraw();toast('Unplugged · charge kept.')
}
function choose398(o,u,bank,rows){
 const level=level398(u,bank),limit=bank?100:limit225(u);
 if(level>=limit-.00001)return `<div class="info398">${limit===80?'The 80% limit is on. Change it in Battery settings on this phone.':'Fully charged.'}</div>`;
 const selected=rows.find(r=>r.key===o.kind398&&!r.why)||rows.find(r=>!r.why);
 const html=rows.map(r=>`<button type="button" class="port398" aria-pressed="${selected===r}" ${r.why?'disabled':''} ${action(()=>{o.kind398=r.key;o.mins398=0;redraw()})}><i>${ic(r.icon,19)}</i><span>${names397[r.job.kind]}<small>${esc(r.desc)}</small></span><b>${r.why||Number(r.power.toFixed(1))+' W'}</b></button>`).join('');
 const body=html?`<section class="ports398">${html}</section>`:'';
 if(!selected)return body+`<div class="info398">${p.ride?source397(u)?esc(batteryLine225(u)):'Use a fitted cable in a running car or get out to connect a charger.':bank?'Refill at home or at a public charging station.':'Use a powered outlet, a charged SnapPack or a notebook in your bag.'}</div>`;
 const {job}=selected,{limit:until,reason}=available398(selected,u),mins=Math.ceil(until*60-.00001);
 if(mins<1)return body+'<div class="info398">Not enough time before closing.</div>';
 const options=[10,30,60].filter(m=>m<mins).concat(mins),amount=options.includes(o.mins398)?o.mins398:options.includes(30)?30:mins;
 const h=Math.min(until,amount/60),preview=balance397(u,job.kind,h,job),finish=now()+h,off=!ok398();
 const donor=job.kind==='laptop'?handUnit(true,job.pc):null;
 let note=donor?'Notebook after sharing: '+pct398(Math.max(20,donor.data.cell269-100*preview.wh/cap269(donor)))+' · 20% reserve':job.kind==='pack'?'Pack remaining: '+pct398(Math.max(0,u.data.cell397.bank-preview.wh)*10):reason||(['wall','boost','usb'].includes(job.kind)&&inHome70()?(preview.wh/1000).toFixed(3)+' kWh on your home meter':'Stay by the outlet while charging.');
 if(off)note='Stop safely and finish your activity first.';
 const buttons=options.map(m=>`<button aria-pressed="${amount===m}" ${action(()=>{o.mins398=m;redraw()})}>${m<60?m+' min':spanLabel(m/60)}</button>`).join('');
 const end=Math.ceil(finish*60-.00001)/60;
 return body+`<section class="estimate398"><header><span>Est. ${deviceTime237(mod(end,24),u)}${forDay(end)>G.day?' +1d':''}</span><strong>${pct398(level)} → ${pct398(preview.level)}</strong></header><div class="bar398"><i style="width:${level}%"></i><b style="width:${Math.max(0,preview.level-level)}%"></b></div><div class="times398">${buttons}</div><small>${esc(note)}</small><button class="go398" ${off?'disabled':''} ${action(()=>start398(o,u,selected,h))}>${ic('bolt',17)}Charge · ${spanLabel(amount/60)}</button></section>`
}
function sheet398(o){
 const active=handUnit(),flat=active.data.charge<1,phones=[active,...spares301()].filter(held397);
 const job=p.q[0]?.live?.port397,u=phones.find(v=>v.id===(job?.id||o.id398))||phones[0];
 if(!u)return `<div class="charging398"><div class="info398">No handset with you. Check your devices or visit Lost & Found.</div></div>`;
 const a=u.data,bank=!!((job?job.bank:o.bank398)&&a.power),level=level398(u,bank);
 const pick=phones.length>1||a.power?`<label class="choose398">Device<select aria-label="Device to charge" ${change(key=>{const [id,part]=key.split(':');o.id398=id;o.bank398=part==='bank';o.kind398='';o.mins398=0;redraw()})}>${phones.flatMap(v=>[false,...(v.data.power?[true]:[])].map(b=>`<option value="${v.id}${b?':bank':''}" ${v.id===u.id&&b===bank?'selected':''}>${b?'SnapPack · ':''}${esc(v.model.n)} · ${pct398(level398(v,b))}</option>`)).join('')}</select></label>`:'';
 const title=`<div class="device398 ${level<12?'low398':''}"><i>${ic(bank?'battery225':'phone',23)}</i><span>${esc(name398(u,bank))}<small>${bank?'10 Wh · Rechargeable pack':a.charge<1?'Phone is off · Connect to power':u.id===active.id?batteryLine225(u):'Spare phone'}</small></span><strong>${pct398(level)}</strong></div>`;
 if(job)return `<div class="charging398">${title}<div class="info398">${progress398(p.q[0])}</div><button class="go398" ${action(unplug398)}>Disconnect</button></div>`;
 const picker=choose398(o,u,bank,offers398(u,bank,o.stamp398));
 const more=!flat?`<button class="find398" ${action(()=>open394(here394(),'charge'))}>${ic('map',18)}Find charging stations ${ic('right',15)}</button>`:`<div class="info398">Charge at home or ask at a public counter. Mercy General is open all day.</div>`;
 const note=local397()&&!mains397(now())?phone361()?`<button class="find398" ${action(()=>open394(here394(),'power'))}>${ic('city393',18)}Check power service ${ic('right',15)}</button>`:'<div class="info398">Power out. A cable without power won’t charge this phone.</div>':'';
 const top=a.power&&!bank&&u.id===active.id&&(a.cell397.bank>=.01||a.cell397.portable)?`<button class="find398" ${!a.cell397.portable&&a.charge>=limit225(u)?'disabled':''} ${action(()=>connect397(u))}>${ic('battery225',18)}${a.cell397.portable?'Disconnect SnapPack':'Use SnapPack on the go'} ${ic('right',15)}</button>`:'';
 return `<div class="charging398">${pick}${title}${picker}${note}${top}${more}</div>`
}
V.power398=o=>{
 const r=o.receipt398;
 if(r){const ok=phone361()&&o.id398===G.modern.phone&&!o.bank398;
  const result=`<div class="charging398"><section class="done398"><i>${ic(r.cut?'bolt':'check',29)}</i><strong>${pct398(r.prev)} → ${pct398(r.done)}</strong><small>${esc(r.source)} · ${r.minutes} min · Unplugged</small></section><button class="find398" ${action(()=>{delete o.receipt398;redraw()})}>${ic('bolt',18)}Charging options ${ic('right',15)}</button></div>`;
  return panel(r.cut?'Charging stopped':'Charging complete',esc(r.name),result,btn('Done',closeAll,'grow')+(ok?btn('Open phone',()=>{closeAll();show('phone')},'primary grow',false,'phone'):''),'narrow','battery225')
 }
 return panel('Charging',handUnit().data.charge<1?'Charge required':'Devices & accessories',sheet398(o),btn('Back',back,'grow')+btn('My devices',()=>show('devices'),'grow',false,'phone'),'narrow','bolt')
};
// All hardware uses the existing surface transform (including rotated desks).
// Keep the left port clear of the terminal, calendar, keyboard and sales tray.
const tip398=f=>f.k==='counter'?-1.22:f.k==='desk'?-.979:0;
function portProp398(f,k){
 const counter=k==='counter'&&own(stops398,p.lot),q=p.q[0],j=q?.station===f&&q.elapsed&&q.live?.port397;
 if(!counter&&!(k==='desk'&&j))return;
 const x=tip398(f),y=.831,z=.279,lit=counter?powerAt397(L[p.lot]):!!j&&!j.cut;
 box(x,y,-.169,.321,.089,.24,'#25303c');box(x,y+.088,-.169,.315,.012,.229,'#385867');
 for(const s of [-1,1]){box(x+s*.066,y+.03,-.045,.069,.031,.014,'#101820');box(x+s*.066,y+.063,-.043,.04,.01,.015,lit?'#61eccc':'#a03629',lit?.91:.1)}
 if(!j||!G.modern.phones[j.id])return;
 const u=handUnit(false,j.id),level=level398(u,j.bank)/100;
 link([x+.066,y+.045,-.036],[x+.046,y+.018,.065],.009,'#edf1f2');link([x+.046,y+.018,.065],[x,y+.019,z-.137],.009,'#edf1f2');
 box(x,y,z,.155,.03,.287,j.bank?'#e6d9c2':u.data.shell||u.model.color);box(x,y+.03,z,.146,.007,.266,'#152832');
 flat(x,y+.038,z,.127,.049,'#4d6665');if(level>.005)flat(x-(1-level)*.059,y+.039,z,level*.118,.04,level<.14?'#ff6359':'#44e0ae',.58)
}
