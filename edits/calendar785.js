const crews785=[
 ['Coastline Cruisers','Cars & Coffee','pierBays','#eea568',[57,41,46,52,39]],
 ['Dust & Pine','Trail rig showcase','hillsBays','#91bf79',[55,51,7,47,50]],
 ['Shift Society','Import night','rowLot','#5fcac4',[53,44,38,10,45]],
 ['Low Society','Sunset fitment show','wheelBays','#eb7c87',[48,56,52,30,19]],
 ['Vista Collective','Paint & photography','surfBays','#efa75e',[13,27,56,57,35]]
];
const lots785=['pierBays','hillsBays','rowLot','wheelBays','surfBays','leagueLot','coastBays','libertyLot','courtPark','mileLot'];
function event785(day=G.day){
 const i=mod(day-1,5),[crew,theme,base,color,models]=crews785[i],week=mod(day-1,7),coffee=week===5||week===6;
 const start=coffee?8:week===4?18:16,end=start+(coffee?3:4),key=shops646[i];
 const l=L[lots785[mod(i+Math.floor((day-1)/5)*3,lots785.length)]]||L[base];
 return {day,key,crew,color,l,start,end,models,theme:coffee?'Cars & Coffee':i===0?'Classics on the coast':theme,focus:nights716[key][1]}
}
function post785(){
 const v=event785(G.h<event785().end?G.day:G.day+1),id='crew785.'+v.day;
 if(social417().keys.includes(id))return;
 const host=author417(id,'Cars');if(!host)return;
 publish417(id,host,`${v.crew} is hosting ${v.theme} ${v.day===G.day?'today':'tomorrow'} at ${lotName(v.l)}. Roll in at ${usClock44(v.start)}. Look for the striped swap tent. No burnouts, keep the aisles clear.`,{topic:'life',via:'meet785',headline:v.theme,line:v.crew+' · '+v.focus,key:v.l.id,when:(v.day-1)*24+v.start},v.l.id)
}
function attendees785(){
 if(watching||!G.cars||!G.municipal)return;
 const e=event785(),l=e.l,active=open747(),occupied=new Set();
 for(let i=G.cars.length-1;i>=0;i--){
  const c=G.cars[i],v=c.show785;if(!v)continue;
  if(c.own||c.stolen||c.hp<=0||c.claim||c.removed||c.pilot||c.loan||c.booking||c===car()||call163(c)||c.order702||c.record722||c.cargo&&storedCargo713(c)||dist(c,L[v.lot])>27){delete c.show785;continue}
  if(active&&v.day===G.day){occupied.add(v.slot);continue}
  if(unattended162(c)&&(p.lot||dist(c,p)>108)&&!people().some(a=>a.ride===c.id))G.cars.splice(i,1)
 }
 if(!active||G.cars.length>816)return;
 const stalls=l.parking.stalls.filter(b=>b.zone==='general'&&b.z<l.z),r=rng(G.seed+e.day*789);
 for(let i=0;i<e.models.length;i++){
  const col=pickSeed(r,['#b75840','#316e85','#efb14d','#d7ded1','#54635d','#80373f']);if(occupied.has(i)||G.h<e.start+i*.075)continue;
  const b=stalls.find(b=>bayOpen(b)&&!blockedAt({type:e.models[i]},b.x,b.z,b.a)&&!walkers.some(a=>!a.gone&&dist(a,b)<3.4)&&(p.lot||dist(p,b)>14&&!visible(b,4)||dist(p,b)>80));
  if(!b)continue;
  const c=makeCar(nextCarId(),e.models[i],b.x,b.z,b.a,col);c.vacant=true;c.show785={day:G.day,slot:i,lot:l.id};
  outfit717(c,editions717(c.type)[1]);G.cars.push(c)
 }
}
function entry785(e){
 if(p.lot||p.ride||!open747()||p.q.length||G.heat||dist(p,e.l)>37||p.down)return;
 return G.cars.filter(c=>c.own&&!c.removed&&!c.stored&&!c.order702&&!isOpenRide(c)&&!c.claim&&unattended162(c)&&!call163(c)&&lotAround(c)===e.l&&checkCurb(c).bay&&!checkCurb(c).reason).sort((a,b)=>dist(p,a)-dist(p,b))[0]
}
function checkin785(c){
 const e=event785(),key='night716_'+p.id;
 if(e.day===G.cool[key]||entry785(e)!==c||G.h>e.end-.5)return;
 const field=e.models.map((i,k)=>{
  const guest=G.cars.find(v=>v.show785?.day===G.day&&v.show785.slot===k),points=guest?Math.round(grade716(guest,e.key)*.67+hash652(e.crew+k+e.day)%31):43+hash652(e.crew+k+e.day)%42;
  return [crews785[k][0]+' · '+CAR[i].n,Math.min(99,points)]
 });
 const points=grade716(c,e.key);field.push(['You · '+CAR[c.type].n,points]);field.sort((a,b)=>b[1]-a[1]);
 const pos=field.findIndex(a=>a[0].startsWith('You ·'))+1,prize=[0,320,165,80][pos]||0;
 closeAll();G.cool[key]=G.day;advance(.5);if(G.over)return;
 if(prize)transact(prize,'Car meet · '+e.crew);skill('mechanic',.21);changeNeed({social:14,fun:21});saveTimer=39;
 show('standings716',{field,meet:[e.theme,e.crew],pos,prize})
}
function club785(o){
 const focus=cl(int(o.calendar),0,6),e=event785(G.day+focus),today=!focus,nowOpen=today&&open747(),id='club785_'+p.id+'_'+mod(e.day,7),joined=G.cool[id]===e.day;
 const c=today&&entry785(e),used=today&&G.cool['night716_'+p.id]===G.day,closed=today&&G.h>=e.end;
 const line=today?closed?'Finished':nowOpen?'In progress':'Today':focus===1?'Tomorrow':days[mod(e.day-1,7)];
 const time=usClock44(e.start)+' – '+usClock44(e.end),note=e.l.parking.rate?money(e.l.parking.rate)+'/h parking':'Free parking';
 return `<div class="days785">${Array.from({length:7},(_,i)=>{const v=event785(G.day+i);return `<button aria-pressed="${i===focus}" ${action(()=>{o.calendar=i;redraw(true)})}><b>${days[mod(v.day-1,7)].slice(0,3)}</b><small>${v.start<12?'AM':'PM'}</small></button>`}).join('')}</div>
 <section class="club716 meet785" style="--pin785:${e.color}"><small>${line} · ${time}</small><strong>${esc(e.theme)}</strong><b>${esc(e.crew)}</b><p>${esc(lotName(e.l))} · ${esc(district(e.l.x,e.l.z))}<br>${note} · Free entry</p><div>${btn('Directions',()=>pinLocation(e.l),'small',false,'pin')}${closed?'':btn(joined?'Going ✓':'RSVP',()=>{G.cool[id]=joined?0:e.day;if(!joined)msg(e.crew,days[mod(e.day-1,7)]+' · '+time+' · '+e.l.n+'. Meet under the striped canopy.');saveTimer=39;redraw(true)},'small '+(joined?'selected':'primary'),false,'calendar')}</div></section>
 <section class="program785">${timeFact(usClock44(e.start),'Roll-in & parts swap')}${timeFact(usClock44(e.start+.5),e.focus)}${timeFact(usClock44(e.end-.5),'Last entry for judging')}<p>Park your car in a marked space and step out. Judges look at the theme, finish, condition and parts. Allow 30 minutes.</p>${used?tag('Entered today','good'):c&&nowOpen&&G.h<=e.end-.5?btn('Enter '+CAR[c.type].n,()=>checkin785(c),'primary fill',false,'flag'):nowOpen?tag(G.h>e.end-.5?'Judging closed':'Park here to enter'):''}</section>
 <h3>Today’s swap</h3>`
}
