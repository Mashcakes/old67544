function panel71(c,w,h,col,s){
 const {cabZ,cd}=glass62(c),{start,len}=hinge71(c,cabZ,cd),k=localPoint(c,s*w*.471,-start),mid=len*.5;
 tr(k.x,k.z,c.a-s*cl(c.door,0,1)*1.081,-vehicleDrop(c));
 const dark='#252a39',trim=upholstery[c.cargo?.trim||0];
 tapered(0,.338,mid,.094,.509,len-.014,.079,len-.018,col);
 tapered(-s*.056,.402,mid,.037,.401,len-.065,.052,len-.128,dark);
 box(-s*.082,.654,mid,.071,.069,len*.658,trim);
 box(-s*.093,.741,len*.375,.024,.042,.16,'#b4b5b0');
 box(-s*.08,.454,mid,.076,.051,len*.72,'#191f2a');
 box(0,.837,mid,.085,.024,len-.012,'#1c2131');
 if(c.type!==27){
  const a=[-s*.123,h-.061,len*.201],b=[-s*.119,h-.058,len-.039];
  link([0,.846,.04],a,.033,col,.031,6);link(a,b,.031,col,.029,6);link(b,[0,.845,len-.038],.029,dark,.044,6)
 }
 mirror130(c,s,0,0,col);pull130(c,s,0,len,col);
 if(c.type===9)taxiFill71(s*.044,0,len);
 if(CAR[c.type].used)box(s*.044,.491,mid,.03,c.type===41?.22:.04,len,c.type===41?'#804933':'#beb7ab');tr()
}
const swing71=t=>easeBody(portion(t,.044,.308))*(1-easeBody(portion(t,.778,.977)));
const entered71=e=>(e.kind==='board'?e.time/e.duration:1-e.time/e.duration)>.919;
function boardingSpot71(c,side){
 const {cabZ}=glass62(c),w=CAR[c.type].w;
 for(const offset of [.187,.39,.67,-.043]){
  const spot=localPoint(c,side*(w*.5+.656),-cabZ-offset);
  if(canStand(spot,.325))return spot
 }
 return freeFoot(sideSpot(c,side))
}
function rideBody71(f,e){if(!entered71(e))sit130(e.c,f,e.side,e)}
function transfer130(c,leaving){
 const instant=()=>leaving?leaveCar():enterCar(c);
 if(!c.own||occupiedCar(c)||[11,12,17,18].includes(c.type)||isOpenRide(c)||G.heat||G.rideJob||G.accident||p.lot||p.q.length||c.deck88||G.surrender||inFacility()||surf.rescue||under126(p)||c.pilot||c.flooded||c.removed||motorRun||lessonFor(c)||abs(c.s)>.56||deciding()||washJob||roadTrip()||parkAssist||playerStop()||dist(c,p)>5.1)return instant();
 const v=boardingSpot71(c,-1);if(dist(v,sideSpot(c,-1))>1.29||!canStand(v,.311))return instant();
 startExchange(c,leaving?'drop':'board',null,-1);
 if(exchange)exchange.personal130=true
}
