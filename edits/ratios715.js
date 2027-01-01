// Optional period / performance transmissions. Kit rows, like the original
// 562 conversions, describe Palmera donor combinations, not a factory claim.
// The Summit Touring uses the US Murano nine-speed spread and 4.34 axle.
const touring715={
 0:kit562('Camara Touring 8',1240,2.802,4.014,5.25,3.028,1.95,1.456,1.22,1,.808,.673),
 1:kit562('Civita City 5',720,4.437,1.888,2.666,1.534,1.022,.721,.525),
 2:kit562('Fairway Comfort',1180,3.23,4.014,5.07,2.97,1.95,1.47,1.23,1,.809,.673),
 4:kit562('F-160 Tow',1160,3.73,4.87,...truck508),
 5:kit562('Summit Trail',1350,3.73,4.87,...truck508),
 6:kit562('Trailback XT 5',940,3.27,2.37,3.54,2.26,1.47,1,.83),
 7:kit562('Ranger Trail 8',1410,4.1,3.29,...eight508),
 16:kit562('Vandal R/T 3.09',980,3.09,3.29,...eight508),
 19:kit562('MX Grand Touring',1140,3.73,3.16,3.54,2.06,1.4,1,.71,.58),
 29:kit562('Plains Hauler',1280,3.73,4.87,...truck508),
 30:kit562('Prairie GT Short Axle',1320,3.55,4.87,...truck508),
 31:kit562('Mesa All-Terrain',1070,3.73,3.29,...eight508),
 37:kit562('Camara Overdrive',650,3.94,3.25,3.94,2.19,1.41,1,.7),
 38:kit562('Civita City 4',615,4.36,1.954,2.722,1.516,1.078,.711),
 39:kit562('Prairie Overdrive',820,3.55,2,2.4,1.47,1,.67),
 40:kit562('XL Tow',860,4.10,2.18,2.71,1.54,1,.71),
 41:kit562('Estate Tour',725,3.42,2.29,3.06,1.63,1,.7),
 44:kit562('Hondo Club 8',1940,3.55,3.29,...eight508),
 46:kit562('Regent Interceptor',880,3.55,2.32,2.84,1.55,1,.70),
 47:kit562('Trailback Sport',1140,3.73,2.37,3.54,2.26,1.47,1,.83),
 48:kit562('Bavaria Executive',1120,3.15,3.38,3.67,2,1.41,1,.74),
 49:kit562('Summit Touring 9',1620,4.34,3.8,4.713,2.842,1.909,1.382,1,.808,.699,.58,.48)
};
const auto715=c=>!fitted562(c)&&c.build?.auto715?touring715[c.type]:null;
const reverse715=c=>fitted562(c)?.reverse||auto715(c)?.reverse||reverse508[c.type]||gears561(c)?.[1];
const spread715={1:[2.53*3.94,.41*3.94],6:[15.2,2.12],49:[16.756,2.045]};
const spreadLine715=c=>`<p class="spread715">Variable reduction <b>${spread715[c.type].map(n=>n.toFixed(2)).join(' – ')} : 1</b></p>`;
const set715=c=>fitted562(c)?'manual':auto715(c)?'auto':'stock';
const compatible715=(c,k)=>k==='stock'||k==='manual'&&!!kits562[c.type]||k==='auto'&&!!touring715[c.type];
function ratioLine715(c,d,active){
 if(!d||electric(c))return '';
 const rev=d.gear==='reverse'||c.s<-.12,free=d.off||d.gear==='park'||d.gear==='neutral',belt=belt508(c),hybrid=plant469(c).hybrid;
 const selected=free?'Disconnected':rev?'Reverse':belt?'CVT · live':hybrid?d.pulley561?.on648?'Step '+d.pulley561.on648+' / 6':'Power split':'Gear '+active+' / '+top508(c);
 const ratio=free?0:rev?reverse715(c):belt?d.pulley561?.actual715||spread715[c.type][0]:gears561(c)?.[active];
 return `<p class="spread715">${selected}<b>${ratio?ratio.toFixed(3)+' : 1':revText562(c)}</b></p>`
}
// The installed parts travel with their own case, even across a three-way
// switch. Preserve the old 562 refit target when swapping out a manual.
function select715(c,k){
 if(!compatible715(c,k)||k===set715(c))return;
 const d=car()===c&&driving,b=rig(c);
 if(fitted562(c))changeBox562(c);
 if(!!b.auto715!==(k==='auto')){
  const n=b.trans;b.trans=b.stow715||0;b.stow715=n;b.auto715=k==='auto'
 }
 if(k==='manual')changeBox562(c);
 if(d){ignition(c);driving.off=d.off;driving.gear=d.gear;driving.secure=d.secure}
 sync688(c)
}
function sets715(c){
 const options={stock:{name:'Factory',fee:Math.round((auto715(c)||fitted562(c)||{fee:0}).fee*.24)}};
 if(touring715[c.type])options.auto=touring715[c.type];if(kits562[c.type])options.manual=kits562[c.type];return options
}
V.trans715=o=>{
 const c=G.cars.find(v=>v.id===o.id);if(!c)return V.vehicles({});
 const selected=set715(c),enabled=o.cheat?!why688(c)&&!c.order702:shop647(c),sets=sets715(c);
 const cards=Object.entries(sets).map(([k,v])=>{
  const unit={type:c.type,build:{auto715:k==='auto',swap562:k==='manual'}},cost=o.cheat?0:garagePrice(v.fee),on=k===selected;
  const run=()=>{
   if(set715(c)!==selected||!compatible715(c,k))return redraw();
   if(!o.cheat)return job479(c,o,v.name+' · '+boxName562(unit),cost,['set715',k],'Parts on the old case are stored for a future refit.');
   if(!why688(c)&&!c.order702){select715(c,k);redraw(true)}
  };
  return `<section class="kit562 ${on?'mounted715':''}"><header><div><small>${esc(v.name)}${v.axle?' · '+v.axle.toFixed(2)+' axle':''}</small><b>${boxName562(unit)}</b></div>${on?tag('Installed','good'):btn(o.cheat?'Fit free':money(cost),run,'small',!enabled||cost>purse607(),'gear')}</header>${graph562(unit,on&&c===car()?driving?.gearNum:0)}</section>`
 }).join('');
 return panel('Transmission',esc(CAR[c.type].n)+' · '+(o.cheat?'Debug · no charge':money(purse607())),cards+`<p>${!enabled?o.cheat?'Park before swapping gearboxes.':refuse646(c):Object.keys(sets).length===1?'This model retains its original driveline.':'Each gearbox keeps its own fitted parts. Your character works the clutch on a manual.'}</p>`,btn('Back',back),'narrow','gear')
};
