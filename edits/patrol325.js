// Buoys mark a fixed chart distance. Patrol limits shrink around shoals and
// in bad weather, so even the longest beaches have a reachable rescue zone.
function patrolLimit325(q){
 const tide=tide85(),edge=OUTER_LIMIT-2.85-shoreAt(alongCoast(q),eastSide(q));
 return Math.max(SWIM_LINE+2,Math.min(edge,RESCUE_ZONE-(G.weather==='Rain'?6:0)-2.2*tide.swell-2*Math.max(0,-tide.level)))
}
function seaWatch325(l){
 const tide=tide85(),t=alongCoast(l),e=eastSide(l),guard=swimSites.includes(l.id)&&shoreGuard(l.id),advisory=bay86();
 const offshore=surfBand(e,t,SWIM_LINE);
 const risk=G.weather==='Rain'||tide.swell>1.55||advisory.activity119>now()&&advisory.east119===e&&abs(advisory.sector119-t)<160;
 const status=risk?'High hazard':tide.swell>1.04?'Moderate surf':'Light surf';
 const label=guard&&!coastInfo().rough&&!coastInfo().late?'Lifeguard · '+esc(guard.f.name):'No staffed tower · Bay patrol';
 return `<div class="box"><div class="between"><b>${label}</b>${tag(status,risk?'bad':tide.swell>1.04?'gold':'good')}</div><p>Seabed at the buoy line: ${length324(depth324(offshore))}. Rip currents can carry you out to sea. Swim across the current before heading back.</p><small>Signal for help when low on stamina or outside the swim area. In distress, a crew will meet you on the water.</small></div>`
}
function patrol325(e,station){
 const j=Math.round((station+67)/313),u=worldTime*.031+j*1.19+Number(e),t=j*313-67+139*sin(u);
 if(t<WORLD_MIN+5||t>414)return;
 const d=SWIM_LINE+12.7+4.9*cos(u*2.14),q=surfBand(e,t,d);
 const f=surfBand(e,t+cos(u)*1.6,d-.121*sin(u*2.14));
 return {...q,a:angle(q,f)}
}
const sailor325=new Map();
function rescueLook325(i){
 const id=i+G.seed*7;if(sailor325.has(id))return sailor325.get(id);
 if(sailor325.size>8)sailor325.clear();
 const f=seedDriver147({type:0,id:5251+i},G.seed);
 Object.assign(f,{shades:false,hair:i?4:5,look:16,jewel:0,wrist:0,height:.996});
 f.pal={...f.pal,shirt:i?'#f07428':'#fd8d32',accent:'#ffe472',pants:'#192d44',shoes:'#1e2932'};
 sailor325.set(id,f);return f
}
function response325(site,hurt,cause){
 const east=eastSide(p),t=station324(p,seaDistance(p)),{rough,late}=coastInfo(),shore=site&&!rough&&!late&&shoreGuard(site);
 const offshore=seaDistance(p)>SWIM_LINE+3||late||rough;
 const guard=shore&&!offshore&&shore.id,patrol=patrol325(east,t);
 const responder=guard?'Lifeguard':offshore?'Coast Guard':'Bay patrol';
 const from=guard?surfBand(east,alongCoast(L[site]),1.46):patrol&&dist(patrol,p)<57&&dist(patrol,p)>8?patrol:surfBand(east,cl(t+(east?17:-17),WORLD_MIN+5,448),Math.max(33,seaDistance(p)+19));
 const q=sand324(p,true),wait=cl(dist(from,p)/(guard?6.4:10.9),1.75,6.9)+(rough?.64:0);
 const distress=hurt?'Shark bite':cause==='exhausted'?'Out of stamina':cause==='signal'?'Help requested':'Strong current';
 return {q,from,wait,elapsed:0,responder,guard,distress,hurt}
}
const aboard325=()=>surf.rescue&&!surf.rescue.river126&&surf.rescue.elapsed>=surf.rescue.wait;
function position325(e){
 if(e.elapsed>=e.wait){
  // Stop the launch before the keel hits the beach. The last stretch is
  // a wading assist, not a powerboat motoring up onto dry sand.
  const shallow=e.guard?1.7:4.4;
  return {...localPoint(p,0,Math.min(0,seaDistance(p)-shallow)),a:p.a}
 }
 const u=cl(e.elapsed/e.wait,0,1),k=u*(1.53-.53*u),a=angle(e.from,p);
 return {x:mix(e.from.x,p.x,k),z:mix(e.from.z,p.z,k),a:a+ad(a,angle(p,e.q))*easeBody(portion(u,.76,1))}
}
function saveSwim325(){
 if(!p||p.lot||p.ride||!surf||surf.river126||surf.pool||!surf.wet&&!surf.rescue||watching)return;
 const {aim,depth,air,kit,site,returning,laps,tripAt,rescue,sight119,fin,beyond119,ride86}=surf;
 return {owner:p.id,aim,depth,air,kit,site,returning,laps,tripAt,rescue,sight119,fin,beyond119,ride86}
}
function resumeSwim325(){
 const t=G.swim325;delete G.swim325;
 if(!t||t.owner!==p.id||p.lot||p.ride||watching||p.ward||inFacility()||poolFor(p)||seaDistance(p)<(t.rescue?-3.4:.01))return;
 const kit=valid(t.kit,['swim','tank','board'],'swim'),cap=kit==='tank'?88:14+p.bio.swim*.12;
 Object.assign(surf,{kit,wet:true,deep:swimming(),laps:num(t.laps,0,0,1e5),tripAt:num(t.tripAt,now(),0,now()),site:valid(t.site,swimSites,''),sight119:!!t.sight119});
 if(t.rescue&&t.rescue.responder&&!t.rescue.river126){
  const r=t.rescue,site=swimSites.find(id=>dist(p,L[id])<83),e=response325(site,!!r.hurt,r.distress==='Help requested'?'signal':r.distress==='Out of stamina'?'exhausted':'current');
  e.responder=valid(r.responder,['Lifeguard','Coast Guard','Bay patrol'],e.responder);
  e.guard=swimSites.some(k=>'guard'+k===r.guard)&&G.people[r.guard]&&!G.people[r.guard].dead?r.guard:null;
  const drop=r.q;
  if(drop&&Number.isFinite(drop.x)&&Number.isFinite(drop.z)&&dist(drop,p)<105&&water126(drop)<0&&seaDistance(drop)<-1.74&&seaDistance(drop)>-5&&canStand(drop,.4)&&footSegment(p,drop,'',.34))e.q=coords(drop);
  if(r.from&&Number.isFinite(r.from.x)&&Number.isFinite(r.from.z)&&dist(r.from,p)<158)e.from=coords(r.from);
  e.wait=num(r.wait,e.wait,.1,10);e.elapsed=num(r.elapsed,0,0,e.wait+22);surf.rescue=e;return
 }
 if(Number.isFinite(t.air))surf.air=cl(t.air,0,cap);
 if(!surf.deep)return;
 surf.tankMax=cap;surf.beyond119=num(t.beyond119,0,0,360);
 const v=t.fin;
 if(v&&Number.isFinite(v.x)&&Number.isFinite(v.z)&&dist(v,p)<62&&eastSide(p)===v.east&&seaDistance(v)>SWIM_LINE-.2){
  surf.fin={x:v.x,z:v.z,id:int(v.id,0,-50,50),a:num(v.a),up:num(v.up,0,0,1),t:num(v.t,0,0,16),phase:valid(v.phase,['approach','pass','away'],'away'),investigate:!!v.investigate,east:v.east,fade:num(v.fade,0,0,4)}
 }
 const r=t.ride86;
 if(kit==='board'&&r)surf.ride86={meters:num(r.meters,0,0,120),drift:num(r.drift,0,-2,2),tilt:num(r.tilt,0,-2,2),t:num(r.t,0,0,120),tap:0};
 if(kit!=='board'&&surf.air>0){
  surf.depth=num(t.depth,0,0,Math.min(kit==='tank'?7:3.2,clearance324()));
  surf.aim=num(t.aim,0,0,kit==='tank'?7:3.2)
 }
 surf.returning=!!t.returning&&!sub86();camYaw=p.a;camPitch=.205
}
function moveRescue325(e,dt){
 e.elapsed+=dt;
 const loading=e.elapsed<e.wait,board=e.elapsed-e.wait,boat=position325(e),a=angle(p,e.q),d=dist(p,e.q);
 const look=loading?angle(p,boat):a;
 camYaw+=ad(camYaw,look)*Math.min(1,dt*1.65);camPitch=mix(camPitch,.258,Math.min(1,dt*1.7));p.a=look;
 if(loading||board<.63)return false;
 const wade=seaDistance(p)<(e.guard?1.4:4.6);
 const v=Math.min(d,dt*(wade?2.3:e.guard?5.8:9.6)*cl(board-.45,.27,1)*(G.weather==='Rain'?.87:1));
 if(v>0)moveActor(p,sin(a)*v,-cos(a)*v);
 return dist(p,e.q)<.22||board>22
}
function boat325(q,emergency,guard,aboard=false){
 const t=worldTime,o=guard?1:0,y=.062+sin(t*2.18+q.z*.19)*.079,w=guard?.69:1.12,l=guard?1.61:2.54;
 tr(q.x,q.z,q.a,y);
 if(guard){
  tapered(0,.025,0,1.16,.142,3.15,1.25,3.29,'#f0932b',.3);box(0,.165,0,1.07,.057,3,'#fff0c6');
  for(const side of [-1,1])box(.566*side,.222,.13,.075,.057,1.72,'#b83828');
 }else{
  tapered(0,-.097,0,1.48,.41,4.13,2.05,5,'#efede4');
  box(0,.295,.04,2.06,.095,4.91,'#cf7c37');
  for(const side of [-1,1]){
   const x=side*1.04;
   link([x,.424,2.45],[x,.424,-1.68],.207,'#303943',.207,8);
   link([x,.424,-1.68],[0,.66,-2.72],.207,'#3a434e',.159,8);
   for(const k of [-1,0,1])link([x,.424,k*1.4],[x,.424,k*1.4+.116],.214,'#ebe9d3',.214,8);
   box(side*.814,.494,1.92,.083,1.76,.086,'#d8dbdc');box(x,.371,-.944,.447,.231,.522,'#eb602e');
   box(.44*side,.074,2.514,.562,.793,.691,'#263244');box(.44*side,.717,2.512,.564,.092,.693,'#657988')
  }
  box(0,.399,-.063,1.41,.27,2.39,'#314b54');box(0,.664,-.825,1.36,.58,.451,'#fff4d9');box(0,1.24,-.819,1.32,.387,.091,'#467081');
  box(0,2.18,1.92,1.71,.124,.136,'#e1e4e4');cylinder(0,2.28,1.92,.177,.177,emergency?'#3d9dff':'#ff904d',7,.144,emergency&&sin(8*t)>.09?1:.24);
  box(.647,2.254,1.92,.061,.927,.062,'#24344a');box(.629,2.79,1.95,.041,.353,.804,'#fa6226');
  box(0,.53,1.52,1.54,.196,.328,'#f0ca91');
 }
 for(const side of [-1,1])for(let i=0;i<4;i++){
  const k=mod(t*1.8+i*.25,1),a=w+1.21*k;
  link([side*a,.021,l-.36+4.23*k],[side*(a+.21),.019,l+.04+4.23*k],.023+.038*(1-k),'#c4f2eb',.008,4)
 }
 for(let i=0;i<2-o;i++){
  const pos=localPoint(q,guard?0:i?.41:-.45,guard?-.87:i?-1.24:.22),f=guard?coastalClothing(guard):rescueLook325(i);
  humanoid(f,pos.x,pos.z,q.a,t*4,.19,y+(guard?.226:.51),1,'seat')
 }
 if(aboard){
  const pos=localPoint(q,guard?0:.435,guard?.44:-.28),gap=dist(q,p);
  if(gap>1.03)humanoid(coastGear87(),p.x,p.z,p.a,t*8,.76,-waterDrop(Math.max(0,seaDistance(p)),p.f),1,'');
  else humanoid(coastGear87(),pos.x,pos.z,q.a,t*4,.16,y+(guard?.226:.51),1,'seat')
 }
 tr()
}
function watch325(e,t){
 const duty=surf?.rescue;
 if(duty&&!duty.river126){
  if(e===eastSide(p))boat325(position325(duty),true,G.people[duty.guard],duty.elapsed>=duty.wait);
  return
 }
 const patrol=patrol325(e,t);if(patrol&&dist(p,patrol)<131&&dist(p,patrol)>6&&visible(patrol,6))boat325(patrol,false,null)
}
function flag325(site){
 const l=L[site],east=eastSide(l),a=alongCoast(l),q=toSea(east,center(idx(a))+6.2,444.7);
 if(dist(q,p)>84||!visible(q,5))return;
 const t=tide85(),v=bay86(),away=!shoreGuard(site)||coastInfo().late;
 const risk=G.weather==='Rain'||t.swell>1.55||v.activity119>now()&&v.east119===east&&abs(v.sector119-a)<160;
 const tone=risk?'#e9443c':away?'#494955':t.swell>1.04?'#ffd147':'#32ac7a';
 tr(q.x,q.z,east?PI*.5:PI);
 for(let j=0;j<8;j++){
  const f=(n,y)=>pt(n*.238,y-.133*sin(n*.43)+.057*sin(n*.58-worldTime*4),.341*sin(n*.8-worldTime*4.72)*n/8);
  quad(f(j,3.08),f(j+1,3.08),f(j+1,4.12),f(j,4.12),tone,.86+.14*cos(j*.7-worldTime*4),.29)
 }
 tr()
}
