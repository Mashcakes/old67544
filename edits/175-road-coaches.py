# Convert just the selected unit into the existing type-18 vehicle pool.
# Don't spawn a second vehicle, change rail physics or grant a passenger fare.
after(2421,part('handoff175.js'))
edit(2423,'book.session=readSession135(x?.session,g,book);return book','''book.out175={};
 for(const [id,v] of Object.entries(x?.out175||{}))if(/^B[1-4]:[0-6]$/.test(id)&&Number.isFinite(v)&&v>book.time&&v<book.time+900)book.out175[id]=v;
 book.session=readSession135(x?.session,g,book);return book''')
edit(2423,'const dep=base+Math.ceil((t-base-late-.00001)/r.loop)*r.loop;', '''const ready=Math.max(t,link134().out175?.[r.key+':'+unit]||0);
  const dep=base+Math.ceil((ready-base-late-.00001)/r.loop)*r.loop;''')
edit(2421,'   const h=onLine134(r,j,sec134());if(!h)continue;', '''   if(link134().out175?.[id+':'+j]>sec134())continue;
   const h=onLine134(r,j,sec134());if(!h)continue;''')
edit(2421,'<h3>Departures</h3><small>At 1× speed</small></div>', '<h3>Departures</h3><small>At 1× speed</small></div>${disruption175(i)}')
edit(1095,'if(c.own&&c.cargo)v.cargo=c.cargo;', 'if(c.own&&c.cargo)v.cargo=c.cargo;\n if(c.coach175)v.coach175=c.coach175;')
after(1072,"if(c.type===18&&!c.own&&!c.loan&&!c.ai&&v.coach175)c.coach175=coachRecord175(v.coach175);")
edit(3004,"else{let v=nearestCar();if(v?.flooded", "else{const coach=boarding175();if(coach)a.push(['f','Take over '+coach.key+' bus',()=>askCoach175(coach)]);let v=coach?null:nearestCar();if(v?.flooded")
edit(2842,"if([8,11,18].includes(c.type)){toast('This vehicle is in public service.');return}","if([8,11].includes(c.type)){toast('This vehicle is in public service.');return}")
edit(2842,'function sideSpot(c,side=-1,extra=.64){return localPoint(c,side*(CAR[c.type].w*.5+extra),.38)}', '''function sideSpot(c,side=-1,extra=.64){return localPoint(c,side*(CAR[c.type].w*.5+extra),c.coach175?3.59:.38)}''')
edit(2842,'let s=doorSide(c,-1)||1,pt=sideSpot(c,s);', 'let s=doorSide(c,c.coach175?1:-1)||1,pt=sideSpot(c,s);if(c.coach175)c.open175=worldTime+2.1;')
edit(2832,'let v=dist(c,p);if(v<d', 'let v=c.coach175?Math.min(dist(c,p),dist(p,sideSpot(c,1))+.8):dist(c,p);if(v<d')
edit(2842,'c.removed||dist(c,p)>5.1||abs(c.s)>4', 'c.removed||dist(c,p)>5.1&&(!c.coach175||dist(p,sideSpot(c,1))>3.6)||abs(c.s)>4')
edit(2842,"side=side||doorSide(c,-1)||1;", "side=side||doorSide(c,c.coach175?1:-1)||1;")
edit(2842,"duration:kind==='jack'?2.57:","duration:kind==='jack'?(c.coach175?4.8:2.57):")
edit(2842,"if(kind==='jack'){endExchange();c.stolen=false;c.stand=true;return}","if(kind==='jack'){endExchange();c.stolen=false;c.stand=true;if(c.coach175)restoreCoach175(c);return}")
edit(2842,"let q=freeFoot(localPoint(c,side*(CAR[c.type].w*.5+1.84),-.52));", "let q=freeFoot(localPoint(c,side*(CAR[c.type].w*.5+1.84),c.coach175?2.88:-.52));")
edit(2842,"if(kind==='jack'){\n  let away=freeFoot(","if(kind==='jack'){\n  if(c.coach175)return renderHandoff175(e,t);\n  let away=freeFoot(")
edit(2842,"c.driver=null;changeHeat(2,'Carjacking'", "c.driver=null;changeHeat(2,c.coach175?'Transit hijacking':'Carjacking'")
edit(2842,"recordCase('Carjacking',e.driver.name,'Vehicle taken by force');sitIn(c)", "recordCase(c.coach175?'Transit hijacking':'Carjacking',e.driver.name,c.coach175?'City bus withdrawn from service':'Vehicle taken by force');sitIn(c);if(c.coach175)coachNotice175(c)")
edit(2842,"ignition(c);\n endParkAssist();", "ignition(c);delete c.open175;\n endParkAssist();")
# Keep the bus body, mirrors, destination sign, kneeling floor and door side.
edit(2421,'y:lift126(q.x,q.z)},r=lines134[b.key]', 'y:q.coach175?-vehicleDrop(q):lift126(q.x,q.z)},r=lines134[b.key]')
edit(2421,' if(roadY)grade88=', ' if(q.deck88)grade88=slope88(q);else if(roadY)grade88=')
edit(2421,"r.id+'  '+(a<0?place134(l.to).toUpperCase():'PALMERA')", "b.coach175?'OUT OF SERVICE':r.id+'  '+(a<0?place134(l.to).toUpperCase():'PALMERA')")
edit(2421,'b.steer=cl(ad(b.a,roadSample(l.path', 'if(!b.coach175)b.steer=cl(ad(b.a,roadSample(l.path')
edit(2421,"route.id+'  '+label,1.195", "b.coach175?'NOT IN SERVICE':route.id+'  '+label,1.195")
edit(2421,';boarder136(b,false,session)', ';if(!b.coach175)boarder136(b,false,session)')
edit(2421,' if(!rail&&!(session?.work&&session.view===1))rider136(', ''' if(b.coach175){
  const e=exchange?.c?.id===b.id&&exchange.kind==='jack'?exchange:null;
  if(b.id===p.ride&&camMode!==1)rider136(b,p.f,-.648,-3.398,0,true,true);
  else if(e&&!e.time)rider136(b,e.driver,-.648,-3.398,0,true,true);
  if(!e)return
 }else if(!rail&&!(session?.work&&session.view===1))rider136(''')
