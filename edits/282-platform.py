# The lift, platform, train and street share a passenger session. Positions
# are longitudinal coordinates, never an underground pedestrian in traffic.
before(2421,part('platform282.js'))
edit(2421,"if(at&&!platform134(at))return null;", "if(at&&(!platform134(at)||i||!lines134[hops[0].key].rail))return null;")
edit(2421,"return {owner:g.active,view,i,hops,platform:at,", "return {...resume282(x,hops[i],at),owner:g.active,view,i,hops,platform:at,")
edit(2421,"link134().session={owner:p.id,hops,platform,i:0,view:0", "link134().session={owner:p.id,hops,platform,car282:1,walk282:0,i:0,view:0")
edit(2421," link134().session=null;hudTimer=0;saveTimer=38;\n if(receipt)", " if(receipt&&s.boarded282&&s.paid&&lift280(id))return arrive282(s,id);\n link134().session=null;hudTimer=0;saveTimer=38;\n if(receipt)")
section(2421," if(s.platform){\n  if(k==='x')return leave135();",' hudTimer=0\n}\nV.pauseTransit135=', """ if(s.platform)return platformKey282(s,k);
 if(k==='v'&&lines134[s.hops[s.i].key].rail)return show('stops282');
 if(k==='e'){
  const h=s.hops[s.i],prior=s.hops[s.i-1];
  if(s.boarded282&&prior?.key===h.key&&sec134()<h.dep-1.65){s.i--;return stop135(s,leg134(h).from)}
  return leave135()
 }
 if(k==='b')return skip135(true);if(k==='r')return skip135(false);""")
edit(2421,"function passenger135(s){", "function passenger135(s,dt){")
edit(2421,' passenger135(s);',' passenger135(s,dt);')
section(2421," if(s.platform){if(age>=-.35", " if(age<-r.dwell){Object.assign(p,coords(stop281(h)))", """ if(s.platform)return platformTick282(s,dt,age,r);
 if(r.rail&&age>=.05&&age<.23&&!s.motor282){s.motor282=true;Sound.play('rail282')}""")
edit(2421,"s.closing=s.station=s.next=false;const next", "s.motor282=s.closing=s.station=s.next=false;const next")
edit(2421,"if(next.key!==h.key){\n  const list=plan134", "if(next.key!==h.key){\n  s.car282=1;s.walk282=0;delete s.entry282;\n  const list=plan134")
section(2421,' const title=station?place134(l.from):place134(l.to),name=station?', ' updateConsole135(el,r,header,subtitle,buttons,age<=0?', """ if(r.rail)return hud282(el,s,h,l,r,age);
 const title=station?place134(l.from):place134(l.to),name=station?'Departing':'Next stop';
 const duration=eta<=0?'Arrived':away134(eta),large=age<-r.dwell-4;
 const subtitle=(s.until>sec134()&&s.line)||hold252(h)||(s.exit?'Stop requested':!s.paid?fareTitle135()+' · Pay at boarding':s.hops.length-1>s.i?'Destination · '+place134(leg134(s.hops.at(-1)).to):'Final stop · '+place134(l.to));
 const buttons=(large?action135('r','Skip wait'):s.hops.length>s.i+1||!s.paid?action135('e',!s.paid?'Cancel':s.exit?'Stay on':'Stop request'):'')+action135('b','Simulate',true);
 const header=shield135(r)+`<div><small>Bus ${unit252(h)} · ${name}</small><strong>${title}</strong></div><time>${duration}<small>${usClock44(G.h)}</small></time>`;""")
edit(2421,"hereNow?enterPlatform135(here):mapStation280(here)", "hereNow?enterPlatform135(here,r.links.some(v=>v.from===here)?r.key:(r.reverse?id:id+'r')):mapStation280(here)")
edit(2421,'${s.platform?transitHead135(s.platform):rows}', '${s.platform?transitHead135(s.platform,true):rows}')
edit(700,"if(k==='fare135'){note(", "if(k==='rail282'){noise(1.25,.021,483);note(64,130,1.38,'sine',.071);note(135,288,1.21,'sine',.024,.07)}\n else if(k==='fare135'){note(")
edit(286,'</style>',part('platform282.css')+'\n</style>')
edit(1549,'The letters A, C and L are subway lines.', 'A, C and L use numbered Vireo S3 trains. View a train under Transit → Lines or tap a moving arrow in the Transit map. On the platform, R changes direction, F walks to another car, V lists stops, E waits or boards when the doors open. On board, E requests a stop. X leaves a platform. A trip you start on the platform ends there, so you can connect or walk out.')
# Geometry is attached to the individual car, not always the first one.
section(2421,'function railway136(s,h){','function streetCamera136(s,h,b){',part('rolling282.js'))
section(2421,' if(main)for(let j=0;j<4;j++){\n  const t=(j-2)*4.26', ' tr()\n}\nfunction subwayCar136', ' if(main)platformSet282(z,id,r,b)')
edit(2421,'floor=b.floor,offset=code*14.66;', 'floor=b.floor,offset=b.z;')
edit(2421,' tr(0,offset);box(0,.31,0,2.626', ' tr(b.x,offset,b.a);box(0,.31,0,2.626')
edit(2421,"tr(0,offset,PI);facadeType(0,3.286,7.095", "tr(b.x,offset,b.a+PI);facadeType(0,3.286,7.095")
edit(2421,"2.535,.184,'#ffc35c',1);tr(0,offset)", "2.535,.184,'#ffc35c',1);tr(b.x,offset,b.a)")
edit(2421,"box(0,1.776,end,2.877,1.355,.096,code===0&&k===-1?'#263646':'#1b2b39');", "if(code||k===1)box(0,1.776,end,2.877,1.355,.096,'#1b2b39');else{box(0,1.756,end,2.914,.216,.117,dark);box(0,1.94,end,.085,1.206,.14,dark)}")
edit(2421," if(detail){saloon136(b,true,session);boarder136(b,true,session)}tr()", " dress282(b,code,detail);if(detail)saloon136(b,true,session);tr()")
edit(2421," const players=!!session&&!session.platform", " if(rail)return riders282(b,session);\n const players=!!session&&!session.platform")