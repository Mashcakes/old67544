// The survey runs in increasing road order on each axis. Keep the slope
// continuous, including across a block seam and the end of an orchard.
function rise326(k,d,west){
 const fields=west?[-8,-5]:[4,6],bank=cl((438-k)/91,0,1);
 const grade=cl(Math.min(k-road(fields[0])+36,road(fields[1])-k+36)/36,0,1);
 const rise=12+5*sin(k*.018+(west?.8:2.2))+2.8*cos(k*.052+d*.045)+2.1*sin(d*.13-k*.085)+d*.129;
 const cut=!end312(street(k),west)?(1-easeBody(portion(abs(k-road(street(k))),7.7,18)))*(1-easeBody(portion(d,12,27))):0;
 return -.19+bank*(1-Math.exp(-d/27))*mix(rise,5.6+2*cos(k*.042),grade)*(1-cut)
}
// Back slopes meet the last row of the near terrain. Taper to sea level
// above the sand rather than wrapping a rock wall around the bay.
function range326(west,off,dir,a,b,n){
 const vertex=(t,j)=>{
  const k=off+t,x=k+(west?0:581),shore=easeBody(portion(449-k,0,130));
  const hill=rise326(k,99,west),u=.5+.22*sin(x*.031)+.17*cos(x*.053)+.079*sin(x*.161)+.03*cos(.301*x);
  const d=[99,122+7*sin(.053*x),159+14*cos(.036*x),211,265][j];
  const y=[hill,hill*.82+shore*(8+7*sin(x*.022)),shore*(16+31*u),shore*(25+19*cos(x*.021)+34*u),-2][j];
  return pt(t*dir,y,.11-d)
 };
 for(let i=0;i<n;i++){
  const l=mix(a,b,i/n),r=mix(a,b,(i+1)/n);
  for(let k=0;k<4;k++){
   const A=vertex(l,k),B=vertex(r,k),C=vertex(r,k+1),D=vertex(l,k+1);
   const col=['#5c7655','#637765','#6a7b78','#77798b'][k],s=.95+.065*cos(.098*(off+l)+k);
   polygon([A,B,C],col,s);polygon([A,C,D],col,s-.032)
  }
 }
}
let horn326=0;
function woods326(){
 if(watching||p.lot||G.weather==='Rain'||solar85().height<-.22)return;
 const west=p.x<p.z,k=west?p.z:p.x,i=idx(k),v=center(i);
 if(!rail312(i,west)||i>=8||abs(v-k)>64)return;
 const j=i+10+Number(west)*17,t=green87().epoch258+worldTime+j*19;
 const s=v+14.5*sin(t*.059),point=toSea(west,s,WORLD_MIN-4);
 const since=horn326&&dist(horn326,point)<52?worldTime-horn326.at:12;
 const startled=easeBody(since/1.43)*(1-easeBody((since-4)/5));
 const fast=car()?easeBody((abs(car().s)-5)/9)*easeBody((37-dist(point,p))/25):0;
 const flee=5*Math.max(fast,startled),alert=flee>.12;
 // Keep the herd on the far side of the rail. Anchor the hooves to the
 // same profile rather than to sea level, even on the steeper western cut.
 for(let child=0;child<2;child++){
  const x=s-2.04*child,d=4.52+1.24*child+.93*sin(t*.088)+flee;
  const q=toSea(west,x,WORLD_MIN+1.6-d);if(dist(q,p)>56||!visible(q,3))continue;
  const run=since<1.43,a=run?angle(p,q):alert?angle(q,p):west?cos(t*.059)>0?PI:0:cos(t*.059)>0?PI/2:-PI/2;
  family258({...q,z:q.z-child*.56,side:0,a,pace:run?1:alert?.05:abs(cos(t*.059))*.62,step:t*5.2,head:alert?.98:.14+.73*Math.pow(Math.max(0,sin(t*.64+child)),3),alert,height326:rise326(x,d,west)-.058},child)
 }
}
const sites326=[['Palm viaduct','Bearing replacement','Concrete deck','Guardrail work'],['Seacrest cut','Slope repair','Drainage','Retaining wall'],['Motor culvert','Storm drain','Grading','Headwall work'],['Harbor extension','Utility bore','Cable work','Trench repair']];
function state326(q){
 const n=q.id326,site=sites326[n],weekend=mod(G.day-1,7)>4,day=!weekend&&G.h>=7&&G.h<17.5,shift=day&&G.weather!=='Rain';
 const street=streetName153(q.west?EDGE:q.i,q.west?q.i:EDGE,!q.west);
 const status=weekend||!day?'Off shift':shift?'Crew on site':'Rain hold';
 return {title:site[0],stage:site[1+mod(Math.floor((G.day-1)/3)+n,3)],status,shift,street}
}
function zone326(v){
 if(v.deck88||v.lot||Math.min(v.x,v.z)>WORLD_MIN+52)return;
 return workPoints.find(q=>abs(v.x-q.x)<(q.west?48:11)&&abs(v.z-q.z)<(q.west?11:48))
}
function cut326(i,west){
 // A cut in the ridge, with jersey barriers on the public side. All props
 // beyond the barricade stay clear of the two through lanes.
 const bore=!west&&i===-1,bridge=west&&i===-3;
 if(!west)workLoader();
 for(const side of [-1,1]){
  for(let k=0;k<5;k++){
   const z=-4-k*3.25,h=2.03+k*.67;
   box(6.34*side,0,z,.86,h,3.22,'#93877d');box(6.26*side,h,z,.96,.21,3.3,'#c6b8a1');
   box(5.81*side,-.1,z+1.56,.19,h+.35,.19,'#63544c')
  }
  if(bridge){
   cylinder(side*3.1,-.2,-10.7,.96,5.8,'#a69e92',10,.887);
   box(side*3.1,5.56,-10.7,3.5,.66,3.72,'#c8b59b');
   for(let k=-2;k<=2;k++)box(side*3.1+k*.42,6.16,-10.72,.059,1.41+.24*cos(k),.073,'#704739')
  }else if(west){
   for(let k=0;k<7;k++)box(side*3.1,k*.72,-11.6-k*.14,6.13,.718,.8,'#ac8a71');
   for(let k=0;k<4;k++)box(side*(.97+k*1.4),0,-11,.184,5.4,.25,'#eab971');
   for(let y of [1.1,3,4.8])box(side*3.1,y,-10.9,6.18,.113,.143,'#655143')
  }
 }
 for(let k=0;k<3;k++){
  const x=3.28+k*.68,z=west?-5.7:-12.6;
  link([x,.4,z],[x,.4,z+2.25],.338,bore?'#bd7236':'#b0ada0',.338,10);
  link([x,.4,z+2.24],[x,.4,z+2.27],.253,'#464241',.253,10)
 }
 tr();const q=workPoints.at(-1),sign=localPoint(q,5.91,2.25);
 tr(sign.x,sign.z,q.a);box(0,.02,0,.115,3.68,.14,'#65727a');box(0,2.28,0,2.92,1.44,.138,'#33323c');
 facadeType(0,3.47,.081,'DETOUR',2.52,.435,'#ffb530',.49);
 for(let s of [-1,1]){
  box(.53*s,2.64,.087,1.13,.088,.042,'#ffb030',.65);
  for(let j of [-1,1])link([s*1.18,2.68,.1],[s*.93,2.68+j*.22,.1],.046,'#ffb030',.045,4,.57)
 }
 tr(q.x,q.z,q.a)
}
function crew326(q){
 const state=state326(q);if(!state.shift||dist(q,p)>56)return;
 const t=worldTime+q.i*1.4;
 for(let k=0;k<2;k++){
  const pos=localPoint(q,k?3.64:-3.37,k?2.68:4.5+1.5*sin(t*.64));
  const a=q.a+(k?-.69:cos(t*.64)<0?PI:.03),s=rescueLook325(k);
  const f={...s,pal:{...s.pal,shirt:k?'#ff8126':'#d0dc42',accent:'#fff2bc',pants:'#35475e'}};
  humanoid(f,pos.x,pos.z,a,t*6,k?0:.54,.025,1,k?'texting':'');
  tr(pos.x,pos.z,a);cylinder(0,1.747,0,.217,.114,'#e6a842',8,.168);box(0,1.732,-.071,.424,.034,.37,'#ffc154');
  for(let side of [-1,1])box(.115*side,1.073,.177,.047,.389,.036,'#fffae4',.32)
 }
 if(!q.west){tr(q.x,q.z,q.a);cylinder(-2.71,3.76,-10.21,.109,.153,'#ffae33',6,.109,sin(t*6)>.42?1:.32)}
 tr()
}
function closures326(g,s,big){
 if(big&&(mapGroup!=='all'||s<.68&&!flowOn153()))return;
 g.save();const r=(big?11:4.8)/s;
 for(const q of workPoints){
  g.save();g.translate(q.x,q.z);g.beginPath();g.moveTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.lineTo(-r,0);g.closePath();
  g.lineWidth=1.85/s;g.strokeStyle='#242130';g.fillStyle='#ffa048';g.fill();g.stroke();g.fillStyle='#252535';g.fillRect(-.47*r,-.113*r,r*.94,r*.226);g.restore()
 }g.restore()
}
function diversion326(q){
 // A usable junction on either side of the cut. Don't pin a construction
 // crew, the blocked link or a converted pedestrian street as an exit.
 const v=state326(q),i=q.west?EDGE:q.i,j=q.west?q.i:EDGE,origin=outside();
 const roads=(q.west?[0,2]:[1,3]).map(k=>roadLeg(i,j,k)).filter(Boolean);
 const options=roads.map(r=>({r,turn:roadLeg(r.I,r.J,q.west?1:2)})).filter(t=>t.turn);
 const via=options.sort((a,b)=>dist(a.turn,origin)-dist(b.turn,origin))[0];if(!via)return;
 const e=via.turn,name=streetName153(e.i,e.j,!q.west),pass=streetName153(i,j,q.west);
 return {...lanePoint(e,29,curbLane),id:'',n:'Detour · '+name,desc:v.title+' · '+v.stage+' · '+v.status+'. '+v.street+' is closed beyond '+pass+'. Follow '+pass+' to '+name+'. '+speedText(24)+' through the work zone.'}
}
function view326(q){
 const via=diversion326(q);if(!via)return;
 if(current()?.id!=='map')openMap();if(current()?.id!=='map')return;
 if(mapGroup!=='all')switchMap('all');mapPick=via;
 focusOn({x:(via.x+q.x)*.5,z:(via.z+q.z)*.5},6.9);redraw(true);revealChoice()
}
function pick326(m,pt){
 if(mapGroup!=='all'||m.s<.68&&!flowOn153())return false;
 const q=workPoints.find(w=>dist(w,pt)*m.s<18);if(!q)return false;
 view326(q);return true
}