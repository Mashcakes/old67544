// Select a washer by its room coordinates. Fixture indexes can change when
// the player edits other furniture, including while the cycle is running.
const rackNames184={line:'Outdoor line',rack:'Indoor rack',vent:'Drying room'};
const load184=a=>a?.linen79?.load184;
const sameDrum184=(v,f,lot)=>v&&v.place===lot&&f?.k==='washer'&&f.i===v.i&&f.j===v.j;
const drumOwner184=f=>G.house.map(id=>G.people[id]).find(a=>sameDrum184(load184(a),f,p.lot));
const machineAt184=v=>roomFurniture(v.place).find(f=>sameDrum184(v,f,v.place));
const stop184=v=>v.home&&(outage114()===1||outage114()===2&&v.mode!=='dry');
const moisture184=(a,k)=>cl(50*layer182(a,k).uptake,21,75);
function restoreLoad184(a,v){
 if(!v||!own(L,v.place)||!['wash','deep','dry'].includes(v.mode))return;
 const ids=[...new Set(arr(v.ids))].filter(k=>Number.isInteger(k)&&k!==worn96(a)&&piece97(a,k)&&washPiece79(a,k)).slice(0,4);
 if(!ids.length)return;
 const total=num(v.total,.62,.05,4);
 linen79(a).load184={ids,mode:v.mode,home:!!v.home,place:v.place,i:int(v.i,0,0,10),j:int(v.j,0,0,7),total,left:num(v.left,total,0,total),wait:num(v.wait,0,0,96),energy:num(v.energy,.55,0,6),litres:num(v.litres,0,0,120)};
 for(const id of ids)washPiece79(a,id).busy184=true
}
function phase184(v){
 const dry=v.mode==='dry',t=1-v.left/v.total;
 if(!v.left)return dry?'Ready to fold':v.wait>=4?'Damp · unload soon':'Ready to unload';
 if(stop184(v))return outage114()===1?'Paused · no power':'Paused · no water';
 return dry?t<.89?'Tumbling':'Cooling down':t<.1?'Filling':t<.26&&v.mode==='deep'?'Soaking':t<.61?'Washing':t<.83?'Rinsing':'Spinning'
}
function finishDrum184(a,v){
 for(const id of v.ids){
  const t=washPiece79(a,id);if(!t)continue;
  if(v.mode!=='dry'){
   t.use=0;t.odor183=v.mode==='deep'?0:Math.max(0,(t.odor183||0)*.055);t.spot=t.treated=false;t.damp183=moisture184(a,id);
   wearDown97(a,v.mode==='deep'?3:1,id)
  }else{t.damp183=0;wearDown97(a,1,id)}
  t.until=0;delete t.track183;delete t.notify183
 }
 const name=L[v.place].n;
 msg('Laundry',name+' · '+(v.mode==='dry'?'Dryer finished. Fold and put away your clothes.':'Wash complete. Unload or start the dryer.'));
 if(a===p)toast(name+' · '+phase184(v),'var(--green)');saveTimer=38
}
function clearDrum184(a,v,dest){
 for(const id of v.ids){
  const t=washPiece79(a,id);if(!t)continue;
  delete t.busy184;
  if(v.left&&v.mode!=='dry')t.damp183=Math.max(t.damp183||0,moisture184(a,id));
  if(t.damp183)hang183(a,id,t.damp183,dest)
 }
 delete linen79(a).load184;saveTimer=38
}
function cycleClock184(h){
 for(const key of G.house){
  const a=G.people[key],v=load184(a);if(!v)continue;
  if(v.home&&homeId()!==v.place||!machineAt184(v)){
   clearDrum184(a,v,'rack');msg('Laundry','The washer moved. Your load was returned to your home rack.');continue
  }
  if(!v.left){
   if(v.mode!=='dry'&&G.flags.motives){
    const old=v.wait;v.wait=Math.min(96,old+h);
    if(old<4&&v.wait>=4)msg('Laundry','The damp load at '+L[v.place].n+' has been sitting for four hours. It can start to smell.');
    const extra=Math.max(0,v.wait-Math.max(old,4));
    if(extra)for(const id of v.ids){const t=washPiece79(a,id);if(t)t.odor183=cl((t.odor183||0)+extra*5.4,0,100)}
   }
   continue
  }
  const grid=G.grid114,miss=v.home&&G.flags.rent&&(grid.mode===1||grid.mode===2&&v.mode!=='dry')?Math.max(0,Math.min(now()+h,grid.end)-Math.max(now(),grid.start)):0;
  const dt=cl(h-miss,0,v.left);if(dt<1e-10)continue;
  if(v.home)useMeter114(dt/v.total*v.energy,dt/v.total*v.litres);
  v.left-=dt;if(v.left<.000001){v.left=0;finishDrum184(a,v)}
 }
}
function machine79(o){
 if(!p.lot)return null;
 const all=roomFurniture(),wanted=all[o.machine];
 if(wanted?.k==='washer'&&wanted.condition>0&&!drumOwner184(wanted))return wanted;
 return all.filter(f=>f.k==='washer'&&stationAvailable(f)&&!drumOwner184(f)).sort((a,b)=>dist(p,furnPos(a))-dist(p,furnPos(b)))[0]||null
}
const cycles79={soak:['Pre-treat',8,0],hand:['Hand wash',17,0],wash:['Normal wash',36,5],deep:['Deep clean',56,9],line:['Cold wash & hang',29,5],dry:['Tumble dry · low',36,3]};
function washInfo79(o,mode,ids){
 const [title,time,base]=cycles79[mode],old=load184(p),transfer=mode==='dry'&&old&&!old.left&&old.mode!=='dry'&&old.ids===ids;
 const manual=mode==='hand'||mode==='soak',asyncCycle=['wash','deep','dry'].includes(mode),shop=L[p.lot]?.template==='laundry',home=p.lot===homeId();
 const f=transfer?machineAt184(old):manual?closestFixture(['sink']):machine79(o);
 const group=ids.map(k=>washPiece79(p,k)||{}),untreated=group.some(x=>x.spot&&!x.treated),wet=group.filter(damp183).length;
 const delicate=ids.some(k=>layer182(p,k).delicate),shell=ids.some(k=>layer182(p,k).fabric==='leather');
 const detergent=mode==='deep'&&G.inv.detergent>0,cost=(shop?base:0)+(mode==='deep'&&!detergent?3:0);
 const load=Math.max(0,ids.length-1),upgrade=f?.upgrade||0,saving=1-upgrade*.105;
 const heavy=mode==='dry'?Math.max(0,...ids.map(k=>1/layer182(p,k).speed-1)):0;
 const minutes=Math.round(Math.max(5,time+load*(manual?5:3)+heavy*14-upgrade*(manual?1:3))),h=minutes/60;
 const energy=({hand:.04,soak:0,deep:.88,wash:.37,line:.19,dry:1.66})[mode]*saving*(1+.08*load),litres=({hand:7,soak:2,deep:48,wash:36,line:30,dry:0})[mode]*saving*(1+(manual?.61:.13)*load);
 const issue=!ids.length?'Select an outfit':ids.length>4?'Up to four outfits':ids.includes(worn96(p))&&mode!=='soak'?'Change into a spare first':!p.lot?'Go indoors':!manual&&old&&!transfer?'Finish the current load':transfer&&p.lot!==old.place?'Return to the washer':!f||f.condition<=0?manual?'Needs a working sink':'Needs a free washer':!transfer&&group.some(t=>t.busy184)?'Unload first':mode==='soak'&&!untreated?'No untreated stains':mode==='dry'&&wet!==ids.length?'Select damp pieces only':mode==='dry'&&delicate?'Air-dry delicate fabrics':mode==='dry'&&group.some(t=>!t.busy184&&!t.damp183)?'Let the dye set first':mode!=='dry'&&group.some(t=>damp183(t)&&!t.damp183)?'Let the dye set first':!manual&&(shell||mode==='deep'&&delicate)?'Use a gentle hand wash':!manual&&mode!=='dry'&&delicate&&mode!=='line'?'Use a cold or hand wash':untreated&&!['deep','soak','dry'].includes(mode)?'Pre-treat stains first':G.cash<cost?'Not enough cash':G.access?.forced||inFacility()||p.q.length||p.ride||G.heat||G.surrender||exchange?'Finish current activity':shop&&!floorReady(L[p.lot],asyncCycle?.1:h)?'Not enough time before closing':fault114(f.k);
 const dest=shop?'vent':o.where184==='line'&&home?'line':'rack';
 return {mode,title:mode==='hand'&&shell?'Wipe clean':title,h,cost,f,issue,energy,litres,detergent,home,asyncCycle,transfer,dest,minutes}
}
function wash79(o,mode,ids){
 const rack=rack96();if(!ids.every(k=>rack.look.some(item=>item.id===k))||new Set(ids).size!==ids.length)return;
 const spec=washInfo79(o,mode,ids),{title,f,cost,home,issue,transfer,h,energy,litres,detergent,dest,asyncCycle}=spec;if(issue)return toast(issue);
 const who=p,place=p.lot,selected=ids.slice(),setup=asyncCycle?(4+ids.length)/60:h;
 const stages=asyncCycle?mode==='dry'?['Clean lint screen','Set low heat','Start dryer']:['Sort by label','Load drum','Start cycle']:mode==='soak'?['Dampen stain','Work in soap','Blot fabric']:['Sort by color',mode==='hand'?'Gently clean':'Rinse & spin','Hang to dry'];
 guardTime(setup,()=>livedStep(f.k,title,setup,cost,f,{laundry184:true,category:'solo',parts:stages,motions:[f.k,f.k,'packUp']},()=>{
  if(p!==who||p.lot!==place||!roomFurniture().includes(f)||f.condition<=0||selected.some(k=>!piece97(p,k)||k===worn96(p)&&mode!=='soak'))return;
  if(asyncCycle&&(transfer?load184(p)?.ids!==ids:load184(p)||drumOwner184(f))||detergent&&!G.inv.detergent||fault114(f.k))return toast('Check the machine, supplies and utilities.');
  if(cost&&!spend(cost,'Laundry · '+title))return;if(detergent)take('detergent');
  const v=linen79(p);
  if(asyncCycle){
   v.load184={ids:selected,place,home,i:f.i,j:f.j,mode,total:h,left:h,wait:0,energy,litres};
   for(const k of selected){const t=v.pieces[k]??={use:0};t.busy184=true}
   toast(title+' · '+spanLabel(h)+'. You can leave while it runs.')
  }else{
   if(home)useMeter114(energy,litres);
   for(const k of selected){
    if(mode==='soak'){const t=v.pieces[k];if(t?.spot)t.treated=true;continue}
    v.pieces[k]={use:0,odor183:0};hang183(p,k,moisture184(p,k)*(mode==='hand'?1.26:1),dest);
    if(mode==='line'&&!layer182(p,k).delicate)wearDown97(p,1,k)
   }
   toast(mode==='soak'?'Stain treated · wash next':rackNames184[dest]+' · check Outfits & laundry for drying time.','var(--green)')
  }
  if(home&&!f.prop)f.condition=Math.max(1,f.condition-1);skill('cleaning',mode==='soak'?.13:.29);saveTimer=38
 }))
}
function unload184(v,dest='rack'){
 if(load184(p)!==v||v.left||p.lot!==v.place)return;
 const a=p,f=machineAt184(v),dry=v.mode==='dry',h=(4+v.ids.length*2)/60;
 guardTime(h,()=>livedStep('packUp',dry?'Fold & put away':'Unload & hang',h,0,f?.condition>0?f:null,{category:'solo',laundry184:true,parts:['Open the drum','Shake out garments',dry?'Fold & sort':'Arrange to dry'],motions:['washer','packUp','packUp']},()=>{
  if(p!==a||load184(p)!==v||p.lot!==v.place)return;
  clearDrum184(p,v,dest);if(v.home)G.room.clean=cl(G.room.clean+2,0,100);
  changeNeed({comfort:3});toast(dry?'Folded · ready to wear':rackNames184[dest]+' · drying now','var(--green)')
 }))
}
function rehang184(id,to){
 const t=washPiece79(p,id),a=p;if(!inHome70()||!t?.damp183||t.busy184)return;
 livedStep('packUp',to==='rack'?'Bring laundry inside':'Hang on the line',.05,0,null,{laundry184:true,category:'solo',parts:['Gather','Carry','Hang']},()=>{
  if(a===p&&inHome70()&&t.damp183&&!t.busy184)hang183(p,id,t.damp183,to)
 })
}
function drum184(f){
 const a=drumOwner184(f),v=load184(a),active=v?.left&&!stop184(v);
 box(-.19,1.117,.529,.24,.043,.046,'#657984');cylinder(.053,1.092,.53,.059,.067,'#dce6e8',8);
 if(!v)return;
 box(.31,1.06,.557,.23,.12,.022,active?'#6fcbff':v.left?'#ffa040':'#79e1b0',.72);
 for(let i=0;i<4;i++){
  const t=i*PI/2+(active?worldTime*4:0),x=.165*sin(t),y=.547+.15*cos(t);
  oval(x,y,.607,.124,.099,.043,piece97(a,v.ids[i%v.ids.length])?.colors[i%2]||'#cee0eb',6)
 }
 if(active&&v.mode!=='dry')for(let i=0;i<6;i++)oval(-.182+.068*i,.48+.025*sin(i+worldTime*4),.643,.037,.026,.019,'#d9f3fb',5)
}
