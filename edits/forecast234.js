// Stop-and-go traffic costs less attention than steady motion. This one
// function is used by the running driver and the in-menu projection.
const effort234=(v,seconds,meters)=>seconds*v.clock*(.2+.8*cl(meters/(seconds*2.4),0,1))/v.hours;
function forecast234(g,source=g){
 const c=car(),v=attention90(g,c),r=wheelRecord229(),focus=g.mode==='focus';
 const {limits,caps,lights}=profile105(source),wet=damp105();
 const {acc,brake}=focus?wheel90(c,g):{acc:2.44,brake:G.weather==='Rain'?3.2:4.2};
 const max=CAR[c.type].max*.88,step=.16,meters=g.length-g.at;
 let time=r.time229,range=r.dist229,pos=g.at,speed=abs(c.s),elapsed=0,n=0,h=0,gear=0;
 let fatigue=r.used>=1?{left:0,hours:0}:null;
 function tick(seconds,ds){
  if(focus){
   const dt=effort234(v,seconds,ds),dr=ds/v.range;
   if(!fatigue&&(time+dt>=1||range+dr>=1)){
    const f=Math.min(dt?(1-time)/dt:Infinity,dr?(1-range)/dr:Infinity);
    fatigue={left:pos-g.at+ds*f,hours:(elapsed+seconds*f)*v.clock}
   }
   time+=dt;range+=dr
  }
  pos+=ds;elapsed+=seconds
 }
 const blocked=['Traffic','Pedestrian','Bus','Yield','Crosswalk','Blocked road','Path blocked'].includes(g.notice)&&speed<.45;
 if(blocked)tick(Math.min(12,2.5+(g.wait||0)*.7),0);
 // Read two-metre cells from the passenger route profiler. The *driver*
 // clock is much faster. A taxi duration cannot be substituted here.
 while(pos<g.length-.01&&elapsed<2200){
  const k=Math.min(limits.length-1,Math.floor(pos/2)),urgent=focus&&pos<g.phase&&g.limit>56;
  const rush=urgent&&g.limit<=72&&wet===1&&limits[k]>24/3.6,panic=urgent&&g.limit>72;
  let target=Math.min(max,g.limit/3.6*wet),gap=g.length-pos;
  if(g.limit===56&&limits[k]>56/3.6)target=Math.min(max,limits[k]*wet);
  for(let i=k;i<Math.min(k+20,limits.length);i++){
   const cap=panic&&2*i<g.phase?(caps[i]===12.5?23:caps[i]<9?caps[i]*1.38:caps[i]):caps[i];
   const posted=rush&&limits[i]>24/3.6?limits[i]*1.21+2/3.6:limits[i];
   const top=panic?cap:Math.min(cap,posted*(i===k?wet:1));
   if(top<target)target=Math.min(target,Math.sqrt(top*top+2*brake*Math.max(0,2*i-pos)))
  }
  while(gear<g.gearStops.length&&(g.gearStops[gear].done||g.gearStops[gear].at<pos-.1))gear++;
  if(gear<g.gearStops.length){
   const away=g.gearStops[gear].at-pos;
   if(away<.05&&speed<.2){tick(.54,0);gear++}else gap=Math.min(gap,Math.max(0,away))
  }
  while(n<lights.length&&(lights[n].event.passed||lights[n].event.start+1<pos)){n++;h=0}
  const light=lights[n];
  if(G.flags.traffic&&!panic&&light&&light.event.stop-pos<Math.max(36,speed*speed/7.4+speed*.39+6)){
   const e=light.event,d=Math.max(0,e.stop-pos),at=worldTime+elapsed;
   if(d<1.1&&speed<.25)h+=step;
   const hold=light.stop?(e.halt||0)+h<.96:light.lit&&(signalColor(e.i,e.j,e.axis,at)!==2||d<15&&7-mod(phase152(e.i,e.j,at),7)<Math.min(3,(d+4.2)/Math.max(2.6,speed)));
   if(hold)gap=Math.min(gap,d);else if(d<Math.min(13,Math.max(1.1,speed*speed/9))){n++;h=0}
  }
  target=Math.min(target,Math.sqrt(2*brake*gap),gap*2.1+.04);
  speed=cl(target,Math.max(0,speed-step*8),speed+step*acc*wet);
  const ds=gap<.024?gap:Math.min(gap,speed*step);speed=ds/step;
  // Traffic varies. Spread the expected delays through the journey, not
  // as a single imaginary rest at the end of the trip.
  tick(step+(G.flags.traffic?ds*(v.traffic?.009:.004):0),ds)
 }
 if(pos<g.length-.01)tick((g.length-pos)/v.speed,g.length-pos);
 const more=window229(v,{time229:time,dist229:range});
 const left=fatigue?fatigue.left:meters+more.left,hours=fatigue?fatigue.hours:elapsed*v.clock+more.hours;
 return {r,v,left,hours,eta:elapsed*v.clock,tiring:focus&&left<meters-.01,reserve:Math.max(0,Math.round(100*(1-Math.max(time,range)))),cost:Math.ceil(cl((meters-left)*.001*v.rate,0,48-g.spent))}
}
// The prompt is painted often. Extrapolate between updates, invalidating
// on a new pace, clock speed or weather rather than tracing every frame.
function freeFocus60(g){
 if(g.kind!=='gps'||g.mode!=='focus')return 0;
 const key=g.limit+'/'+opt.timeScale+'/'+G.weather;
 let m=g.preview234;
 if(!m||m.key!==key||m.until<g.age){
  m=g.preview234={key,until:g.age+2.2,stop:g.at+forecast234(g).left}
 }
 return attentionDebt90()>=1?0:Math.max(1,Math.round(m.stop-g.at))
}
function arrive234(g,f){
 const duration=Math.max(1,Math.ceil(60*f.eta))/60,arrival=now()+duration,day=forDay(arrival);
 const time=cheats.clock?'Clock held':(day===G.day?'Park ~':short227(day)+' · ~')+plannerClock227(arrival);
 return `<div class="trip-label arrive234"><b>${esc(g.goal.n)}</b><span>${usDistance44(Math.round(g.length-g.at))}</span><strong>${ic('clock',14)} ${time}</strong><span>${spanLabel(duration)} drive</span></div>`
}
function deadline234(g,f){
 if(cheats.clock)return '';
 const arrival=now()+f.eta;
 for(let day=G.day;day<=Math.min(G.day+7,forDay(arrival+.5));day++){
  const rows=dailySlots(day).filter(t=>t.key==='shift'||t.key.startsWith('remind:')||t.key.startsWith('class')||t.key==='casting');
  for(const t of rows){
   const deadline=t.key==='shift'?t.to:t.from;
   if(deadline<=now()||deadline>arrival+.5)continue;
   const same=t.l?.id&&t.l.id===g.goal.id,late=deadline<arrival;
   if(!late&&!same)continue;
   const time=plannerClock227(deadline),line=t.key==='shift'?'Start by '+time:time;
   return `<button class="agenda234 ${late?'late234':''}" ${action(()=>show('calendar',{day}))}>${ic('calendar',17)}<span><b>${esc(t.label)}</b><small>${line} · ${late?'Before you park':spanLabel(deadline-arrival)+' after parking'}</small></span>${ic('right',15)}</button>`
  }
 }
 return ''
}