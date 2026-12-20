// Reapply only the choices the player unlocked. The original seed is untouched.
const loadouts={auto:'Story supplies',active:'Athletic · fruit, snack & water',travel:'Commuter · bus pass, coffee & snack',produce:'Home cook · groceries, fruit & tea',spare:'Light · sandwich & water'};
const loadoutStock={active:{fruit:2,snack:1,water:2},travel:{pass:1,snack:1,coffee:1},produce:{groceries:1,fruit:1,tea:2},spare:{snack:1,water:1}};
function firstKit(o){return o.kit??={wear:'auto',phone:'leaf',supplies:'auto'}}
function quickKit(o,f){const k=firstKit(o);return `<div class="kit-summary">${btn('Starting gear',()=>{o.tab='world';o.gearOpen=true;o.closeUp=false;redraw();$('loadout-box')?.scrollIntoView({block:'center'})},'small',false,'bag')}<span>${k.wear==='auto'?'Story bag':bagTypes[k.wear].name} · ${handsetModels[k.phone][0]}</span></div>`}
function startingKit(o,f){
 const k=firstKit(o),free=draftMode==='free',roll=free?o.roll:null;
 const pick=(label,id,options)=>select(label,k[id],options,v=>{k[id]=v;redraw(true)});
 return `<div class="box start-load" id="loadout-box"><div class="between"><b>Starting gear</b>${btn('Story defaults',()=>{delete o.kit;redraw(true)},'small')}</div>${pick('Bag','wear',{auto:free?'As rolled · '+roll.bag:'Story · Backpack',...Object.fromEntries(Object.entries(bagTypes).map(([id,b])=>[id,b.name+' · '+bagLimit(id,f)+' L']))})}${pick('Phone','phone',{leaf:'FruitPhone SE · FruitOS',cove:'ClonePhone C12 · Droid'})}${pick('Supplies','supplies',loadouts)}<small>Anything too big for your bag starts on your home shelves.</small></div>`
}
function rollSummary(o){
 const base=o.roll,r={...base},d=o.edits||{},role=d.role||base.id,school=role==='college',job=careers[role],level=+(d.level??(role===base.id?base.level:0));
 if(school){r.role=(d.school||base.school||'General Studies')+' student';r.where='Westgate University · term paid'}
 else{r.role=job[5][level];r.where=L[role].n+' · Start '+clock(job[2])+'–'+clock(lastClockIn(role))}
 const home=L[d.home||base.lid];r.home=home.n;r.area=home.parcel.area;r.car=CAR[+(d.vehicle??base.type)].n;
 if(d.cash!==undefined){r.cash=+d.cash;r.bank=base.cash+base.bank-r.cash}
 const k=firstKit(o);if(k.wear!=='auto')r.bag=bagTypes[k.wear].name;if(loadoutStock[k.supplies])r.items=loadouts[k.supplies].split(' · ')[1];return r
}
function customRoll(o,f){
 const k=o.edits??={},r=o.roll,role=k.role||r.id,level=k.level??(role===r.id?r.level:0),l=L[k.home||r.lid],homes=parcels.filter(x=>x.parcel.type==='house'),districts=[...new Set(homes.map(x=>x.parcel.area))].sort();
 const make=(label,field,value,data,also)=>select(label,value,data,v=>{k[field]=v;if(also)also(v);redraw(true)});
 const custom=o.gearOpen?`<div class="roll-controls">${make('Work or study','role',role,{college:'Westgate University',...Object.fromEntries(Object.entries(careers).map(([id,row])=>[id,row[0]+' · '+L[id].n]))},()=>{delete k.level})}${role==='college'?make('Major','school',k.school||r.school||'General Studies',Object.fromEntries(Object.keys(programs).map(n=>[n,n]))):make('Career level','level',level,careers[role][5])}${make('Neighborhood','area',l.parcel.area,Object.fromEntries(districts.map(x=>[x,x])),v=>{k.home=homes.find(x=>x.parcel.area===v).id})}${make('Home','home',l.id,Object.fromEntries(homes.filter(x=>x.parcel.area===l.parcel.area).map(x=>[x.id,x.n])))}${make('Your ride','vehicle',k.vehicle??r.type,Object.fromEntries(CAR.flatMap((d,i)=>d.pay?[[i,d.n]]:[])))}<h3>Paint</h3>${swatch(paints,k.paint||r.col,v=>{k.paint=v;redraw(true)})}${range('Cash · remaining goes to savings',k.cash??r.cash,0,r.cash+r.bank,1,v=>{k.cash=+v})}${btn('Reset to this roll',()=>{delete o.edits;delete o.kit;redraw(true)},'small fill')}</div>`:'';
 return `${btn(o.gearOpen?'Keep changes':'Edit this roll',()=>{o.gearOpen=!o.gearOpen;redraw(true)},'primary fill',false,'gear')}${custom}${startingKit(o,f)}`
}
function applyStartKit(g,o){
 const f=g.people.me,k=firstKit(o),d=o.edits||{},free=g.mode==='free';
 if(free){
  const role=d.role||o.roll.id,tier=+(d.level??(role===o.roll.id?o.roll.level:0));
  if(role!==o.roll.id||d.school||d.level!=null){
   if(role==='college'){
    const dept=d.school||o.roll.school||'General Studies';f.job=null;g.uni=g.students.me=courseState({dept,started:1,prep:24,log:['D1 · Enrolled in '+dept+'.']});g.h=7
   }else{
    g.uni=null;delete g.students.me;const c=careers[role];f.job={id:role,level:tier,days:tier*5,perf:30,last:0,vac:1+Math.floor(tier/2),miss:0};f.skills[c[1]]=Math.max(f.skills[c[1]],tier*1.5);g.h=Math.max(5.5,c[2]-1.5)
   }
  }
  if(d.cash!=null){const total=g.cash+g.bank;g.cash=cl(+d.cash,0,total);g.bank=total-g.cash}
  const c=g.cars[0];if(d.vehicle!=null)c.type=+d.vehicle;if(d.paint)c.col=d.paint;
  if(d.home||d.vehicle!=null){
   const l=L[d.home||g.property.home],side=l.v,zc=road(street(l.z));delete g.property.deeds[g.property.home];g.property.home=l.id;g.property.deeds[l.id]='house';g.visited=[l.id];
   Object.assign(c,{a:-side*PI/2,z:zc-side*6.04,x:l.x});const q=parkingSpot(c,c,c.a,g.cars);if(q)Object.assign(c,q);
   Object.assign(f,{x:c.x+side*1.92,z:zc-side*9.6,a:c.a-.6});if(solid(f.x,f.z,.38))Object.assign(f,l.entry)
  }
 }
 if(k.phone!=='leaf'){g.modern.phone=k.phone;g.modern.phones={[k.phone]:loadMachine(null,false)}}
 if(k.wear!=='auto')g.carry=readCarry({wear:k.wear});if(loadoutStock[k.supplies])g.inv={...loadoutStock[k.supplies]};
 let room=bagLimit(g.carry.wear,f.f);for(const [key,count] of Object.entries(g.inv)){
  const take=Math.min(count,Math.floor(room/liters(key)));room-=take*liters(key);g.inv[key]=take;if(count>take)g.carry.shelf[key]=(g.carry.shelf[key]||0)+count-take
 }
 return g
}