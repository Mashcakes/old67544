function revText562(c){
 if(electric(c))return '';
 const rpm=Math.round(tach469(c)*plant469(c).red*6)*10;
 return rpm?rpm.toLocaleString('en-US')+' rpm':plant469(c).hybrid&&!driving?.off?'EV':'Engine off'
}
function graph562(c,gear=0){
 const ratios=gears561(c);
 if(!ratios)return `<p>${electric(c)?'A fixed reduction links motor speed to wheel speed.':plant469(c).hybrid?'The electric motor and gas engine share the load. Engine speed can change at a steady road speed.':'A belt varies the ratio continuously. Under heavy throttle it lengthens in steps.'}</p>`;
 const top=ratios.length-1,km=G.modern.miles?96.56064:100;
 const rpm=Math.round(coupled469(c,top,km/3.6)*60);
 return `<div class="ratios562" aria-label="Overall drive ratios">${ratios.slice(1).map((r,i)=>`<span class="${gear===i+1?'now562':''}"><i style="height:${Math.round(7+28*r/ratios[1])}px"></i><b>${i+1}</b><em>${r.toFixed(2)}</em></span>`).join('')}</div><small>Gear × final drive${km<=CAR[c.type].max*3.6&&rpm<plant469(c).red*60?' · '+rpm.toLocaleString('en-US')+' rpm in top at '+speedText(km):''}</small>`
}
function driveBox562(c,d,gear,stopped){
 const plate=gearText(c),active=plate.length>1?d.gearNum:0;
 const note=d.gear==='park'?'Parking brake set.':d.gear==='neutral'?'Coasting in neutral.':d.gear==='reverse'?keyHint('w')+' reverses. '+keyHint('s')+' brakes.':d.gear==='auto'?keyHint('s')+' brakes. Hold after stopping to reverse.':'Forward only. '+keyHint('s')+' brakes.';
 return `<section class="selector562"><details class="box562"><summary><b>${boxName562(c)}</b><span>${revText562(c)}</span></summary><div>${graph562(c,active)}${stick508(c)?'<p>Your character works the clutch and shifts between gears.</p>':top508(c)>1?'<p>Auto and D both shift through the forward gears.</p>':''}</div></details><div class="actions" aria-label="Direction selector">${gear}</div><small>${stopped?'':'Stop to change direction. '}${note}</small></section>`
}
function kitLink562(c,shop){
 if(isOpenRide(c))return '';
 const kit=kits562[c.type];if(!kit)return '';
 const next=fitted562(c)?'Refit factory transmission':'Compare '+(kit.box.length-1)+'-speed manual';
 return tile('gear','Gearbox · '+boxName562(c),next,()=>show('gearbox562',{id:c.id,shop}),tag(fitted562(c)?'Swap':'Stock',fitted562(c)?'good':''))
}
V.gearbox562=o=>{
 const c=G.cars.find(t=>t.id===o.id),kit=kits562[c?.type];if(!c||!kit)return V.vehicles({});
 const swapped=!!fitted562(c),alternate={type:c.type,build:{swap562:!swapped}},saved=rig(c).stored562||0;
 const price=garagePrice(swapped?Math.round(kit.fee*.24):kit.fee),allowed=atWorkshop(c);
 const label=(swapped?'Refit · ':'Fit · ')+boxName562(alternate);
 const install=()=>{
  if(!atWorkshop(c)||G.cash<price||!!fitted562(c)!==swapped)return redraw();
  const apply=()=>changeBox562(c);
  const note='Current parts stay on the removed gearbox. Refitting it restores them.';
  if(o.shop)return job479(c,o,label,price,apply,note);
  confirmBox(label+'?',`${CAR[c.type].n} · ${money(price)} · 20 city minutes. ${note}`,()=>{if(!!fitted562(c)===swapped)fitPart(c,label,price,apply)},'Approve · '+money(price))
 };
 const card=(a,current)=>`<section class="kit562"><header><div><small>${fitted562(a)?esc(kit.name)+' · '+kit.axle.toFixed(2)+' axle':'Factory'}</small><b>${boxName562(a)}</b></div>${tag(current?'Fitted':'Available',current?'good':'gold')}</header>${graph562(a)}</section>`;
 return panel('Gearbox',CAR[c.type].n+' · '+money(G.cash),card(c,true)+card(alternate,false)+`<p>${swapped?'Restore the factory transmission and selector.':'Includes clutch, linkage, pedals and final drive. Your character shifts and works the clutch.'} ${saved?'Stored upgrades to refit: '+saved+'. ':''}Current parts stay with their gearbox.</p>`+(!allowed?'<div class="note">Stand beside your parked car or use your home garage.</div>':G.cash<price?'<div class="note">Need '+money(price-G.cash)+' more.</div>':''),`<div class="actions">${btn('Back',back)}${btn((swapped?'Refit factory':'Install manual')+' · '+money(price),install,'primary grow',!allowed||G.cash<price,'tool')}</div>`,'narrow','gear')
};
function gearDebug562(c,lock,quick){
 const swap=!lock&&kits562[c.type]&&c.own&&atWorkshop(c);
 return group371('Transmission',boxName562(c)+(car()===c?' · '+gearText(c)+' · '+revText562(c):''),graph562(c,car()===c?driving?.gearNum:0)+(swap?action371(quick(fitted562(c)?'Refit factory gearbox':'Fit manual gearbox',()=>changeBox562(c),'tool')):''))
}
