// Consumption is in game kWh and litres. History is bounded even when the
// player spends weeks away. The account is not copied with Build / Undo.
function readGrid114(x={},rm={}){
 const log=arr(x?.log).filter(t=>t&&int(t.day)>0).slice(-6).map(t=>({day:int(t.day),w:int(t.w,0,0,5000),e:num(t.e,0,0,320),total:int(t.total,0,0,999)}));
 return {log,e:num(x?.e,0,0,320),w:num(x?.w,0,0,5000),saving:!!x?.saving,drip:!!x?.drip,green:num(x?.green,74,0,100),soil:num(x?.soil,68,0,100),growth:num(x?.growth,rm.plants?100:0,0,100),roots:num(x?.roots,86,0,100),next:num(x?.next,0,0),mode:int(x?.mode,0,0,2),start:num(x?.start,0,0),end:num(x?.end,0,0),reported:!!x?.reported,quota:int(x?.quota,0,0,24)}
}
const waterBill114=base=>base+Math.round((G.grid114?.w||0)*.013);
const powerBill114=base=>Math.round(base*(G.grid114?.saving?.81:1)+(G.grid114?.e||0)*.39);
function closeMeter114(){
 const g=G.grid114,cost=houseCost91();if(!g)return cost.total;
 g.log.push({day:G.day,w:Math.round(g.w),e:+g.e.toFixed(2),total:G.flags.rent?cost.water+cost.power:0});if(g.log.length>6)g.log.shift();
 g.e=g.w=0;g.quota=0;
 const h=homeLot(),r=rng(mix69(G.seed,G.day,h.i,h.j,114));
 if(G.flags.rent&&r()<(G.weather==='Rain'?.23:.09)){
  g.mode=r()<.49?1:2;g.start=G.day*24+int(r(9,17));g.end=g.start+r(.91,2.37);g.reported=false;
  const line=(g.mode===1?'Power maintenance':'Water main work')+' in '+district(h.x,h.z)+' from '+usClock44(g.start)+' to '+usClock44(g.end)+'.';
  msg('Palm Current',line+' See flow.pcity.');publish111('City services','Crews schedule repairs',line,'Public works',homeId())
 }
 return cost.total
}
function outage114(){const g=G?.grid114;return g&&G.flags.rent&&g.mode&&now()>=g.start&&now()<g.end?g.mode:0}
function fault114(k){
 if(!p?.lot||p.lot!==homeId())return '';
 const mode=outage114();if(!mode)return '';
 if(mode===2?!['shower','shower2','washer','garden','plant','sink'].includes(k):!['tv','tube82','panel82','vista82','console82','stereo','speakers','desk','lamp','washer','stove','arcade'].includes(k))return '';
 return (mode===2?'Low water pressure':'Power interrupted')+' until '+usClock44(G.grid114.end)+' · flow.pcity'
}
function useMeter114(e,w=0){const g=G.grid114;g.e=Math.min(320,g.e+e);g.w=Math.min(5000,g.w+w)}
function usage114(q){
 const k=q.k||q.kind,d=cl(q.duration||.4,.08,8),f=q.station;
 const rate=({shower:[1.6,49],shower2:[1.24,35],sink:[.1,8],washer:[.75,42],toilet:[0,5],fridge:[.03,1],stove:[1.57,4],plant:[0,1],garden:[0,5],coffeemaker:[.1,1]})[k];
 if(rate){const saving=1-(f?.upgrade||0)*.105;useMeter114(rate[0]*saving,rate[1]*saving)}
 else if(['tv','desk','piano','arcade','stereo','speakers','tube82','panel82','vista82'].includes(k)||q.live?.gig49||q.live?.beacon?.device==='tv')useMeter114(d*(q.live?.gig49?.43:.22))
}
function tickGrid114(dt){
 const g=G.grid114;if(!g)return;
 const to=now()+dt;
 if(outage114()!==1)useMeter114(dt*(g.saving?.025:.059));
 if(g.mode&&to>=g.end){msg('Palm Current',g.mode===1?'Power restored at home.':'Water pressure is back to normal.');g.mode=0;g.reported=false}
 // Only water an occupied planter. Clock-based growth works on skips and
 // overnight shifts. Drought slows growth, but never eats the seed packet.
 const rm=G.room;
 if(g.next&&to>=g.next){g.next=0;g.green=g.soil=g.roots=100;msg('Clover Nursery','Your plants have been watered, fed and pruned.');saveTimer=38}
 if(rm.plants){
  if(g.drip&&g.soil<42&&outage114()!==2&&g.quota<20){g.quota++;useMeter114(.012,3+rm.plants);g.soil=84}
  const day=G.h>6&&G.h<19;
  g.soil=cl(g.soil-dt*(day?2.64:1.24),0,100);g.roots=cl(g.roots+dt*(g.soil>20?.39:-1.4),18,100);
  g.growth=Math.min(100,g.growth+dt*(day?3.18:1.12)*(g.soil<14?.31:1)*(.71+.0029*g.roots))
 }
 g.green=cl(g.green-dt*.35,10,100)
}
const ripe114=()=>G.room.plants>0&&G.day>=G.room.harvest&&G.grid114.growth>=96;
function tend114(k){
 const g=G.grid114,rm=G.room;
 if(k==='plant'){g.green=Math.min(100,g.green+46);return toast('Pruned and watered your houseplants.')}
 if(ripe114()){
  const n=Math.max(1,Math.round(rm.plants*(1.2+.017*g.roots)));G.pantry.veg+=n;addItem('fruit',rm.plants);rm.plants=rm.harvest=g.growth=0;return toast('Harvested '+n+' vegetables for the pantry.')
 }
 if(!rm.plants){if(!take('seed'))return toast('Bring a seed packet or order one on flow.pcity.');rm.plants=1;rm.harvest=G.day+2;g.roots=84;g.growth=0}
 g.soil=96;g.roots=cl(g.roots+13,0,100);toast('Bed watered · '+Math.round(g.growth)+'% grown')
}
function objectNote114(f){
 const k=f.k,g=G.grid114,issue=fault114(k);
 if(issue)return tile('water',issue,'Service updates',()=>visitNet43('flow'));
 if(k==='plant')return bar('Foliage',g.green);
 if(k!=='garden')return '';
 return `<div class="box"><b>${ripe114()?'Ready to harvest':G.room.plants?'Kitchen garden · first harvest day '+G.room.harvest:'Empty bed · needs 1 seed packet'}</b>${bar('Growth',g.growth)}${bar('Soil moisture',g.soil)}${btn('Clover Nursery',()=>visitNet43('flow'),'small')}</div>`
}
function pot114(f,w,z,c){
 const g=G?.grid114,home=g&&p?.lot===homeId(),crop=f.k==='garden',size=home?crop?G.room.plants?.28+.0072*g.growth:0:.66+g.green*.0034:1;
 tapered(0,.05,0,w*.65,.46,z*.62,w*.89,z*.85,c);flat(0,.52,0,w*.8,z*.77,home&&crop&&g.soil<30?'#856445':'#514237');
 if(!size)return;
 const dull=home&&(crop?g.soil<20:g.green<35);
 for(let j=0;j<(crop?8:6);j++){
  const X=sin(j*4.8)*w*.32,Z=cos(j*4)*z*.3,Y=.52+size*(.46+sin(j)*.25),stem=[X*(crop?.76:.08),.51,Z*(crop?.62:.18)];
  link(stem,[X,Y,Z],.032,dull?'#89813d':'#46794a',.048,4);
  oval(X,Y,Z,.119*size,.084*size,.105*size,dull?'#b19b59':j%2?'#507e48':'#75a456',5);
  if(crop&&home&&size>.76&&j%2===0)oval(X,Y-.087,Z+.053,.087,.092,.087,ripe114()?'#ec6943':'#d7ac52',6)
 }
}
function gridLink114(){return tile('water','Palm Current',outage114()?'Service interruption · status & repairs':'Household meters, repairs & garden care',()=>visitNet43('flow'))}
function servicePage114(){
 const g=G.grid114,l=homeLot(),area=district(l.x,l.z),v=houseCost91(),fault=outage114(),mode=g.mode,rows=[...g.log,{day:G.day,e:g.e,w:g.w}],last=g.log.at(-1);
 const demand=Math.round(52+22*(G.h>=17&&G.h<21)+Math.min(18,abs(tempNow()-22)*1.31)+4*sin(now()*.32));
 const chart=(k,label,unit,color,rate)=>{const peak=Math.max(1,...rows.map(r=>r[k]));return `<article style="--line:${color}"><small>${label}</small><b>${k==='e'?g.e.toFixed(2):Math.round(g.w)} <em>${unit}</em></b><div>${rows.map(r=>`<span title="Day ${r.day} · ${+r[k].toFixed(2)} ${unit}"><i style="height:${Math.max(3,64*r[k]/peak)}px"></i>D${r.day}</span>`).join('')}</div><small>${G.flags.rent?money(rate)+' tonight':'Billing off'}</small></article>`};
 const order=(fee,name,fn)=>{if(!spend(fee,name))return;fn();saveTimer=38;redraw(true)};
 const trouble=mode&&G.flags.rent?`<div class="box"><b>${mode===1?'Electrical service':'Water pressure'} · ${fault?'Interruption':'Scheduled'}</b><p>${usClock44(g.start)} – ${usClock44(g.end)} · ${area}</p>${fault?g.reported?tag('Crew assigned','good'):btn('Report interruption',()=>{if(!g.reported&&outage114()){g.reported=true;g.end=Math.min(g.end,now()+.64);msg('Palm Current','A crew is en route. Estimated return: '+usClock44(g.end));redraw(true)}},'small'):''}</div>`:'';
 return `<div class="flow114"><div class="between"><span>${esc(l.n)}</span><small>${fault?'Limited service':'● In service'}</small></div>${trouble}<section>${chart('e','Electricity','kWh','#ffc484',v.power)}${chart('w','Water','L','#6cdcd1',v.water)}</section><p>Metered use since midnight. Tonight’s bill includes standing charges and temperature control.${last?' Last bill: '+money(last.total)+' for service.':''}</p>${bar('Grid demand · '+area,demand)}${timeFact('Line pressure',fault===2?'Low':Math.round(56-3*sin(now()))+' psi')}${toggle('Energy saver',g.saving,x=>{g.saving=x;saveTimer=38;redraw(true)})}<p>Reduces the electricity standing charge by 19%.</p></div><h2>Clover Nursery</h2><div class="box"><p>${G.room.plants?(ripe114()?'Your crop is ready. Tend the garden to harvest.':'Growth '+Math.round(g.growth)+'% · soil moisture '+Math.round(g.soil)+'%'):'Plant a packet in a garden planter to grow produce.'}</p>${toggle('Automatic drip irrigation',g.drip,x=>{g.drip=x;saveTimer=38;redraw(true)})}<div class="actions">${btn('Seeds · $4',()=>order(4,'Clover seeds',()=>{addItem('seed');toast('Seed packet collected.')}),'small',G.cash<4||G.inv.seed>=99,'seed')}${btn(g.next?'Visit · '+dayStamp(g.next):'Book plant care · $18',()=>order(18,'Clover plant care',()=>g.next=now()+2),'small',!!g.next||G.cash<18||!G.room.fs.some(f=>['plant','garden'].includes(f.k)))}</div></div>`
}