edit(2421,' for(let i=0;i<count;i++){\n  const [a,z0]=spots[i]', ''' for(let i=0;i<count;i++){
  if(b.coach175&&exchange.time/exchange.duration>.01+i*.105)continue;
  const [a,z0]=spots[i]''')
edit(2617,'function vehicle(c,simple=false){','function vehicle(c,simple=false){\n if(c.coach175)return manualCoach175(c,simple);')
edit(2617,'function insideCar62(c){','function insideCar62(c){\n if(c.coach175)return manualCoach175(c,false);')
edit(2617,'function seatCamera62(c,yaw){', '''function seatCamera62(c,yaw){
 if(c.coach175){const head=localPoint(c,-.598,3.51);camera({...head,y:1.697-vehicleDrop(c)},yaw,cl(camPitch-.206,-.44,.66),.01,cl(W/H*1.25,1.01,1.57));return}''')
edit(2754,'?5.45:c?8.6:5.2','?5.45:c?.coach175?cl(12.74*H/W,11.7,18.5):c?8.6:5.2')
edit(2754,'(c?1.12:1.21-.132*lower52)', '(c?.coach175?1.82:c?1.12:1.21-.132*lower52)')
# Use the actual body dimensions when the transit body replaces the van mesh.
edit(2842,'w:d.w*.5+.038,l:d.l*.5+.052','w:c.coach175?1.246:d.w*.5+.038,l:c.coach175?4.724:d.l*.5+.052')
edit(2842,'<d.w*.5+r+.035&&abs(dx*sn-dz*cs)<d.l*.5+r+.045','<(c.coach175?1.246:d.w*.5+.035)+r&&abs(dx*sn-dz*cs)<(c.coach175?4.724:d.l*.5+.045)+r')
