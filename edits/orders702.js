// Repair orders are records, never a callback held by a menu. Parts, the
// time estimate, the invoice and the occupied bay survive a trip or reload.
function fit702(c,op,price,shop){
 const [type,k,r,stripes]=op,b=rig(c);c.mods??={};
 switch(type){
  case 'paint':c.col=k;break;
  case 'finish':c.col=k;b.wheel=r;b.decal=stripes;break;
  case 'wheel':b.wheel=k;break;
  case 'repair':repair290(c,100,price,shop);break;
  case 'overhaul':repair290(c,100,Math.min(price,Math.round((100-c.hp)*.75)),shop);c.service=100;break;
  case 'service':c.service=100;c.hp=cl(c.hp+8,0,100);break;
  case 'panel':{
   const v=estimate437(c,k);if(!v||v.locked)break;
   if(v.align)c.skin435.links[k-4]=0;
   else{const n=Math.min(v.n,100-c.hp);motorBill358(c,price,n,shop);c.panels290[k]=0;c.skin435?.strips[k].fill(0);soft435.delete(c);c.hp=Math.min(100,c.hp+n);if(c.hp>=99.99999){c.hp=100;reset435(c)}}break
  }
  case 'mod':c.mods[k]=Math.min(3,(c.mods[k]||0)+1);break;
  case 'part':b[k]=Math.min(3,(b[k]||0)+1);break;
  case 'spoiler':c.mods.spoiler=true;break;
  case 'tune':c.tune=Math.min(3,(c.tune||0)+1);break;
  case 'box':changeBox562(c);break;
  case 'compound':b.compound=k;delete c.rubber295;break;
  case 'rack':b[k]=!b[k];break;
  case 'rotate':{const w=set295(c);c.rubber295=[w[2],w[3],w[0],w[1]];break}
  case 'pair':{const w=set295(c);w[k]=fresh295();w[k+1]=fresh295();break}
 }
}
function valid702(op){
 if(!Array.isArray(op)||op.length>4)return false;
 const [t,v,w,s]=op,finish=n=>Number.isInteger(n)&&n>=0&&n<colorways.length;
 switch(t){
  case 'paint':case 'finish':return typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)&&(t==='paint'||finish(w)&&typeof s==='boolean');
  case 'wheel':return finish(v);
  case 'mod':return ['engine','audio','armor','tires'].includes(v);
  case 'part':return ['trans','brakes','chassis','power'].includes(v);
  case 'box':case 'rotate':case 'overhaul':case 'tune':case 'spoiler':case 'service':case 'repair':return true;
  case 'panel':return Number.isInteger(v)&&v>=0&&v<8;
  case 'pair':return v===0||v===2;
  case 'compound':return typeof v==='string'&&own(tires44,v);
  case 'rack':return v==='sportRack'||v==='rack';
  default:return false
 }
}
// Calendar hours, not a timer tied to the screen. Quote only open shifts;
// idle hours overnight don't move the work through its preparation stages.
function shift702(l,start,minutes){
 let left=minutes,t=start,shifts=[];
 for(let k=0;k<2400&&left>.000001;k++){
  const n=Math.min(left,5-(mod(t*60,5)+1e-6>=5?0:mod(t*60,5))),to=t+Math.max(.000001,n)/60;
  if(serviceOpen(l,mod(t+.0000001,24),forDay(t+.0000001))){
   if(shifts.length&&abs(shifts.at(-1)[1]-t)<1e-6)shifts.at(-1)[1]=to;else shifts.push([t,to]);left-=n
  }
  t=to
 }
 return left>.001?null:shifts
}
const when702=end=>(forDay(end)===G.day?'Today':forDay(end)===G.day+1?'Tomorrow':days[mod(forDay(end)-1,7)])+' · '+usClock44(mod(end,24));
function span702(n){n=Math.max(1,Math.ceil(n-.00001));return n<60?n+' min':Math.floor(n/60)+' h'+(n%60?' '+n%60+' min':'')}
const left702=j=>span702((j.end-now())*60);
function estimate702(c,op,price){
 const [t,k]=op,shop=lane701(c).id,base=split479(price);
 const bench={paint:510,finish:575,wheel:70,repair:Math.round(90+Math.max(0,100-c.hp)*13),overhaul:125,service:45,panel:k>3?50:125,mod:k==='tires'?70:k==='audio'?100:195,part:k==='trans'?310:155,tune:105,spoiler:90,box:490,compound:65,rack:125,rotate:25,pair:45};
 let mins=Math.max(base.mins,bench[t]||45);
 if(shop==='service'&&['service','panel','repair','rotate','pair','compound'].includes(t)||shop==='paint'&&['paint','finish','tune','spoiler'].includes(t))mins*=.87;
 // Existing catalog prices stand. Time on the lift includes prep, waiting
 // for materials, finish and inspection in addition to the labor charge.
 return {...base,mins:5*Math.ceil(mins/5)}
}
function job479(c,o,label,price,op,note=''){
 if(!shop647(c))return toast(refuse646(c));
 if(!valid702(op))return toast('This part does not fit.');
 if(!access700(c))return toast('Bring the keys to the service desk.');
 if(purse607()<price)return toast('The estimate is '+money(price)+'.');
 const a=lane701(c),bill=estimate702(c,op,price),shifts=shift702(a.l,now(),bill.mins);
 if(!shifts)return toast('No open shifts this week.');
 if(G.orders702?.some(j=>j.shop===a.id&&j.lane===a.lane))return toast('This bay is occupied.');
 const owner=p.id,j={owner,car:c.id,op,shop:a.id,lane:a.lane,label,price,...bill,start:now(),end:shifts.at(-1)[1],shifts};
 show('estimate702',{c,j,note})
}
V.estimate702=({c,j,note})=>panel('Work estimate',names658[j.shop][0]+' · Bay 0'+j.lane,`<div class="receipt702"><h3>${esc(j.label)}</h3><p>${esc(CAR[c.type].n)} · ${esc(plate62(c))}</p>${timeFact('Labor',money(j.labour))}${timeFact('Parts & materials',money(j.parts))}${timeFact('Due now',money(j.price))}<hr>${timeFact('In the shop',span702(j.mins))}${timeFact('Ready for pickup',when702(j.end))}</div><p>Leave the car here. You can watch, come back later or skip the wait. Skipping advances city time.${j.shifts.length>1?' Work pauses while the shop is closed.':''}</p>`+(note?`<p>${esc(note)}</p>`:''),btn('Cancel',back)+btn('Approve · '+money(j.price),()=>start702(c,j),'primary grow',false,'check'),'narrow','tool');
function start702(c,j){
 if(current()?.id!=='estimate702'||current().arg.j!==j||c.order702||!G.cars.includes(c)||!shop647(c)||p.id!==j.owner||!access700(c)||purse607()<j.price||j.start!==now()||parkAssist||exchange)return back();
 if(car()===c&&!isOpenRide(c)&&!doorSide(c))return toast('Leave space for the driver’s door.');
 if(car()===c&&!isOpenRide(c)){
  closeAll();resetKeys();leaveCar(true);
  if(exchange?.c===c&&exchange.wheel284){exchange.drop702=j;return}
  if(p.ride)return toast('Step outside to leave the car with the shop.');
 }
 if(keys646(c))accept702(c,j)
}
function accept702(c,j){
 if(!G.cars.includes(c)||p.id!==j.owner||!shop647(c)||!access700(c)||!spend(j.price,names658[j.shop][0]+' · '+j.label))return toast('Work order canceled. Nothing was charged.');
 c.order702=j;(G.orders702??=[]).push(j);c.s=c.slip=0;c.ai=false;c.braking=false;
 closeAll();p.a=angle(p,c);resetKeys();saveTimer=39;hudTimer=0;bay658=null;
 toast('Checked in · '+when702(j.end),'var(--green)');
 if(camMode!==1){camYaw=p.a;camPitch=.19;camHold=3.2;shot95=null}
}
const working702=j=>j.shifts.some(([a,b])=>a<=now()&&now()<b);
const progress702=j=>cl(j.shifts.reduce((n,[a,b])=>n+cl(now()-a,0,b-a),0)*60/j.mins,0,1);
const lift702=j=>!['paint','finish','spoiler','tune','panel','repair'].includes(j.op[0])&&j.op[1]!=='audio';
function height702(c){const j=c.order702;if(!j||isOpenRide(c)||!lift702(j))return 0;const u=progress702(j);return .58*easeBody(portion(u,.064,.118))*(1-easeBody(portion(u,.836,.89)))}
function stage702(j){
 if(!working702(j))return 'After hours';
 const t=progress702(j),k=j.op[0];
 if(t<.105)return 'Inspection';if(t>.9)return 'Final checks';
 if(k==='paint'||k==='finish')return t<.33?'Masking':t<.71?'Spraying':'Curing';
 if(k==='service')return t<.54?'Fluid change':'Filter service';
 if(k==='repair'||k==='panel')return t<.4?'Bodywork':'Refinishing';
 return t<.39?'Disassembly':t<.76?'Fitting':'Adjustment'
}
function restore702(g,rows){
 g.orders702=[];
 for(const v of arr(rows).slice(0,4)){
  if(!v||!shops646.includes(v.shop)||!valid702(v.op)||!Number.isFinite(v.start)||!Number.isFinite(v.end)||!(v.end>v.start&&v.end<v.start+210)||v.start>(g.day-1)*24+g.h+.001)continue;
  const c=g.cars.find(q=>q.id===v.car),a=lane701(c);if(!a||a.id!==v.shop||a.lane!==v.lane||a.z>6||!c||c.order702||g.orders702.some(j=>j.shop===v.shop&&j.lane===v.lane))continue;
  const shifts=arr(v.shifts).slice(0,14).filter(r=>Array.isArray(r)&&r.length===2&&r.every(Number.isFinite)&&r[0]>=v.start&&r[1]<=v.end&&r[1]>r[0]);if(!shifts.length)continue;
  const j={owner:own(g.people,v.owner)?v.owner:'me',car:c.id,op:v.op,shop:a.id,lane:a.lane,label:String(v.label||'Service').slice(0,120),price:int(v.price,0,0,1000000),labour:int(v.labour),parts:int(v.parts),hours:num(v.hours,.3,.3,6),start:v.start,end:v.end,mins:int(v.mins,60,5,4800),shifts};
  c.order702=j;g.orders702.push(j);c.ai=false;c.s=0
 }
}
function clock702(){
 for(const j of [...G.orders702]){
  if(j.end>now()+1e-6)continue;
  const c=G.cars.find(c=>c.id===j.car);G.orders702.splice(G.orders702.indexOf(j),1);
  if(!c||c.order702!==j)continue;
  delete c.order702;fit702(c,j.op,j.price,names658[j.shop][0]);
  if(p.id===j.owner)skill('mechanic',j.op[0]==='mod'?.4:.24);
  const text=CAR[c.type].n+' is ready. '+j.label+' · '+money(j.price)+' paid. Pick up at bay 0'+j.lane+'.';
  line421(j.owner,names658[j.shop][0],text);saveTimer=39;hudTimer=0;
  if(p.id===j.owner&&(phone361()||!p.lot&&dist(c,p)<20))toast(CAR[c.type].n+' ready · Bay 0'+j.lane,'var(--green)')
 }
}
function nearOrder702(radius=9){
 if(p.lot||!G.orders702?.length)return null;
 let found;for(const j of G.orders702){const c=G.cars.find(c=>c.id===j.car);if(!c)continue;const d=dist(c,p);if(d<radius){found=c;radius=d}}
 return found
}
function orderList702(id){return (G.orders702||[]).filter(j=>!id||j.shop===id).map(j=>tile('tool',esc(j.label),names658[j.shop][0]+' · Bay 0'+j.lane+' · '+when702(j.end),()=>openOrder702(G.cars.find(c=>c.id===j.car)),tag(stage702(j),'gold'))).join('')}
function openOrder702(c){
 const j=c?.order702;if(!j)return;
 const watch=!p.ride&&!p.lot&&dist(c,p)<15&&!isOpenRide(c);
 if(watch)bay658={...view701(c),work:true,yaw:c.a+PI+.68,zoom:H>W?1.2:1.08};
 show(watch?'watch702':'order702',{id:c.id})
}
const safeWait702=c=>c.order702&&!p.ride&&!G.heat&&!G.accident&&!p.down&&!inFacility()&&!p.q.length&&!p.lot&&!G.task?.time&&dist(p,c)<15;
function wait702(c,j){
 if(j!==c.order702||!safeWait702(c))return;
 const time=Math.max(0,j.end-now());closeAll();bay658=null;resetKeys();advance(time);clock702();
 if(!G.over&&!c.order702&&!ui.length)show('done702',{c,j})
}
V.done702=({c,j})=>panel('Ready for pickup',names658[j.shop][0]+' · Bay 0'+j.lane,receipt479({done479:j})+`<h3>${esc(CAR[c.type].n)}</h3><p>${esc(plate62(c))} · ${esc(when702(j.end))}</p>`+sheet501(c),btn('Back to bay',closeAll,'grow')+btn('Get in',()=>{closeAll();enterCar(c)},'primary grow',dist(c,p)>5.1||p.lot||p.ride,'car'),'narrow','check');
function order702(o,watch){
 const c=G.cars.find(c=>c.id===o.id),j=c?.order702;if(!j)return V.vehicles();
 const pct=Math.floor(progress702(j)*100),ready=when702(j.end),can=safeWait702(c);
 const copy=`<article class="tracking702"><div class="between"><b>${esc(j.label)}</b><strong>${pct}%</strong></div><div class="track702"><i style="width:${pct}%"></i></div><div>${stage702(j)} · ${ready}</div></article>`;
 const button=can?btn('<span id="wait702">Wait · '+left702(j)+'</span>',()=>confirmBox('Wait at the shop?',`Advance city time by ${left702(j)}? Needs, bills and appointments will continue as usual.`,()=>wait702(c,j),'Skip wait'),'primary grow',false,'clock'):btn('Set GPS',()=>pinLocation(L[j.shop]),'primary grow',!phone361(),'pin');
 const body=watch?`<div class="stage658" id="stage658" aria-label="Drag to look around the work bay"></div>`+copy:copy+`<p>Paid ${money(j.price)} · ${esc(CAR[c.type].n)} · ${esc(plate62(c))}</p><p>Visit the service bay to watch or skip the wait.</p>`;
 return panel(names658[j.shop][0],'Bay 0'+j.lane+' · '+CAR[c.type].n,body,btn(watch?'Back to bay':'Back',watch?closeAll:back,'grow')+button,watch?'bay658 work702':'narrow','tool')
}
V.watch702=o=>order702(o,true);V.order702=o=>order702(o,false);
function observe702(o,dt){
 const c=bay658?.c,j=c?.order702;
 if(!j||c.id!==o.id||!rate||cheats.clock||G.over)return;
 o.time=(o.time||0)+dt;if(o.time<.36)return;
 const t=o.time;o.time=0;
 advance(Math.min(Math.max(0,j.end-now()),cityStep408(t*rate)));
 if(G.over||current()?.arg!==o)return;
 if(!c.order702){closeAll();show('done702',{c,j});return}
 const el=$('panel').querySelector('.tracking702'),n=Math.floor(progress702(j)*100)+'%';
 if(!el)return;
 el.querySelector('strong').textContent=n;el.querySelector('i').style.width=n;
 el.lastElementChild.textContent=stage702(j)+' · '+when702(j.end);
 if($('wait702'))$('wait702').textContent='Wait · '+left702(j)
}
function debug702(c,quick){
 const j=c.order702;if(!j)return '';
 return group371('Active order',esc(j.label)+' · '+stage702(j)+' · '+when702(j.end),action371(btn('View work',()=>openOrder702(c),'small',false,'tool'),quick('Finish order',()=>{j.end=now();clock702()},'check')))
}
// A worker is local to each job, never a second copy of a named resident.
// Keep the wheels, body and jack pads at the same height throughout travel.
const tech702=new WeakMap();
function workers702(){
 for(const j of G.orders702){
  const c=G.cars.find(v=>v.id===j.car);if(!c||!visible(c,7)||dist(c,p)>68)continue;
  const u=progress702(j),h=height702(c),d=CAR[c.type];
  if(h>.005){
   tr(c.x,c.z,c.a);
   for(const sign of [-1,1])for(const axle of [-1,1]){
    const z=axle*d.l*.254;box(sign*d.w*.48,.025,z,.33,h+.12,.39,'#263f4c');box(sign*d.w*.46,h+.126,z,.39,.082,.42,'#e4a552');box(sign*d.w*.59,h-.004,z,.58,.122,.23,'#537784')
   }
   tr()
  }
  if(!working702(j))continue;
  const isPaint=j.op[0]==='paint'||j.op[0]==='finish',check=u<.105||u>.9||isPaint&&u>.71;
  let f=tech702.get(j);if(!f){f=profile({name:'Workshop technician',age:31+5*j.lane,body:j.lane%2?0:1,skin:j.lane===2?4:2,hair:6,look:4,shoes:0});f.pal.shirt=j.shop==='paint'?'#276762':'#244c75';f.pal.accent='#e3b24d';f.pal.pants='#283445';f.pal.shoes='#262328';tech702.set(j,f)}
  const t=realTime,z=d.l*(.27+.027*sin(t*1.42)),side=1;
  const at=localPoint(c,(d.w*.5+.45)*side,z);
  const act=check?'notes':isPaint?'paint':'garageWork',beat=sin(t*3.7);
  const pose={kind:act,action:act,u:mod(t,4.8)/4.8,t,ease:1,bend:0,drop:check?0:-.052,tilt:check?.074:.184+.038*beat,roll:.029*beat};
  humanoid(f,at.x,at.z,c.a-side*PI*.5,0,0,.02,1,act,false,pose);tr()
 }
}
