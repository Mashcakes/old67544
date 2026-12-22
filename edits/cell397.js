// Fictional batteries, in Wh and peak input W. Storage / CPU upgrades and
// cloud restores cannot change hardware. Conversion loss stays at the port.
const cells397={leaf:[11,15],lime:[13,20],orchard:[19,27],cove:[18,12],nova:[16,25],pixel:[18,22],flip:[15,20],mini:[10,18],pro17:[17,30],air:[13,20],moto:[22,15],salt:[16,30],plus:[20,30],dot:[18,27],note:[20,30],book:[18,28],max17:[20,30],fold7:[19,25],lite:[19,18]};
const names397={wall:'Wall charger',boost:'Boost adapter',public:'Charging station',usb:'Computer USB',laptop:'Notebook USB',car:'Car USB',pack:'SnapPack'};
const packLabel397=a=>Math.floor(10*a.cell397.bank+.00001)+'%';
function readCell397(x){
 const hrs=[];
 for(const a of arr(x?.hrs).slice(-24)){
  if(!Array.isArray(a)||a.length!==7||!Number.isInteger(a[0])||a[0]<0||a[0]<=(hrs.at(-1)?.[0]??-1))continue;
  hrs.push([a[0],num(a[1],0,0,100),...a.slice(2).map(v=>num(v,0,0,500))])
 }
 const last=x?.last;
 return {hrs,bank:num(x?.bank,10,0,10),portable:!!x?.portable,bed:x?.bed!==false,autoUSB:x?.autoUSB!==false,
  last:last&&own(names397,last.k)&&Number.isFinite(last.t)?{k:last.k,t:last.t,from:num(last.from,0,0,100),to:num(last.to,0,0,100)}:null}
}
function restore397(g,old){
 const t=(g.day-1)*24+g.h;
 for(const [id,a] of Object.entries(g.modern.phones)){
  const b=a.cell397;
  if(!old?.phones?.[id]?.cell397&&a.power&&a.powerDay===g.day)b.bank=0;
  if(!a.power||a.found121>t||a.charge>=limit225({data:a})||b.bank<.01||g.modern.phone!==id)b.portable=false;
  b.hrs=b.hrs.filter(v=>v[0]<=t&&v[0]>Math.floor(t)-24);
  if(b.last&&(b.last.t<0||b.last.t>t+.0001))b.last=null
 }
}
// At most 24 real city-hour buckets: end level, added, standby, apps,
// media/calls and navigation. No fabricated history before the first tick.
function record397(a,t,added=0,rest=0,apps=0,media=0,nav=0){
 const h=Math.floor(t+1e-8),log=a.cell397.hrs;
 while(log.length&&(log[0][0]<=h-24||log.at(-1)[0]>h))log.shift();
 if(log.at(-1)?.[0]!==h)log.push([h,a.charge,0,0,0,0,0]);
 const v=log.at(-1);v[1]=a.charge;v[2]+=added;v[3]+=rest;v[4]+=apps;v[5]+=media;v[6]+=nav
}
function connect397(u){
 const a=u.data,b=a.cell397;
 if(a!==handUnit().data||!a.power||a.found121>now())return;
 if(p.q[0]?.live?.port397)return toast('Disconnect the current charger first.');
 b.portable=!b.portable&&b.bank>=.01&&a.charge<limit225(u);
 saveTimer=39;hudTimer=0;redraw(true);
 toast(b.portable?'SnapPack connected · Charges as city time passes.':'SnapPack disconnected.')
}
const powerCar397=c=>!!c&&!isOpenRide(c)&&!c.removed&&!c.flooded&&c.hp>0&&c.fuel>0&&!(driving?.id===c.id&&driving.off);
const live397=()=>p?.q[0]?.elapsed?p.q[0].live?.port397:null;
const wall397=a=>a.adapter397?'boost':'wall';
const local397=()=>!!p.lot&&(inHome70()&&!inBay212()||holdsKey(p.lot));
const powerAt397=(l,t=now())=>!ticket372(supply164(l,false),t);
function mains397(t){
 if(!local397())return false;
 const g=G.grid114;
 return inHome70()?!districtCut372(false,t)&&!(G.flags.rent&&g.mode===1&&t>=g.start&&t<g.end):powerAt397(L[p.lot],t)
}
// A device must be here, not in another resident’s bag or at Lost & Found.
function held397(u){
 if(!u?.data||u.pc||G.modern.phones[u.id]!==u.data)return false;
 const spot=spareAt301(u);return spot==='active'||spot===carried300()||spot==='shelf'&&atShelf()
}
function awakePC397(id){
 if(!G.modern.desks[id])return null;
 const u=handUnit(true,id);return !u.data.off370&&usable300(u)?u:null
}
function portOK397(job,u,t){
 if(job.cut||job.id!==u.id||job.where!==p.lot||!held397(u)||job.bank&&!u.data.power)return false;
 if(job.kind==='public')return serviceOpen(L[p.lot],mod(t,24),forDay(t))&&powerAt397(L[p.lot],t);
 if(job.kind==='wall'||job.kind==='boost')return mains397(t);
 if(job.kind==='pack')return u.data.power&&u.data.cell397.bank>.00001;
 const pc=awakePC397(job.pc);if(!pc)return false;
 if(job.kind==='laptop')return book300(pc)&&pc.data.place300===carried300()&&pc.data.cell269>20.00001;
 return job.kind==='usb'&&placed300(pc)&&mains397(t)
}
function source397(u,t=now(),sleep=false,job=live397()){
 const a=u?.data;if(!a||u.pc||a.found121>t||!p||inFacility())return '';
 if(job&&job.id===u.id)return !job.bank&&portOK397(job,u,t)?job.kind:'';
 if(u.id!==G.modern.phone)return '';
 const b=a.cell397,c=car();
 if(c&&a.mount&&b.autoUSB&&powerCar397(c))return 'car';
 if(!job&&local397()&&mains397(t)){
  if(b.bed&&(sleep||p.q[0]?.elapsed&&p.q[0].option==='use'&&['bed','bed2','sofa'].includes(p.q[0].k)))return wall397(a);
  const id=p.q[0]?.live?.pc269;
  if(id&&b.autoUSB){const pc=awakePC397(id);if(pc&&placed300(pc))return 'usb'}
 }
 return a.power&&b.portable&&b.bank>.00001&&a.charge<limit225(u)?'pack':''
}
// Current, projection, audio, display brightness and power saving affect
// both the discharge curve and the time a live charger actually needs.
function load397(u){
 if(u.id!==G.modern.phone)return [0,0,0];
 const a=u.data,on=!watching&&music49().station&&!car()&&p===G.people[G.active],audio=on&&Sound.output();
 const media=(dialogue?.phone ? .86 : 0)+(audio?.portable&&!audio.pause&&!audio.stage ? .16 : 0);
 const nav=!watching&&a.project389!==false&&linked287() ? .64 : 0;
 return [.148,media,nav].map(w=>chargeCost235(u,w))
}
function watts397(u,k,job){
 if(!k)return 0;
 const t=p.lot?(inHome70()?G.air182?.room:22):outdoor182().temp;
 const supply=k==='pack'?7.5:k==='boost'?30:k==='wall'?10:k==='car'?7.5:k==='public'?job.watts:k==='usb'?5:4.5;
 return Math.min(supply,job?.bank?10:cells397[u.id][1])*(t>36||t<5 ? .57 : 1)
}
function donor397(u,k,job){
 if(k==='pack')return u.data.cell397.bank;
 if(k==='laptop'){
  const pc=handUnit(true,job.pc);return Math.max(0,pc.data.cell269-20)*cap269(pc)*.01
 }
 if(k==='car'){const c=car();return c.fuel*.01*tankSize(c)*(electric(c)?1000:1850)}
 return Infinity
}
function draw397(u,k,wh,job){
 if(k==='pack'){
  const b=u.data.cell397;b.bank=Math.max(0,b.bank-wh);
  if(b.bank<.00001){b.bank=0;b.portable=false;if(!job)toast('SnapPack empty · Recharge at an outlet.')}
 }else if(k==='laptop'){
  const pc=handUnit(true,job.pc);pc.data.cell269=Math.max(20,pc.data.cell269-wh*100/cap269(pc))
 }else if(k==='car'){
  const c=car();c.fuel=Math.max(0,c.fuel-100*wh/tankSize(c)/(electric(c)?1000:1850))
 }else if(inHome70())useMeter114(wh/1000)
}
// One piecewise solver for previews, waits, skips and ordinary play. Split
// at charge bands, the 80% limiter and donor exhaustion, even on long skips.
function balance397(u,k,h,job=null,loads=load397(u)){
 const filling=!!job?.bank,cap=filling?100:limit225(u),a=u.data;
 let level=filling?a.cell397.bank*10:a.charge,elapsed=0,wh=0;
 const start=level,size=filling?10:cells397[u.id][0],eff=k==='pack'||k==='laptop' ? .79 : .87;
 if(!k){const off=Math.min(level,(loads[0]+loads[1]+loads[2])*h*100/size);return {added:0,off,level:level-off,wh:0}}
 const draw=filling?0:loads[0]+loads[1]+loads[2],watts=watts397(u,k,job),pool=donor397(u,k,job);
 for(const [threshold,factor] of [[80,1],[95,.54],[100,.24]]){
  const end=Math.min(cap,threshold);if(level>=end||!watts)continue;
  const rate=Math.max(0,watts*eff-draw)*factor;if(!rate)break;
  const input=(rate+draw)/eff,finish=(end-level)*size/(100*rate);
  const used=Math.min(h-elapsed,Math.max(0,pool-wh)/input,finish);
  level=used>=finish-1e-9?end:level+used*rate*100/size;elapsed+=used;wh+=input*used;
  if(level<end||elapsed>=h-1e-9)break
 }
 const added=level-start,finished=level>=cap-.000001;
 let rest=Math.max(0,h-elapsed);
 if(finished&&watts&&k!=='pack'&&k!=='laptop'&&!filling){
  const direct=draw?Math.min(rest,Math.max(0,pool-wh)*eff/draw):rest;
  wh+=direct*draw/eff;rest-=direct
 }
 const off=draw?Math.min(level,draw*rest*100/size):0;
 return {added,off,level:level-off,elapsed,wh,finished,watts}
}
function batteryLine225(u){
 const a=u.data,k=source397(u);
 if(!k)return a.charge<2?'Low battery · Charge now':a.save?'Conserving power':'On battery';
 if(a.charge>=limit225(u)-.001)return a.charge>=99.99?'Fully charged':'Charging paused · 80% limit';
 const j=live397(),r=balance397(u,k,12,j?.id===u.id?j:null);
 return names397[k]+' · '+Math.max(1,Math.ceil(r.elapsed*60))+' min to '+(r.finished?limit225(u):Math.floor(a.charge+r.added))+'%'
}
function feed397(u,k,h,t,job,load){
 const a=u.data,b=a.cell397,r=balance397(u,k,h,job,load),was=a.charge;
 if(r.wh>0)draw397(u,k,r.wh,job);
 if(job?.bank){b.bank=cl(r.level*.1,0,10);return}
 a.charge=cl(r.level,0,100);
 if(r.added>0){
  if(!b.last||b.last.k!==k||t-b.last.t>.00001||abs(b.last.to-was)>.1)b.last={k,from:was};
  Object.assign(b.last,{t:t+r.elapsed,to:was+r.added})
 }
 if(r.finished||!a.power)b.portable=false;
 const unit=r.off/((load[0]+load[1]+load[2])||1);
 record397(a,t,r.added,load[0]*unit,0,load[1]*unit,load[2]*unit);
 if(was>12&&a.charge<=12&&!a.focus)toast('Low battery · Check charging options in Battery.');
 if(was<1&&a.charge>=1&&u.id===G.modern.phone)hudTimer=0
}
function step397(h,sleep){
 if(!p||!G.modern?.network||!h)return false;
 const u=handUnit(),a=u.data,job=live397(),other=job&&G.modern.phones[job.id]&&handUnit(false,job.id),g=G.grid114;
 const start=now(),end=start+h,load=load397(u),cut=districtCut372(false,start);
 const lot=p.lot&&L[p.lot],local=lot&&G.works372?.next<1e10&&!inHome70()&&ticket372(supply164(lot,false),start);
 let fed=false,t=start;
 while(t<end-1e-9){
  let to=Math.min(end,Math.floor(t+1e-8)+1);
  for(const edge of [g?.start,g?.end,cut?.end,local?.end,a.found121])if(edge>t+1e-8&&edge<to)to=edge;
  const k=source397(u,t,sleep,job),active=other&&u.id===other.id&&!job.bank;
  if(active&&!k)job.cut=true;
  if(other&&!active){
   if(portOK397(job,other,t))feed397(other,job.kind,to-t,t,job,[0,0,0]);else job.cut=true
  }
  feed397(u,k,to-t,t,active?job:null,load);fed=!!k;t=to
 }
 return fed
}
