// Each existing viaduct has a characteristic alignment. Flat approaches
// and zero-rate transitions at the abutments keep both ramp lanes usable.
const align94=[null,[10.2,.46,-2.3],[8.02,.59,-3.95],[-5.18,.36,5.76],[8.84,.6,-7.73],[-4.65,.58,4.77],[-9.52,.5,2.26],[10.96,.43,-4.23],[9.71,.405,-9.15]];
function bend88(e,t){
 const u=cl((t-91)/(e.span88-182),0,1),[a,b,c]=align94[e.deck88];
 if(!u||u===1)return 0;
 const v=u<b?u/b:(1-u)/(1-b);
 return a*(.5-.5*cos(PI*v))+c*sin(TAU*u)*sin(PI*u)**2
}
function rebaseDeck94(c,id){
 const e=Number.isInteger(id)&&belt88[id];if(!e)return;
 const t=at88(e,c.x,c.z),old=s=>.746*extra88(nearEnd88(e,s))*sin(s*.021+e.deck88*1.87);
 if(t<9||t>e.span88-9||abs(acrossLeg(e,c)-old(t))>9)return;
 const delta=bend88(e,t)-old(t);
 c.x-=e.dz*delta;c.z+=e.dx*delta;c.a+=Math.atan((bend88(e,t+1)-bend88(e,t-1)-old(t+1)+old(t-1))*.5)
}
function restoreRoads94(){
 const streetStart=road(EDGE);
 for(const c of G.cars){
  if(c.x<streetStart-8){
   const j=cl(street(c.z),EDGE,8),d=1,l=roadLeg(EDGE,j,d),t=cl(27+mod(c.id*13,67),26,94);
   Object.assign(c,lanePoint(l,t,c.ai?3.25:6),{d,ix:EDGE+1,iz:j,s:0,turnTo:null,plan:null});delete c.deck88
  }else if(!c.stored&&!c.deck88&&onWalk94(c)){
   const r=onWalk94(c),d=c.z>r.z?1:3,l=roadLeg(r.i,r.j+Number(d===1),d);
   Object.assign(c,lanePoint(l,34,c.ai?travelLane:curbLane),{d,ix:l.I,iz:l.J,s:0,turnTo:null,plan:null})
  }else if(!G.street94&&!c.deck88&&!c.stored&&!c.own&&!c.serviceRide&&c.id!==p.ride){
   const d=mod(Math.round(c.a/(PI/2)),4),l=legAt(c,d),run=l&&roadRun94(l);
   if(run&&abs(acrossLeg(l,c))<7.2){const v=lanePoint(l,alongLeg(l,c),c.ai?3.25:curbLane);if(!solid(v.x,v.z,.72))Object.assign(c,v)}
  }
 }
 for(const a of people())if(!a.lot&&!a.ride&&a.x<streetStart-8)Object.assign(a,freeFoot({x:streetStart+31,z:road(street(a.z))+9.48}));
 if(G.pin?.x<streetStart-7){const l=L[G.pin.id];G.pin=l?{...coords(l),id:l.id,n:l.n}:null}
 G.street94=true
}