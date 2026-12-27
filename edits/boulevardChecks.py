"""Check both sides of each street, route continuity, reload and camera wrap."""
from filmChecks import city,errors,pl,browser

def roads():
 a,q=city((1088,682))
 try:
  r=q('''let totals=[0,0,0,0,0],bad=[];const c={id:999,type:1,s:0,a:0,hp:100};
  for(const r of runs94.values())for(const d of (r.v?[0,2]:[1,3])){const l=roadLeg(r.i+Number(d===3),r.j+Number(d===0),d);if(!l)throw Error(r.name);
    for(let t=12;t<SPAN-10;t+=1.5){const u=lanePoint(l,t),h=lanePoint(l,t,6.2),f=lanePoint(l,t,9.44);totals[0]++;
     if(blockedAt(c,u.x,u.z,u.a,[])||blockedAt(c,h.x,h.z,h.a,[])||solid(f.x,f.z,.29)||roadFrame(u).d!==d)bad.push([r.i,r.j,d,t])}
  }
  for(const e of edges88){for(const outer of [false,true])for(let t=17;t<e.span88-17;t+=1.45){let v=expressPoint88(e,t,outer);c.deck88=e.deck88;totals[1]++;if(!validDeck88(e.deck88,v)||blockedAt(c,v.x,v.z,v.a,[]))bad.push(e.key)}}
  for(const e of belt88.slice(1))for(let t=92;t<e.span88-90;t+=1.5){const b=bend88(e,t),w=width88(nearEnd88(e,t));for(const l of entrances){const a=l.bounds;if(!a||Math.abs(alongLeg(e,a)-t)>(e.dx?a.w:a.d)*.5)continue;if(abs(acrossLeg(e,a)-b)-(e.dx?a.d:a.w)*.5-w<.71)bad.push(l.id)}}
  for(const u of malls94.values()){totals[2]++;if(roadLeg(u.i,u.j,2)||roadLeg(u.i,u.j+1,0))bad.push(u.name)}
  for(const l of courts94.values()){totals[3]++;for(let h=-53;h<54;h+=1)if(solid(l.x+(l.v?0:h),l.z+(l.v?h:0),1.65))bad.push(l.name)}
  for(const l of entrances){totals[4]++;if(solid(l.entry.x,l.entry.z,.3))bad.push(l.id)}
  [totals,bad.length,bad.slice(0,6),typeof on74,typeof build74,typeof map74,gl.getError()]''')
  print('Lane, deck, walk, alley, entrance sweep',r,flush=True);assert r[1:]==[0,[],'undefined','undefined','undefined',0]
  s=q('''G.flags.traffic=false;trafficTick(.05);let c=G.cars[0];Object.assign(c,{own:true,ai:false,removed:false,s:0,x:WORLD_MIN-168,z:road(4),a:PI,loop74:true});p.ride=c.id;Object.assign(p,coords(c));saveGame('old94',true);let snap=store.json('old94');delete snap.street94;let ok=load54(snap),v=car();const results=[ok,!!v,v.x>WORLD_MIN,v.own,dist(v,p)<.01,G.cars.length];const e=belt88[1],point=expressPoint88(e,222);Object.assign(v,point);Object.assign(p,coords(v));let ok2=reload54(),d=dist(car(),point);let ok3=reload54();[results,ok2,d,ok3,dist(car(),point),car().deck88,G.cars.length,gl.getError()]''');print('Portal migration & two deck saves',s,flush=True);assert s[0][:5]==[0,True,True,True,True] and s[1:6]==[0,0,0,0,1] and s[0][-1]==s[6] and s[-1]==0
  result=q('''let c=car();delete c.deck88;let good=0,miss=[],routes=0;for(const r of runs94.values()){
  const d=r.v?2:1,l=roadLeg(r.i,r.j,d),pin=lanePoint(l,93,curbLane);Object.assign(c,lanePoint(l,18),{s:0});Object.assign(p,coords(c));let g=planRoad(c,'gps',pin,'curb');if(!g){miss.push(r.name);continue}
  routes++;if(g.points.length>=8&&g.points.every(z=>isFinite(z.s)&&isFinite(z.a)&&z.x>=WORLD_MIN))good++;else miss.push([r.name,g.points.length])}
  openMap();switchMap('outer');let list=$('panel').innerText;show('district',{name:'Millhaven'});[routes,good,miss.slice(0,4),list.includes('Expressways'),$('panel').innerText.includes('Harbor routes'),gl.getError()]''');print('Curb routing & map',result,flush=True);assert result[0]>=43 and result[0]==result[1] and result[3:]==[True,True,0]
 finally:a.close()

def shots():
 a,q=city((881,597))
 try:
  data=q('''visitAt(L.home);enterLot('home');closeAll();camYaw=3.105;camMode=3;camHold=0;camZoom=1;rate=1;opt.autocam=true;shot95=null;let out=[];
   if(opt.cuts145)throw Error('Activity shots are opt-in');
   const seat=closestFixture(['sofa']);Object.assign(p,fixturePoint(seat,0,1.25));trackShot95();const home=CAM;
   p.q=[prepareStep({kind:'sofa',label:'sofa'},seat,p)];p.q[0].total=4;
   for(let j=1;j<120;j++){p.q[0].elapsed=j/30;realTime+=1/30;trackShot95();if(CAM.len!==home.len||CAM.a!==home.a)throw Error('Camera took over')}
   p.q=[];opt.cuts145=true;shot95=null;
   for(const [kind,keys]of [['groomFace',['mirror','sink','vanity']],['sofa',['sofa']],['rest',['bed','bed2']]]){
    const f=closestFixture(keys);if(!f)continue;const pos=fixturePoint(f,0,1.25);Object.assign(p,pos);trackShot95();const u=prepareStep({kind,label:kind},f,p);p.q=[u];u.total=4.2;let angleMax=0,distMax=0,first=CAM.len,min=first;
    for(let i=1;i<333;i++){if(i===163&&kind==='rest'||i>=252)p.q=[];u.elapsed=i/60;realTime+=1/60;const old=CAM;trackShot95();angleMax=Math.max(abs(ad(old.a,CAM.a)),angleMax);distMax=Math.max(abs(old.len-CAM.len),distMax);min=Math.min(min,CAM.len)}out.push([kind,+angleMax.toFixed(3),+distMax.toFixed(3),+(first-min).toFixed(2),+abs(CAM.len-first).toFixed(3)])};rate=0;out''');print('Orbit, max change/frame, travel, reset',data,flush=True);assert data and all(r[1]<.09 and r[2]<1.8 and r[3]>1 and r[4]<.12 for r in data)
 finally:a.close()

if __name__=='__main__':
 try:roads();shots();assert not errors,errors
 finally:browser.close();pl.stop()