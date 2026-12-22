// Service territories follow the nearest physical yard. Save addresses, not references
// to 3D geometry. Cleaning a save must never move a dispatch to another district.
const utilityZones372=new WeakMap();
function yardsOf372(l){
 let sites=utilityZones372.get(l);
 if(!sites){sites=[supply164(l,false),supply164(l,true)];if(sites.every(Boolean))utilityZones372.set(l,sites)}
 return sites
}
function read372(g,old){
 const t=(g.day-1)*24+g.h,r={next:1e10,active:{},log:[]};
 for(const y of worksPlots114){const a=old?.active?.[y.id];
  if(!a||!Number.isFinite(a.start)||!(a.start<=t&&a.start>=t-6&&a.end>t&&a.end<=t+6)||!Number.isFinite(a.end))continue;
  const e=r.active[y.id]={id:y.id,start:num(a.start,t,0,t),end:a.end,arrive:num(a.arrive,t,t-6,a.end),filed:!!a.filed,collision:!!a.collision};r.next=Math.min(r.next,e.end)
 }
 r.log=arr(old?.log).filter(v=>v&&own(L,v.id)&&L[v.id]?.grid164&&v.at<=t&&v.at>=0).slice(0,8).map(v=>({id:v.id,at:num(v.at),mins:int(v.mins,1,1,360)}));return r
}
const ticket372=(yard,t=now())=>{const r=yard&&G?.works372?.active?.[yard.id];return r&&r.start<=t&&t<r.end?r:null};
const districtCut372=(water,t=now())=>G?.works372?.next<1e10&&ticket372(yardsOf372(homeLot())[+water],t);
function hold372(l,t){
 if(!l||!G?.works372||G.works372.next===1e10||!l.retail357&&!['cafe','diner','laundry','salon','market','bodega','harbor','gym','outfit','workshop','depot','orchard','cannery','warehouse'].includes(l.template||l.id)&&!['depot','orchard','cannery'].includes(l.id))return null;
 const [power,water]=yardsOf372(l),a=ticket372(power,t),b=(!l.retail357?.basket&&!['cafe','diner','laundry','salon','gym'].includes(l.template)&&l.id!=='orchard')?null:ticket372(water,t);
 return a&&b?(a.end>b.end?a:b):a||b
}
function outageMode372(g){
 if(!g)return 0;
 const plan=G.flags.rent&&g.mode&&now()>=g.start&&now()<g.end?g.mode:0;
 return plan===1||districtCut372(false)?1:plan===2||districtCut372(true)?2:0
}
function until372(){
 const g=G.grid114,mode=outage114(),e=districtCut372(mode===2);
 return Math.max(e?.end||0,G.flags.rent&&g.mode===mode&&g.start<=now()?g.end:0)
}
// Mains downtime is the union, never the sum, of two overlapping intervals.
function loss372(to,wet=false){
 const g=G.grid114,from=now(),power=districtCut372(false),water=wet&&districtCut372(true);
 const end=Math.min(to,Math.max(from,power?.end||0,water?.end||0));
 const planned=(g?.mode===1||wet&&g?.mode===2)&&G.flags.rent?Math.max(0,Math.min(to,g.end)-Math.max(end,g.start)):0;
 return Math.max(0,end-from+planned)
}
function clock372(){
 const r=G.works372;r.next=1e10;
 for(const [id,e] of Object.entries(r.active)){
  if(e.end>now()){r.next=Math.min(r.next,e.end);continue}
  delete r.active[id];const y=L[id].grid164,mins=Math.round((e.end-e.start)*60);
  r.log.unshift({id,at:e.end,mins});if(r.log.length>8)r.log.pop();
  if(yardsOf372(homeLot()).includes(y)||e.filed)msg('Palm Current',y.name+' · Repairs finished after '+mins+' min.'+(outage114()?' Other work is still underway.':''));
  publish111('City services','Service restored',y.name+' is back in service. Customers can resume normal use.',mins+' min',id);hudTimer=0;saveTimer=39
 }
}
function break372(y,c=null){
 if(!y||ticket372(y)||!c&&!byGate372(y))return false;
 const works=G.works372??=read372(G,null),n=now(),wait=.35+dist(y,L.depot)/2100+(G.weather==='Rain'?.2:0);
 const e=works.active[y.id]={id:y.id,collision:!!c,start:n,arrive:n+wait,end:n+wait+(y.water?1.85:1.35),filed:false};
 works.next=Math.min(works.next,e.end);hudTimer=0;saveTimer=39;
 const tip=y.name+' · '+(y.water?'Low water pressure':'Electric service interrupted')+'. Estimated return '+dayStamp(e.end)+'.';
 publish111('City services','Emergency repairs',tip,'Palm Current',y.id);
 if(yardsOf372(homeLot()).includes(y))msg('Palm Current',tip);
 // Hold only work still in the store. Never recall the goods from a courier.
 for(const v of G.town.orders){const a=v.route214;if(!a||a.picked<=now()||a.field356||a.opens>=e.end||!hold372(L[v.store]))continue;
  const delay=e.end-Math.max(now(),a.opens);a.opens=e.end;a.picked+=delay;v.ready+=delay;
  msg('QuickCart','#'+v.id+' · Utility delay at '+L[v.store].n+'. New estimate '+time214(v.ready)+'. No additional charge.')
 }
 for(const v of Object.values(G.ops352?.units||{}))if(hold372(L[v.id])===e)msg('Properties',L[v.id].n+' · Service paused. A shift starting during the outage will be canceled.');
 const l=L[e.id];puff(l.x,l.z,'#9a9fa8',6);if(!c)Sound.play('crash');
 // The alarm is a report of damage, not a license plate or a positive ID.
 const reports=observeCrime(c||p,c?1:2,{vehicle:c});
 if(!reports.some(v=>v.call))reports.push({id:'monitor372',name:'Palm Current dispatch',call:true,person:false,outfit:false,vehicle:false,remote:true});
 const inc=changeHeat(c?1:2,c?'Municipal property collision':'Public property vandalism',{at:l,place:l.id,vehicle:c,statements:reports,charge:c?145:235,citation:!!c});
 if(c&&inc){inc.points=2;inc.registered=!!c.own}
 toast('Service interrupted · Alarm reported','var(--red)');return true
}
function report372(y,e){
 if(!e||ticket372(y)!==e||e.filed||!online372())return;
 e.filed=true;
 if(e.arrive>now()){const n=Math.min(.32,e.arrive-now());e.arrive-=n;e.end-=n;G.works372.next=Math.min(G.works372.next,e.end)}
 msg('Palm Current',y.name+' · Report received. Estimated return '+dayStamp(e.end)+'.');saveTimer=39;redraw(true)
}
function reportHome372(){const g=G.grid114;if(g.reported||!g.mode||!G.flags.rent||now()<g.start||now()>=g.end||!online372())return;
 g.reported=true;g.dispatch164=now();saveTimer=38;g.end=Math.min(g.end,now()+.64);msg('Palm Current','A crew is en route for planned work. Estimated finish: '+usClock44(g.end));redraw(true)
}
const online372=()=>{const o=ui.findLast(v=>v.id==='internet')?.arg;if(!o||here84(o).site!=='flow')return false;const u=handUnit(!!o.pc);return o.pc?!!workspace83()&&!u.data.off370&&usable300(u)&&net269(u)!=='Offline':phone361()};
function open372(page=''){
 const pc=!!workspace83();if(!pc&&phone361())useHands('texting');follow266('flow'+(page?'/'+page:''),pc)
}
function homeNotice372(){
 return yardsOf372(homeLot()).map(y=>{const e=ticket372(y);return e?`<div class="box incident372"><b>${esc(y.name)}</b><p>${status372(e)} · Est. return ${dayStamp(e.end)}</p>${e.filed?tag('Reported','good'):btn('Report interruption',()=>report372(y,e),'small')}</div>`:''}).join('')
}
function flow372(o,route,open){
 const homes=yardsOf372(homeLot()),active=worksPlots114.filter(y=>ticket372(y)||serviceHere164(y)),u=handUnit(!!o.pc);
 const nav=`<nav class="links372" aria-label="Palm Current account">${[['','Usage'],['network','Network'],['repairs','Service'],['garden','Garden']].map(([key,title])=>`<button aria-pressed="${key===route}" ${action(()=>open(key||'home'))}>${title}</button>`).join('')}</nav>`;
 if(route!=='network')return nav+servicePage114(route);
 const rows=[...new Set([...homes,...active,...worksPlots114])];
 let b=`<div class="sum372"><div>${ic('bolt',21)} <b>${active.length?active.length+' service '+(active.length===1?'alert':'alerts'):'All stations online'}</b></div><p>Updated ${deviceTime237(G.h,u)} · ${dateLabel237(G.day,u)}</p></div>`;
 for(const y of rows){const e=ticket372(y),work=e||serviceHere164(y),mode=y.water?'Water':'Power',pct=demand164(y);
  b+=`<details class="row372" ${work?'open':''}><summary><i class="${work?'alert372':y.water?'water372':''}">${ic(y.water?'water':'bolt',18)}</i><div><strong>${esc(y.name)}</strong><small>${homes.includes(y)?'Your home · ':''}${work?e?status372(e):crewStatus164():mode+' · '+pct+'% demand'}</small></div>${ic('right',15)}</summary><div>${work?timeFact('Est. restoration',dayStamp(e?e.end:G.grid114.end)):bar(mode+' demand',pct,y.water?'#6eb8ec':'#56d2b3')}${timeFact('Addresses served',y.roofs)}${timeFact('Business & public',y.shops)}<div class="actions">${btn('Map',()=>openMap(y.id),'small',false,'map')}${e?e.filed?tag('Reported','good'):btn('Report interruption',()=>report372(y,e),'small'):''}</div></div></details>`
 }
 if(G.works372?.log.length)b+='<h3>Recently restored</h3>'+G.works372.log.map(e=>timeFact(L[e.id].n,dayStamp(e.at)+' · '+e.mins+'m')).join('');
 return nav+b
}
// The locked fence retains the same clearance before, during and after repair.
function yards372(crew){
 for(const y of worksPlots114){
  const dx=y.x-p.x,dz=y.z-p.z;if(dx*dx+dz*dz>58*58||!visible(y,9))continue;
  const e=ticket372(y),fault=e||serviceHere164(y),lit=fault?'#ff742f':'#5dc48d',flash=fault&&sin(worldTime*5)>0;
  tr(y.x,y.z,y.face>0?0:PI);
  const gate='#3b454f',x=-3.48;
  box(x,.07,3.23,1.08,1.53,.32,gate);box(x,.81,3.39,.878,.633,.062,e?'#765641':'#acb6b3');
  box(x,1.61,3.23,.39,.19,.23,lit,flash?1:.24);box(x+.16,1.04,3.43,.21,.19,.07,'#283d43');
  if(e){for(const s of [-1,1])link([x+.18*s,1.33,3.45],[x-.3*s,.9,3.45],.04,'#202028',.03,4);
   for(let n=-5;n<=5;n++)box(n*.84,.44,3.378,.84,.19,.06,n%2?'#f48c3e':'#fff1db');
   box(0,.87,3.401,3.2,.45,.064,gate);facadeType(0,1.09,3.438,'OUT OF SERVICE',2.87,.29,'#ffd776',.41)
  }
  tr();if(e&&e.arrive<=now())crew(y.x+2.22,y.z+4.25*y.face,y.face>0?0:PI,y.water?2:1)
 }
}
