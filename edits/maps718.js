// All map values are bounded game modifiers, never vehicle programming.
// Calculate against what is installed now, not what was in the estimate.
const lanes718=['pull','pedal','shift','lift','trim'];
const neutral718=()=>({pull:0,pedal:0,shift:0,lift:0,trim:0});
const check718=v=>!!v&&typeof v==='object'&&lanes718.every(k=>Number.isInteger(v[k])&&abs(v[k])<=25);
function limits718(c){
 const b=c.build||{},m=plant469(c),level=(c.tune||0)+(c.mods?.engine||0),open=b.open718;
 const span=m.ev?4:m.hybrid?2:m.turbo?6:3;
 const n=Math.min(m.hybrid?9:m.ev?13:19,span+Math.round(level*1.47)+(open?3:0));
 return {pull:[-6,n],pedal:[-15,open?25:15],shift:stick508(c)||top508(c)<2?[0,0]:[-8,6+(b.trans||0)*2+(open?4:0)],lift:m.ev||m.hybrid?[-12,15+3*(b.power||0)]:[-8,9],trim:[-4-(b.power||0)*2,0]}
}
function clean718(c,v){const limits=limits718(c),out=neutral718();for(const k of lanes718)out[k]=int(v?.[k],0,...limits[k]);return out}
const defaults718=new WeakMap();
function setting718(c){
 const b=c.build;if(!b?.map718)return null;
 const prev=defaults718.get(c),h=(c.tune||0)*1000+(c.mods?.engine||0)*100+(b.trans||0)*10+(b.power||0);
 if(prev&&prev.h===h&&prev.v===b.map718&&prev.mode===set715(c)&&prev.open===b.open718&&prev.type===c.type)return prev.map;
 const map=clean718(c,b.map718);defaults718.set(c,{map,type:c.type,h,mode:set715(c),open:b.open718,v:b.map718});return map
}
const output718=c=>{const v=setting718(c);return v?1+v.pull*.005+v.trim*.004:1};
const cost718=c=>{const v=setting718(c);return v?1+v.pull*.011+v.trim*.013+v.pedal*.0018:1};
const shift718=c=>(setting718(c)?.shift||0)*.01;
const response718=c=>(setting718(c)?.pedal||0)*.012;
const overrun718=c=>1+(setting718(c)?.lift||0)*.018;
const number718=n=>(n>0?'+':'')+Math.round(n)+'%';
const controller718=c=>rig(c).open718?'OpenLine · programmable':c.tune>0?'Sport ECU · stage '+c.tune:plant469(c).ev?'Factory inverter':CAR[c.type].used&&CAR[c.type].year<1985?'Mechanical · no ECU':'Factory ECU';
const analog718=c=>!rig(c).open718&&!c.tune&&CAR[c.type].used&&CAR[c.type].year<1985;
const allowed718=c=>!!(rig(c).open718||c.tune>0||!analog718(c)&&['paint','service','addr245','addr433'].includes(p.job?.id));
const summary718=c=>!setting718(c)?'Base calibration':number718((output718(c)-1)*100)+' output · '+number718((cost718(c)-1)*100)+' energy';
const diff718=(a,b)=>lanes718.some(k=>(a?.[k]||0)!==(b?.[k]||0));
function commit718(c,v){
 const b=rig(c);if(!check718(v)||analog718(c))return;
 if(!diff718(v,null))delete b.map718;else b.map718=clean718(c,v);
 defaults718.delete(c);saveTimer=39;hudTimer=0
}
function recommendations718(c){
 const m=plant469(c),limits=limits718(c),torque=limits.pull[1],s=limits.shift[1],trail=limits717(c).truck;
 const use=values=>clean718(c,values);
 return [
  ['Stock',neutral718()],
  [m.ev?'Range':'Commute',use({pull:-2,pedal:-9,shift:-6,lift:m.ev?16:0,trim:-12})],
  [trail?'Tow':m.hybrid?'Mixed':m.ev?'Tour':'Street',use({pull:Math.round(torque*.59),pedal:trail?3:8,shift:Math.min(s,trail?8:3),lift:trail?7:3,trim:-1})],
  [trail?'Trail':m.ev?'Sprint':m.turbo?'Spool':'Club',use({pull:torque,pedal:trail?-5:18,shift:s,lift:trail?9:m.ev?-3:4,trim:0})]
 ]
}
function self718(c){
 if(!G.cars.includes(c)||!c.own||c.order702||p.ride||exchange||G.heat||p.down||inFacility()||unsafe289(c)||inSalt(c)||c.hp<20||abs(c.s)>.05||!atWorkshop(c)&&!canReachCar(c))return 'Stand by your parked car or bring it into a bay.';
 if(!access700(c))return 'Bring this car’s key.';
 if(analog718(c))return 'Install an ECU first.';
 if(!allowed718(c))return 'Factory access is restricted to shop mechanics.';
 if(!G.inv.reader718)return 'Carry a tuning console to write maps.';
 const need=rig(c).open718?3:c.tune?4:5;
 return p.skills.mechanic<need?'Mechanical '+need+' needed · you have '+p.skills.mechanic.toFixed(1):''
}
function hasTool718(c){return !!(G.inv.roll718||c&&c.cargo?.trunk?.roll718&&canReachCar(c)&&atPort713(c,'trunk'))}
function require718(c){
 if(!c||!G.cars.includes(c)||inOtherUse(c)||unsafe289(c)||c.order702||abs(c.s)>.35||p.ride&&c!==car()){toast('Stop and secure the vehicle first.');return false}
 if(hasTool718(c))return true;
 show('tools718',{need:true});return false
}
function tools718(k){
 const c=car()||options713()[0];if(k==='reader718'&&c&&!isOpenRide(c))return show('dyno718',{id:c.id});
 if(k==='roll718'&&c)return show('rideBuild',{id:c.id});
 show('tools718',{})
}
const market718=()=>tile('tool','Workshop tools',G.inv.roll718?'Tool roll on hand · tuning supplies':'Mechanic’s tool roll & tuning console',()=>show('tools718',{}));
V.tools718=o=>{
 const near=shops646.includes(p.lot)&&serviceOpen(L[p.lot])&&!G.access?.forced,home=inBay212()||atShelf(),can=near||home;
 const available=(k)=>G.inv[k]||0;
 const buy=k=>{
  const [name,cost]=ITEMS[k];if(!can||!spaceFor(k)||!spend(cost,'Workshop · '+name))return;
  giveItem(k,1);saveTimer=39;redraw(true);toast(name+' · in bag','var(--green)')
 };
 return panel('Workshop tools',near?'Parts counter':home?'Home garage store':'Parts catalog',`<p>${o.need?'Bring the tool roll and repair parts. A kit is not a tool. ':''}Tools are reusable. Carry them or open the trunk and stand at the rear for repairs.</p>`+['roll718','reader718','kit','parts'].map(k=>{
  const [name,cost,note]=ITEMS[k],space=spaceFor(k)>0;
  return `<div class="listrow"><div><b>${esc(name)} · ${available(k)}</b><small>${esc(note)} · ${liters(k)} L</small></div>${btn(!space?'Bag full':money(cost),()=>buy(k),'small',!space||!can||purse607()<cost)}</div>`
 }).join('')+(!can?'<p>Collect at an open workshop or shop from home.</p>'+cultureLink716():'')+btn('Inventory',()=>show('bag'),'small',false,'bag'),btn('Back',back),'narrow','tool')
};
