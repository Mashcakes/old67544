function identity543(o){
 const a=G.people[o.who]||p,f=a.f,b=a.bio,paused=cyclePaused(a);
 const render=()=>{delete o.undo371;saveTimer=39;hudTimer=0;redraw(true)};
 const field=(name,k,choices,numeric=false)=>select(name,f[k],choices,v=>{if(!own(choices,v))return;f[k]=numeric?+v:v;render()});
 const custom=(name,k,max)=>input(name,f[k],v=>{f[k]=text(v,f[k],max);saveTimer=39;hudTimer=0},max);
 const pair=(...fields)=>`<div class="pair543">${fields.join('')}</div>`;
 let h=pick371(o,'who','Character',Object.fromEntries(people().map(v=>[v.id,v.f.name+(v===p?' · You':'')])),a.id);
 h+=group371('Identity','Changing gender does not overwrite pronouns, body, voice or family settings.',pair(
  field('Gender','gender',genders),field('Pronouns','pronoun',pronouns),
  f.gender==='custom'?custom('Gender description','customGender',24):'',f.pronoun==='custom'?custom('Custom pronouns','customPron',30):'',
  field('Romantic preference','orientation',orientations),field('Social pace','pace',socialPaces),
  field('Trait','trait',Object.fromEntries(Object.entries(traits).map(([id,v])=>[id,v[0]]))),field('Aspiration','asp',aspirations)
 )+pack371(f.personality,personalityNames.map((name,i)=>[i,name,10])));
 const phase=cyclePhase(a);
 const family=paused?`<p>${esc(phase.phase)} · Planning controls are paused during this care period.</p>`:
  pair(field('Family planning','capacity',capacities),f.cycle?select('Cycle day',phase.day,Object.fromEntries(Array.from({length:28},(_,i)=>[i+1,'Day '+(i+1)])),v=>{b.cycleOffset=mod(+v-1-G.day,28);render()}):'')+
  toggle('Simulate monthly rhythms',f.cycle,v=>{f.cycle=v;render()})+(f.cycle?`<p>${G.flags.biology?esc(phase.phase)+' · day '+phase.day+' of 28':'Body simulation is off under World.'}</p>`:'');
 h+=group371('Body & family','',pair(field('Frame','body',frameNames,true),select('Height',Math.round(f.height*175),Object.fromEntries(Array.from({length:59},(_,i)=>[148+i,148+i+' cm'])),v=>{f.height=cl(+v,148,206)/175;render()}),field('Training','training',Object.fromEntries(Object.entries(trainingLevels).map(([k,v])=>[k,v[0]]))),field('Recreation support','protection',kitOptions),field('Sleep rhythm','chrono',chronos),field('Metabolism','metabolism',metabolism),field('Parenting','family',familyPrefs),field('Restroom posture','bathroom',{auto:'Automatic',sit:'Sit',stand:'Stand'}))+
  pack371(f,[['age','Age',99,18],['lean','Lean mass',80,20],['chest110','Chest profile',5]])+family);
 h+=group371('Voice','Speech, singing and playback use this character’s settings. Previews follow master volume.',
  pair(field('Natural range','register109',ranges109.map(row=>row[0]),true),field('Tone','tone109',colors109,true),field('Delivery','inflect132',expressions132,true))+
  pack371(f,[['pitch132','Pitch',4,-4],['pace132','Speaking pace · %',118,82],['vibrato109','Vibrato']])+
  action371(btn('Hear speech',()=>Sound.preview132(f),'small',false,'play'),btn('Hear singing',()=>Sound.sample109(f),'small',false,'music')));
 return h
}
function sensors543(c){
 const d=driving?.id===c.id?driving:null;
 if(!d||!c||isOpenRide(c))return '';
 const state=support535(c),angle=Math.round((c.slip||0)*180/PI),engine=plant469(c);
 return group371('At the wheel',`${esc(axle44(c))} · ${esc(engine.ev?'Electric':engine.layout)} · ${speedText(abs(c.s)*3.6)} · slip ${angle}° · ${state?.air>.002?'tires unloaded':'road contact'}`,
  bar('Front scrub',Math.round((d.front538||0)*100))+bar('Rear scrub',Math.round((d.back538||0)*100))+bar('Wheelspin',Math.round((d.spin538||0)*100)))
}
function spawn543(o){
 if(!G.flags.traffic||noSpawn465()||G.cars.length>=388)return;
 const type=+o.rider543||22,c=makeCar(nextCarId(),type,p.x,p.z,0,pick(paints));
 let best=98,road,spot;
 // Search the nearby blocks without reserving a vehicle or moving the
 // player. Keep crossings, waiting passengers and the highway clear.
 for(let i=street(p.x)-1;i<=street(p.x)+1;i++)for(let j=street(p.z)-1;j<=street(p.z)+1;j++)for(let d=0;d<4;d++){
  const l=roadLeg(i,j,d);if(!l||frontage88.has(l.key))continue;
  for(let t=19;t<=91;t+=8){
   const q=edgePoint541(c,l,t),gap=dist(p,q),cost=gap+Math.max(0,abs(ad(p.a,angle(p,q)))-.8)*11;
   if(gap<9||cost>=best||nearbyStripe(q)||blockedAt(c,q.x,q.z,q.a)||G.cars.some(v=>!v.removed&&dist(v,q)<10)||walkers.some(v=>!v.gone&&dist(v,q)<3))continue;
   best=cost;road=l;spot=q
  }
 }
 if(!spot)return toast('No clear lane nearby. Try another block.');
 Object.assign(c,spot,{d:road.d,ix:road.I,iz:road.J,ai:true,cruise:8,s:pace541(c)});
 G.cars.push(c);driverOf(c);o.last543=c.id;saveTimer=39
}
function riders543(o,{quick}){
 const all=G.cars.filter(riding541).sort((a,b)=>dist(a,p)-dist(b,p)),off=noSpawn465();
 const kinds={22:'City bicycle',23:'Mountain bike',24:'Skateboard',25:'Electric scooter',26:'Electric bicycle'};
 const note=off?'Stand outside to place a rider.':!G.flags.traffic?'Turn on traffic to place a rider.':G.cars.length>=388?'The vehicle limit has been reached.':'Uses a clear stretch of a nearby street. Riders follow the same signals and crossings as traffic.';
 let h=group371('Street traffic',note,toggle('City traffic',G.flags.traffic,v=>{G.flags.traffic=v;saveTimer=39;redraw(true)})+select('Rider',o.rider543||22,kinds,v=>o.rider543=+v)+action371(quick('Add rider nearby',()=>spawn543(o),'cycle',off||!G.flags.traffic||G.cars.length>=388)));
 const state=c=>c.turnTo?'Crossing':c.braking&&c.s<.32?'Waiting':runs541.get(c)?.kind||(cycleZone152(c)?'Bike lane':'Right edge');
 h+=group371('On the road',`${all.length} active · nearest first`,all.slice(0,12).map(c=>`<div class="row543"><span>${esc(CAR[c.type].n)}${c.id===o.last543?' · new':''}<small>${esc(street286(c))} · ${Math.round(dist(p,c))} m</small></span><span>${state(c)}<small>${speedText(abs(c.s)*3.6)}</small></span></div>`).join(''));
 if(car())h+=sensors543(car());return h
}
