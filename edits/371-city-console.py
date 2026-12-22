# Keep the existing in-game gate and Project page. Session switches never go
# into a save. Numeric edits go through the same capped editor as player cash.
before(1475,part('console371.js'))
edit(286,'</style>',part('console371.css')+'\n</style>')
edit(1444,"if(u.id==='debug')bindEditors();", "if(u.id==='debug'){bindEditors();bindConsole371(u.arg)}if(u.id==='pause')hold371();")
edit(1475,'if(cheats.calm108)p.bio.stress=0;', '''if(cheats.calm108)p.bio.stress=0;
 if(cheats.rest371)Object.assign(p.bio,{load:0,sore:0,debt:0,sleep:8});
 if(cheats.fit371)Object.assign(p.bio,{immunity:100,ill:0,nutrition:100});
 if(cheats.bag371){for(const u of Object.values(G.modern.phones))u.charge=100;for(const u of Object.values(G.modern.desks))u.cell269=100}
 if(cheats.pets371)for(const a of G.pets)a.food=a.love=100;
 if(cheats.crew371)for(const a of Object.values(G.ops352?.units||{}))a.quality=100;''')
edit(1475,"const t=o.tab||'player';let html='';", "const t=own(modules371,o.tab)?o.tab:'player';let html='';")
edit(1475,"const quick=(name,fn,icon='plus',disabled=false)=>btn(name,()=>{fn();applySessionCheats();", "const quick=(name,fn,icon='plus',disabled=false)=>btn(name,()=>{delete o.undo371;fn();saveTimer=39;hudTimer=0;applySessionCheats();")
edit(1475," }else if(t==='project343'){html=projectView343()", " }else if(modules371[t][4]){html=modules371[t][4](o,{grid,quick,session})\n }else if(t==='project343'){html=projectView343()")
old="tabs({player:'Player',values:'Characters',world:'World',inventory:'Items',laundry218:'Laundry',auto:'Vehicles',progress:'Progress',studio108:'Studio',project343:'Project'},t,k=>{o.tab=k;redraw()})+html"
edit(1475,old,"shell371(o,t,html)")
edit(1475,'<small>Edits apply live. Cheats reset on load.</small><div class="flex">','<small>Edits save with this life. Switches marked Session reset on load.</small><div class="flex">${undoButton371(o)}')
edit(1475,"'debug-tools','tool')", "'debug-tools console371','tool')")
edit(1475,"if(el.value!=='')obj[key]=+num(el.value,obj[key]||0,min,max).toFixed(precision);hudTimer=0", "if(el.value!==''&&Number.isFinite(el.valueAsNumber))commit371(el,obj,key,+num(el.value,obj[key]||0,min,max).toFixed(precision));hudTimer=0")
edit(1475,'el.oninput=commit;el.onchange=',"el.onfocus=()=>{el.was371=obj[key];delete el.dataset.active371};el.oninput=commit;el.onchange=")
edit(1475,"<h3>Session cheats</h3>","<h3>Session cheats</h3><p class=\"hint371\">Stays on until you switch it off or reload.</p>")
edit(1475,"+grid(Object.entries(ITEMS).map", "+lookup371('Filter bag items')+grid(Object.entries(ITEMS).map")
edit(1475,"Object.entries({traffic:'Traffic',weather:'Daily weather',rent:'Household bills',motives:'Need decay',autonomy:'Autonomy',biology:'Biology',aging:'Aging',accidents:'Accidents',streetLife:'Street events',emotions:'Emotions',socialEvents:'Social events',approaches:'Approaches',biasStories:'Bias stories'})", "Object.entries(flagNames).filter(([k])=>k!=='legacySaveCompat')")
edit(1475,"toggle(n,G.flags[k],v=>G.flags[k]=v)","toggle(n,G.flags[k],v=>{G.flags[k]=v;saveTimer=39;hudTimer=0})")
# Rewinding only the wall clock used to re-open settled shifts and make
# another pass through the same interval. Always go forward via advance().
edit(1475,"quick('Set time',()=>{let v=$('sim-time').value;if(v){let [h,m]=v.split(':').map(Number);G.h=h+m/60;syncNPCs(true)}},'clock',inFacility())", "quick('Go to time',jump371,'clock',inFacility()||!!G.rideJob)")
edit(1475,"${[1,6,24].map(n=>quick('Skip ","<small>Earlier times advance to tomorrow. Shifts, meals and bills still run.</small>${[1,6,24].map(n=>quick('Skip ")
edit(1475,"G.fines=[];G.points=0", "G.fines=[];G.points=residentCard().points=0;G.municipal.filing=false")
edit(1475,"G.cars.push(ride);o.vehicle=ride.id;", "G.cars.push(ride);G.municipal.fleet[ride.id]=G.day+27;o.vehicle=ride.id;saveTimer=39;")
edit(1475,"a.feel=readFeel();a.moods=", "if(r?.body120)for(const part of r.body120.parts)part.pain=0;clearBuzz371(a);a.feel=readFeel();a.moods=")
